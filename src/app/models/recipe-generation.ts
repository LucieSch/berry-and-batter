import { CakeTier, Ingredient, Recipe, RecipeStep } from '../..';

export interface TierRecipes {
  sponges: Recipe[];
  fillings: Recipe[];
  covers: Recipe[];
  decorations: Recipe[];
}

export type CakeRecipes = Map<CakeTier, TierRecipes>;

export interface Amount {
  amount: number;
  unit: string;
}

export type RecipeIngredients = Map<Ingredient, Amount>;

export interface RecipeGenerationResult {
  ingredients: RecipeIngredients;
  recipeSteps: RecipeStep[];
  recipe: Recipe;
}
