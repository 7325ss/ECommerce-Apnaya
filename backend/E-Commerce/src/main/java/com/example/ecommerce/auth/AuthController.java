
package com.example.ecommerce.auth;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.ecommerce.dto.AdminLoginRequest;
import com.example.ecommerce.dto.CustomerLoginRequest;
import com.example.ecommerce.dto.JwtResponse;
import com.example.ecommerce.dto.RegisterRequest;

import jakarta.validation.Valid;

@RestController
@CrossOrigin("http://localhost:5173")
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/customer/register")
    public ResponseEntity<JwtResponse> register(@Valid @RequestBody RegisterRequest req) {
        String token = authService.registerCustomer(req.getName(), req.getEmail(), req.getPassword(), req.getPhoneNumber(), req.getAddress());
        return ResponseEntity.ok(new JwtResponse(token, "ROLE_CUSTOMER"));
    }

    @PostMapping("/customer/login")
    public ResponseEntity<JwtResponse> login(@Valid @RequestBody CustomerLoginRequest req) {
        String token = authService.loginCustomer(req.getEmail(), req.getPassword());
        return ResponseEntity.ok(new JwtResponse(token, "ROLE_CUSTOMER"));
    }

    @PostMapping("/admin/login")
    public ResponseEntity<JwtResponse> adminLogin(@Valid @RequestBody AdminLoginRequest req) {
        String token = authService.loginAdmin(req.getUsernameOrEmail(), req.getPassword());
        return ResponseEntity.ok(new JwtResponse(token, "ROLE_ADMIN"));
    }
}
