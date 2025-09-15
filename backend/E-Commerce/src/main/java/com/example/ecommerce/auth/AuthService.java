
package com.example.ecommerce.auth;

import com.example.ecommerce.security.JwtService;
import com.example.ecommerce.user.AdminUser;
import com.example.ecommerce.user.AdminUserRepository;
import com.example.ecommerce.user.Customer;
import com.example.ecommerce.user.CustomerRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

@Service
public class AuthService {

    private final CustomerRepository customerRepo;
    private final AdminUserRepository adminRepo;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(CustomerRepository customerRepo, AdminUserRepository adminRepo, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.customerRepo = customerRepo;
        this.adminRepo = adminRepo;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public String registerCustomer(String name, String email, String rawPassword, String phone, String address) {
        Customer c = Customer.builder()
                .name(name)
                .email(email)
                .passwordHash(passwordEncoder.encode(rawPassword))
                .phoneNumber(phone)
                .address(address)
                .joinedOn(Instant.now())
                .build();
        c = customerRepo.save(c);
        Map<String,Object> claims = new HashMap<>();
        claims.put("role", "ROLE_CUSTOMER");
        claims.put("id", c.getUserId());
        return jwtService.generateToken(claims, "customer|" + c.getUserId());
    }

    public String loginCustomer(String email, String rawPassword) {
        Customer c = customerRepo.findByEmail(email).orElseThrow(() -> new RuntimeException("Invalid credentials"));
        if (!passwordEncoder.matches(rawPassword, c.getPasswordHash())) {
            throw new RuntimeException("Invalid credentials");
        }
        Map<String,Object> claims = new HashMap<>();
        claims.put("role", "ROLE_CUSTOMER");
        claims.put("id", c.getUserId());
        return jwtService.generateToken(claims, "customer|" + c.getUserId());
    }

    public String loginAdmin(String usernameOrEmail, String rawPassword) {
        AdminUser a = adminRepo.findByUsername(usernameOrEmail).orElseGet(() -> adminRepo.findByEmail(usernameOrEmail).orElse(null));
        if (a == null || !passwordEncoder.matches(rawPassword, a.getPasswordHash())) {
            throw new RuntimeException("Invalid credentials");
        }
        Map<String,Object> claims = new HashMap<>();
        claims.put("role", "ROLE_ADMIN");
        claims.put("id", a.getAdminId());
        return jwtService.generateToken(claims, "admin|" + a.getAdminId());
    }
}
