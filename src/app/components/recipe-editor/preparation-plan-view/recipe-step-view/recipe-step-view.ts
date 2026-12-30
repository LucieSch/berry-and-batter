import { Component, input } from '@angular/core';
import { RecipeStep } from '../../../../..';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePencil } from '@ng-icons/lucide';

@Component({
  imports: [NgIcon],
  selector: 'app-recipe-step-view',
  providers: [provideIcons({ lucidePencil })],
  styleUrl: './recipe-step-view.css',
  templateUrl: './recipe-step-view.html',
})
export class RecipeStepView {
  recipeStep = input.required<RecipeStep>();
  index = input.required<number>();

  keepAmountNonNegative(event: Event): void {
    const input = event.target;
    if (input instanceof HTMLInputElement && input.valueAsNumber < 0) {
      input.value = '0';
    }
  }
}
