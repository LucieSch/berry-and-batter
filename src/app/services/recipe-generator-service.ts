import { inject, Injectable, signal } from '@angular/core';
import { Cake, CakeBakingPackage, Ingredient, IngredientAmount, Recipe, RecipeStep } from '../..';
import {
  CakeRecipes,
  RecipeCategory,
  RecipeGenerationResult,
  RecipeIngredients,
  TierRecipes,
} from '../models/recipe-generation';
import { BakeryService } from './bakery-service';

interface CategorizedRecipeStep {
  recipeStep: RecipeStep;
  category: RecipeCategory;
}

@Injectable({
  providedIn: 'root',
})
export class RecipeGeneratorService {
  private _bakeryService = inject(BakeryService);

  readonly recipeGenerationResult = signal<RecipeGenerationResult | undefined>(undefined);

  public deleteIngredient(ingredient: Ingredient, unit: string) {
    const current = this.recipeGenerationResult();

    if (!current) {
      throw new Error('Cannot delete ingredients when no recipe is currently being edited.');
    }

    const currentSteps = current.recipe.getRecipeSteps().elements();
    currentSteps.forEach((recipeStep) => {
      const ingredientAmounts = this._bakeryService
        .getIngredients(recipeStep)
        .filter(
          (ingredientAmount) =>
            ingredientAmount.getIngredient() == ingredient && ingredientAmount.getUnit() === unit,
        );

      ingredientAmounts.forEach((ingredientAmount) =>
        this._bakeryService.removeIngredientAmountFromRecipeStep(recipeStep, ingredientAmount),
      );
    });

    this.updateRecipeGenerationResult(current.recipe);
  }

  public deleteIngredientAmount(ingredientAmount: IngredientAmount, recipeStep: RecipeStep) {
    const current = this.recipeGenerationResult();

    if (!current) {
      throw new Error('Cannot delete ingredient when no recipe is currently being edited.');
    }

    this._bakeryService.removeIngredientAmountFromRecipeStep(recipeStep, ingredientAmount);
    this.updateRecipeGenerationResult(current.recipe);
  }

  public reorderRecipeSteps(recipeSteps: RecipeStep[]) {
    const current = this.recipeGenerationResult();

    if (!current) {
      throw new Error('Cannot reorder recipe steps when no recipe is currently being edited.');
    }

    const currentSteps = current.recipe.getRecipeSteps().elements();
    if (
      recipeSteps.length !== currentSteps.length ||
      new Set(recipeSteps).size !== currentSteps.length ||
      recipeSteps.some((recipeStep) => !currentSteps.includes(recipeStep))
    ) {
      throw new Error('Reordered recipe steps must contain every current step exactly once.');
    }

    const categoriesByStep = new Map(
      current.recipeSteps.map((recipeStep, index) => [
        recipeStep,
        current.recipeStepCategories[index],
      ]),
    );
    const reorderedCategories = recipeSteps.map((recipeStep) => categoriesByStep.get(recipeStep)!);

    const modelSteps = current.recipe.getRecipeSteps();
    modelSteps.clear();
    modelSteps.addAll(recipeSteps);

    this.updateRecipeGenerationResult(current.recipe, reorderedCategories);
  }

  public addRecipeStep(recipe: Recipe, category: RecipeCategory) {
    const current = this.recipeGenerationResult();

    if (!current || current.recipe !== recipe) {
      throw new Error('Cannot add a step to a recipe that is not currently being edited.');
    }

    const step = this._bakeryService.createRecipeStep('New step', '', 0);
    this._bakeryService.addRecipeStep(recipe, step);

    this.updateRecipeGenerationResult(recipe, [...current.recipeStepCategories, category]);
  }

  public removeRecipeStep(recipe: Recipe, recipeStep: RecipeStep) {
    const current = this.recipeGenerationResult();

    if (!current || current.recipe !== recipe) {
      throw new Error('Cannot delete a step from a recipe that is not currently being edited.');
    }

    const stepIndex = current.recipeSteps.indexOf(recipeStep);
    if (stepIndex === -1) return;

    const remainingCategories = [
      ...current.recipeStepCategories.slice(0, stepIndex),
      ...current.recipeStepCategories.slice(stepIndex + 1),
    ];

    this._bakeryService.removeRecipeStep(recipe, recipeStep);
    this.updateRecipeGenerationResult(recipe, remainingCategories);
  }

  public updateRecipeGenerationResult(recipe: Recipe, categories?: RecipeCategory[]) {
    const currentResult = this.recipeGenerationResult();
    const recipeSteps = recipe.getRecipeSteps().elements();
    const recipeStepCategories =
      categories ??
      (currentResult?.recipe === recipe
        ? currentResult.recipeStepCategories
        : this.getCategorizedRecipeSteps(
            this.collectRecipes(recipe.getProduces().elements()[0] as Cake),
          ).map(({ category }) => category));

    if (recipeSteps.length !== recipeStepCategories.length) {
      throw new Error('Recipe step categories do not match recipe steps.');
    }

    const categorizedRecipeSteps = recipeSteps.map((recipeStep, index) => ({
      recipeStep,
      category: recipeStepCategories[index],
    }));
    const ingredients = this.aggregateIngredients(categorizedRecipeSteps);
    const result = {
      ingredients,
      recipeSteps,
      recipeStepCategories,
      recipe,
    };

    this.recipeGenerationResult.set(result);
    return result;
  }

  public generateRecipe(cake: Cake): RecipeGenerationResult {
    const recipeCollection = this.collectRecipes(cake);
    const categorizedRecipeSteps = this.getCategorizedRecipeSteps(recipeCollection);
    const ingredients = this.aggregateIngredients(categorizedRecipeSteps);
    const recipeSteps = categorizedRecipeSteps.map(({ recipeStep }) => recipeStep);
    const recipeStepCategories = categorizedRecipeSteps.map(({ category }) => category);

    let minEstimatedTime = 0;
    recipeSteps.forEach((recipeStep) => (minEstimatedTime += recipeStep.getDuration()));

    const recipeName = `${cake.getName()} - Recipe`;
    const servings = this.estimateServings(cake);

    // Create resulting recipe model object and connect it to the cake
    const recipe = this._bakeryService.createRecipe(recipeName, '', minEstimatedTime, servings);
    recipeSteps.forEach((recipeStep) => {
      const recipeStepCopy = this._bakeryService.copyRecipeStep(recipeStep);
      this._bakeryService.addRecipeStep(recipe, recipeStepCopy);
    });
    this._bakeryService.linkRecipeToProduct(recipe, cake);

    const recipeStepsCopy = recipe.getRecipeSteps().elements();
    const result = {
      ingredients,
      recipeSteps: recipeStepsCopy,
      recipeStepCategories,
      recipe,
    };

    this.recipeGenerationResult.set(result);
    return result;
  }

  private collectRecipes(cake: Cake): CakeRecipes {
    let recipeCollection: CakeRecipes = new Map();
    const tiers = cake.getCaketiers().elements();
    for (const tier of tiers) {
      const sponges: Recipe[] = [];
      const fillings: Recipe[] = [];
      const covers: Recipe[] = [];
      const decorations: Recipe[] = [];

      tier.eContents().forEach((product) => {
        switch (product.eClass().getClassifierId()) {
          case CakeBakingPackage.SPONGE:
            sponges.push(...product.eGet(CakeBakingPackage.PRODUCT__PRODUCED_BY).elements());
            break;
          case CakeBakingPackage.FILLING:
            fillings.push(...product.eGet(CakeBakingPackage.PRODUCT__PRODUCED_BY).elements());
            break;
          case CakeBakingPackage.COVER:
            covers.push(...product.eGet(CakeBakingPackage.PRODUCT__PRODUCED_BY).elements());
            break;
          case CakeBakingPackage.DECORATION:
            decorations.push(...product.eGet(CakeBakingPackage.PRODUCT__PRODUCED_BY).elements());
            break;
        }
      });

      recipeCollection.set(tier, {
        sponges,
        fillings,
        covers,
        decorations,
      });
    }

    return recipeCollection;
  }

  private aggregateIngredients(categorizedRecipeSteps: CategorizedRecipeStep[]): RecipeIngredients {
    let recipeIngredients: RecipeIngredients = new Map();

    for (const { recipeStep, category } of categorizedRecipeSteps) {
      for (const ingredientAmount of recipeStep.getIngredients().elements()) {
        const ingredient = ingredientAmount.getIngredient();
        const unit = ingredientAmount.getUnit();

        let amountsByUnit = recipeIngredients.get(ingredient);
        if (!amountsByUnit) {
          amountsByUnit = new Map();
          recipeIngredients.set(ingredient, amountsByUnit);
        }

        const previous = amountsByUnit.get(unit);
        const categories = previous?.categories ?? new Set<RecipeCategory>();
        categories.add(category);

        amountsByUnit.set(unit, {
          amount: (previous?.amount ?? 0) + ingredientAmount.getAmount(),
          unit,
          categories,
        });
      }
    }
    return recipeIngredients;
  }

  private getCategorizedRecipeSteps(recipeCollection: CakeRecipes): CategorizedRecipeStep[] {
    const categorizedRecipeSteps: CategorizedRecipeStep[] = [];
    const recipeTypes: [RecipeCategory, keyof TierRecipes][] = [
      ['Sponges', 'sponges'],
      ['Fillings', 'fillings'],
      ['Covers', 'covers'],
      ['Decorations', 'decorations'],
    ];

    for (const [category, recipeType] of recipeTypes) {
      for (const tierRecipes of recipeCollection.values()) {
        for (const recipe of tierRecipes[recipeType]) {
          for (const recipeStep of this._bakeryService.getRecipeSteps(recipe)) {
            categorizedRecipeSteps.push({ recipeStep, category });
          }
        }
      }
    }

    return categorizedRecipeSteps;
  }

  private estimateServings(cake: Cake) {
    return cake.getCaketiers().elements().length * 8; // Assume one cake tier serves 8 people
  }
}
