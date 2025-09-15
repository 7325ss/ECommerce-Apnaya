
package com.example.ecommerce.dto;

import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class CartUpdateRequest {
    private Long productId;
    private Long quantity;
}
