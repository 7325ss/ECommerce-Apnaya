
# E-commerce Spring Boot Backend

A minimal Spring Boot 3 application implementing:

- Users (customers) and Admin users (separate tables) with JWT auth
- Products with search, sort, filter, pagination
- Cart: add, update quantity, remove, list
- Orders: checkout creates order (no order items in given schema) and list my orders
- Role-based security (ROLE_ADMIN, ROLE_CUSTOMER)

## Tech
- Java 17, Spring Boot 3.3
- Spring Web, JPA (Hibernate), Security (JWT), Validation
- PostgreSQL (schema `backend`)
- OpenAPI UI at `/swagger-ui/index.html`

## Run locally
1. Ensure PostgreSQL is running and create database `ecommerce`:
   ```sql
   CREATE DATABASE ecommerce;
   ```
2. Update `src/main/resources/application.properties` with your DB credentials and a strong `app.jwt.secret` (base64 256-bit).
3. Build & run:
   ```bash
   mvn clean package && java -jar target/ecommerce-backend-0.0.1-SNAPSHOT.jar
   ```
   or
   ```bash
   mvn spring-boot:run
   ```

On startup, `schema.sql` creates the required tables in schema `backend` if not present.

## API overview

### Auth
- `POST /api/auth/customer/register` → body `{ name, email, password, phoneNumber?, address? }` → `{"token","role"}`
- `POST /api/auth/customer/login` → body `{ email, password }` → JWT
- `POST /api/auth/admin/login` → body `{ usernameOrEmail, password }` → JWT

### Products (public)
- `GET /api/products?q=&categoryId=&minPrice=&maxPrice=&page=0&size=10&sortBy=name&direction=asc`
- `GET /api/products/{id}`

### Admin-only
- `POST /api/admin/products` (JSON `ProductDTO`)
- `PUT /api/admin/products/{id}`
- `DELETE /api/admin/products/{id}`

### Cart (customer-only, Bearer token)
- `GET /api/cart`
- `POST /api/cart/items` → `{ productId, quantity }` (adds or increments)
- `PUT /api/cart/items` → `{ productId, quantity }` (sets quantity)
- `DELETE /api/cart/items/{productId}`

### Orders (customer-only)
- `POST /api/orders/checkout`
- `GET /api/orders/my?page=0&size=10`

## Notes
- Money fields use `Double` per user preference; for production, prefer `BigDecimal`.
- The provided schema has no `order_items`; this implementation stores only order header. To capture line items, add a table `order_items` and extend code.
- Product listing supports search (name contains), filter by category and price bounds, sorting on any field, and pagination.

## Seed an admin user
Insert an admin user manually (password is BCrypt hash):
```sql
INSERT INTO backend.admin_users(username, email, password_hash)
VALUES ('admin', 'admin@example.com', '$2a$10$QWaH7l5c8qR7Wg3v2o3UQe7jCwVwq1QH1S8QzYJp5m7fNS8p3q0g2');
-- plaintext of above hash is: Admin@123
```

Then login:
```http
POST /api/auth/admin/login
{ "usernameOrEmail": "admin", "password": "Admin@123" }
```

