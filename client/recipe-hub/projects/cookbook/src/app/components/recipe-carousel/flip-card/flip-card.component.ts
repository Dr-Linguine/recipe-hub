import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Recipe } from '../../../models/recipe.model';

@Component({
  selector: 'app-flip-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './flip-card.component.html',
  styleUrl: './flip-card.component.css'
})
export class FlipCardComponent {
  @Input() recipe!: Recipe;
  protected isFlipped = signal(false);

  toggleFlip(): void {
    this.isFlipped.update(value => !value);
  }
}
