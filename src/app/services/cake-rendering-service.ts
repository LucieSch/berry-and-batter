import { Injectable } from '@angular/core';
import { Cake, CakeTier, Filling, Sponge } from '../..';
import { CakeRenderElement, CakeRenderScene } from '../models/cake-rendering';
import { CAKE_COLORS } from '../data/rendering/cake-colors';

type SpongeName = keyof typeof CAKE_COLORS.sponge;
type FillingName = keyof typeof CAKE_COLORS.filling;
type CoverName = keyof typeof CAKE_COLORS.cover;

@Injectable({
  providedIn: 'root',
})
export class CakeRenderingService {
  public buildScene(cake: Cake | null): CakeRenderScene {
    const scene: CakeRenderScene = {
      width: 500,
      height: 500,
      elements: [],
    };
    if (!cake) return scene;

    const tiers = cake.getCaketiers().elements();
    const spongeWidth = 200;
    const spongeSideHeight = 10;
    const spongeTopHeight = 40;
    const spongeLayerHeight = spongeSideHeight + spongeTopHeight / 2;
    const spongeBottomHeight = spongeTopHeight;
    const spongeSideBodyHeight = spongeLayerHeight;
    const fillingHeight = spongeTopHeight + 4;
    const coverSideBottomHeight = spongeTopHeight;
    const centerX = 250;
    const coverWidth = spongeWidth + 10;
    const coverX = centerX - coverWidth / 2;
    let tierBottomY = 450;

    for (const tier of tiers) {
      const sponges = tier.getSponge().elements();
      if (sponges.length === 0) continue;

      const tierHeight = sponges.length * spongeLayerHeight + spongeBottomHeight / 2;
      const topSpongeCenterY = tierBottomY - tierHeight;
      const fillings = tier.getFilling().elements();

      this.buildSponges(
        scene,
        sponges,
        fillings,
        topSpongeCenterY,
        spongeTopHeight,
        spongeLayerHeight,
        centerX,
        spongeWidth,
        spongeSideBodyHeight,
        spongeBottomHeight,
        fillingHeight,
      );

      this.buildCover(
        scene,
        tier,
        tierHeight,
        coverSideBottomHeight,
        coverX,
        topSpongeCenterY,
        coverWidth,
        spongeTopHeight,
      );

      tierBottomY = topSpongeCenterY + spongeTopHeight / 2;
    }

    this.buildDecorations(scene, tiers);

    return scene;
  }

  private buildDecorations(scene: CakeRenderScene, tiers: CakeTier[]) {
    const decorationAssets: Record<string, { assetUrl: string; width: number; height: number }> = {
      'Chocolate Shavings': {
        assetUrl: 'assets/svg/decoration/chocolate_shavings.svg',
        width: 72,
        height: 50,
      },
      'Fresh Strawberries': {
        assetUrl: 'assets/svg/decoration/strawberry.svg',
        width: 48,
        height: 56,
      },
      'Fresh Raspberries': {
        assetUrl: 'assets/svg/decoration/raspberry.svg',
        width: 48,
        height: 50,
      },
      'Fondant Flowers': {
        assetUrl: 'assets/svg/decoration/fondant_flowers.svg',
        width: 82,
        height: 50,
      },
    };

    for (const tier of tiers) {
      for (const decoration of tier.getDecoration().elements()) {
        const asset = decorationAssets[decoration.getName()];
        if (!asset) continue;

        scene.elements.push({
          type: 'decoration',
          decoration,
          x: (scene.width - asset.width) / 2,
          y: (scene.height - asset.height) / 2,
          width: asset.width,
          height: asset.height,
          assetUrl: asset.assetUrl,
        });
      }
    }
  }

  private buildSponges(
    scene: CakeRenderScene,
    sponges: Sponge[],
    fillings: Filling[],
    topSpongeCenterY: number,
    spongeTopHeight: number,
    spongeLayerHeight: number,
    centerX: number,
    spongeWidth: number,
    spongeSideBodyHeight: number,
    spongeBottomHeight: number,
    fillingHeight: number,
  ) {
    let fillingOffset = 0; // variable for tracking filling colors
    for (let index = 0; index < sponges.length; index++) {
      const spongeName = sponges[index].getName() as SpongeName;
      const spongeColors = CAKE_COLORS['sponge'][spongeName];
      const spongeTopY =
        topSpongeCenterY - spongeTopHeight / 2 + (sponges.length - index - 1) * spongeLayerHeight;
      const spongeSideY = spongeTopY + spongeTopHeight / 2;

      const spongeSide: CakeRenderElement = {
        type: 'sponge-side',
        x: centerX - spongeWidth / 2,
        y: spongeSideY,
        width: spongeWidth,
        height: spongeSideBodyHeight,
        assetUrl: 'assets/svg/structure/sponge-side.svg',
        colors: spongeColors,
      };
      const spongeBottom: CakeRenderElement = {
        type: 'sponge-side',
        x: centerX - spongeWidth / 2,
        y: spongeSideY + spongeSideBodyHeight - spongeBottomHeight / 2,
        width: spongeWidth,
        height: spongeBottomHeight,
        assetUrl: 'assets/svg/structure/sponge-side-bottom.svg',
        colors: spongeColors,
      };
      const spongeTop: CakeRenderElement = {
        type: 'sponge-top',
        x: centerX - spongeWidth / 2,
        y: spongeTopY,
        width: spongeWidth,
        height: spongeTopHeight,
        assetUrl: 'assets/svg/structure/sponge-top.svg',
        colors: spongeColors,
      };
      scene.elements.push(spongeSide, spongeBottom, spongeTop);

      const fillingsPerSponge = sponges.map(() => 0);
      for (let index = 0; index < fillings.length; index++) {
        const spongeIndex = Math.min(index, sponges.length - 1);
        fillingsPerSponge[spongeIndex]++;
      }

      for (let fillingIndex = 0; fillingIndex < fillingsPerSponge[index]; fillingIndex++) {
        const fillingName = fillings[fillingOffset].getName() as FillingName;
        const fillingColors = CAKE_COLORS['filling'][fillingName];

        scene.elements.push({
          type: 'filling',
          x: centerX - spongeWidth / 2,
          y: spongeTop.y,
          width: spongeWidth,
          height: fillingHeight,
          assetUrl: 'assets/svg/structure/filling.svg',
          colors: fillingColors,
        });

        fillingOffset++;
      }
    }
  }

  private buildCover(
    scene: CakeRenderScene,
    tier: CakeTier,
    tierHeight: number,
    coverSideBottomHeight: number,
    coverX: number,
    topSpongeCenterY: number,
    coverWidth: number,
    spongeTopHeight: number,
  ) {
    const cover = tier.getCover();
    if (cover) {
      const coverName = cover.getName() as CoverName;
      const coverColors = CAKE_COLORS['cover'][coverName];
      const coverSideBodyHeight = tierHeight - coverSideBottomHeight / 2;

      scene.elements.push({
        type: 'cover-side',
        x: coverX,
        y: topSpongeCenterY,
        width: coverWidth,
        height: coverSideBodyHeight,
        assetUrl: 'assets/svg/structure/cover-side.svg',
        colors: coverColors,
      });
      scene.elements.push({
        type: 'cover-side',
        x: coverX,
        y: topSpongeCenterY + tierHeight - coverSideBottomHeight,
        width: coverWidth,
        height: coverSideBottomHeight,
        assetUrl: 'assets/svg/structure/cover-side-bottom.svg',
        colors: coverColors,
      });
      scene.elements.push({
        type: 'cover-top',
        x: coverX,
        y: topSpongeCenterY - spongeTopHeight / 2,
        width: coverWidth,
        height: spongeTopHeight,
        assetUrl: 'assets/svg/structure/cover-top.svg',
        colors: coverColors,
      });
    }
  }
}
