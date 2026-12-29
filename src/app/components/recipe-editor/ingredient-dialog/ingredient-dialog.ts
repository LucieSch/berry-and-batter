import { DialogRef } from '@angular/cdk/dialog';
import { Component, computed, inject, signal } from '@angular/core';
import { BakeryService } from '../../../services/bakery-service';
import { RecipeGeneratorService } from '../../../services/recipe-generator-service';
import { form, required, FormRoot, FormField, min } from '@angular/forms/signals';

interface IngredientFormValue {
  ingredient: string;
  amount: number;
  unit: 'g' | 'ml' | 'pinch' | 'piece' | 'tbsp' | 'tsp';
  recipeStep: string;
}

@Component({
  imports: [FormRoot, FormField],
  selector: 'app-ingredient-dialog',
  styleUrl: './ingredient-dialog.css',
  templateUrl: './ingredient-dialog.html',
})
export class IngredientDialog {
  private readonly _dialogRef: DialogRef<IngredientDialog> = inject(DialogRef);
  private readonly _bakeryService = inject(BakeryService);
  private readonly _recipeGenerator = inject(RecipeGeneratorService);

  readonly ingredients = this._bakeryService.ingredients;
  readonly recipe = computed(() => {
    const result = this._recipeGenerator.recipeGenerationResult();
    return result?.recipe;
  });
  readonly recipeSteps = computed(() => {
    const recipe = this._recipeGenerator.recipeGenerationResult()?.recipe;
    if (!recipe) return [];
    return this._bakeryService.getRecipeSteps(recipe);
  });

  readonly model = signal<IngredientFormValue>({
    ingredient: '',
    amount: 0,
    unit: 'g',
    recipeStep: '',
  });

  readonly ingredientForm = form(
    this.model,
    (path) => {
      required(path.ingredient, { message: 'Please select an ingredient.' });
      required(path.amount, { message: 'Amount is required.' });
      required(path.unit, { message: 'Please select a unit.' });
      required(path.recipeStep, { message: 'Please select the corresponding recipe step.' });
      min(path.amount, 0, { message: 'Amount must be positive.' });
    },
    {
      submission: {
        action: async (field) => {
          // Add ingredient amount to recipe step
          const formValue = field().value();
          const ingredient = this.ingredients()[Number(formValue.ingredient)];
          const recipeStep = this.recipeSteps()[Number(formValue.recipeStep)];
          const ingredientAmount = this._bakeryService.createIngredientAmount(
            ingredient,
            formValue.amount,
            formValue.unit,
          );
          this._bakeryService.addIngredientToRecipeStep(recipeStep, ingredientAmount);

          // Recalculate the recipe generation result
          const recipe = this.recipe();
          console.log('recipe', recipe);
          if (recipe) this._recipeGenerator.updateRecipeGenerationResult(recipe);

          this._dialogRef.close();
        },
      },
    },
  );

  closeDialog() {
    this._dialogRef.close();
  }
}
