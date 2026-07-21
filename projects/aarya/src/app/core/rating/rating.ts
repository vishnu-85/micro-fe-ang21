import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";

@Component(
{
  selector: 'app-rating',
  imports: [CommonModule],
  template: `<div class="rating">
  <span class="rating-value">{{ rating.toFixed(1) }}</span>

  <div class="stars">
    @for (star of stars; track $index) {
      @switch (star) {
        @case ('full') {
          <span class="star full">★</span>
        }

        @case ('half') {
          <span class="star half">★</span>
        }

        @default {
          <span class="star empty">★</span>
        }
      }
    }
  </div>
</div>`,
styleUrl: './rating.scss'
})
export class RatingComponent {
 @Input() rating:any = 5;
  maxStars = 5;

  get stars(): ('full' | 'half' | 'empty')[] {
    return Array.from({ length: this.maxStars }, (_, i) => {
      const star = i + 1; 
      
      if (this.rating.toFixed(1) >= star) return 'full';
      if (this.rating.toFixed(1) >= star - 0.5) return 'half';  //4.48 4.52
      return 'empty';
    });
  }
}