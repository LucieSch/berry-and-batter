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
import { Sponge } from '../api/sponge.js';
import { Filling } from '../api/filling.js';
import { Cover } from '../api/cover.js';
import { Decoration } from '../api/decoration.js';
import { Recipe } from '../api/recipe.js';

import { CakeBakingPackage } from '../cake-baking-package.js';
import { CakeTier } from '../api/cake-tier.js';
import { ProductGen } from './product-gen.js';
import { ProductImpl } from '../impl/product-impl.js';
import { SpongeGen } from './sponge-gen.js';
import { SpongeImpl } from '../impl/sponge-impl.js';
import { FillingGen } from './filling-gen.js';
import { FillingImpl } from '../impl/filling-impl.js';
import { CoverGen } from './cover-gen.js';
import { CoverImpl } from '../impl/cover-impl.js';
import { DecorationGen } from './decoration-gen.js';
import { DecorationImpl } from '../impl/decoration-impl.js';
import { RecipeGen } from './recipe-gen.js';
import { RecipeImpl } from '../impl/recipe-impl.js';


//make sure package is initialized
CakeBakingPackage.eINSTANCE;

/**
 * This file is source-code generated and should never be edited. It implements
 * the core TMF functionality for CakeTier.
 */
export abstract class CakeTierGen  extends ProductImpl implements CakeTier {
  /** feature declarations */
  protected sponge: EList<Sponge> = new BasicEList<Sponge>(
    undefined,
    this,
    CakeBakingPackage.CAKE_TIER__SPONGE,
    undefined
  );
  protected filling: EList<Filling> = new BasicEList<Filling>(
    undefined,
    this,
    CakeBakingPackage.CAKE_TIER__FILLING,
    undefined
  );
  protected cover!: Cover;
  protected decoration: EList<Decoration> = new BasicEList<Decoration>(
    undefined,
    this,
    CakeBakingPackage.CAKE_TIER__DECORATION,
    undefined
  );



  //======================================================================
  // Getters and Setters


  public getSponge(): EList<Sponge> {
    return this.sponge;
  }

  public getFilling(): EList<Filling> {
    return this.filling;
  }

  public getCover(): Cover {
    return this.cover;
  }

  public setCover(newCover: Cover): void {
    const oldCover = this.cover;
    if (oldCover) oldCover.setEContainer(undefined, undefined);
    if (newCover) newCover.setEContainer(this, CakeBakingPackage.CAKE_TIER__COVER);
    this.basicSetCover(newCover);
  }

  public getDecoration(): EList<Decoration> {
    return this.decoration;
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
      case CakeBakingPackage.CAKE_TIER__SPONGE:
        return this.getSponge();
      case CakeBakingPackage.CAKE_TIER__FILLING:
        return this.getFilling();
      case CakeBakingPackage.CAKE_TIER__COVER:
        return this.getCover();
      case CakeBakingPackage.CAKE_TIER__DECORATION:
        return this.getDecoration();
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
      case CakeBakingPackage.CAKE_TIER__SPONGE:
        this.getSponge().clear();
        this.getSponge().addAll(newValue);
        return;
      case CakeBakingPackage.CAKE_TIER__FILLING:
        this.getFilling().clear();
        this.getFilling().addAll(newValue);
        return;
      case CakeBakingPackage.CAKE_TIER__COVER:
        this.setCover(newValue);
        return;
      case CakeBakingPackage.CAKE_TIER__DECORATION:
        this.getDecoration().clear();
        this.getDecoration().addAll(newValue);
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
      case CakeBakingPackage.CAKE_TIER__SPONGE:
        return !this.getSponge().isEmpty();
      case CakeBakingPackage.CAKE_TIER__FILLING:
        return !this.getFilling().isEmpty();
      case CakeBakingPackage.CAKE_TIER__COVER:
        return this.getCover() != null;
      case CakeBakingPackage.CAKE_TIER__DECORATION:
        return !this.getDecoration().isEmpty();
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
      case CakeBakingPackage.CAKE_TIER__SPONGE:
        this.getSponge().clear();
        return;
      case CakeBakingPackage.CAKE_TIER__FILLING:
        this.getFilling().clear();
        return;
      case CakeBakingPackage.CAKE_TIER__COVER:
        this.setCover(undefined!);
        return;
      case CakeBakingPackage.CAKE_TIER__DECORATION:
        this.getDecoration().clear();
        return;
    }
    return super.eUnset(featureID);
  }

  //======================================================================
  // Basic setters (allow EOpposite enforcement without triggering infinite cycles)


  public basicSetCover(newCover: Cover): void {
    this.cover = newCover;
  }

  //======================================================================
  // Inverse Adders (if needed)


  //======================================================================
  // Inverse Removers (if needed)

  //======================================================================
  // eClass()

  public override eClass(): EClass {
    return CakeBakingPackage.Literals.CAKE_TIER;
  }
}