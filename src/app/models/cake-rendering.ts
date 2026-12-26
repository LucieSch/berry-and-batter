export interface CakeRenderElement {
  type: 'sponge-top' | 'sponge-side' | 'filling' | 'cover-top' | 'cover-side';
  x: number;
  y: number;
  width: number;
  height: number;
  assetUrl: string;
  colors: CakeMaterialColors;
}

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
