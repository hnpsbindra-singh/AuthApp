package com.testing.springpractice.authapp.DTO;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProfileResponse {
    private Long Id;
    private String Name;
    private String username;
    private String password;
    private boolean Isverified;
}
