import { Component, inject, input, output } from '@angular/core';
import { RecipeIngredients } from '../../../models/recipe-generation';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus, lucideTrash } from '@ng-icons/lucide';
import { IngredientDialog } from '../ingredient-dialog/ingredient-dialog';
import { Dialog } from '@angular/cdk/dialog';
import { Ingredient } from '../../../..';

@Component({
  imports: [NgIcon],
  selector: 'app-ingredients-view',
  providers: [provideIcons({ lucidePlus, lucideTrash })],
  styleUrl: './ingredients-view.css',
  templateUrl: './ingredients-view.html',
})
export class IngredientsView {
  private _dialog = inject(Dialog);

  ingredients = input.required<RecipeIngredients>();

  deleted = output<{ ingredient: Ingredient; unit: string }>();

  openDialog() {
    this._dialog.open(IngredientDialog, {
      width: '400px',
      hasBackdrop: true,
      ariaLabel: 'Ingredient Addition Dialog',
    });
  }

  deleteIngredient(ingredient: Ingredient, unit: string) {
    this.deleted.emit({ ingredient, unit });
  }
}
