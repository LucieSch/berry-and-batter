import { TestBed } from '@angular/core/testing';
import { CakeBakingFactory } from '../..';
import { CakeRenderingService } from './cake-rendering-service';

describe('CakeRenderingService', () => {
  let service: CakeRenderingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CakeRenderingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('renders each sponge side from its top ellipse midpoint, then draws its top ellipse', () => {
    const factory = CakeBakingFactory.eINSTANCE;
    const cake = factory.createCake();
    const tier = factory.createCakeTier();
    tier.getSponge().add(factory.createSponge());
    cake.getCaketiers().add(tier);

    const elements = service.buildScene(cake).elements;

    expect(elements.map(({ type }) => type)).toEqual([
      'sponge-side',
      'sponge-side',
      'sponge-top',
    ]);
    expect(elements[0].y).toBe(elements[2].y + elements[2].height / 2);
    expect(elements[1].y).toBeLessThan(elements[0].y + elements[0].height);
    expect(elements[1].assetUrl).toBe('assets/svg/structure/sponge-side-bottom.svg');
    expect(elements[0].assetUrl).toBe('assets/svg/structure/sponge-side.svg');
    expect(elements[2].assetUrl).toBe('assets/svg/structure/sponge-top.svg');

    const twoSpongeTier = factory.createCakeTier();
    twoSpongeTier.getSponge().add(factory.createSponge());
    twoSpongeTier.getSponge().add(factory.createSponge());
    cake.getCaketiers().clear();
    cake.getCaketiers().add(twoSpongeTier);
    const twoSpongeElements = service.buildScene(cake).elements;

    expect(twoSpongeElements[4].x).toBe(twoSpongeElements[2].x);
    expect(twoSpongeElements[4].y).toBe(twoSpongeElements[2].y);
    expect(twoSpongeElements[4].width).toBe(twoSpongeElements[2].width);
    expect(twoSpongeElements[4].height).toBe(twoSpongeElements[2].height);
  });

  it('renders a filling above its sponge when no sponge is stacked above it', () => {
    const factory = CakeBakingFactory.eINSTANCE;
    const cake = factory.createCake();
    const tier = factory.createCakeTier();
    tier.getSponge().add(factory.createSponge());
    tier.getSponge().add(factory.createSponge());
    tier.getFilling().add(factory.createFilling());
    tier.getFilling().add(factory.createFilling());
    cake.getCaketiers().add(tier);

    const twoSpongeElements = service.buildScene(cake).elements;
    const twoSpongeFillings = twoSpongeElements
      .map((element, index) => (element.type === 'filling' ? index : -1))
      .filter((index) => index >= 0);

    expect(twoSpongeElements[twoSpongeFillings[1] - 1].type).toBe('sponge-top');
    expect(twoSpongeElements[twoSpongeFillings[1]].y).toBe(twoSpongeElements[6].y);

    tier.getSponge().add(factory.createSponge());
    const threeSpongeElements = service.buildScene(cake).elements;
    const threeSpongeFillings = threeSpongeElements
      .map((element, index) => (element.type === 'filling' ? index : -1))
      .filter((index) => index >= 0);

    expect(threeSpongeElements[threeSpongeFillings[1] - 1].type).toBe('sponge-top');
    expect(threeSpongeElements[threeSpongeFillings[1] + 1].type).toBe('sponge-side');
    expect(threeSpongeElements[threeSpongeFillings[1]].y).toBe(threeSpongeElements[6].y);
  });

  it('fits the cover side to all sponges and places the cover top over the top sponge', () => {
    const factory = CakeBakingFactory.eINSTANCE;
    const cake = factory.createCake();
    const tier = factory.createCakeTier();
    tier.getSponge().add(factory.createSponge());
    tier.getSponge().add(factory.createSponge());
    tier.getFilling().add(factory.createFilling());
    tier.setCover(factory.createCover());
    cake.getCaketiers().add(tier);

    const elements = service.buildScene(cake).elements;
    const topSpongeTop = elements[6];
    const filling = elements[3];
    const coverSide = elements[7];
    const coverSideBottom = elements[8];
    const coverTop = elements[9];

    expect(elements.slice(0, 7).map(({ type }) => type)).toEqual([
      'sponge-side',
      'sponge-side',
      'sponge-top',
      'filling',
      'sponge-side',
      'sponge-side',
      'sponge-top',
    ]);
    expect(filling.y).toBe(elements[2].y);
    expect(filling.height).toBe(elements[2].height);
    expect(coverSide.type).toBe('cover-side');
    expect(coverSide.y).toBe(topSpongeTop.y + topSpongeTop.height / 2);
    expect(coverSide.width).toBeGreaterThan(elements[0].width);
    expect(coverSide.x + coverSide.width / 2).toBe(elements[0].x + elements[0].width / 2);
    expect(coverSide.assetUrl).toBe('assets/svg/structure/cover-side.svg');
    expect(coverSideBottom.type).toBe('cover-side');
    expect(coverSideBottom.width).toBe(coverSide.width);
    expect(coverSideBottom.x).toBe(coverSide.x);
    expect(coverSide.y + coverSide.height).toBeCloseTo(
      coverSideBottom.y + coverSideBottom.height / 2,
    );
    expect(coverSideBottom.y + coverSideBottom.height).toBeCloseTo(
      elements[1].y + elements[1].height,
    );
    expect(coverSideBottom.height).toBe(topSpongeTop.height);
    expect(coverSideBottom.assetUrl).toBe('assets/svg/structure/cover-side-bottom.svg');
    expect(coverTop.type).toBe('cover-top');
    expect(coverTop.width).toBeGreaterThan(topSpongeTop.width);
    expect(coverTop.x + coverTop.width / 2).toBe(topSpongeTop.x + topSpongeTop.width / 2);
    expect(coverTop.y).toBe(topSpongeTop.y);
    expect(coverTop.height).toBe(topSpongeTop.height);
    expect(coverTop.assetUrl).toBe('assets/svg/structure/cover-top.svg');
  });

  it('renders known decorations centered above the cake elements', () => {
    const factory = CakeBakingFactory.eINSTANCE;
    const cake = factory.createCake();
    const tier = factory.createCakeTier();
    tier.getSponge().add(factory.createSponge());

    const decorationNames = [
      'Chocolate Shavings',
      'Fresh Strawberries',
      'Fresh Raspberries',
      'Fondant Flowers',
    ];
    for (const name of decorationNames) {
      const decoration = factory.createDecoration();
      decoration.setName(name);
      tier.getDecoration().add(decoration);
    }
    cake.getCaketiers().add(tier);

    const elements = service.buildScene(cake).elements;
    const decorations = elements.filter((element) => element.type === 'decoration');

    expect(decorations.map(({ assetUrl }) => assetUrl)).toEqual([
      'assets/svg/decoration/chocolate_shavings.svg',
      'assets/svg/decoration/strawberry.svg',
      'assets/svg/decoration/raspberry.svg',
      'assets/svg/decoration/fondant_flowers.svg',
    ]);
    expect(elements.slice(-decorations.length)).toEqual(decorations);
    for (const decoration of decorations) {
      expect(decoration.x + decoration.width / 2).toBe(250);
      expect(decoration.y + decoration.height / 2).toBe(150);
    }
  });
});
