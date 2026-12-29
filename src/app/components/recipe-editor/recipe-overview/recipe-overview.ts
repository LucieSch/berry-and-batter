import { Component, computed, input } from '@angular/core';
import { Cake, Recipe } from '../../../..';

@Component({
  imports: [],
  selector: 'app-recipe-overview',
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
