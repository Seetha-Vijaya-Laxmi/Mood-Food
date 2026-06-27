import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FoodService } from '../../services/food.service';
import { Food } from '../../models/food.model';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './suggestions.component.html',
  styleUrls: ['./suggestions.component.css']
})
export class SuggestionsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private foodService = inject(FoodService);

  moodParam = signal('');
  foods = signal<Food[]>([]);
  vegOnly = signal(false);

  filteredFoods = computed(() =>
    this.vegOnly()
      ? this.foods().filter(f => f.isVegetarian === true)
      : this.foods()
  );


  ngOnInit() {
    const mood = this.route.snapshot.paramMap.get('moodType') || '';
    this.moodParam.set(mood);
    this.loadFoods();
  }

  loadFoods() {
    this.foodService.getFoodsByMood(this.moodParam(), this.vegOnly())
      .subscribe({
        next: (data) => {

          const mappedFoods = data.map(item => ({
            ...item,
            isVegetarian: item.vegetarian   // ✅ mapping backend field to UI field
          }));

          console.log(mappedFoods); // debug

          this.foods.set(mappedFoods);
        },
        error: (err) => console.error(err)
      });
  }

  toggleVeg() {
    this.vegOnly.set(!this.vegOnly());
    this.loadFoods();
  }
}


