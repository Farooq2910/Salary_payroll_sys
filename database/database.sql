-- ============================================================
-- Salary Payroll Management System - Database Schema
-- ============================================================

CREATE DATABASE IF NOT EXISTS salary_payroll CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE salary_payroll;

-- ============================================================
-- TABLE: employees
-- ============================================================
CREATE TABLE IF NOT EXISTS employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    department VARCHAR(100) NOT NULL,
    designation VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(20) NOT NULL,
    date_of_joining DATE NOT NULL,
    basic_salary DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    status ENUM('Active','Inactive') DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================================
-- TABLE: users
-- ============================================================
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin','employee') NOT NULL DEFAULT 'employee',
    employee_id INT NULL,
    is_active TINYINT(1) DEFAULT 1,
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE SET NULL
);

-- ============================================================
-- TABLE: attendance
-- ============================================================
CREATE TABLE IF NOT EXISTS attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL,
    attendance_date DATE NOT NULL,
    status ENUM('Present','Absent','Leave','Half-Day') NOT NULL DEFAULT 'Absent',
    check_in TIME NULL,
    check_out TIME NULL,
    remarks VARCHAR(255) NULL,
    marked_by INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_attendance (employee_id, attendance_date),
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
);

-- ============================================================
-- TABLE: salary
-- ============================================================
CREATE TABLE IF NOT EXISTS salary (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL,
    month INT NOT NULL,
    year INT NOT NULL,
    basic_salary DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    hra DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    da DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    bonus DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    tax_deduction DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    pf_deduction DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    other_deductions DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    net_salary DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    days_present INT DEFAULT 0,
    days_absent INT DEFAULT 0,
    days_leave INT DEFAULT 0,
    payment_status ENUM('Pending','Paid') DEFAULT 'Pending',
    payment_date DATE NULL,
    remarks VARCHAR(255) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_salary (employee_id, month, year),
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
);

-- ============================================================
-- TABLE: leave_requests
-- ============================================================
CREATE TABLE IF NOT EXISTS leave_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL,
    leave_type ENUM('Sick Leave','Casual Leave','Earned Leave','Maternity Leave','Paternity Leave','Other') NOT NULL DEFAULT 'Casual Leave',
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    total_days INT NOT NULL DEFAULT 1,
    reason TEXT NOT NULL,
    status ENUM('Pending','Approved','Rejected') DEFAULT 'Pending',
    admin_remarks VARCHAR(255) NULL,
    approved_by INT NULL,
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
);

-- ============================================================
-- SEED DATA: Default Admin User (password: Admin@123)
-- ============================================================
INSERT INTO users (username, password_hash, role, employee_id) VALUES
('admin', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'admin', NULL);

-- ============================================================
-- SEED DATA: Sample Departments and Employees
-- ============================================================
INSERT INTO employees (employee_id, name, department, designation, email, phone, date_of_joining, basic_salary) VALUES
('EMP001', 'Ayesha Khan', 'Engineering', 'Senior Developer', 'ayesha.khan@company.com', '9876543210', '2022-01-15', 75000.00),
('EMP002', 'Bilal Ahmed', 'Engineering', 'Junior Developer', 'bilal.ahmed@company.com', '9876543211', '2023-03-01', 45000.00),
('EMP003', 'Sara Malik', 'HR', 'HR Manager', 'sara.malik@company.com', '9876543212', '2021-06-10', 60000.00),
('EMP004', 'Omar Sheikh', 'Finance', 'Accountant', 'omar.sheikh@company.com', '9876543213', '2022-08-20', 55000.00),
('EMP005', 'Fatima Noor', 'Marketing', 'Marketing Lead', 'fatima.noor@company.com', '9876543214', '2023-01-05', 58000.00);

-- ============================================================
-- SEED DATA: Employee User Accounts (password: Employee@123)
-- ============================================================
INSERT INTO users (username, password_hash, role, employee_id) VALUES
('ayesha.khan', '$2a$10$8K1p/a0dR1liWrZFsHtSE.JEhQs7BPIe0wCT.tHqRD2rJMcmcXcCy', 'employee', 1),
('bilal.ahmed', '$2a$10$8K1p/a0dR1liWrZFsHtSE.JEhQs7BPIe0wCT.tHqRD2rJMcmcXcCy', 'employee', 2),
('sara.malik', '$2a$10$8K1p/a0dR1liWrZFsHtSE.JEhQs7BPIe0wCT.tHqRD2rJMcmcXcCy', 'employee', 3),
('omar.sheikh', '$2a$10$8K1p/a0dR1liWrZFsHtSE.JEhQs7BPIe0wCT.tHqRD2rJMcmcXcCy', 'employee', 4),
('fatima.noor', '$2a$10$8K1p/a0dR1liWrZFsHtSE.JEhQs7BPIe0wCT.tHqRD2rJMcmcXcCy', 'employee', 5);
