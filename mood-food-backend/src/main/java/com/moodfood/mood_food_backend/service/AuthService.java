package com.moodfood.mood_food_backend.service;

import com.moodfood.mood_food_backend.dto.RegisterRequest;
import com.moodfood.mood_food_backend.model.Users;
import com.moodfood.mood_food_backend.repository.UserRepository;
import com.moodfood.mood_food_backend.security.JwtUtils;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;

    public AuthService(UserRepository userRepository, BCryptPasswordEncoder encoder, JwtUtils jwtUtils) {
        this.userRepository = userRepository;
        this.passwordEncoder = encoder;
        this.jwtUtils = jwtUtils;
    }

    public String registerUser(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username is already taken");
        }
        Users user = new Users();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        userRepository.save(user);
        return "Registration Successful!";
    }

    public String loginUser(String username, String password) {
        return userRepository.findByUsername(username)
                .filter(u -> passwordEncoder.matches(password, u.getPassword()))
                .map(u -> jwtUtils.generateToken(username))
                .orElseThrow(() -> new RuntimeException("Invalid Credentials"));
    }
}
