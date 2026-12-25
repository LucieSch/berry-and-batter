import { Component, computed, effect, inject, OnChanges, OnInit } from '@angular/core';
import { CakeRenderScene } from '../../../models/cake-rendering';
import { CakeRenderingService } from '../../../services/cake-rendering-service';
import { CakeService } from '../../../services/cake-service';

@Component({
  imports: [],
  selector: 'app-cake-preview',
  styleUrl: './cake-preview.css',
  templateUrl: './cake-preview.html',
})
export class CakePreview {
  private _cakeService = inject(CakeService);
  private _cakeRenderingService = inject(CakeRenderingService);

  scene = computed(() => this._cakeRenderingService.buildScene(this._cakeService.cakeView()));
}
