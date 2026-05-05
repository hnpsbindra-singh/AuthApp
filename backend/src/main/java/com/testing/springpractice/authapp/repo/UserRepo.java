package com.testing.springpractice.authapp.repo;

import com.testing.springpractice.authapp.models.user;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepo extends JpaRepository<user, Long> {
    user findByUsername(String email);
}
