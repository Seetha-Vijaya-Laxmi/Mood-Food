package com.moodfood.mood_food_backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name= "foods")
@Data
public class Food {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String mood;
    @Column(name = "is_vegetarian")
    private boolean isVegetarian;
    @Column(name = "food_keyword")
    private String foodKeyword;
    private String reason;
    @Column(columnDefinition = "TEXT")
    private String instructions;
    private String imageUrl;
}
