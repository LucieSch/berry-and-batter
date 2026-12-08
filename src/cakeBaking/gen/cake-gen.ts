import { EObject } from '@tripsnek/tmf';
import { TUtils } from '@tripsnek/tmf';
import { EStructuralFeature } from '@tripsnek/tmf';
import { BasicEList } from '@tripsnek/tmf';
import { EClass } from '@tripsnek/tmf';
import { EList } from '@tripsnek/tmf';
import { EEnum } from '@tripsnek/tmf';
import { EDataType } from '@tripsnek/tmf';
import { EObjectImpl } from '@tripsnek/tmf';
import { Product } from '../api/product.js';
import { CakeTier } from '../api/cake-tier.js';
import { Recipe } from '../api/recipe.js';

import { CakeBakingPackage } from '../cake-baking-package.js';
import { Cake } from '../api/cake.js';
import { ProductGen } from './product-gen.js';
import { ProductImpl } from '../impl/product-impl.js';
import { CakeTierGen } from './cake-tier-gen.js';
import { CakeTierImpl } from '../impl/cake-tier-impl.js';
import { RecipeGen } from './recipe-gen.js';
import { RecipeImpl } from '../impl/recipe-impl.js';


//make sure package is initialized
CakeBakingPackage.eINSTANCE;

/**
 * This file is source-code generated and should never be edited. It implements
 * the core TMF functionality for Cake.
 */
export abstract class CakeGen  extends ProductImpl implements Cake {
  /** feature declarations */
  protected caketiers: EList<CakeTier> = new BasicEList<CakeTier>(
    undefined,
    this,
    CakeBakingPackage.CAKE__CAKETIERS,
    undefined
  );



  //======================================================================
  // Getters and Setters


  public getCaketiers(): EList<CakeTier> {
    return this.caketiers;
  }

  //======================================================================
  // API Operations

  //======================================================================
  // Standard EObject behavior

  /**
   * eGet() - provides reflective access to all features.
   */
  public override eGet(feature: number | EStructuralFeature): any {
    const featureID: number =
      typeof feature === 'number'
        ? feature
        : (<EStructuralFeature>feature).getFeatureID();
    switch (featureID) {
      case CakeBakingPackage.CAKE__CAKETIERS:
        return this.getCaketiers();
    }
    return super.eGet(featureID);
  }


  /**
   * eSet() - provides ability to reflectively set all features.
   */
  public override eSet(feature: number | EStructuralFeature, newValue: any): void {
    const featureID: number =
      typeof feature === 'number'
        ? feature
        : (<EStructuralFeature>feature).getFeatureID();
    switch (featureID) {
      case CakeBakingPackage.CAKE__CAKETIERS:
        this.getCaketiers().clear();
        this.getCaketiers().addAll(newValue);
        return;
    }
    return super.eSet(featureID, newValue);
  }


  /**
   * eIsSet() - provides ability to reflectively check if any feature is set.
   */
  public override eIsSet(feature: number | EStructuralFeature): boolean {
    const featureID: number =
      typeof feature === 'number'
        ? feature
        : (<EStructuralFeature>feature).getFeatureID();
    switch (featureID) {
      case CakeBakingPackage.CAKE__CAKETIERS:
        return !this.getCaketiers().isEmpty();
    }
    return super.eIsSet(featureID);
  }


  /**
   * eUnset() - provides ability to reflectively unset any feature.
   */
  public override eUnset(feature: number | EStructuralFeature): void {
    const featureID: number =
      typeof feature === 'number'
        ? feature
        : (<EStructuralFeature>feature).getFeatureID();
    switch (featureID) {
      case CakeBakingPackage.CAKE__CAKETIERS:
        this.getCaketiers().clear();
        return;
    }
    return super.eUnset(featureID);
  }

  //======================================================================
  // Basic setters (allow EOpposite enforcement without triggering infinite cycles)


  //======================================================================
  // Inverse Adders (if needed)


  //======================================================================
  // Inverse Removers (if needed)

  //======================================================================
  // eClass()

  public override eClass(): EClass {
    return CakeBakingPackage.Literals.CAKE;
  }
}