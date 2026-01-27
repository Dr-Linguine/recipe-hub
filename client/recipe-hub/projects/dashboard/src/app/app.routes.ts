import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { AddRecipe } from './components/add-recipe/add-recipe';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'add-recipe', component: AddRecipe }
];
