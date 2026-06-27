import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Food } from '../models/food.model';

@Injectable({ providedIn: 'root' })
export class FoodService {
  private http = inject(HttpClient);
  // Matches your @RequestMapping("/api")
  private apiUrl = 'http://localhost:8080/api/recipes';

  /**
   * Matches your Backend: @GetMapping("/recipes")
   * with @RequestParam mood and @RequestParam isVeg
   */
  getFoodsByMood(mood: string, isVeg: boolean = false): Observable<Food[]> {
    const params = new HttpParams()
      .set('mood', mood)
      .set('isVeg', isVeg.toString());

    return this.http.get<Food[]>(this.apiUrl, { params });
  }

  // To get a single recipe for the 3rd page
  getFoodById(id: string): Observable<Food> {
    // encodeURIComponent handles spaces, &, ?, and other risky characters
    const safeId = encodeURIComponent(id);
    return this.http.get<Food>(`http://localhost:8080/api/recipes/${safeId}`);
  }

}
