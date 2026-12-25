import { Injectable } from '@angular/core';
import { Cake, CakeBakingPackage } from '../..';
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
    const spongeHeight = 50;
    const fillingHeight = 30;

    const centerX = 250;
    let currentY = 100;

    for (const tier of tiers) {
      const components = tier.eContents();
      console.log('components', components);

      const startY = currentY;

      for (const component of components) {
        switch (component.eClass().getClassifierId()) {
          case CakeBakingPackage.SPONGE:
            const sponge: CakeRenderElement = {
              type: 'sponge',
              x: centerX - spongeWidth / 2,
              y: currentY,
              width: spongeWidth,
              height: spongeHeight,
              assetUrl: 'assets/svg/structure/sponge.svg',
            };
            scene.elements.push(sponge);
            currentY -= spongeHeight / 2;
            break;
          case CakeBakingPackage.FILLING:
            const filling: CakeRenderElement = {
              type: 'filling',
              x: centerX - spongeWidth / 2,
              y: currentY + spongeHeight / 2,
              width: spongeWidth,
              height: fillingHeight,
              assetUrl: 'assets/svg/structure/filling.svg',
            };
            scene.elements.push(filling);
            break;
          case CakeBakingPackage.COVER:
            scene.elements.push({
              type: 'cover-side',
              x: centerX - spongeWidth / 2,
              y: currentY + spongeHeight / 2,
              width: spongeWidth,
              height: fillingHeight,
              assetUrl: 'assets/svg/structure/cover-top.svg',
            });
            const coverTop: CakeRenderElement = {
              type: 'cover-side',
              x: centerX - spongeWidth / 2,
              y: currentY + spongeHeight,
              width: spongeWidth,
              height: (startY - currentY) * 2,
              assetUrl: 'assets/svg/structure/cover-side.svg',
            };
            scene.elements.push(coverTop);
            break;
        }
      }
    }

    return scene;
  }
}
