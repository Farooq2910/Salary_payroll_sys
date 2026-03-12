# 🏦 Salary Payroll Management System

A full-stack web application for managing employee payroll, built with **Node.js + Express** (backend), **MySQL** (database), and **HTML/CSS/Bootstrap + JavaScript** (frontend), following **MVC architecture**.

---

## 🚀 Features

- ✅ **User Authentication** – Admin & Employee roles with session-based login
- 👥 **Employee Management** – Add, edit, delete, view employees
- 📅 **Attendance Management** – Daily marking (Present/Absent/Leave/Half-Day), monthly summary
- 💰 **Salary Calculation** – Auto-compute HRA, DA, Bonus, Tax, PF; Net Salary formula
- 🏖️ **Leave Management** – Employee apply, Admin approve/reject
- 📄 **Payslip Generation** – Preview & download PDF payslips
- 📊 **Admin Dashboard** – Stats cards + Chart.js charts (payroll trend, dept breakdown, attendance)
- 📈 **Reports** – Salary report, department payroll, monthly summary, attendance report

---

## 🗂️ Project Structure

```
D:\salary\
├── app.js                  # Main Express entry point
├── package.json
├── .env                    # Environment variables (edit this!)
├── database\
│   └── database.sql        # MySQL schema + seed data
├── config\
│   └── db.js               # MySQL connection pool
├── middleware\
│   └── auth.js             # Session auth middleware
├── models\
│   ├── User.js
│   ├── Employee.js
│   ├── Attendance.js
│   ├── Salary.js
│   └── LeaveRequest.js
├── controllers\
│   ├── authController.js
│   ├── employeeController.js
│   ├── attendanceController.js
│   ├── salaryController.js
│   ├── leaveController.js
│   ├── dashboardController.js
│   ├── reportController.js
│   └── payslipController.js
├── routes\
│   ├── auth.js
│   ├── employees.js
│   ├── attendance.js
│   ├── salary.js
│   ├── leave.js
│   ├── dashboard.js
│   ├── reports.js
│   └── payslip.js
├── views\
│   ├── login.html
│   ├── 404.html
│   ├── admin\
│   │   ├── dashboard.html
│   │   ├── employees.html
│   │   ├── attendance.html
│   │   ├── salary.html
│   │   ├── leave.html
│   │   ├── payslip.html
│   │   └── reports.html
│   └── employee\
│       └── dashboard.html
└── public\
    ├── css\style.css
    └── js\app.js
```

---

## ⚙️ Setup Instructions

### Step 1 – Prerequisites

Ensure you have installed:
- [Node.js](https://nodejs.org) (v18 or higher)
- [MySQL](https://dev.mysql.com/downloads/mysql/) (v8 or higher)

---

### Step 2 – Create the Database

Open **MySQL Workbench** or the MySQL CLI and run:

```sql
SOURCE D:/salary/database/database.sql;
```

Or paste the contents of `database/database.sql` into your MySQL client and execute it.

---

### Step 3 – Configure Environment

Edit `D:\salary\.env` and set your MySQL password:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=salary_payroll
SESSION_SECRET=payroll_super_secret_2026
NODE_ENV=development
```

---

### Step 4 – Install Dependencies

Open a terminal in `D:\salary\` and run:

```bash
npm install
```

---

### Step 5 – Start the Server

```bash
npm start
```

You should see:
```
✅ MySQL connected successfully to database: salary_payroll
🚀 Salary Payroll System running at http://localhost:3000
```

---

### Step 6 – Open in Browser

Navigate to: **http://localhost:3000**

---

## 🔐 Default Login Credentials

| Role     | Username       | Password       |
|----------|---------------|----------------|
| Admin    | `admin`        | `Admin@123`    |
| Employee | `ayesha.khan`  | `Employee@123` |
| Employee | `bilal.ahmed`  | `Employee@123` |
| Employee | `sara.malik`   | `Employee@123` |
| Employee | `omar.sheikh`  | `Employee@123` |
| Employee | `fatima.noor`  | `Employee@123` |

---

## 📐 Salary Formula

```
Net Salary = Basic + HRA (40%) + DA (20%) + Bonus (10%) - Tax (5%) - PF (12%)
```

---

## 🗄️ Database Tables

| Table          | Description                          |
|---------------|--------------------------------------|
| `employees`   | Employee records                     |
| `users`       | Login credentials (hashed passwords) |
| `attendance`  | Daily attendance records             |
| `salary`      | Monthly salary computations          |
| `leave_requests` | Employee leave applications       |

---

## 🛠️ Tech Stack

| Layer    | Technology                   |
|---------|------------------------------|
| Backend  | Node.js, Express.js          |
| Database | MySQL (mysql2/promise)       |
| Frontend | HTML5, CSS3, Vanilla JS      |
| Charts   | Chart.js                     |
| PDF      | pdfkit                       |
| Auth     | express-session, bcryptjs    |
