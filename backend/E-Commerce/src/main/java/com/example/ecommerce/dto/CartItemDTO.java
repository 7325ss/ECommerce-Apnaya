
package com.example.ecommerce.dto;

import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class CartItemDTO {
    private Long productId;
    private String productName;
    private String imageUrl;
    private Double unitPrice;
    private Long quantity;
    private Double subTotal;
}
