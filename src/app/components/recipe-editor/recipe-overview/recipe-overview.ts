import { Component, computed, inject, input } from '@angular/core';
import { Cake, Recipe } from '../../../..';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePencil } from '@ng-icons/lucide';
import { BakeryService } from '../../../services/bakery-service';

@Component({
  imports: [NgIcon],
  selector: 'app-recipe-overview',
  providers: [provideIcons({ lucidePencil })],
  styleUrl: './recipe-overview.css',
  templateUrl: './recipe-overview.html',
})
export class RecipeOverview {
  private readonly _bakeryService = inject(BakeryService);

  recipe = input.required<Recipe | undefined>();

  recipeDetails = computed(() => {
    const recipe = this.recipe();

    if (!recipe) return '';
    const numOfTiers = (recipe.getProduces().elements()[0] as Cake)
      .getCaketiers()
      .elements().length;

    const servings = recipe.getServing();

    return `${numOfTiers} tier${numOfTiers > 1 ? 's' : ''} · ${servings} servings`;
  });

  estimatedTime = computed(() => this.recipe()?.getEstimatedTime());

  onNameChange(event: Event) {
    const recipe = this.recipe();
    if (!recipe) return;

    const input = event.target as HTMLInputElement;
    this._bakeryService.updateRecipe(recipe, { name: input.value });
  }
}
