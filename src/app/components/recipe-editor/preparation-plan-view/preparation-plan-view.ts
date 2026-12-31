import { Component, computed, input, output } from '@angular/core';
import { IngredientAmount, RecipeStep } from '../../../..';
import { RecipeStepView } from './recipe-step-view/recipe-step-view';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus } from '@ng-icons/lucide';
import {
  CdkDrag,
  CdkDragDrop,
  CdkDragPlaceholder,
  CdkDropList,
  moveItemInArray,
} from '@angular/cdk/drag-drop';

@Component({
  imports: [RecipeStepView, NgIcon, CdkDropList, CdkDrag, CdkDragPlaceholder],
  selector: 'app-preparation-plan-view',
  providers: [provideIcons({ lucidePlus })],
  styleUrl: './preparation-plan-view.css',
  templateUrl: './preparation-plan-view.html',
})
export class PreparationPlanView {
  recipeSteps = input.required<RecipeStep[]>();
  stepViews = computed(() =>
    this.recipeSteps().map((recipeStep) => ({
      recipeStep,
      ingredientAmounts: recipeStep.getIngredients().elements(),
    })),
  );

  changed = output();
  addStep = output();
  deleteStep = output<RecipeStep>();
  deleteIngredientAmount = output<{ ingredientAmount: IngredientAmount; recipeStep: RecipeStep }>();
  reordered = output<RecipeStep[]>();

  onChange() {
    this.changed.emit();
  }

  addRecipeStep() {
    this.addStep.emit();
  }

  onStepDrop(event: CdkDragDrop<RecipeStep[]>) {
    const steps = [...this.recipeSteps()];

    moveItemInArray(steps, event.previousIndex, event.currentIndex);

    this.reordered.emit(steps);
  }

  onDelete(step: RecipeStep) {
    this.deleteStep.emit(step);
  }

  onDeleteIngredientAmount(ingredientAmount: IngredientAmount, recipeStep: RecipeStep) {
    this.deleteIngredientAmount.emit({ ingredientAmount, recipeStep });
  }
}
