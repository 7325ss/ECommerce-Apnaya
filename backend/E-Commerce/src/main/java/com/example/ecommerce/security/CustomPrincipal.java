
package com.example.ecommerce.security;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class CustomPrincipal {
    private Long id;
    private String role; // ROLE_ADMIN or ROLE_CUSTOMER
    private String subject; // original subject
}
