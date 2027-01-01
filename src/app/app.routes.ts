import { Routes } from '@angular/router';
import { CakeEditor } from './components/cake-editor/cake-editor/cake-editor';
import { RecipeEditor } from './components/recipe-editor/recipe-editor/recipe-editor';

export const routes: Routes = [
  {
    path: 'cake-editor',
    component: CakeEditor,
  },
  {
    path: 'recipe-editor',
    component: RecipeEditor,
  },
];
