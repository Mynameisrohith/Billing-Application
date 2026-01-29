package com.sudo.config;

import com.sudo.entity.UserEntity;
import com.sudo.repository.UserRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
public class DataInitializer {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostConstruct
    public void init() {

        // Check if admin already exists
        if (!userRepository.existsByEmail("admin@gmail.com")) {

            UserEntity admin = UserEntity.builder()
                    .userId(UUID.randomUUID().toString())
                    .name("Admins")
                    .email("admin@gmail.com")
                    .password(passwordEncoder.encode("admin1234"))
                    .role("ROLE_ADMIN")
                    .build();

            userRepository.save(admin);

            System.out.println("✅ Default ADMIN user created");
        } else {
            System.out.println("ℹ️ ADMIN user already exists");
        }
    }
}
