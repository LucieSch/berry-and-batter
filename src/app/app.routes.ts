import { Routes } from '@angular/router';
import { CakeEditor } from './components/cake-editor/cake-editor/cake-editor';
import { RecipeEditor } from './components/recipe-editor/recipe-editor/recipe-editor';
import { CakeAssembly } from './components/cake-assembly/cake-assembly';

export const routes: Routes = [
  {
    path: 'cake-editor',
    component: CakeEditor,
  },
  {
    path: 'recipe-editor',
    component: RecipeEditor,
  },
  {
    path: 'assembly-simulation',
    component: CakeAssembly,
  },
];
