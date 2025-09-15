
package com.example.ecommerce.order;

import com.example.ecommerce.dto.OrderDTO;
import com.example.ecommerce.dto.PagedResponse;
import com.example.ecommerce.security.SecurityUtils;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
@PreAuthorize("hasRole('CUSTOMER')")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping("/checkout")
    public ResponseEntity<OrderDTO> checkout() {
        Long userId = SecurityUtils.currentUserId();
        return ResponseEntity.ok(orderService.checkout(userId));
    }

    @GetMapping("/my")
    public ResponseEntity<PagedResponse<OrderDTO>> myOrders(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        Long userId = SecurityUtils.currentUserId();
        return ResponseEntity.ok(orderService.myOrders(userId, page, size));
    }
}
