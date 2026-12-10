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

import { CakeBakingPackage } from '../cake-baking-package.js';
import { IngredientAmount } from '../api/ingredient-amount.js';
import { ProductGen } from './product-gen.js';
import { ProductImpl } from '../impl/product-impl.js';


//make sure package is initialized
CakeBakingPackage.eINSTANCE;

/**
 * This file is source-code generated and should never be edited. It implements
 * the core TMF functionality for IngredientAmount.
 */
export abstract class IngredientAmountGen extends EObjectImpl implements IngredientAmount {
  /** feature declarations */
  protected amount!: number;
  protected unit!: string;
  protected ingredient!: Product;



  //======================================================================
  // Getters and Setters


  public getAmount(): number {
    return this.amount;
  }

  public setAmount(newAmount: number): void {
    this.basicSetAmount(newAmount);
  }

  public getUnit(): string {
    return this.unit;
  }

  public setUnit(newUnit: string): void {
    this.basicSetUnit(newUnit);
  }

  public getIngredient(): Product {
    return this.ingredient;
  }

  public setIngredient(newIngredient: Product): void {
    const oldIngredient = this.ingredient;
    if (oldIngredient) oldIngredient.setEContainer(undefined, undefined);
    if (newIngredient) newIngredient.setEContainer(this, CakeBakingPackage.INGREDIENT_AMOUNT__INGREDIENT);
    this.basicSetIngredient(newIngredient);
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
      case CakeBakingPackage.INGREDIENT_AMOUNT__AMOUNT:
        return this.getAmount();
      case CakeBakingPackage.INGREDIENT_AMOUNT__UNIT:
        return this.getUnit();
      case CakeBakingPackage.INGREDIENT_AMOUNT__INGREDIENT:
        return this.getIngredient();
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
      case CakeBakingPackage.INGREDIENT_AMOUNT__AMOUNT:
        this.setAmount(newValue);
        return;
      case CakeBakingPackage.INGREDIENT_AMOUNT__UNIT:
        this.setUnit(newValue);
        return;
      case CakeBakingPackage.INGREDIENT_AMOUNT__INGREDIENT:
        this.setIngredient(newValue);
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
      case CakeBakingPackage.INGREDIENT_AMOUNT__AMOUNT:
        return this.getAmount() != null;
      case CakeBakingPackage.INGREDIENT_AMOUNT__UNIT:
        return this.getUnit() != null;
      case CakeBakingPackage.INGREDIENT_AMOUNT__INGREDIENT:
        return this.getIngredient() != null;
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
      case CakeBakingPackage.INGREDIENT_AMOUNT__AMOUNT:
        this.setAmount(undefined!);
        return;
      case CakeBakingPackage.INGREDIENT_AMOUNT__UNIT:
        this.setUnit(undefined!);
        return;
      case CakeBakingPackage.INGREDIENT_AMOUNT__INGREDIENT:
        this.setIngredient(undefined!);
        return;
    }
    return super.eUnset(featureID);
  }

  //======================================================================
  // Basic setters (allow EOpposite enforcement without triggering infinite cycles)


  public basicSetAmount(newAmount: number): void {
    this.amount = newAmount;
  }

  public basicSetUnit(newUnit: string): void {
    this.unit = newUnit;
  }

  public basicSetIngredient(newIngredient: Product): void {
    this.ingredient = newIngredient;
  }

  //======================================================================
  // Inverse Adders (if needed)


  //======================================================================
  // Inverse Removers (if needed)

  //======================================================================
  // eClass()

  public override eClass(): EClass {
    return CakeBakingPackage.Literals.INGREDIENT_AMOUNT;
  }
}