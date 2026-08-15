-- sample_business.sql
-- Run this to create and populate the sample database

CREATE DATABASE IF NOT EXISTS business_db;
USE business_db;

-- SALES TABLE
CREATE TABLE IF NOT EXISTS sales (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    revenue DECIMAL(10,2) NOT NULL,
    quantity INT NOT NULL,
    sale_date DATE NOT NULL,
    region VARCHAR(50) NOT NULL,
    customer_id INT
);

-- PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    stock INT DEFAULT 0,
    supplier VARCHAR(100)
);

-- CUSTOMERS TABLE
CREATE TABLE IF NOT EXISTS customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    city VARCHAR(50),
    country VARCHAR(50),
    joined_date DATE
);

-- ORDERS TABLE
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT,
    product_id INT,
    quantity INT NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    order_date DATE NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    FOREIGN KEY (customer_id) REFERENCES customers(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- INSERT SAMPLE DATA

-- Products
INSERT INTO products (name, category, price, stock, supplier) VALUES
('Laptop Pro', 'Electronics', 75000.00, 50, 'TechCorp'),
('Wireless Mouse', 'Electronics', 1500.00, 200, 'TechCorp'),
('Office Chair', 'Furniture', 12000.00, 30, 'FurnishCo'),
('Standing Desk', 'Furniture', 25000.00, 20, 'FurnishCo'),
('Python Course', 'Education', 5000.00, 999, 'LearnHub'),
('Java Course', 'Education', 4500.00, 999, 'LearnHub'),
('Smartphone', 'Electronics', 45000.00, 75, 'MobileTech'),
('Headphones', 'Electronics', 8000.00, 100, 'AudioPro');

-- Customers
INSERT INTO customers (name, email, city, country, joined_date) VALUES
('Neha Sharma', 'neha@example.com', 'Gurgaon', 'India', '2024-01-15'),
('Rahul Gupta', 'rahul@example.com', 'Mumbai', 'India', '2024-02-20'),
('Priya Singh', 'priya@example.com', 'Delhi', 'India', '2024-03-10'),
('Amit Kumar', 'amit@example.com', 'Bangalore', 'India', '2024-04-05'),
('Sunita Verma', 'sunita@example.com', 'Pune', 'India', '2024-05-12');

-- Sales Data
INSERT INTO sales (product_name, category, revenue, quantity, sale_date, region, customer_id) VALUES
('Laptop Pro', 'Electronics', 75000.00, 1, '2026-01-10', 'North', 1),
('Wireless Mouse', 'Electronics', 3000.00, 2, '2026-01-15', 'South', 2),
('Office Chair', 'Furniture', 24000.00, 2, '2026-02-05', 'East', 3),
('Python Course', 'Education', 15000.00, 3, '2026-02-20', 'West', 4),
('Smartphone', 'Electronics', 90000.00, 2, '2026-03-01', 'North', 5),
('Headphones', 'Electronics', 16000.00, 2, '2026-03-15', 'South', 1),
('Standing Desk', 'Furniture', 50000.00, 2, '2026-04-10', 'East', 2),
('Java Course', 'Education', 22500.00, 5, '2026-04-25', 'West', 3),
('Laptop Pro', 'Electronics', 150000.00, 2, '2026-05-05', 'North', 4),
('Wireless Mouse', 'Electronics', 7500.00, 5, '2026-05-20', 'South', 5);

-- Orders
INSERT INTO orders (customer_id, product_id, quantity, total_amount, order_date, status) VALUES
(1, 1, 1, 75000.00, '2026-01-10', 'delivered'),
(2, 2, 2, 3000.00, '2026-01-15', 'delivered'),
(3, 3, 2, 24000.00, '2026-02-05', 'delivered'),
(4, 5, 3, 15000.00, '2026-02-20', 'delivered'),
(5, 7, 2, 90000.00, '2026-03-01', 'processing'),
(1, 8, 2, 16000.00, '2026-03-15', 'shipped'),
(2, 4, 2, 50000.00, '2026-04-10', 'delivered'),
(3, 6, 5, 22500.00, '2026-04-25', 'delivered');

SELECT 'Database setup complete!' as message;
