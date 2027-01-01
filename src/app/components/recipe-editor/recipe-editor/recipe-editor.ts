import { Component, computed, inject } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideArrowLeft, lucideArrowRight, lucideSparkles } from '@ng-icons/lucide';
import { RecipeOverview } from '../recipe-overview/recipe-overview';
import { IngredientsView } from '../ingredients-view/ingredients-view';
import { PreparationPlanView } from '../preparation-plan-view/preparation-plan-view';
import { RecipeGeneratorService } from '../../../services/recipe-generator-service';
import { Ingredient, IngredientAmount, RecipeStep } from '../../../..';

@Component({
  imports: [NgIcon, RecipeOverview, IngredientsView, PreparationPlanView],
  selector: 'app-recipe-editor',
  providers: [provideIcons({ lucideArrowLeft, lucideArrowRight, lucideSparkles })],
  styleUrl: './recipe-editor.css',
  templateUrl: './recipe-editor.html',
})
export class RecipeEditor {
  private _recipeGeneratorService = inject(RecipeGeneratorService);

  ingredients = computed(() => {
    const recipeGenerationResult = this._recipeGeneratorService.recipeGenerationResult();
    return recipeGenerationResult?.ingredients ?? new Map();
  });

  recipeSteps = computed(() => {
    const recipeGenerationResult = this._recipeGeneratorService.recipeGenerationResult();
    return recipeGenerationResult?.recipeSteps ?? [];
  });

  recipe = computed(() => {
    const recipeGenerationResult = this._recipeGeneratorService.recipeGenerationResult();
    return recipeGenerationResult?.recipe;
  });

  onChange() {
    const recipe = this.recipe();
    if (!recipe) return;

    this._recipeGeneratorService.updateRecipeGenerationResult(recipe);
  }

  onAddStep() {
    const recipe = this.recipe();
    if (!recipe) return;

    this._recipeGeneratorService.addRecipeStep(recipe, 'General');
  }

  onDeleteStep(step: RecipeStep) {
    const recipe = this.recipe();
    if (!recipe) return;

    this._recipeGeneratorService.removeRecipeStep(recipe, step);
  }

  onRecipeStepsReordered(steps: RecipeStep[]) {
    this._recipeGeneratorService.reorderRecipeSteps(steps);
  }

  onIngredientDeleted(value: { ingredient: Ingredient; unit: string }) {
    this._recipeGeneratorService.deleteIngredient(value.ingredient, value.unit);
  }

  onDeleteIngredientAmount(value: { ingredientAmount: IngredientAmount; recipeStep: RecipeStep }) {
    this._recipeGeneratorService.deleteIngredientAmount(value.ingredientAmount, value.recipeStep);
  }
}
