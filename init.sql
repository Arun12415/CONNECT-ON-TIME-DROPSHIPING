-- Connect on Time Database Initialization
-- This file is automatically executed when the database container starts for the first time

USE connectontime;

-- Create products table
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    category VARCHAR(100) NOT NULL,
    stock INT DEFAULT 0,
    image VARCHAR(255),
    description TEXT,
    supplier VARCHAR(100) DEFAULT 'manual',
    supplier_url VARCHAR(500),
    rating DECIMAL(2, 1) DEFAULT 4.5,
    reviews INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_category (category),
    INDEX idx_supplier (supplier)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    role ENUM('admin', 'customer') DEFAULT 'customer',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_number VARCHAR(50) NOT NULL UNIQUE,
    customer_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    address TEXT NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    payment_method VARCHAR(50),
    status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_order_number (order_number),
    INDEX idx_status (status),
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    INDEX idx_order_id (order_id),
    INDEX idx_product_id (product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default admin user (password: admin123)
-- Password is hashed with bcrypt
INSERT INTO users (email, password, name, role) VALUES 
('admin@connectontime.com', '$2a$10$YourHashedPasswordHere', 'Admin User', 'admin')
ON DUPLICATE KEY UPDATE email=email;

-- Insert sample products
INSERT INTO products (name, price, category, stock, image, description, rating, reviews) VALUES
('Wireless Earbuds Pro', 89.99, 'electronics', 45, '🎧', 'Premium wireless earbuds with noise cancellation', 4.5, 234),
('Smart Watch Series 6', 299.99, 'electronics', 23, '⌚', 'Advanced fitness tracking smartwatch', 4.8, 567),
('Designer Backpack', 79.99, 'fashion', 67, '🎒', 'Stylish and durable backpack', 4.6, 189),
('Yoga Mat Premium', 49.99, 'sports', 89, '🧘', 'Eco-friendly yoga mat with carrying strap', 4.7, 423),
('LED Desk Lamp', 45.99, 'home', 34, '💡', 'Adjustable LED desk lamp with USB charging', 4.4, 156),
('Portable Blender', 39.99, 'home', 56, '🥤', 'Rechargeable portable blender for smoothies', 4.3, 298),
('Running Shoes', 129.99, 'fashion', 12, '👟', 'Professional running shoes with great support', 4.9, 734),
('Skincare Set', 69.99, 'beauty', 78, '💆', 'Complete skincare routine set', 4.6, 445)
ON DUPLICATE KEY UPDATE name=name;

-- Insert sample orders
INSERT INTO orders (order_number, customer_name, email, phone, address, total, payment_method, status) VALUES
('ORD-001', 'John Doe', 'john@example.com', '+1234567890', '123 Main St, City, State 12345', 179.98, 'stripe', 'shipped'),
('ORD-002', 'Jane Smith', 'jane@example.com', '+1234567891', '456 Oak Ave, Town, State 67890', 89.99, 'paypal', 'pending'),
('ORD-003', 'Bob Johnson', 'bob@example.com', '+1234567892', '789 Pine Rd, Village, State 13579', 149.98, 'stripe', 'delivered')
ON DUPLICATE KEY UPDATE order_number=order_number;

-- Create index for better performance
CREATE INDEX idx_created_at ON products(created_at);
CREATE INDEX idx_price ON products(price);
CREATE INDEX idx_stock ON products(stock);

-- Grant privileges
GRANT ALL PRIVILEGES ON connectontime.* TO 'admin'@'%';
FLUSH PRIVILEGES;

-- Log initialization
SELECT 'Database initialized successfully!' AS message;
