package com.moodfood.mood_food_backend.repository;

import com.moodfood.mood_food_backend.model.Food;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FoodRepository extends JpaRepository<Food,Long> {

    List<Food> findByMoodAndIsVegetarianTrue(String mood);
    List<Food> findByMood(String mood);

}
