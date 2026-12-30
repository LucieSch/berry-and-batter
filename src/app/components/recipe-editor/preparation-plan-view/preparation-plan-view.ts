import { Component, input, output } from '@angular/core';
import { RecipeStep } from '../../../..';
import { RecipeStepView } from './recipe-step-view/recipe-step-view';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus } from '@ng-icons/lucide';

@Component({
  imports: [RecipeStepView, NgIcon],
  selector: 'app-preparation-plan-view',
  providers: [provideIcons({ lucidePlus })],
  styleUrl: './preparation-plan-view.css',
  templateUrl: './preparation-plan-view.html',
})
export class PreparationPlanView {
  recipeSteps = input.required<RecipeStep[]>();

  changed = output();
  addStep = output();

  onChange() {
    this.changed.emit();
  }

  addRecipeStep() {
    this.addStep.emit();
  }
}
