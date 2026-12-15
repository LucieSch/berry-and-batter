import { IngredientDefinition } from './product-interface';

export interface IngredientAmountDefinition {
  amount: number;
  unit: string;
  ingredient: IngredientDefinition;
}

export interface RecipeStepDefinition {
  description: string;
  duration: number;
  title: string;
  ingredients: IngredientAmountDefinition[];
}

export interface RecipeDefinition {
  id: string;
  name: string;
  author: string;
  estimatedTime: number;
  servings: number;
  recipeSteps: RecipeStepDefinition[];
}
