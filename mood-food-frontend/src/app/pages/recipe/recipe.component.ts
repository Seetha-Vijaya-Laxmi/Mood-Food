import { Component, OnInit, OnDestroy, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FoodService } from '../../services/food.service';
import { Food } from '../../models/food.model';

@Component({
  standalone: true,
  templateUrl: './recipe.component.html',
  styleUrls: ['./recipe.component.css']
})
export class RecipeComponent implements OnInit, OnDestroy {

  private route = inject(ActivatedRoute);
  private foodService = inject(FoodService);
  
  food = signal<Food | null>(null);

  recipeSections = signal<{
    stats: string[],
    ingredients: string[],
    steps: string[]
  }>({
    stats: [],
    ingredients: [],
    steps: []
  });

  currentPage = signal(0);

  nextPage() {
    this.currentPage.update(p => (p + 1) % 3);
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.foodService.getFoodById(id).subscribe({
        next: (data) => {
          this.food.set(data);
          this.currentPage.set(0);

          if (data.instructions) {
            this.parse(data.instructions);
          }
        }
      })
    }
  }

  ngOnDestroy() {
    // Cleanup if needed
  }

  parse(text: string) {
    if (!text) return;

    // Normalize line breaks and clean up
    const normalized = text.replace(/\r\n/g, '\n').trim();

    // Use more robust regex to find sections
    const statsMatch = normalized.match(/^(.*?)INGREDIENTS:/is);
    const ingredientsMatch = normalized.match(/INGREDIENTS:\s*([\s\S]*?)(?=\s*STEPS:|$)/i);
    const stepsMatch = normalized.match(/STEPS:\s*([\s\S]*)/i);

    const statsPart = statsMatch?.[1] || '';
    const ingredientsPart = ingredientsMatch?.[1] || '';
    const stepsPart = stepsMatch?.[1] || '';

    this.recipeSections.set({
      stats: statsPart
        .split(/[|,\n]/)
        .map(s => s.trim().replace(/^[-*•]\s*/, ''))
        .filter(s => s.length > 1 && !s.toUpperCase().includes('INGREDIENTS:')),

      ingredients: ingredientsPart
        .split(/[,\n]/)
        .map(i => i.trim().replace(/^[-*•]\s*/, ''))
        .filter(i => i.length > 1),

      steps: stepsPart
        .split(/(?:\r?\n)+\d+\.\s*|(?:\r?\n)+/)
        .map(s => s.trim().replace(/^\d+\.\s*/, ''))
        .filter(s => s.length > 5)
    });
  }
}
