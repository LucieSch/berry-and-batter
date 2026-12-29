import { inject, Injectable, signal } from '@angular/core';
import { Cake, CakeBakingPackage, Recipe, RecipeStep } from '../..';
import {
  CakeRecipes,
  RecipeCategory,
  RecipeGenerationResult,
  RecipeIngredients,
} from '../models/recipe-generation';
import { BakeryService } from './bakery-service';

@Injectable({
  providedIn: 'root',
})
export class RecipeGeneratorService {
  private _bakeryService = inject(BakeryService);

  readonly recipeGenerationResult = signal<RecipeGenerationResult | undefined>(undefined);

  public generateRecipe(cake: Cake): RecipeGenerationResult {
    const recipeCollection = this.collectRecipes(cake);
    const ingredients = this.aggregateIngredients(recipeCollection);
    const recipeSteps = this.optimizeRecipeSteps(recipeCollection);

    let minEstimatedTime = 0;
    recipeSteps.forEach((recipeStep) => (minEstimatedTime += recipeStep.getDuration()));

    const recipeName = `${cake.getName()} - Recipe`;
    const servings = this.estimateServings(cake);

    // Create resulting recipe model object and connect it to the cake
    const recipe = this._bakeryService.createRecipe(recipeName, '', minEstimatedTime, servings);
    recipeSteps.forEach((recipeStep) => this._bakeryService.addRecipeStep(recipe, recipeStep));
    this._bakeryService.linkRecipeToProduct(recipe, cake);

    const result = {
      ingredients,
      recipeSteps,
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

  private aggregateIngredients(recipeCollection: CakeRecipes): RecipeIngredients {
    let recipeIngredients: RecipeIngredients = new Map();

    for (let [_, recipes] of recipeCollection) {
      const categories: [RecipeCategory, Recipe[]][] = [
        ['Sponges', recipes.sponges],
        ['Fillings', recipes.fillings],
        ['Covers', recipes.covers],
        ['Decorations', recipes.decorations],
      ];

      for (const [category, categoryRecipes] of categories) {
        for (const recipe of categoryRecipes) {
          const allIngredients = this._bakeryService.getAllIngredients(recipe);

          for (const ingredientAmount of allIngredients) {
            const ingredient = ingredientAmount.getIngredient();
            const prevEntry = recipeIngredients.get(ingredient);

            const unit = prevEntry?.unit ?? ingredientAmount.getUnit();
            if (unit !== ingredientAmount.getUnit()) console.log('different units'); // Potentially do conversions for different units

            const amount = (prevEntry?.amount ?? 0) + ingredientAmount.getAmount();
            const ingredientCategories = prevEntry?.categories ?? new Set();
            ingredientCategories.add(category);

            recipeIngredients.set(ingredient, { amount, unit, categories: ingredientCategories });
          }
        }
      }
    }
    return recipeIngredients;
  }

  private optimizeRecipeSteps(recipeCollection: CakeRecipes): RecipeStep[] {
    const allRecipeSteps: RecipeStep[] = [];
    const recipeTypes = ['sponges', 'fillings', 'covers', 'decorations'] as const;

    const tiers = Array.from(recipeCollection.values());

    recipeTypes.forEach((type) => {
      tiers.forEach((recipes) => {
        allRecipeSteps.push(
          ...recipes[type].flatMap((recipe) => this._bakeryService.getRecipeSteps(recipe)),
        );
      });
    });

    return allRecipeSteps;
  }

  private estimateServings(cake: Cake) {
    return cake.getCaketiers().elements().length * 8; // Assume one cake tier serves 8 people
  }
}
