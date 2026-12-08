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

import { CakeBakingPackage } from '../cake-baking-package.js';
import { Product } from '../api/product.js';
import { RecipeGen } from './recipe-gen.js';
import { RecipeImpl } from '../impl/recipe-impl.js';


//make sure package is initialized
CakeBakingPackage.eINSTANCE;

/**
 * This file is source-code generated and should never be edited. It implements
 * the core TMF functionality for Product.
 */
export abstract class ProductGen extends EObjectImpl implements Product {
  /** feature declarations */
  protected producedBy: EList<Recipe> = new BasicEList<Recipe>(
    undefined,
    this,
    CakeBakingPackage.PRODUCT__PRODUCED_BY,
    CakeBakingPackage.RECIPE__PRODUCES
  );
  protected name!: string;
  protected description!: string;



  //======================================================================
  // Getters and Setters


  public getProducedBy(): EList<Recipe> {
    return this.producedBy;
  }

  public getName(): string {
    return this.name;
  }

  public setName(newName: string): void {
    this.basicSetName(newName);
  }

  public getDescription(): string {
    return this.description;
  }

  public setDescription(newDescription: string): void {
    this.basicSetDescription(newDescription);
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
      case CakeBakingPackage.PRODUCT__PRODUCED_BY:
        return this.getProducedBy();
      case CakeBakingPackage.PRODUCT__NAME:
        return this.getName();
      case CakeBakingPackage.PRODUCT__DESCRIPTION:
        return this.getDescription();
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
      case CakeBakingPackage.PRODUCT__PRODUCED_BY:
        this.getProducedBy().clear();
        this.getProducedBy().addAll(newValue);
        return;
      case CakeBakingPackage.PRODUCT__NAME:
        this.setName(newValue);
        return;
      case CakeBakingPackage.PRODUCT__DESCRIPTION:
        this.setDescription(newValue);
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
      case CakeBakingPackage.PRODUCT__PRODUCED_BY:
        return !this.getProducedBy().isEmpty();
      case CakeBakingPackage.PRODUCT__NAME:
        return this.getName() != null;
      case CakeBakingPackage.PRODUCT__DESCRIPTION:
        return this.getDescription() != null;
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
      case CakeBakingPackage.PRODUCT__PRODUCED_BY:
        this.getProducedBy().clear();
        return;
      case CakeBakingPackage.PRODUCT__NAME:
        this.setName(undefined!);
        return;
      case CakeBakingPackage.PRODUCT__DESCRIPTION:
        this.setDescription(undefined!);
        return;
    }
    return super.eUnset(featureID);
  }

  //======================================================================
  // Basic setters (allow EOpposite enforcement without triggering infinite cycles)


  public basicSetName(newName: string): void {
    this.name = newName;
  }

  public basicSetDescription(newDescription: string): void {
    this.description = newDescription;
  }

  //======================================================================
  // Inverse Adders (if needed)
  public override eInverseAdd(otherEnd: EObject, featureID: number): void {
    switch (featureID) {
      case CakeBakingPackage.PRODUCT__PRODUCED_BY:
        return (<EList<EObject>>this.getProducedBy()).basicAdd(otherEnd);
    }
    return super.eInverseAdd(otherEnd, featureID);
  }


  //======================================================================
  // Inverse Removers (if needed)
  public override eInverseRemove(otherEnd: EObject, featureID: number): void {
    switch (featureID) {
      case CakeBakingPackage.PRODUCT__PRODUCED_BY:
        return (<EList<EObject>>this.getProducedBy()).basicRemove(otherEnd);
    }
    return super.eInverseRemove(otherEnd, featureID);
  }

  //======================================================================
  // eClass()

  public override eClass(): EClass {
    return CakeBakingPackage.Literals.PRODUCT;
  }
}