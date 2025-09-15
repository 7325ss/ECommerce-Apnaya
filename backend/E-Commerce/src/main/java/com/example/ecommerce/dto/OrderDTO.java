
package com.example.ecommerce.dto;

import lombok.*;
import java.time.Instant;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class OrderDTO {
    private Long orderId;
    private Instant orderDate;
    private String status;
    private Double totalAmount;
}
