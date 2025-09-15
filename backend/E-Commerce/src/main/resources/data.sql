-- Seed data for ecommerce-backend
-- This script assumes a fresh database. It creates categories, products and one admin user.

DELETE from backend.products;
DELETE from backend.categories;
DELETE from backend.admin_users;


-- ===== Categories =====
INSERT INTO backend.categories (name, description) VALUES ('Laptops', 'Portable computers for work and play');
INSERT INTO backend.categories (name, description) VALUES ('Mobiles', 'Smartphones and feature phones');
INSERT INTO backend.categories (name, description) VALUES ('Accessories', 'Computer and mobile accessories');
INSERT INTO backend.categories (name, description) VALUES ('Audio', 'Headphones, earbuds and speakers');
INSERT INTO backend.categories (name, description) VALUES ('Appliances', 'Home and kitchen appliances');

-- ===== Products =====
-- Laptops
INSERT INTO backend.products (name, description, price, stock_quantity, category_id, image_url)
VALUES ('ThinkPad E14 Gen 5', '14" business laptop with Ryzen 7, 16GB RAM, 512GB SSD', 58999.00, 15,
        (SELECT category_id FROM backend.categories WHERE name='Laptops'),
        'https://m.media-amazon.com/images/I/51n9ve6Tn+L._SX679_.jpg');
INSERT INTO backend.products (name, description, price, stock_quantity, category_id, image_url)
VALUES ('MacBook Air M2', '13.6" Retina, 8GB RAM, 256GB SSD', 99990.00, 10,
        (SELECT category_id FROM backend.categories WHERE name='Laptops'),
        'https://m.media-amazon.com/images/I/41UnYGu7AGL._SX300_SY300_QL70_FMwebp_.jpg');
INSERT INTO backend.products (name, description, price, stock_quantity, category_id, image_url)
VALUES ('Acer Aspire 5', '15.6" FHD, i5 12th Gen, 16GB RAM, 512GB SSD', 52990.00, 20,
        (SELECT category_id FROM backend.categories WHERE name='Laptops'),
        'https://m.media-amazon.com/images/I/71+2H96GHZL.jpg');

-- Mobiles
INSERT INTO backend.products (name, description, price, stock_quantity, category_id, image_url)
VALUES ('Pixel 7a', 'Google Tensor G2, 8GB/128GB, 64MP camera', 39999.00, 30,
        (SELECT category_id FROM backend.categories WHERE name='Mobiles'),
        'https://m.media-amazon.com/images/I/61LwaW2fLJL._SX679_.jpg');
INSERT INTO backend.products (name, description, price, stock_quantity, category_id, image_url)
VALUES ('iPhone 14', '6.1" Super Retina XDR, 128GB', 69990.00, 18,
        (SELECT category_id FROM backend.categories WHERE name='Mobiles'),
        'https://m.media-amazon.com/images/I/31wacBawB3L._SX300_SY300_QL70_FMwebp_.jpg');
INSERT INTO backend.products (name, description, price, stock_quantity, category_id, image_url)
VALUES ('OnePlus Nord CE 3', 'Snapdragon 782G, 8GB/128GB, 80W fast charge', 24999.00, 25,
        (SELECT category_id FROM backend.categories WHERE name='Mobiles'),
        'https://m.media-amazon.com/images/I/41TmlehQnaL._SX300_SY300_QL70_FMwebp_.jpg');

-- Accessories
INSERT INTO backend.products (name, description, price, stock_quantity, category_id, image_url)
VALUES ('Logitech MX Master 3S', 'Advanced wireless mouse with MagSpeed scrolling', 7999.00, 40,
        (SELECT category_id FROM backend.categories WHERE name='Accessories'),
        'https://m.media-amazon.com/images/I/61ni3t1ryQL._SX679_.jpg');
INSERT INTO backend.products (name, description, price, stock_quantity, category_id, image_url)
VALUES ('Anker 65W GaN Charger', 'Compact fast charger with 2x USB-C + 1x USB-A', 3499.00, 60,
        (SELECT category_id FROM backend.categories WHERE name='Accessories'),
        'https://m.media-amazon.com/images/I/51h3N12jqNL._SX679_.jpg');
INSERT INTO backend.products (name, description, price, stock_quantity, category_id, image_url)
VALUES ('Samsung T7 1TB SSD', 'Portable USB 3.2 Gen2 SSD, up to 1,050MB/s', 8999.00, 35,
        (SELECT category_id FROM backend.categories WHERE name='Accessories'),
        'https://m.media-amazon.com/images/I/31GEY-L018L._SY300_SX300_QL70_FMwebp_.jpg');

-- Audio
INSERT INTO backend.products (name, description, price, stock_quantity, category_id, image_url)
VALUES ('Sony WH-1000XM5', 'Wireless Noise Cancelling Headphones', 29990.00, 12,
        (SELECT category_id FROM backend.categories WHERE name='Audio'),
        'https://m.media-amazon.com/images/I/51aXvjzcukL._SX679_.jpg');
INSERT INTO backend.products (name, description, price, stock_quantity, category_id, image_url)
VALUES ('JBL Flip 6', 'Portable Bluetooth speaker, IP67', 10999.00, 50,
        (SELECT category_id FROM backend.categories WHERE name='Audio'),
        'https://m.media-amazon.com/images/I/41QBa9gm++L._SY300_SX300_.jpg');
INSERT INTO backend.products (name, description, price, stock_quantity, category_id, image_url)
VALUES ('Apple AirPods (3rd Gen)', 'Spatial audio with dynamic head tracking', 18990.00, 22,
        (SELECT category_id FROM backend.categories WHERE name='Audio'),
        'https://m.media-amazon.com/images/I/61jcsHsFN8L._AC_SX679_.jpg');

-- Appliances
INSERT INTO backend.products (name, description, price, stock_quantity, category_id, image_url)
VALUES ('Instant Pot Duo 7-in-1', 'Electric pressure cooker, 6L', 9990.00, 14,
        (SELECT category_id FROM backend.categories WHERE name='Appliances'),
        'https://m.media-amazon.com/images/I/51Un0zGSU-L._SX300_SY300_QL70_FMwebp_.jpg');
INSERT INTO backend.products (name, description, price, stock_quantity, category_id, image_url)
VALUES ('Dyson V8', 'Cordless vacuum cleaner', 32990.00, 8,
        (SELECT category_id FROM backend.categories WHERE name='Appliances'),
        'https://m.media-amazon.com/images/I/41p2By0rxQL._SY879_.jpg');

-- ===== Admin User (password: Admin@123) ===== $2a$10$QWaH7l5c8qR7Wg3v2o3UQe7jCwVwq1QH1S8QzYJp5m7fNS8p3q0g2
INSERT INTO backend.admin_users (username, email, password_hash)
VALUES ('admin', 'admin@example.com', '$2a$10$BDTOU.XRciSI0CN6/PREKeB3JAcOBJUrnJz4IxDRMMC8/V4RPLZWy');