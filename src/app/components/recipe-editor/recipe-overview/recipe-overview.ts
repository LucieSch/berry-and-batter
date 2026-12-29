import { Component, computed, input } from '@angular/core';
import { Cake, Recipe } from '../../../..';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePencil } from '@ng-icons/lucide';

@Component({
  imports: [NgIcon],
  selector: 'app-recipe-overview',
  providers: [provideIcons({ lucidePencil })],
  styleUrl: './recipe-overview.css',
  templateUrl: './recipe-overview.html',
})
export class RecipeOverview {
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
}
