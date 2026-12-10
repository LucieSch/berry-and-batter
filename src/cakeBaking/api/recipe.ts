import { EObject } from '@tripsnek/tmf';
import { TUtils } from '@tripsnek/tmf';
import { EStructuralFeature } from '@tripsnek/tmf';
import { BasicEList } from '@tripsnek/tmf';
import { EClass } from '@tripsnek/tmf';
import { EList } from '@tripsnek/tmf';
import { EEnum } from '@tripsnek/tmf';
import { EDataType } from '@tripsnek/tmf';
import { EObjectImpl } from '@tripsnek/tmf';

import { IngredientAmount } from './ingredient-amount.js';
import { RecipeStep } from './recipe-step.js';
import { Product } from './product.js';
import { CakeBakingPackage } from '../cake-baking-package.js';

/**
 * Source-gen API for Recipe.
 */
export interface Recipe extends EObject {
  getUses(): EList<IngredientAmount>;
  getRecipeSteps(): EList<RecipeStep>;
  getProduces(): EList<Product>;
  getName(): string;
  setName(newName: string): void;
  getAuthor(): string;
  setAuthor(newAuthor: string): void;
  getEstimatedTime(): number;
  setEstimatedTime(newEstimatedTime: number): void;
  getServing(): number;
  setServing(newServing: number): void;
}
