import { computed, Injectable, signal } from '@angular/core';
import { CakeBakingFactory } from '../../cakeBaking/cake-baking-factory';
import {
  CakeBakingPackage,
  Cover,
  Decoration,
  Filling,
  Ingredient,
  IngredientAmount,
  Product,
  Recipe,
  RecipeStep,
  Sponge,
} from '../..';
import { COVERS } from '../data/predefined-components/covers';
import { FILLINGS } from '../data/predefined-components/fillings';
import { SPONGES } from '../data/predefined-components/sponges';
import { DECORATIONS } from '../data/predefined-components/decorations';
import { INGREDIENTS } from '../data/predefined-components/ingredients';
import { RECIPES } from '../data/predefined-components/recipes';

export interface RecipeUpdate {
  name?: string;
  author?: string;
  estimatedTime?: number;
  servings?: number;
}

export interface ProductUpdate {
  name?: string;
  description?: string;
  diameter?: number;
}

export interface IngredientAmountUpdate {
  ingredient?: Product;
  amount?: number;
  unit?: string;
}

export interface RecipeStepUpdate {
  title?: string;
  description?: string;
  duration?: number;
}

@Injectable({
  providedIn: 'root',
})
export class BakeryService {
  /** Singleton instance of the CakeBakingFactory. */
  factory = CakeBakingFactory.eINSTANCE;

  /**
   * Instance of the Bakery.
   */
  private _bakery = this.factory.createBakery();

  /**
   * Recipes signal to hold the list of recipes in the bakery.
   */
  private readonly _recipes = signal<Recipe[]>([]);

  /**
   * Products signal to hold the list of products in the bakery.
   */
  private readonly _products = signal<Product[]>([]);

  /**
   * Mappings for predefined component data to model objects.
   */
  private _recipeMap = new Map<string, Recipe>();
  private _ingredientMap = new Map<string, Ingredient>();

  /**
   * Readonly signal to expose the recipes to other components or services.
   */
  readonly recipes = this._recipes.asReadonly();

  /**
   * Readonly signal to expose the products to other components or services.
   */
  readonly products = this._products.asReadonly();

  /**
   * Computed signal to filter and return only the sponges from the bakery's products.
   */
  readonly sponges = computed(() =>
    this._products().filter(
      (product): product is Sponge =>
        product.eClass().getClassifierId() === CakeBakingPackage.SPONGE,
    ),
  );

  /*
   * Computed signal to filter and return only the fillings from the bakery's products.
   */
  readonly fillings = computed(() =>
    this._products().filter(
      (product): product is Filling =>
        product.eClass().getClassifierId() === CakeBakingPackage.FILLING,
    ),
  );

  /*
   * Computed signal to filter and return only the covers from the bakery's products.
   */
  readonly covers = computed(() =>
    this._products().filter(
      (product): product is Cover => product.eClass().getClassifierId() === CakeBakingPackage.COVER,
    ),
  );

  /*
   * Computed signal to filter and return only the decorations from the bakery's products.
   */
  readonly decorations = computed(() =>
    this._products().filter(
      (product): product is Decoration =>
        product.eClass().getClassifierId() === CakeBakingPackage.DECORATION,
    ),
  );

  /*
   * Computed signal to filter and return only the ingredients from the bakery's products.
   */
  readonly ingredients = computed(() =>
    this._products().filter(
      (product): product is Ingredient =>
        product.eClass().getClassifierId() === CakeBakingPackage.INGREDIENT,
    ),
  );

  constructor() {
    // Initialize the bakery with the predefined components
    this.initializeBakery();
  }

  private initializeIngredients() {
    INGREDIENTS.forEach((ingredientDef) => {
      const ingredient = this.createIngredient(ingredientDef.name, ingredientDef.description);
      this._ingredientMap.set(ingredientDef.id, ingredient);
    });
  }

  private initializeRecipes() {
    RECIPES.forEach((recipeDef) => {
      const recipe = this.createRecipe(
        recipeDef.name,
        recipeDef.author,
        recipeDef.estimatedTime,
        recipeDef.servings,
      );

      recipeDef.recipeSteps.forEach((recipeStepDef) => {
        const recipeStep = this.createRecipeStep(
          recipeStepDef.title,
          recipeStepDef.description,
          recipeStepDef.duration,
        );
        recipeStepDef.ingredients.forEach((ingredientAmountDef) => {
          const ingredientAmount = this.createIngredientAmount(
            this._ingredientMap.get(ingredientAmountDef.ingredient.id)!,
            ingredientAmountDef.amount,
            ingredientAmountDef.unit,
          );
          this.addIngredientToRecipeStep(recipeStep, ingredientAmount);
        });
        this.addRecipeStep(recipe, recipeStep);
      });

      this._recipeMap.set(recipeDef.id, recipe);
    });
  }

  private initializeCovers() {
    COVERS.forEach((coverDef) => {
      const cover = this.createCover(coverDef.name, coverDef.description);
      const recipe = this._recipeMap.get(coverDef.recipeId);
      if (recipe) this.linkRecipeToProduct(recipe, cover);
    });
  }

  private initializeFillings() {
    FILLINGS.forEach((fillingDef) => {
      const filling = this.createFilling(fillingDef.name, fillingDef.description);
      const recipe = this._recipeMap.get(fillingDef.recipeId);
      if (recipe) this.linkRecipeToProduct(recipe, filling);
    });
  }

  private initializeSponges() {
    SPONGES.forEach((spongeDef) => {
      const sponge = this.createSponge(spongeDef.name, spongeDef.description, spongeDef.diameter);
      const recipe = this._recipeMap.get(spongeDef.recipeId);
      if (recipe) this.linkRecipeToProduct(recipe, sponge);
    });
  }

  private initializeDecorations() {
    DECORATIONS.forEach((decorationDef) => {
      const decoration = this.createDecoration(decorationDef.name, decorationDef.description);
      const recipe = this._recipeMap.get(decorationDef.recipeId);
      if (recipe) this.linkRecipeToProduct(recipe, decoration);
    });
  }

  private initializeBakery() {
    this.initializeIngredients();
    this.initializeRecipes();
    this.initializeCovers();
    this.initializeFillings();
    this.initializeSponges();
    this.initializeDecorations();
  }

  public addRecipe(recipe: Recipe) {
    this._bakery.getRecipe().add(recipe);
    this._recipes.update((recipes) => [...recipes, recipe]);
  }

  public removeRecipe(recipe: Recipe) {
    this._bakery.getRecipe().remove(recipe);
    this._recipes.update((recipes) => recipes.filter((r) => r !== recipe));
  }

  public addProduct(product: Product) {
    this._bakery.getProduct().add(product);
    this._products.update((products) => [...products, product]);
  }

  public removeProduct(product: Product) {
    this._bakery.getProduct().remove(product);
    this._products.update((products) => products.filter((p) => p !== product));
  }

  public createSponge(name: string, description: string, diameter = 20) {
    const sponge = this.factory.createSponge();
    sponge.setName(name);
    sponge.setDescription(description);
    sponge.setDiameter(diameter);
    this.addProduct(sponge);
    return sponge;
  }

  public createFilling(name: string, description: string) {
    const filling = this.factory.createFilling();
    filling.setName(name);
    filling.setDescription(description);
    this.addProduct(filling);
    return filling;
  }

  public createCover(name: string, description: string) {
    const cover = this.factory.createCover();
    cover.setName(name);
    cover.setDescription(description);
    this.addProduct(cover);
    return cover;
  }

  public createDecoration(name: string, description: string) {
    const decoration = this.factory.createDecoration();
    decoration.setName(name);
    decoration.setDescription(description);
    this.addProduct(decoration);
    return decoration;
  }

  public createIngredient(name: string, description: string) {
    const ingredient = this.factory.createIngredient();
    ingredient.setName(name);
    ingredient.setDescription(description);
    this.addProduct(ingredient);
    return ingredient;
  }

  public createRecipe(name: string, author: string, estimatedTime: number, servings: number) {
    const recipe = this.factory.createRecipe();
    recipe.setName(name);
    recipe.setAuthor(author);
    recipe.setEstimatedTime(estimatedTime);
    recipe.setServing(servings);
    this.addRecipe(recipe);
    return recipe;
  }

  public createRecipeStep(title: string, description: string, duration: number) {
    const recipeStep = this.factory.createRecipeStep();
    recipeStep.setTitle(title);
    recipeStep.setDescription(description);
    recipeStep.setDuration(duration);
    return recipeStep;
  }

  public createIngredientAmount(ingredient: Product, amount: number, unit: string) {
    const ingredientAmount = this.factory.createIngredientAmount();
    ingredientAmount.setIngredient(ingredient);
    ingredientAmount.setAmount(amount);
    ingredientAmount.setUnit(unit);
    return ingredientAmount;
  }

  public removeIngredientAmountFromRecipeStep(
    recipeStep: RecipeStep,
    ingredientAmount: IngredientAmount,
  ) {
    const ingredients = recipeStep.getIngredients();
    if (ingredients.contains(ingredientAmount)) {
      ingredients.remove(ingredientAmount);
      this.notifyRecipesChanged();
    }
  }

  public removeRecipeStep(recipe: Recipe, recipeStep: RecipeStep) {
    const recipeSteps = recipe.getRecipeSteps();
    if (recipeSteps.contains(recipeStep)) {
      recipeSteps.remove(recipeStep);
      this.notifyRecipesChanged();
    }
  }

  public addRecipeStep(recipe: Recipe, recipeStep: RecipeStep) {
    recipe.getRecipeSteps().add(recipeStep);
    this.notifyRecipesChanged();
  }

  public addIngredientToRecipeStep(recipeStep: RecipeStep, ingredient: IngredientAmount) {
    recipeStep.getIngredients().add(ingredient);
    this.notifyRecipesChanged();
  }

  public getAllIngredients(recipe: Recipe): IngredientAmount[] {
    return recipe
      .getRecipeSteps()
      .elements()
      .flatMap((step) => step.getIngredients().elements());
  }

  public getIngredients(recipeStep: RecipeStep): IngredientAmount[] {
    return recipeStep.getIngredients().elements();
  }

  public getRecipesByProduct(product: Product): Recipe[] | undefined {
    return product.getProducedBy().elements();
  }

  public getProductsByRecipe(recipe: Recipe): Product[] | undefined {
    return recipe.getProduces().elements();
  }

  public getRecipeSteps(recipe: Recipe): RecipeStep[] {
    return recipe.getRecipeSteps().elements();
  }

  public linkRecipeToProduct(recipe: Recipe, product: Product) {
    product.getProducedBy().add(recipe);
  }

  /**
   * Updates the attributes of the given product with the provided values. Notifies Angular signals to
   * update the UI when a product is modified.
   *
   * @param product The product to be updated.
   * @param updates An object containing the updated values for the product's attributes.
   */
  public updateProduct(product: Product, updates: ProductUpdate) {
    if (updates.name !== undefined) {
      product.setName(updates.name);
    }

    if (updates.description !== undefined) {
      product.setDescription(updates.description);
    }

    if (
      updates.diameter !== undefined &&
      product.eClass().getClassifierId() === CakeBakingPackage.SPONGE
    ) {
      (product as Sponge).setDiameter(updates.diameter);
    }

    this.notifyProductsChanged();
  }

  /**
   * Updates the attributes of the given recipe with the provided values. Notifies Angular signals to
   * update the UI when a recipe is modified.
   *
   * @param recipe The recipe to be updated.
   * @param updates An object containing the updated values for the recipe's attributes.
   */
  public updateRecipe(recipe: Recipe, updates: RecipeUpdate) {
    if (updates.name !== undefined) {
      recipe.setName(updates.name);
    }

    if (updates.author !== undefined) {
      recipe.setAuthor(updates.author);
    }

    if (updates.estimatedTime !== undefined) {
      recipe.setEstimatedTime(updates.estimatedTime);
    }

    if (updates.servings !== undefined) {
      recipe.setServing(updates.servings);
    }

    this.notifyRecipesChanged();
  }

  /**
   * Updates the attributes of the given IngredientAmount with the provided values.
   *
   * @param ingredientAmount The IngredientAmount to be updated.
   * @param updates An object containing the updated values for the IngredientAmount's attributes.
   */
  public updateIngredientAmount(
    ingredientAmount: IngredientAmount,
    updates: IngredientAmountUpdate,
  ) {
    if (updates.ingredient !== undefined) {
      ingredientAmount.setIngredient(updates.ingredient);
    }

    if (updates.amount !== undefined) {
      ingredientAmount.setAmount(updates.amount);
    }

    if (updates.unit !== undefined) {
      ingredientAmount.setUnit(updates.unit);
    }
  }

  /**
   * Updates the attributes of the given RecipeStep with the provided values.
   *
   * @param recipeStep The RecipeStep to be updated.
   * @param updates An object containing the updated values for the RecipeStep's attributes.
   */
  public updateRecipeStep(recipeStep: RecipeStep, updates: RecipeStepUpdate) {
    if (updates.title !== undefined) {
      recipeStep.setTitle(updates.title);
    }

    if (updates.description !== undefined) {
      recipeStep.setDescription(updates.description);
    }

    if (updates.duration !== undefined) {
      recipeStep.setDuration(updates.duration);
    }
  }

  public copyRecipeStep(recipeStep: RecipeStep): RecipeStep {
    const copy = this.createRecipeStep(
      recipeStep.getTitle(),
      recipeStep.getDescription(),
      recipeStep.getDuration(),
    );

    for (const ingredientAmount of recipeStep.getIngredients()) {
      const ingredientCopy = this.createIngredientAmount(
        ingredientAmount.getIngredient(),
        ingredientAmount.getAmount(),
        ingredientAmount.getUnit(),
      );

      this.addIngredientToRecipeStep(copy, ingredientCopy);
    }

    return copy;
  }

  private notifyRecipesChanged() {
    this._recipes.update((recipes) => [...recipes]);
  }

  private notifyProductsChanged() {
    this._products.update((products) => [...products]);
  }
}
