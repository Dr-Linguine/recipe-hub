import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Recipe } from '../../models/recipe.model';
import { FlipCardComponent } from './flip-card/flip-card.component';

@Component({
  selector: 'app-recipe-carousel',
  standalone: true,
  imports: [CommonModule, FlipCardComponent],
  templateUrl: './recipe-carousel.component.html'
})
export class RecipeCarouselComponent {
  @Input() recipes = signal<Recipe[]>([]);
  protected currentIndex = signal(0);

  get currentRecipe(): () => Recipe {
    return () => this.recipes()[this.currentIndex()];
  }

  nextRecipe(): void {
    this.currentIndex.update(index => (index + 1) % this.recipes().length);
  }

  previousRecipe(): void {
    this.currentIndex.update(
      index => (index - 1 + this.recipes().length) % this.recipes().length
    );
  }

  goToRecipe(index: number): void {
    this.currentIndex.set(index);
  }
}
