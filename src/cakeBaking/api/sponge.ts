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
import { Recipe } from './recipe.js';
import { CakeBakingPackage } from '../cake-baking-package.js';

/**
 * Source-gen API for Sponge.
 */
export interface Sponge extends Product {
  getDiameter(): number;
  setDiameter(newDiameter: number): void;
}
