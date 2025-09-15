
package com.example.ecommerce.order;

import com.example.ecommerce.user.Customer;
import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;

@Entity
@Table(name = "orders", schema = "backend")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class OrderEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "order_id")
    private Long orderId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private Customer user;

    @Column(name = "order_date")
    private Instant orderDate;

    private String status;

    @Column(name = "total_amount")
    private Double totalAmount;
}
