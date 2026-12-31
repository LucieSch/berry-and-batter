import { Component, inject, input, output } from '@angular/core';
import { IngredientAmount, RecipeStep } from '../../../../..';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideGrip, lucideTrash } from '@ng-icons/lucide';
import { BakeryService } from '../../../../services/bakery-service';
import { CdkDragHandle } from '@angular/cdk/drag-drop';

@Component({
  imports: [NgIcon, CdkDragHandle],
  selector: 'app-recipe-step-view',
  providers: [provideIcons({ lucideGrip, lucideTrash })],
  styleUrl: './recipe-step-view.css',
  templateUrl: './recipe-step-view.html',
})
export class RecipeStepView {
  private readonly _bakeryService = inject(BakeryService);

  recipeStep = input.required<RecipeStep>();
  ingredientAmounts = input.required<IngredientAmount[]>();
  index = input.required<number>();

  changed = output();
  deleted = output();
  deletedIngredientAmount = output<IngredientAmount>();

  onTitleChange(event: Event) {
    const input = event.target as HTMLInputElement;

    this._bakeryService.updateRecipeStep(this.recipeStep(), { title: input.value });
    this.changed.emit();
  }

  onDescriptionChange(event: Event) {
    const input = event.target as HTMLInputElement;

    this._bakeryService.updateRecipeStep(this.recipeStep(), { description: input.value });
    this.changed.emit();
  }

  onDurationChange(event: Event) {
    const duration = this.keepNonNegative(event);

    this._bakeryService.updateRecipeStep(this.recipeStep(), { duration: duration });
    this.changed.emit();
  }

  onIngredientAmountChange(event: Event, ingredientAmount: IngredientAmount) {
    const amount = this.keepNonNegative(event);

    this._bakeryService.updateIngredientAmount(ingredientAmount, { amount: amount });
    this.changed.emit();
  }

  onDelete() {
    this.deleted.emit();
  }

  onDeleteIngredientAmount(ingredientAmount: IngredientAmount) {
    this.deletedIngredientAmount.emit(ingredientAmount);
  }

  private keepNonNegative(event: Event): number {
    const input = event.target as HTMLInputElement;
    const value = Number(input.value);

    if (value < 0) {
      input.value = '0';
      return 0;
    }

    return value;
  }
}
