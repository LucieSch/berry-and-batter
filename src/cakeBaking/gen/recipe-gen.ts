import { EObject } from '@tripsnek/tmf';
import { TUtils } from '@tripsnek/tmf';
import { EStructuralFeature } from '@tripsnek/tmf';
import { BasicEList } from '@tripsnek/tmf';
import { EClass } from '@tripsnek/tmf';
import { EList } from '@tripsnek/tmf';
import { EEnum } from '@tripsnek/tmf';
import { EDataType } from '@tripsnek/tmf';
import { EObjectImpl } from '@tripsnek/tmf';
import { IngredientAmount } from '../api/ingredient-amount.js';
import { RecipeStep } from '../api/recipe-step.js';
import { Product } from '../api/product.js';

import { CakeBakingPackage } from '../cake-baking-package.js';
import { Recipe } from '../api/recipe.js';
import { IngredientAmountGen } from './ingredient-amount-gen.js';
import { IngredientAmountImpl } from '../impl/ingredient-amount-impl.js';
import { RecipeStepGen } from './recipe-step-gen.js';
import { RecipeStepImpl } from '../impl/recipe-step-impl.js';
import { ProductGen } from './product-gen.js';
import { ProductImpl } from '../impl/product-impl.js';


//make sure package is initialized
CakeBakingPackage.eINSTANCE;

/**
 * This file is source-code generated and should never be edited. It implements
 * the core TMF functionality for Recipe.
 */
export abstract class RecipeGen extends EObjectImpl implements Recipe {
  /** feature declarations */
  protected uses: EList<IngredientAmount> = new BasicEList<IngredientAmount>(
    undefined,
    this,
    CakeBakingPackage.RECIPE__USES,
    undefined
  );
  protected recipeSteps: EList<RecipeStep> = new BasicEList<RecipeStep>(
    undefined,
    this,
    CakeBakingPackage.RECIPE__RECIPE_STEPS,
    undefined
  );
  protected produces: EList<Product> = new BasicEList<Product>(
    undefined,
    this,
    CakeBakingPackage.RECIPE__PRODUCES,
    CakeBakingPackage.PRODUCT__PRODUCED_BY
  );
  protected name!: string;
  protected author!: string;
  protected estimatedTime!: number;
  protected serving!: number;



  //======================================================================
  // Getters and Setters


  public getUses(): EList<IngredientAmount> {
    return this.uses;
  }

  public getRecipeSteps(): EList<RecipeStep> {
    return this.recipeSteps;
  }

  public getProduces(): EList<Product> {
    return this.produces;
  }

  public getName(): string {
    return this.name;
  }

  public setName(newName: string): void {
    this.basicSetName(newName);
  }

  public getAuthor(): string {
    return this.author;
  }

  public setAuthor(newAuthor: string): void {
    this.basicSetAuthor(newAuthor);
  }

  public getEstimatedTime(): number {
    return this.estimatedTime;
  }

  public setEstimatedTime(newEstimatedTime: number): void {
    this.basicSetEstimatedTime(newEstimatedTime);
  }

  public getServing(): number {
    return this.serving;
  }

  public setServing(newServing: number): void {
    this.basicSetServing(newServing);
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
      case CakeBakingPackage.RECIPE__USES:
        return this.getUses();
      case CakeBakingPackage.RECIPE__RECIPE_STEPS:
        return this.getRecipeSteps();
      case CakeBakingPackage.RECIPE__PRODUCES:
        return this.getProduces();
      case CakeBakingPackage.RECIPE__NAME:
        return this.getName();
      case CakeBakingPackage.RECIPE__AUTHOR:
        return this.getAuthor();
      case CakeBakingPackage.RECIPE__ESTIMATED_TIME:
        return this.getEstimatedTime();
      case CakeBakingPackage.RECIPE__SERVING:
        return this.getServing();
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
      case CakeBakingPackage.RECIPE__USES:
        this.getUses().clear();
        this.getUses().addAll(newValue);
        return;
      case CakeBakingPackage.RECIPE__RECIPE_STEPS:
        this.getRecipeSteps().clear();
        this.getRecipeSteps().addAll(newValue);
        return;
      case CakeBakingPackage.RECIPE__PRODUCES:
        this.getProduces().clear();
        this.getProduces().addAll(newValue);
        return;
      case CakeBakingPackage.RECIPE__NAME:
        this.setName(newValue);
        return;
      case CakeBakingPackage.RECIPE__AUTHOR:
        this.setAuthor(newValue);
        return;
      case CakeBakingPackage.RECIPE__ESTIMATED_TIME:
        this.setEstimatedTime(newValue);
        return;
      case CakeBakingPackage.RECIPE__SERVING:
        this.setServing(newValue);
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
      case CakeBakingPackage.RECIPE__USES:
        return !this.getUses().isEmpty();
      case CakeBakingPackage.RECIPE__RECIPE_STEPS:
        return !this.getRecipeSteps().isEmpty();
      case CakeBakingPackage.RECIPE__PRODUCES:
        return !this.getProduces().isEmpty();
      case CakeBakingPackage.RECIPE__NAME:
        return this.getName() != null;
      case CakeBakingPackage.RECIPE__AUTHOR:
        return this.getAuthor() != null;
      case CakeBakingPackage.RECIPE__ESTIMATED_TIME:
        return this.getEstimatedTime() != null;
      case CakeBakingPackage.RECIPE__SERVING:
        return this.getServing() != null;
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
      case CakeBakingPackage.RECIPE__USES:
        this.getUses().clear();
        return;
      case CakeBakingPackage.RECIPE__RECIPE_STEPS:
        this.getRecipeSteps().clear();
        return;
      case CakeBakingPackage.RECIPE__PRODUCES:
        this.getProduces().clear();
        return;
      case CakeBakingPackage.RECIPE__NAME:
        this.setName(undefined!);
        return;
      case CakeBakingPackage.RECIPE__AUTHOR:
        this.setAuthor(undefined!);
        return;
      case CakeBakingPackage.RECIPE__ESTIMATED_TIME:
        this.setEstimatedTime(undefined!);
        return;
      case CakeBakingPackage.RECIPE__SERVING:
        this.setServing(undefined!);
        return;
    }
    return super.eUnset(featureID);
  }

  //======================================================================
  // Basic setters (allow EOpposite enforcement without triggering infinite cycles)


  public basicSetName(newName: string): void {
    this.name = newName;
  }

  public basicSetAuthor(newAuthor: string): void {
    this.author = newAuthor;
  }

  public basicSetEstimatedTime(newEstimatedTime: number): void {
    this.estimatedTime = newEstimatedTime;
  }

  public basicSetServing(newServing: number): void {
    this.serving = newServing;
  }

  //======================================================================
  // Inverse Adders (if needed)
  public override eInverseAdd(otherEnd: EObject, featureID: number): void {
    switch (featureID) {
      case CakeBakingPackage.RECIPE__PRODUCES:
        return (<EList<EObject>>this.getProduces()).basicAdd(otherEnd);
    }
    return super.eInverseAdd(otherEnd, featureID);
  }


  //======================================================================
  // Inverse Removers (if needed)
  public override eInverseRemove(otherEnd: EObject, featureID: number): void {
    switch (featureID) {
      case CakeBakingPackage.RECIPE__PRODUCES:
        return (<EList<EObject>>this.getProduces()).basicRemove(otherEnd);
    }
    return super.eInverseRemove(otherEnd, featureID);
  }

  //======================================================================
  // eClass()

  public override eClass(): EClass {
    return CakeBakingPackage.Literals.RECIPE;
  }
}