
package com.example.ecommerce.cart;

import com.example.ecommerce.dto.CartItemDTO;
import com.example.ecommerce.dto.CartUpdateRequest;
import com.example.ecommerce.security.SecurityUtils;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@PreAuthorize("hasRole('CUSTOMER')")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping
    public ResponseEntity<List<CartItemDTO>> list() {
        Long userId = SecurityUtils.currentUserId();
        return ResponseEntity.ok(cartService.list(userId));
    }

    @PostMapping("/items")
    public ResponseEntity<List<CartItemDTO>> add(@RequestBody CartUpdateRequest req) {
        Long userId = SecurityUtils.currentUserId();
        return ResponseEntity.ok(cartService.addOrIncrement(userId, req.getProductId(), req.getQuantity()));
    }

    @PutMapping("/items")
    public ResponseEntity<List<CartItemDTO>> update(@RequestBody CartUpdateRequest req) {
        Long userId = SecurityUtils.currentUserId();
        return ResponseEntity.ok(cartService.updateQuantity(userId, req.getProductId(), req.getQuantity()));
    }

    @DeleteMapping("/items/{productId}")
    public ResponseEntity<List<CartItemDTO>> delete(@PathVariable Long productId) {
        Long userId = SecurityUtils.currentUserId();
        return ResponseEntity.ok(cartService.removeItem(userId, productId));
    }
}
