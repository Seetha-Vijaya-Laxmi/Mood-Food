package com.moodfood.mood_food_backend.service;
import com.moodfood.mood_food_backend.dto.RecipeResponse;
import com.moodfood.mood_food_backend.model.Food;
import com.moodfood.mood_food_backend.repository.FoodRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class MoodFoodService {

    private final FoodRepository foodRepository;

    // We no longer need RestTemplate!
    public MoodFoodService(FoodRepository foodRepository) {
        this.foodRepository = foodRepository;
    }
    public RecipeResponse getRecipeById(Long id) {
        // Find the food entity or throw an error if it doesn't exist
        Food food = foodRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Recipe not found with id: " + id));

        // Convert the Entity to the DTO your frontend expects
        return new RecipeResponse(
                food.getId(),
                food.getFoodKeyword(),
                food.getImageUrl(),
                food.getInstructions(),
                food.isVegetarian(),
                food.getMood()
        );
    }

    public List<RecipeResponse> getRecipesForMood(String mood, boolean isVegOnly) {

        // 1. Fetch the full food objects (including instructions) from your DB
        List<Food> foodOptions = isVegOnly
                ? foodRepository.findByMoodAndIsVegetarianTrue(mood)
                : foodRepository.findByMood(mood);

        // 2. Simply map the DB results to your DTO
        return foodOptions.stream().map(food -> {
            RecipeResponse response = new RecipeResponse();
            response.setId(food.getId());
            response.setMood(food.getMood());
            response.setReason(food.getReason());
            response.setVegetarian(food.isVegetarian());

            // These now come directly from your local Food table!
            response.setFoodName(food.getFoodKeyword());
            response.setInstructions(food.getInstructions());
            response.setImageUrl(food.getImageUrl());

            return response;
        }).collect(Collectors.toList());
    }
}