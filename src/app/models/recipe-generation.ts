import { CakeTier, Ingredient, Recipe, RecipeStep } from '../..';

export interface TierRecipes {
  sponges: Recipe[];
  fillings: Recipe[];
  covers: Recipe[];
  decorations: Recipe[];
}

export type CakeRecipes = Map<CakeTier, TierRecipes>;

export type RecipeCategory = 'Sponges' | 'Fillings' | 'Covers' | 'Decorations' | 'General';

export interface Amount {
  amount: number;
  unit: string;
  categories: Set<RecipeCategory>;
}

export type RecipeIngredients = Map<Ingredient, Map<string, Amount>>;

export interface RecipeGenerationResult {
  ingredients: RecipeIngredients;
  recipeSteps: RecipeStep[];
  recipeStepCategories: RecipeCategory[];
  recipe: Recipe;
}
