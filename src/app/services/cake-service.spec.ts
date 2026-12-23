import { TestBed } from '@angular/core/testing';
import { CakeBakingFactory } from '../../cakeBaking/cake-baking-factory';
import { CakeBakingPackage } from '../..';
import { BakeryService } from './bakery-service';
import { CakeService } from './cake-service';

describe('CakeService', () => {
  let service: CakeService;
  let bakeryServiceMock: {
    factory: CakeBakingFactory;
    addProduct: ReturnType<typeof vi.fn>;
  };
  const factory = CakeBakingFactory.eINSTANCE;

  beforeEach(() => {
    bakeryServiceMock = {
      factory,
      addProduct: vi.fn(),
    };

    TestBed.configureTestingModule({
      providers: [{ provide: BakeryService, useValue: bakeryServiceMock }],
    });
    service = TestBed.inject(CakeService);
  });

  it('creates a cake and exposes it as the current cake', () => {
    const tier = factory.createCakeTier();

    const cake = service.createCake('Birthday cake', 'A celebration cake', tier);

    expect(cake.getName()).toBe('Birthday cake');
    expect(cake.getDescription()).toBe('A celebration cake');
    expect(cake.getCaketiers().elements()).toEqual([tier]);
    expect(service.cakeView()).toBe(cake);
  });

  it('creates a cake tier with its initial sponge', () => {
    const sponge = factory.createSponge();

    const tier = service.createCakeTier('Top tier', 'Vanilla layer', sponge);

    expect(tier.getName()).toBe('Top tier');
    expect(tier.getDescription()).toBe('Vanilla layer');
    expect(tier.getSponge().elements()).toEqual([sponge]);
  });

  it('recognizes a copied tier product as its source product', () => {
    const sponge = factory.createSponge();
    const tier = service.createCakeTier('Top tier', '', service.copyProduct(sponge));

    expect(service.doesTierContainProduct(tier, sponge)).toBe(true);
  });

  it('removes the matching copy when a source product is deselected', () => {
    const filling = factory.createFilling();
    const tier = factory.createCakeTier();
    service.addProductToTier(tier, filling);

    expect(service.doesTierContainProduct(tier, filling)).toBe(true);

    service.removeProductFromTier(tier, filling);

    expect(tier.getFilling().size()).toBe(0);
    expect(service.doesTierContainProduct(tier, filling)).toBe(false);
  });

  it('adds and removes tiers and does not remove the last tier', () => {
    const firstTier = factory.createCakeTier();
    const secondTier = factory.createCakeTier();
    const cake = service.createCake('Cake', 'Description', firstTier);

    service.addTierToCake(cake, secondTier);
    expect(cake.getCaketiers().elements()).toEqual([firstTier, secondTier]);
    expect(service.cakeRevision()).toBe(1);

    service.removeTierFromCake(cake, secondTier);
    expect(cake.getCaketiers().elements()).toEqual([firstTier]);
    expect(service.cakeRevision()).toBe(2);

    service.removeTierFromCake(cake, firstTier);
    expect(cake.getCaketiers().elements()).toEqual([firstTier]);
    expect(service.cakeRevision()).toBe(2);
  });

  it('adds a copy of a sponge and prevents removing the last sponge', () => {
    const recipe = factory.createRecipe();
    const sponge = factory.createSponge();
    sponge.setName('Chocolate sponge');
    sponge.setDescription('Rich chocolate');
    sponge.setDiameter(24);
    sponge.getProducedBy().add(recipe);
    const tier = factory.createCakeTier();
    tier.getSponge().add(sponge);

    service.addProductToTier(tier, sponge);

    const copiedSponge = tier.getSponge().elements()[1];
    expect(copiedSponge).not.toBe(sponge);
    expect(copiedSponge.getName()).toBe('Chocolate sponge');
    expect(copiedSponge.getDescription()).toBe('Rich chocolate');
    expect(copiedSponge.getDiameter()).toBe(24);
    expect(copiedSponge.getProducedBy().elements()).toEqual([recipe]);
    expect(service.cakeRevision()).toBe(1);

    service.removeProductFromTier(tier, copiedSponge);
    expect(tier.getSponge().elements()).toEqual([sponge]);
    expect(service.cakeRevision()).toBe(2);

    service.removeProductFromTier(tier, sponge);
    expect(tier.getSponge().elements()).toEqual([sponge]);
    expect(service.cakeRevision()).toBe(2);
  });

  it('adds and removes fillings and decorations using independent product copies', () => {
    const tier = factory.createCakeTier();
    const filling = factory.createFilling();
    filling.setName('Raspberry');
    const decoration = factory.createDecoration();
    decoration.setName('Sprinkles');

    service.addProductToTier(tier, filling);
    service.addProductToTier(tier, decoration);

    const copiedFilling = tier.getFilling().elements()[0];
    const copiedDecoration = tier.getDecoration().elements()[0];
    expect(copiedFilling).not.toBe(filling);
    expect(copiedFilling.getName()).toBe('Raspberry');
    expect(copiedDecoration).not.toBe(decoration);
    expect(copiedDecoration.getName()).toBe('Sprinkles');
    expect(service.cakeRevision()).toBe(2);

    service.removeProductFromTier(tier, copiedFilling);
    service.removeProductFromTier(tier, copiedDecoration);
    expect(tier.getFilling().size()).toBe(0);
    expect(tier.getDecoration().size()).toBe(0);
    expect(service.cakeRevision()).toBe(4);
  });

  it('sets and unsets a copied cover', () => {
    const tier = factory.createCakeTier();
    const cover = factory.createCover();
    cover.setName('White chocolate');

    service.addProductToTier(tier, cover);

    expect(tier.getCover()).not.toBe(cover);
    expect(tier.getCover().getName()).toBe('White chocolate');
    expect(service.cakeRevision()).toBe(1);

    service.removeProductFromTier(tier, cover);
    expect(tier.getCover()).toBeUndefined();
    expect(service.cakeRevision()).toBe(2);
  });

  it('updates product attributes and increments the cake revision', () => {
    const cake = factory.createCake();

    service.updateProduct(cake, { name: 'Updated cake', description: 'Updated description' });

    expect(cake.getName()).toBe('Updated cake');
    expect(cake.getDescription()).toBe('Updated description');
    expect(service.cakeRevision()).toBe(1);
  });

  it('copies products with their associated recipes', () => {
    const source = factory.createFilling();
    const recipe = factory.createRecipe();
    source.setName('Lemon curd');
    source.setDescription('Tangy filling');
    source.getProducedBy().add(recipe);

    const copy = service.copyProduct(source);

    expect(copy).not.toBe(source);
    expect(copy.eClass().getClassifierId()).toBe(CakeBakingPackage.FILLING);
    expect(copy.getName()).toBe('Lemon curd');
    expect(copy.getDescription()).toBe('Tangy filling');
    expect(copy.getProducedBy().elements()).toEqual([recipe]);
  });

  it('completes a cake by adding it to the bakery', () => {
    const cake = factory.createCake();

    service.completeCake(cake);

    expect(bakeryServiceMock.addProduct).toHaveBeenCalledOnce();
    expect(bakeryServiceMock.addProduct).toHaveBeenCalledWith(cake);
  });
});
