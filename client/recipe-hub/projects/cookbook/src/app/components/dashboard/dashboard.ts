import { Component, signal, effect, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RecipeService } from '../../services/recipe.service';
import { Recipe } from '../../models/recipe.model';
import { RecipeCarouselComponent } from '../recipe-carousel/recipe-carousel.component';
import { RecipeListComponent } from '../recipe-list/recipe-list.component';
import { RecipeSearchComponent } from '../recipe-search/recipe-search.component';
import { ALL_ICONS } from '../icons/icons.bundle';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RecipeCarouselComponent, RecipeListComponent, RecipeSearchComponent, ...ALL_ICONS],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  protected readonly title = signal('dashboard');
  protected viewMode = signal<'carousel' | 'list'>('carousel');
  protected recipes = signal<Recipe[]>([]);
  protected filteredRecipes = signal<Recipe[]>([]);
  protected loading = signal(false);
  protected sidebarOpen = signal(true);

  protected searchQuery = signal('');
  protected selectedCuisine = signal('');
  protected selectedDifficulty = signal('');
  protected minRating = signal(0);

  constructor(private recipeService: RecipeService, private router: Router) {
    effect(() => {
      // This effect will run whenever any filter changes
      this.applyFilters();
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
        this.filteredRecipes.set(recipes);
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

  protected toggleSidebar(): void {
    this.sidebarOpen.update(open => !open);
  }

  protected onSearchChange(query: string): void {
    this.searchQuery.set(query);
  }

  protected onCuisineFilterChange(cuisine: string): void {
    this.selectedCuisine.set(cuisine);
  }

  protected onDifficultyFilterChange(difficulty: string): void {
    this.selectedDifficulty.set(difficulty);
  }

  protected onRatingFilterChange(rating: number): void {
    this.minRating.set(rating);
  }

  protected navigateToAddRecipe(): void {
    this.router.navigate(['/add-recipe']);
  }

  private applyFilters(): void {
    const filtered = this.recipeService.filterRecipes(
      this.recipes(),
      this.searchQuery(),
      this.selectedCuisine(),
      this.selectedDifficulty(),
      this.minRating()
    );
    this.filteredRecipes.set(filtered);
  }
}
