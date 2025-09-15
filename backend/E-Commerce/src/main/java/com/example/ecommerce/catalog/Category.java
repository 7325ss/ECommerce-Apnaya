
package com.example.ecommerce.catalog;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "categories", schema = "backend")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Category {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "category_id")
    private Long categoryId;

    @Column(nullable = false)
    private String name;

    private String description;
}
