import { EObject } from '@tripsnek/tmf';
import { TUtils } from '@tripsnek/tmf';
import { EStructuralFeature } from '@tripsnek/tmf';
import { BasicEList } from '@tripsnek/tmf';
import { EClass } from '@tripsnek/tmf';
import { EList } from '@tripsnek/tmf';
import { EEnum } from '@tripsnek/tmf';
import { EDataType } from '@tripsnek/tmf';
import { EObjectImpl } from '@tripsnek/tmf';
import { Recipe } from '../api/recipe.js';
import { Product } from '../api/product.js';

import { CakeBakingPackage } from '../cake-baking-package.js';
import { Bakery } from '../api/bakery.js';
import { RecipeGen } from './recipe-gen.js';
import { RecipeImpl } from '../impl/recipe-impl.js';
import { ProductGen } from './product-gen.js';
import { ProductImpl } from '../impl/product-impl.js';


//make sure package is initialized
CakeBakingPackage.eINSTANCE;

/**
 * This file is source-code generated and should never be edited. It implements
 * the core TMF functionality for Bakery.
 */
export abstract class BakeryGen extends EObjectImpl implements Bakery {
  /** feature declarations */
  protected recipe: EList<Recipe> = new BasicEList<Recipe>(
    undefined,
    this,
    CakeBakingPackage.BAKERY__RECIPE,
    undefined
  );
  protected product: EList<Product> = new BasicEList<Product>(
    undefined,
    this,
    CakeBakingPackage.BAKERY__PRODUCT,
    undefined
  );



  //======================================================================
  // Getters and Setters


  public getRecipe(): EList<Recipe> {
    return this.recipe;
  }

  public getProduct(): EList<Product> {
    return this.product;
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
      case CakeBakingPackage.BAKERY__RECIPE:
        return this.getRecipe();
      case CakeBakingPackage.BAKERY__PRODUCT:
        return this.getProduct();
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
      case CakeBakingPackage.BAKERY__RECIPE:
        this.getRecipe().clear();
        this.getRecipe().addAll(newValue);
        return;
      case CakeBakingPackage.BAKERY__PRODUCT:
        this.getProduct().clear();
        this.getProduct().addAll(newValue);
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
      case CakeBakingPackage.BAKERY__RECIPE:
        return !this.getRecipe().isEmpty();
      case CakeBakingPackage.BAKERY__PRODUCT:
        return !this.getProduct().isEmpty();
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
      case CakeBakingPackage.BAKERY__RECIPE:
        this.getRecipe().clear();
        return;
      case CakeBakingPackage.BAKERY__PRODUCT:
        this.getProduct().clear();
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
    return CakeBakingPackage.Literals.BAKERY;
  }
}