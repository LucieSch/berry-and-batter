import { computed, inject, Injectable, signal } from '@angular/core';
import { BakeryService, ProductUpdate } from './bakery-service';
import {
  Cake,
  CakeBakingPackage,
  CakeTier,
  Cover,
  Decoration,
  Filling,
  Product,
  Sponge,
} from '../..';

@Injectable({
  providedIn: 'root',
})
export class CakeService {
  private readonly _bakeryService = inject(BakeryService);
  private readonly _factory = this._bakeryService.factory;

  /**
   * The cake that's currently being built.
   */
  private readonly _currentCake = signal<Cake | null>(null);

  /**
   * An internal signal that increments whenever the current cake is modified.
   */
  private readonly _cakeRevision = signal(0);

  /**
   * A signal that exposes the revision number of the current cake.
   */
  readonly cakeRevision = this._cakeRevision.asReadonly();

  /**
   * A computed signal that returns the current cake being built. It will be updated whenever the cake is modified.
   */
  readonly cakeView = computed(() => {
    this._cakeRevision();
    return this._currentCake();
  });

  public createCake(name: string, description: string, tier: CakeTier) {
    const cake = this._factory.createCake();
    cake.setName(name);
    cake.setDescription(description);
    cake.getCaketiers().add(tier);
    this._currentCake.set(cake);
    return cake;
  }

  public createCakeTier(name: string, description: string, sponge: Sponge) {
    const cakeTier = this._factory.createCakeTier();
    cakeTier.setName(name);
    cakeTier.setDescription(description);
    cakeTier.getSponge().add(sponge);
    return cakeTier;
  }

  public addTierToCake(cake: Cake, tier: CakeTier) {
    cake.getCaketiers().add(tier);
    this.notifyCakeChanged();
  }

  public removeTierFromCake(cake: Cake, tier: CakeTier) {
    if (cake.getCaketiers().size() <= 1) return;

    cake.getCaketiers().remove(tier);
    this.notifyCakeChanged();
  }

  public addSpongeToTier(tier: CakeTier, sponge: Sponge) {
    tier.getSponge().add(this.copyProduct(sponge));
    this.notifyCakeChanged();
  }

  public removeSpongeFromTier(tier: CakeTier, sponge: Sponge) {
    if (tier.getSponge().size() <= 1) return;

    tier.getSponge().remove(sponge);
    this.notifyCakeChanged();
  }

  public addFillingToTier(tier: CakeTier, filling: Filling) {
    tier.getFilling().add(this.copyProduct(filling));
    this.notifyCakeChanged();
  }

  public removeFillingFromTier(tier: CakeTier, filling: Filling) {
    tier.getFilling().remove(filling);
    this.notifyCakeChanged();
  }

  public addCoverToTier(tier: CakeTier, cover: Cover) {
    tier.setCover(this.copyProduct(cover));
    this.notifyCakeChanged();
  }

  public removeCoverFromTier(tier: CakeTier) {
    tier.eUnset(CakeBakingPackage.CAKE_TIER__COVER);
    this.notifyCakeChanged();
  }

  public addDecorationToTier(tier: CakeTier, decoration: Decoration) {
    tier.getDecoration().add(this.copyProduct(decoration));
    this.notifyCakeChanged();
  }

  public removeDecorationFromTier(tier: CakeTier, decoration: Decoration) {
    tier.getDecoration().remove(decoration);
    this.notifyCakeChanged();
  }

  /**
   * Updates the attributes of the given cake or tier with the provided values.
   *
   * @param product The cake or tier to be updated.
   * @param updates An object containing the updated values for the cake's or tier's attributes.
   */
  public updateProduct(product: Product, updates: ProductUpdate) {
    if (updates.name !== undefined) {
      product.setName(updates.name);
    }

    if (updates.description !== undefined) {
      product.setDescription(updates.description);
    }

    this.notifyCakeChanged();
  }

  /**
   * Save the completed cake to the bakery's product list.
   */
  public completeCake(cake: Cake) {
    this._bakeryService.addProduct(cake);
  }

  /**
   * Creates a copy of the given product by instantiating a new object
   * of the same EClass and copying its attributes and associated recipes.
   *
   * This ensures that the copied product can be contained in a CakeTier
   * without moving the original product form the Bakery.
   *
   * @param source The product to be copied.
   * @returns A new product instance with the same attribute values and recipe references.
   */
  public copyProduct<T extends Product>(source: T): T {
    // Create a new object of the same EClass
    const copy = this._factory.create(source.eClass()) as T;

    // Copy attributes inherited from Product
    copy.setName(source.getName());
    copy.setDescription(source.getDescription());

    // Preserve the associated recipes
    copy.getProducedBy().addAll(source.getProducedBy());

    // Copy attributes specific to the subtype
    if (source.eClass().getClassifierId() === CakeBakingPackage.SPONGE) {
      (copy as unknown as Sponge).setDiameter((source as unknown as Sponge).getDiameter());
    }
    return copy;
  }

  private notifyCakeChanged() {
    this._cakeRevision.update((rev) => rev + 1);
  }
}
