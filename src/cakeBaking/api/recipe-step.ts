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
import { CakeBakingPackage } from '../cake-baking-package.js';

/**
 * Source-gen API for RecipeStep.
 */
export interface RecipeStep extends EObject {
  getIngredients(): EList<IngredientAmount>;
  getDescription(): string;
  setDescription(newDescription: string): void;
  getDuration(): number;
  setDuration(newDuration: number): void;
  getTitle(): string;
  setTitle(newTitle: string): void;
}
