import { Component, input } from '@angular/core';
import { RecipeIngredients } from '../../../models/recipe-generation';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus } from '@ng-icons/lucide';

@Component({
  imports: [NgIcon],
  selector: 'app-ingredients-view',
  providers: [provideIcons({ lucidePlus })],
  styleUrl: './ingredients-view.css',
  templateUrl: './ingredients-view.html',
})
export class IngredientsView {
  ingredients = input.required<RecipeIngredients>();
}
