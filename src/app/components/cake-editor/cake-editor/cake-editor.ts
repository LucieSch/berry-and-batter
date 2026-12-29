import { Component, computed, inject, signal } from '@angular/core';
import { ComponentView } from '../component-view/component-view';
import { CakePreview } from '../cake-preview/cake-preview';
import { TierConfigurator } from '../tier-configurator/tier-configurator';
import { CakeTier } from '../../../..';
import { CakeService } from '../../../services/cake-service';
import { RecipeGeneratorService } from '../../../services/recipe-generator-service';
import { Router } from '@angular/router';

@Component({
  imports: [ComponentView, CakePreview, TierConfigurator],
  selector: 'app-cake-editor',
  styleUrl: './cake-editor.css',
  templateUrl: './cake-editor.html',
})
export class CakeEditor {
  private _router = inject(Router);
  private _recipeGenerator = inject(RecipeGeneratorService);

  cakeService = inject(CakeService);
  selectedTier = signal<CakeTier | undefined>(undefined);

  cakeDetails = computed(() => {
    const cake = this.cakeService.cakeView();
    if (!cake) return '';

    const numOfTiers = cake?.getCaketiers().elements().length;
    return `${numOfTiers} tier${numOfTiers > 1 ? 's' : ''}`;
  });

  updateSelectedTier(tier: CakeTier) {
    this.selectedTier.set(tier);
  }

  generateRecipe() {
    const cake = this.cakeService.cakeView();
    if (cake) {
      this._recipeGenerator.generateRecipe(cake);
      this._router.navigate(['/recipe-editor']);
    }
  }
}
