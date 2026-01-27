import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RecipeService } from '../../services/recipe.service';
import { Recipe } from '../../models/recipe.model';

@Component({
  selector: 'app-add-recipe',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-recipe.html',
  styleUrl: './add-recipe.css',
})
export class AddRecipe {
  protected recipe = signal<Partial<Recipe>>({
    name: '',
    cuisine: '',
    cookTime: 0,
    servings: 1,
    difficulty: 'Easy',
    image: '',
    description: '',
    ingredients: [''],
    instructions: ['']
  });

  protected imageFile: File | null = null;
  protected imagePreview = signal<string>('');
  protected isSubmitting = signal(false);

  constructor(private recipeService: RecipeService, private router: Router) {}

  protected onImageSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      this.imageFile = file;
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        this.imagePreview.set(result);
        this.recipe.update(r => ({ ...r, image: result }));
      };
      reader.readAsDataURL(file);
    }
  }

  protected addIngredient(): void {
    this.recipe.update(r => ({
      ...r,
      ingredients: [...(r.ingredients || []), '']
    }));
  }

  protected removeIngredient(index: number): void {
    this.recipe.update(r => ({
      ...r,
      ingredients: (r.ingredients || []).filter((_, i) => i !== index)
    }));
  }

  protected addInstruction(): void {
    this.recipe.update(r => ({
      ...r,
      instructions: [...(r.instructions || []), '']
    }));
  }

  protected removeInstruction(index: number): void {
    this.recipe.update(r => ({
      ...r,
      instructions: (r.instructions || []).filter((_, i) => i !== index)
    }));
  }

  protected onSubmit(): void {
    if (!this.isFormValid()) {
      return;
    }

    this.isSubmitting.set(true);
    const recipeData = this.recipe();
    const recipeToSubmit: Omit<Recipe, 'id'> = {
      ...recipeData,
      restaurantName: recipeData.restaurantName || 'Home Kitchen',
      rating: recipeData.rating || 0
    } as Omit<Recipe, 'id'>;

    this.recipeService.addRecipe(recipeToSubmit).subscribe({
      next: (newRecipe) => {
        this.isSubmitting.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        console.error('Error adding recipe:', error);
        this.isSubmitting.set(false);
      }
    });
  }

  protected onCancel(): void {
    this.router.navigate(['/dashboard']);
  }

  protected isFormValid(): boolean {
    const r = this.recipe();
    return !!(
      r.name?.trim() &&
      r.cuisine?.trim() &&
      r.cookTime && r.cookTime > 0 &&
      r.servings && r.servings > 0 &&
      r.description?.trim() &&
      r.ingredients?.every(i => i.trim()) &&
      r.instructions?.every(i => i.trim())
    );
  }
}
