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
import { Sponge } from './sponge.js';
import { Filling } from './filling.js';
import { Cover } from './cover.js';
import { Decoration } from './decoration.js';
import { Recipe } from './recipe.js';
import { CakeBakingPackage } from '../cake-baking-package.js';

/**
 * Source-gen API for CakeTier.
 */
export interface CakeTier extends Product {
  getSponge(): EList<Sponge>;
  getFilling(): EList<Filling>;
  getCover(): Cover;
  setCover(newCover: Cover): void;
  getDecoration(): EList<Decoration>;
}
