import { Decoration } from '../../cakeBaking/api/decoration';

interface CakeRenderElementBase {
  x: number;
  y: number;
  width: number;
  height: number;
  assetUrl: string;
}

export interface CakeStructureRenderElement extends CakeRenderElementBase {
  type: 'sponge-top' | 'sponge-side' | 'filling' | 'cover-top' | 'cover-side';
  colors: CakeMaterialColors;
}

export interface CakeDecorationRenderElement extends CakeRenderElementBase {
  type: 'decoration';
  decoration: Decoration;
}

export type CakeRenderElement = CakeStructureRenderElement | CakeDecorationRenderElement;

export interface CakeRenderScene {
  width: number;
  height: number;
  elements: CakeRenderElement[];
}

export interface CakeMaterialColors {
  top: string;
  side: string;
  detail: string;
}
