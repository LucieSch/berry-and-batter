import { computed, Injectable, OnInit, signal } from '@angular/core';
import { CakeBakingFactory } from '../../cakeBaking/cake-baking-factory';
import {
  CakeBakingPackage,
  Cover,
  Decoration,
  Filling,
  IngredientAmount,
  Product,
  Recipe,
  RecipeStep,
  Sponge,
} from '../..';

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

  constructor() {
    // Initialize the bakery with the predefined components
    this.initializeBakery();
  }

  private initializeBakery() {}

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

  public createRecipe(name: string, author: string, estiamtedTime: number, servings: number) {
    const recipe = this.factory.createRecipe();
    recipe.setName(name);
    recipe.setAuthor(author);
    recipe.setEstimatedTime(estiamtedTime);
    recipe.setServing(servings);
    this.addRecipe(recipe);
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
    recipe.getProduces().add(product);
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

  private notifyRecipesChanged() {
    this._recipes.update((recipes) => [...recipes]);
  }

  private notifyProductsChanged() {
    this._products.update((products) => [...products]);
  }
}
