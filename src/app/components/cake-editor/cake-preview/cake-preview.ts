import { Component, computed, inject } from '@angular/core';
import { CakeRenderingService } from '../../../services/cake-rendering-service';
import { CakeService } from '../../../services/cake-service';
import { SvgRenderer } from './svg-renderer/svg-renderer';

@Component({
  imports: [SvgRenderer],
  selector: 'app-cake-preview',
  styleUrl: './cake-preview.css',
  templateUrl: './cake-preview.html',
})
export class CakePreview {
  private _cakeService = inject(CakeService);
  private _cakeRenderingService = inject(CakeRenderingService);

  scene = computed(() => this._cakeRenderingService.buildScene(this._cakeService.cakeView()));
}
