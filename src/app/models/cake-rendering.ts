export interface CakeRenderElement {
  type: 'sponge-top' | 'sponge-side' | 'filling' | 'cover-top' | 'cover-side';
  x: number;
  y: number;
  width: number;
  height: number;
  assetUrl: string;
}

export interface CakeRenderScene {
  width: number;
  height: number;
  elements: CakeRenderElement[];
}
