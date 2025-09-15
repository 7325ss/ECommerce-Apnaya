
package com.example.ecommerce.order;

import com.example.ecommerce.cart.CartService;
import com.example.ecommerce.dto.OrderDTO;
import com.example.ecommerce.dto.PagedResponse;
import com.example.ecommerce.user.CustomerRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepo;
    private final CustomerRepository customerRepo;
    private final CartService cartService;

    public OrderService(OrderRepository orderRepo, CustomerRepository customerRepo, CartService cartService) {
        this.orderRepo = orderRepo;
        this.customerRepo = customerRepo;
        this.cartService = cartService;
    }

    public OrderDTO checkout(Long userId) {
        double total = cartService.total(userId);
        OrderEntity order = OrderEntity.builder()
                .user(customerRepo.findById(userId).orElseThrow())
                .orderDate(Instant.now())
                .status("pending")
                .totalAmount(total)
                .build();
        order = orderRepo.save(order);
        cartService.clear(userId);
        return toDto(order);
    }

    public PagedResponse<OrderDTO> myOrders(Long userId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<OrderEntity> p = orderRepo.findByUser_UserId(userId, pageable);
        List<OrderDTO> content = p.map(this::toDto).getContent();
        return new PagedResponse<>(content, p.getNumber(), p.getSize(), p.getTotalElements(), p.getTotalPages());
    }

    private OrderDTO toDto(OrderEntity e) {
        return OrderDTO.builder()
                .orderId(e.getOrderId())
                .orderDate(e.getOrderDate())
                .status(e.getStatus())
                .totalAmount(e.getTotalAmount())
                .build();
    }
}
