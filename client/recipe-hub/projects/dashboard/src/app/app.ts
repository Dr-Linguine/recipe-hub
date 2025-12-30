import { Component, signal, effect, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RecipeService } from './services/recipe.service';
import { Recipe } from './models/recipe.model';
import { RecipeCarouselComponent } from './components/recipe-carousel/recipe-carousel.component';
import { RecipeListComponent } from './components/recipe-list/recipe-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, RecipeCarouselComponent, RecipeListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('dashboard');
  protected viewMode = signal<'carousel' | 'list'>('carousel');
  protected recipes = signal<Recipe[]>([]);
  protected loading = signal(false);

  constructor(private recipeService: RecipeService) {
    effect(() => {
      // This effect will run whenever viewMode changes
      console.log('View mode changed to:', this.viewMode());
    });
  }

  ngOnInit(): void {
    this.loadRecipes();
  }

  private loadRecipes(): void {
    this.loading.set(true);
    this.recipeService.getRecipes().subscribe({
      next: (recipes: Recipe[]) => {
        this.recipes.set(recipes);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading recipes:', error);
        this.loading.set(false);
      }
    });
  }

  protected toggleViewMode(): void {
    this.viewMode.update(mode => (mode === 'carousel' ? 'list' : 'carousel'));
  }
}
