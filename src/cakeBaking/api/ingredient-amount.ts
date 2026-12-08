import { EObject } from '@tripsnek/tmf';
import { TUtils } from '@tripsnek/tmf';
import { EStructuralFeature } from '@tripsnek/tmf';
import { BasicEList } from '@tripsnek/tmf';
import { EClass } from '@tripsnek/tmf';
import { EList } from '@tripsnek/tmf';
import { EEnum } from '@tripsnek/tmf';
import { EDataType } from '@tripsnek/tmf';
import { EObjectImpl } from '@tripsnek/tmf';

import { Product } from './product.js';
import { CakeBakingPackage } from '../cake-baking-package.js';

/**
 * Source-gen API for IngredientAmount.
 */
export interface IngredientAmount extends EObject {
  getAmount(): number;
  setAmount(newAmount: number): void;
  getUnit(): string;
  setUnit(newUnit: string): void;
  getIngredient(): Product;
  setIngredient(newIngredient: Product): void;
}
