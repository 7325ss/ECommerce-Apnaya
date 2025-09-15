
package com.example.ecommerce.security;

import com.example.ecommerce.user.AdminUser;
import com.example.ecommerce.user.AdminUserRepository;
import com.example.ecommerce.user.Customer;
import com.example.ecommerce.user.CustomerRepository;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collection;
import java.util.List;

@Service
public class CompositeUserDetailsService implements UserDetailsService {

    private final AdminUserRepository adminRepo;
    private final CustomerRepository customerRepo;

    public CompositeUserDetailsService(AdminUserRepository adminRepo, CustomerRepository customerRepo) {
        this.adminRepo = adminRepo;
        this.customerRepo = customerRepo;
    }

    @Override
    public UserDetails loadUserByUsername(String usernameOrEmail) throws UsernameNotFoundException {
        AdminUser admin = adminRepo.findByUsername(usernameOrEmail).orElseGet(() -> adminRepo.findByEmail(usernameOrEmail).orElse(null));
        if (admin != null) {
            Collection<? extends GrantedAuthority> auth = List.of(new SimpleGrantedAuthority("ROLE_ADMIN"));
            return new User("admin:" + admin.getAdminId(), admin.getPasswordHash(), auth);
        }
        Customer customer = customerRepo.findByEmail(usernameOrEmail).orElseThrow(() -> new UsernameNotFoundException("User not found"));
        Collection<? extends GrantedAuthority> auth = List.of(new SimpleGrantedAuthority("ROLE_CUSTOMER"));
        return new User("customer:" + customer.getUserId(), customer.getPasswordHash(), auth);
    }
}
