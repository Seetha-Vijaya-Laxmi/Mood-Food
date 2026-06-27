package com.moodfood.mood_food_backend.controller;

import com.moodfood.mood_food_backend.dto.RecipeResponse;
import com.moodfood.mood_food_backend.service.MoodFoodService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:4200")
public class MoodController {
    private final MoodFoodService moodFoodService;

    public MoodController(MoodFoodService moodFoodService) {
        this.moodFoodService = moodFoodService;
    }

    @GetMapping("/recipes")
    public List<RecipeResponse> getFoodByMood(
            @RequestParam String mood,
            @RequestParam(defaultValue = "false") boolean isVeg) {
        return moodFoodService.getRecipesForMood(mood, isVeg);
    }

    @GetMapping("/recipes/{id}")
    public RecipeResponse getRecipeById(@PathVariable Long id) {
        // This calls a new method in your service to fetch one item
        return moodFoodService.getRecipeById(id);
    }
}
