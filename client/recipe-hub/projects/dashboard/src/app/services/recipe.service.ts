import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Recipe } from '../models/recipe.model';

@Injectable({
  providedIn: 'root'
})
export class RecipeService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  getRecipes(): Observable<Recipe[]> {
    return this.http.get<Recipe[]>(`${this.apiUrl}/recipes`).pipe(
      map(recipes => this.mapToRecipeModel(recipes))
    );
  }

  addRecipe(recipe: Omit<Recipe, 'id'>): Observable<Recipe> {
    return this.http.post<Recipe>(`${this.apiUrl}/recipes`, recipe);
  }

  filterRecipes(
    recipes: Recipe[],
    searchQuery: string = '',
    cuisine: string = '',
    difficulty: string = '',
    minRating: number = 0
  ): Recipe[] {
    return recipes.filter(recipe => {
      const matchesSearch = this.matchesSearchQuery(recipe, searchQuery);
      const matchesCuisine = !cuisine || recipe.cuisine === cuisine;
      const matchesDifficulty = !difficulty || recipe.difficulty === difficulty;
      const matchesRating = recipe.rating >= minRating;

      return matchesSearch && matchesCuisine && matchesDifficulty && matchesRating;
    });
  }

  private matchesSearchQuery(recipe: Recipe, query: string): boolean {
    if (!query.trim()) {
      return true;
    }

    const lowerQuery = query.toLowerCase();

    return (
      recipe.name.toLowerCase().includes(lowerQuery) ||
      recipe.restaurantName.toLowerCase().includes(lowerQuery) ||
      recipe.cuisine.toLowerCase().includes(lowerQuery) ||
      recipe.description.toLowerCase().includes(lowerQuery) ||
      recipe.ingredients.some(ingredient => ingredient.toLowerCase().includes(lowerQuery))
    );
  }

  private mapToRecipeModel(data: any[]): Recipe[] {
    return data.map(item => ({
      id: item.id,
      name: item.name,
      restaurantName: item.restaurantName,
      cuisine: item.cuisine,
      rating: item.rating,
      cookTime: item.cookTime,
      servings: item.servings,
      difficulty: item.difficulty,
      image: item.image,
      description: item.description,
      ingredients: item.ingredients,
      instructions: item.instructions
    }));
  }
}
