import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Recipe } from '../../models/recipe.model';

@Component({
  selector: 'app-recipe-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recipe-list.component.html'
})
export class RecipeListComponent {
  @Input() recipes = signal<Recipe[]>([]);
}
