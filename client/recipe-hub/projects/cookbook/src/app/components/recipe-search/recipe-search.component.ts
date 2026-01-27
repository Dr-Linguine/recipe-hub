import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CloseIconComponent, SearchIconComponent } from '../icons';

@Component({
  selector: 'app-recipe-search',
  standalone: true,
  imports: [CommonModule, FormsModule, CloseIconComponent, SearchIconComponent],
  templateUrl: './recipe-search.component.html',
  styleUrl: './recipe-search.component.css'
})
export class RecipeSearchComponent {
  @Output() searchChange = new EventEmitter<string>();
  @Output() cuisineFilterChange = new EventEmitter<string>();
  @Output() difficultyFilterChange = new EventEmitter<string>();
  @Output() ratingFilterChange = new EventEmitter<number>();
  @Output() toggleSidebar = new EventEmitter<void>();

  protected searchQuery = '';
  protected selectedCuisine = '';
  protected selectedDifficulty = '';
  protected minRating = 0;

  cuisineOptions = ['Italian', 'Thai', 'Asian', 'Mexican', 'Indian', 'Mediterranean', 'Japanese'];
  difficultyOptions = ['Easy', 'Medium', 'Hard'];

  onSearchChange(value: string): void {
    this.searchQuery = value;
    this.searchChange.emit(value);
  }

  onCuisineChange(cuisine: string): void {
    this.selectedCuisine = cuisine === this.selectedCuisine ? '' : cuisine;
    this.cuisineFilterChange.emit(this.selectedCuisine);
  }

  onDifficultyChange(difficulty: string): void {
    this.selectedDifficulty = difficulty === this.selectedDifficulty ? '' : difficulty;
    this.difficultyFilterChange.emit(this.selectedDifficulty);
  }

  onRatingChange(rating: number): void {
    this.minRating = rating;
    this.ratingFilterChange.emit(rating);
  }

  clearFilters(): void {
    this.searchQuery = '';
    this.selectedCuisine = '';
    this.selectedDifficulty = '';
    this.minRating = 0;

    this.searchChange.emit('');
    this.cuisineFilterChange.emit('');
    this.difficultyFilterChange.emit('');
    this.ratingFilterChange.emit(0);
  }

  onToggleSidebar(): void {
    this.toggleSidebar.emit();
  }
}
