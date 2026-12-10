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

import { CakeBakingPackage } from '../cake-baking-package.js';
import { RecipeStep } from '../api/recipe-step.js';
import { IngredientAmountGen } from './ingredient-amount-gen.js';
import { IngredientAmountImpl } from '../impl/ingredient-amount-impl.js';


//make sure package is initialized
CakeBakingPackage.eINSTANCE;

/**
 * This file is source-code generated and should never be edited. It implements
 * the core TMF functionality for RecipeStep.
 */
export abstract class RecipeStepGen extends EObjectImpl implements RecipeStep {
  /** feature declarations */
  protected ingredients: EList<IngredientAmount> = new BasicEList<IngredientAmount>(
    undefined,
    this,
    CakeBakingPackage.RECIPE_STEP__INGREDIENTS,
    undefined
  );
  protected description!: string;
  protected duration!: number;
  protected title!: string;



  //======================================================================
  // Getters and Setters


  public getIngredients(): EList<IngredientAmount> {
    return this.ingredients;
  }

  public getDescription(): string {
    return this.description;
  }

  public setDescription(newDescription: string): void {
    this.basicSetDescription(newDescription);
  }

  public getDuration(): number {
    return this.duration;
  }

  public setDuration(newDuration: number): void {
    this.basicSetDuration(newDuration);
  }

  public getTitle(): string {
    return this.title;
  }

  public setTitle(newTitle: string): void {
    this.basicSetTitle(newTitle);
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
      case CakeBakingPackage.RECIPE_STEP__INGREDIENTS:
        return this.getIngredients();
      case CakeBakingPackage.RECIPE_STEP__DESCRIPTION:
        return this.getDescription();
      case CakeBakingPackage.RECIPE_STEP__DURATION:
        return this.getDuration();
      case CakeBakingPackage.RECIPE_STEP__TITLE:
        return this.getTitle();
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
      case CakeBakingPackage.RECIPE_STEP__INGREDIENTS:
        this.getIngredients().clear();
        this.getIngredients().addAll(newValue);
        return;
      case CakeBakingPackage.RECIPE_STEP__DESCRIPTION:
        this.setDescription(newValue);
        return;
      case CakeBakingPackage.RECIPE_STEP__DURATION:
        this.setDuration(newValue);
        return;
      case CakeBakingPackage.RECIPE_STEP__TITLE:
        this.setTitle(newValue);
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
      case CakeBakingPackage.RECIPE_STEP__INGREDIENTS:
        return !this.getIngredients().isEmpty();
      case CakeBakingPackage.RECIPE_STEP__DESCRIPTION:
        return this.getDescription() != null;
      case CakeBakingPackage.RECIPE_STEP__DURATION:
        return this.getDuration() != null;
      case CakeBakingPackage.RECIPE_STEP__TITLE:
        return this.getTitle() != null;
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
      case CakeBakingPackage.RECIPE_STEP__INGREDIENTS:
        this.getIngredients().clear();
        return;
      case CakeBakingPackage.RECIPE_STEP__DESCRIPTION:
        this.setDescription(undefined!);
        return;
      case CakeBakingPackage.RECIPE_STEP__DURATION:
        this.setDuration(undefined!);
        return;
      case CakeBakingPackage.RECIPE_STEP__TITLE:
        this.setTitle(undefined!);
        return;
    }
    return super.eUnset(featureID);
  }

  //======================================================================
  // Basic setters (allow EOpposite enforcement without triggering infinite cycles)


  public basicSetDescription(newDescription: string): void {
    this.description = newDescription;
  }

  public basicSetDuration(newDuration: number): void {
    this.duration = newDuration;
  }

  public basicSetTitle(newTitle: string): void {
    this.title = newTitle;
  }

  //======================================================================
  // Inverse Adders (if needed)


  //======================================================================
  // Inverse Removers (if needed)

  //======================================================================
  // eClass()

  public override eClass(): EClass {
    return CakeBakingPackage.Literals.RECIPE_STEP;
  }
}