
package com.example.ecommerce.cart;

import com.example.ecommerce.catalog.Product;
import com.example.ecommerce.catalog.ProductRepository;
import com.example.ecommerce.dto.CartItemDTO;
import com.example.ecommerce.exception.BadRequestException;
import com.example.ecommerce.exception.NotFoundException;
import com.example.ecommerce.user.Customer;
import com.example.ecommerce.user.CustomerRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CartService {

    private final CartItemRepository cartRepo;
    private final ProductRepository productRepo;
    private final CustomerRepository customerRepo;

    public CartService(CartItemRepository cartRepo, ProductRepository productRepo, CustomerRepository customerRepo) {
        this.cartRepo = cartRepo;
        this.productRepo = productRepo;
        this.customerRepo = customerRepo;
    }

    public List<CartItemDTO> list(Long userId) {
        return cartRepo.findByUser_UserId(userId).stream().map(this::toDto).collect(Collectors.toList());
    }

    public List<CartItemDTO> addOrIncrement(Long userId, Long productId, Long qty) {
        if (qty == null || qty <= 0) throw new BadRequestException("Quantity must be > 0");
        Customer user = customerRepo.findById(userId).orElseThrow(() -> new NotFoundException("User not found"));
        Product product = productRepo.findById(productId).orElseThrow(() -> new NotFoundException("Product not found"));
        CartItem item = cartRepo.findByUser_UserIdAndProduct_ProductId(userId, productId).orElse(null);
        if (item == null) {
            item = CartItem.builder().user(user).product(product).quantity(qty).addedAt(Instant.now()).build();
        } else {
            item.setQuantity(item.getQuantity() + qty);
        }
        cartRepo.save(item);
        return list(userId);
    }

    public List<CartItemDTO> updateQuantity(Long userId, Long productId, Long qty) {
        if (qty == null || qty <= 0) throw new BadRequestException("Quantity must be > 0");
        CartItem item = cartRepo.findByUser_UserIdAndProduct_ProductId(userId, productId)
                .orElseThrow(() -> new NotFoundException("Item not found in cart"));
        item.setQuantity(qty);
        cartRepo.save(item);
        return list(userId);
    }

    public List<CartItemDTO> removeItem(Long userId, Long productId) {
        CartItem item = cartRepo.findByUser_UserIdAndProduct_ProductId(userId, productId).orElse(null);
        if (item != null) cartRepo.delete(item);
        return list(userId);
    }

    public void clear(Long userId) {
        cartRepo.deleteByUser_UserId(userId);
    }

    public double total(Long userId) {
        return cartRepo.findByUser_UserId(userId).stream().mapToDouble(ci -> ci.getProduct().getPrice() * ci.getQuantity()).sum();
    }

    private CartItemDTO toDto(CartItem ci) {
        return CartItemDTO.builder()
                .productId(ci.getProduct().getProductId())
                .productName(ci.getProduct().getName())
                .imageUrl(ci.getProduct().getImageUrl())
                .unitPrice(ci.getProduct().getPrice())
                .quantity(ci.getQuantity())
                .subTotal(ci.getProduct().getPrice() * ci.getQuantity())
                .build();
    }
}
