import { Injectable } from '@angular/core';
import { Cake } from '../..';
import { CakeRenderElement, CakeRenderScene } from '../models/cake-rendering';

@Injectable({
  providedIn: 'root',
})
export class CakeRenderingService {
  public buildScene(cake: Cake | null): CakeRenderScene {
    const scene: CakeRenderScene = {
      width: 500,
      height: 300,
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
    let tierBottomY = 250;

    for (const tier of tiers) {
      const sponges = tier.getSponge().elements();
      if (sponges.length === 0) continue;

      const tierHeight = sponges.length * spongeLayerHeight + spongeBottomHeight / 2;
      const topSpongeCenterY = tierBottomY - tierHeight;
      const fillings = tier.getFilling().elements();
      const fillingsPerSponge = sponges.map(() => 0);
      for (let index = 0; index < fillings.length; index++) {
        const spongeIndex = Math.min(index, sponges.length - 1);
        fillingsPerSponge[spongeIndex]++;
      }

      for (let index = 0; index < sponges.length; index++) {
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
        };
        const spongeBottom: CakeRenderElement = {
          type: 'sponge-side',
          x: centerX - spongeWidth / 2,
          y: spongeSideY + spongeSideBodyHeight - spongeBottomHeight / 2,
          width: spongeWidth,
          height: spongeBottomHeight,
          assetUrl: 'assets/svg/structure/sponge-side-bottom.svg',
        };
        const spongeTop: CakeRenderElement = {
          type: 'sponge-top',
          x: centerX - spongeWidth / 2,
          y: spongeTopY,
          width: spongeWidth,
          height: spongeTopHeight,
          assetUrl: 'assets/svg/structure/sponge-top.svg',
        };
        scene.elements.push(spongeSide, spongeBottom, spongeTop);
        for (let fillingIndex = 0; fillingIndex < fillingsPerSponge[index]; fillingIndex++) {
          scene.elements.push({
            type: 'filling',
            x: centerX - spongeWidth / 2,
            y: spongeTop.y,
            width: spongeWidth,
            height: fillingHeight,
            assetUrl: 'assets/svg/structure/filling.svg',
          });
        }
      }

      if (tier.getCover()) {
        const coverSideBodyHeight = tierHeight - coverSideBottomHeight / 2;
        scene.elements.push({
          type: 'cover-side',
          x: coverX,
          y: topSpongeCenterY,
          width: coverWidth,
          height: coverSideBodyHeight,
          assetUrl: 'assets/svg/structure/cover-side.svg',
        });
        scene.elements.push({
          type: 'cover-side',
          x: coverX,
          y: topSpongeCenterY + tierHeight - coverSideBottomHeight,
          width: coverWidth,
          height: coverSideBottomHeight,
          assetUrl: 'assets/svg/structure/cover-side-bottom.svg',
        });
        scene.elements.push({
          type: 'cover-top',
          x: coverX,
          y: topSpongeCenterY - spongeTopHeight / 2,
          width: coverWidth,
          height: spongeTopHeight,
          assetUrl: 'assets/svg/structure/cover-top.svg',
        });
      }

      tierBottomY = topSpongeCenterY;
    }

    return scene;
  }
}
