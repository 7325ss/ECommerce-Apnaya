
package com.example.ecommerce.catalog;

import com.example.ecommerce.dto.PagedResponse;
import com.example.ecommerce.dto.ProductDTO;
import com.example.ecommerce.exception.NotFoundException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepo;
    private final CategoryRepository categoryRepo;

    public ProductService(ProductRepository productRepo, CategoryRepository categoryRepo) {
        this.productRepo = productRepo;
        this.categoryRepo = categoryRepo;
    }

    public PagedResponse<ProductDTO> search(String q, Long categoryId, Double minPrice, Double maxPrice, int page, int size, String sortBy, String direction) {
        Sort sort = Sort.by(direction != null && direction.equalsIgnoreCase("desc") ? Sort.Direction.DESC : Sort.Direction.ASC,
                (sortBy == null || sortBy.isBlank()) ? "name" : sortBy);
        Pageable pageable = PageRequest.of(page, size, sort);
        Specification<Product> spec = Specification.where(ProductSpecifications.nameContains(q))
                .and(ProductSpecifications.categoryIdEquals(categoryId))
                .and(ProductSpecifications.priceGte(minPrice))
                .and(ProductSpecifications.priceLte(maxPrice));
        Page<Product> pg = productRepo.findAll(spec, pageable);
        List<ProductDTO> content = pg.map(this::toDto).getContent();
        return new PagedResponse<>(content, pg.getNumber(), pg.getSize(), pg.getTotalElements(), pg.getTotalPages());
    }

    public ProductDTO create(ProductDTO dto) {
        Category cat = null;
        if (dto.getCategoryId() != null) {
            cat = categoryRepo.findById(dto.getCategoryId()).orElseThrow(() -> new NotFoundException("Category not found"));
        }
        Product p = new Product();
        p.setName(dto.getName());
        p.setDescription(dto.getDescription());
        p.setPrice(dto.getPrice());
        p.setStockQuantity(dto.getStockQuantity());
        p.setCategory(cat);
        p.setImageUrl(dto.getImageUrl());
        p.setCreatedAt(Instant.now());
        p.setUpdatedAt(Instant.now());
        p = productRepo.save(p);
        return toDto(p);
    }

    public ProductDTO update(Long id, ProductDTO dto) {
        Product p = productRepo.findById(id).orElseThrow(() -> new NotFoundException("Product not found"));
        if (dto.getName() != null) p.setName(dto.getName());
        if (dto.getDescription() != null) p.setDescription(dto.getDescription());
        if (dto.getPrice() != null) p.setPrice(dto.getPrice());
        if (dto.getStockQuantity() != null) p.setStockQuantity(dto.getStockQuantity());
        if (dto.getCategoryId() != null) {
            p.setCategory(categoryRepo.findById(dto.getCategoryId()).orElseThrow(() -> new NotFoundException("Category not found")));
        }
        if (dto.getImageUrl() != null) p.setImageUrl(dto.getImageUrl());
        p.setUpdatedAt(Instant.now());
        p = productRepo.save(p);
        return toDto(p);
    }

    public void delete(Long id) {
        if (!productRepo.existsById(id)) throw new NotFoundException("Product not found");
        productRepo.deleteById(id);
    }

    public ProductDTO getById(Long id) {
        return toDto(productRepo.findById(id).orElseThrow(() -> new NotFoundException("Product not found")));
    }

    private ProductDTO toDto(Product p) {
        return ProductDTO.builder()
                .productId(p.getProductId())
                .name(p.getName())
                .description(p.getDescription())
                .price(p.getPrice())
                .stockQuantity(p.getStockQuantity())
                .categoryId(p.getCategory() != null ? p.getCategory().getCategoryId() : null)
                .categoryName(p.getCategory() != null ? p.getCategory().getName() : null)
                .imageUrl(p.getImageUrl())
                .createdAt(p.getCreatedAt())
                .updatedAt(p.getUpdatedAt())
                .build();
    }
}
