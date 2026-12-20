import { Component } from '@angular/core';
import { ComponentView } from '../component-view/component-view';
import { CakePreview } from '../cake-preview/cake-preview';
import { TierConfigurator } from '../tier-configurator/tier-configurator';

@Component({
  imports: [ComponentView, CakePreview, TierConfigurator],
  selector: 'app-cake-editor',
  styleUrl: './cake-editor.css',
  templateUrl: './cake-editor.html',
})
export class CakeEditor {}
