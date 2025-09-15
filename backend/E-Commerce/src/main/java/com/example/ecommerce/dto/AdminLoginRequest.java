
package com.example.ecommerce.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class AdminLoginRequest {
    @NotBlank
    private String usernameOrEmail;
    @NotBlank
    private String password;
}
