package com.shopnest.backend.data;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.shopnest.backend.entity.Product;
import com.shopnest.backend.repository.ProductRepository;

@Component
public class ProductDataLoader implements CommandLineRunner {

    private final ProductRepository productRepository;

    public ProductDataLoader(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @Override
    public void run(String... args) {
        if (productRepository.count() == 0) {
            productRepository.save(new Product(
                    "Classic White Sneakers", "Fashion", 1499, 1999, 4.6,
                    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
                    "Comfortable everyday sneakers with a simple design."));

            productRepository.save(new Product(
                    "Wireless Headphones", "Electronics", 2299, 2999, 4.5,
                    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
                    "Wireless headphones for music and everyday use."));

            productRepository.save(new Product(
                    "Everyday Backpack", "Fashion", 999, 1299, 4.4,
                    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700",
                    "A practical backpack for daily essentials."));

            productRepository.save(new Product(
                    "Smart Watch", "Electronics", 1899, 2499, 4.3,
                    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
                    "A simple smart watch for everyday activities."));

            productRepository.save(new Product(
                    "Ceramic Coffee Mug", "Home", 349, 499, 4.7,
                    "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=700",
                    "A ceramic mug for coffee, tea and other hot drinks."));

            productRepository.save(new Product(
                    "Desk Lamp", "Home", 799, 999, 4.2,
                    "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700",
                    "A useful lamp for a study table or workspace."));

            productRepository.save(new Product(
                    "Travel Water Bottle", "Home", 499, 699, 4.5,
                    "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=700",
                    "A reusable bottle for travel and everyday use."));

            productRepository.save(new Product(
                    "Classic Sunglasses", "Fashion", 699, 899, 4.1,
                    "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700",
                    "Classic sunglasses for everyday styling."));
        }
    }
}
