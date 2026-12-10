import { EObject } from '@tripsnek/tmf';
import { TUtils } from '@tripsnek/tmf';
import { EStructuralFeature } from '@tripsnek/tmf';
import { BasicEList } from '@tripsnek/tmf';
import { EClass } from '@tripsnek/tmf';
import { EList } from '@tripsnek/tmf';
import { EEnum } from '@tripsnek/tmf';
import { EDataType } from '@tripsnek/tmf';
import { EObjectImpl } from '@tripsnek/tmf';

import { Recipe } from './recipe.js';
import { CakeBakingPackage } from '../cake-baking-package.js';

/**
 * Source-gen API for Product.
 */
export interface Product extends EObject {
  getProducedBy(): EList<Recipe>;
  getName(): string;
  setName(newName: string): void;
  getDescription(): string;
  setDescription(newDescription: string): void;
}
