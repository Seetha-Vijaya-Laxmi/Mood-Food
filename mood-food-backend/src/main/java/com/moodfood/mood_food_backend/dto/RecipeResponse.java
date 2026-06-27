package com.moodfood.mood_food_backend.dto;

import lombok.Data;

@Data
public class RecipeResponse {
    private Long id;
    private String mood;
    private String foodName;
    private String instructions;
    private String imageUrl;
    private String reason;
    private boolean isVegetarian;

    public RecipeResponse(Long id, String foodKeyword, String imageUrl, String instructions, boolean vegetarian, String mood) {
        this.id = id;
        this.foodName = foodKeyword;
        this.imageUrl = imageUrl;
        this.instructions = instructions;
        this.isVegetarian = vegetarian;
        this.mood = mood;
    }

    public RecipeResponse() {

    }
}
