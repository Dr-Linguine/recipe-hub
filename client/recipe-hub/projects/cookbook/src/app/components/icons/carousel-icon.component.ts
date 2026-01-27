import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-carousel-icon',
  standalone: true,
  template: `
    <svg [class]="iconClass" fill="currentColor" viewBox="0 0 24 24">
      <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z" />
    </svg>
  `
})
export class CarouselIconComponent {
  @Input() iconClass = 'w-5 h-5';
}
