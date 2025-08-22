CREATE DATABASE IF NOT EXISTS bike_stand;

USE bike_satnd;

CREATE TABLE Employees (
    emp_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    mobile_num VARCHAR(15),
    is_permanent BOOLEAN NOT NULL DEFAULT FALSE,
    shift ENUM('day', 'night') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE vehicle_details (
    vehicle_id INT PRIMARY KEY AUTO_INCREMENT,
    emp_id INT NOT NULL,
    vehicle_image VARCHAR(255),
    vehicle_number VARCHAR(20) NOT NULL,
    owner_name VARCHAR(100) NOT NULL,
    owner_mobile VARCHAR(15) NOT NULL,
    parking_location VARCHAR(100) NOT NULL,
    entry_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    exit_date TIMESTAMP NULL,
    total_days INT DEFAULT 0,
    total_amount DECIMAL(10,2) DEFAULT 0.00,
    status ENUM('active', 'released') DEFAULT 'active',
    payment_status ENUM('pending', 'paid') DEFAULT 'pending',
    released_at TIMESTAMP NULL,
    
    FOREIGN KEY (emp_id) REFERENCES Employees(emp_id),
    INDEX idx_vehicle_number (vehicle_number),
    INDEX idx_status (status),
    INDEX idx_payment_status (payment_status)
);

