# 🔐 Fraud Login Detection System

A web-based **Fraud Login Detection and Security Monitoring System** developed using **HTML, CSS, and JavaScript**. The application provides a security dashboard to manage users, monitor login activities, manage devices, configure fraud detection rules, track fraud alerts, and handle security notifications.

## 📌 Project Overview

The Fraud Login Detection System is designed to simulate a security monitoring platform that helps administrators monitor suspicious login activities and manage security-related information.

The application includes authentication, dashboard monitoring, CRUD operations, search functionality, fraud rule management, alerts, notifications, and security settings.

## ✨ Features

* 🔑 User Login and Authentication
* 📊 Security Dashboard
* 👥 User Management
* 💻 Device Management
* 🕒 Login History
* ⚙️ Fraud Detection Rules
* 🚨 Fraud Alerts
* 🔔 Notifications
* 🔐 Security Settings
* 🔎 Search and Filtering
* ➕ Add Records
* ✏️ Edit Records
* 🗑️ Delete Records
* ✅ Form Validation
* 📱 Responsive Sidebar Navigation
* 🚪 Logout Functionality
* 💾 Session Management using Session Storage

## 🛠️ Technologies Used

* **HTML5**
* **CSS3**
* **JavaScript**
* **Font Awesome**
* **Browser Session Storage**

## 📂 Project Structure

```text
Fraud-Login-Detection-System/
│
├── index.html
├── dashboard.html
├── users.html
├── devices.html
├── login-history.html
├── fraud-rules.html
├── fraud-alerts.html
├── notifications.html
├── settings.html
│
├── css/
│   └── style.css
│
└── js/
    ├── login.js
    ├── dashboard.js
    ├── users.js
    ├── devices.js
    ├── login-history.js
    ├── fraud-rules.js
    ├── fraud-alerts.js
    ├── notifications.js
    └── settings.js
```

## 📄 Application Modules

### 🔑 Login

Provides a login form with:

* Username validation
* Password validation
* Login status management
* Session storage
* Automatic dashboard redirection
* Logout functionality

### 📊 Dashboard

Provides an overview of security activities and monitoring information.

### 👥 User Management

Allows administrators to manage users with:

* Add users
* Edit users
* Delete users
* Search users
* User roles
* User status

### 💻 Device Management

Tracks devices associated with user login activities and provides device-related management functionality.

### 🕒 Login History

Maintains login activity information and helps monitor previous login attempts.

### ⚙️ Fraud Detection Rules

Provides functionality to manage rules used for identifying suspicious login behavior.

### 🚨 Fraud Alerts

Displays suspicious activities and security alerts that require administrator attention.

### 🔔 Notifications

Provides security notifications such as system updates, security alerts, and new device notifications.

### 🔐 Security Settings

Provides configurable security options including:

* OTP
* Email alerts
* SMS alerts
* Maximum failed login attempts
* Session timeout
* Two-factor authentication
* IP whitelist
* Geo tracking
* Password complexity

## 🔐 Authentication

The project uses browser **Session Storage** to simulate authentication and session management.

The following values are stored during login:

```javascript
sessionStorage.setItem("currentUser", username);
sessionStorage.setItem("isLoggedIn", "true");
```

Protected pages verify the login status before allowing access.

When the user logs out:

```javascript
sessionStorage.clear();
```

The user is redirected back to the login page.

## 💾 Data Management

The frontend uses JavaScript arrays and browser storage to simulate backend database operations.

The application demonstrates:

* Create
* Read
* Update
* Delete
* Search
* Filter
* Form Validation
* Dynamic Table Rendering

## 🚀 How to Run

### Method 1: Using VS Code

1. Clone or download the repository.
2. Open the project folder in **VS Code**.
3. Open `index.html`.
4. Right-click the file.
5. Select **Open with Live Server**.

### Method 2: Direct Browser

Open:

```text
index.html
```

directly in a web browser.

> Live Server is recommended for easier development and testing.

## 🔑 Sample Login

The project contains sample users for testing.

```text
Username: admin
Password: admin123
```

Other sample users are available in the User Management module.

> These credentials are for demonstration purposes only.

## 🎯 Project Objectives

* Develop a frontend security monitoring dashboard.
* Implement login authentication using JavaScript.
* Manage users and security-related data.
* Monitor login activities.
* Create and manage fraud detection rules.
* Display security alerts and notifications.
* Practice JavaScript DOM manipulation and event handling.
* Implement CRUD operations without a backend.
* Understand browser session management.

## 🧠 JavaScript Concepts Used

This project demonstrates several important JavaScript concepts:

* DOM Manipulation
* `querySelector()`
* `getElementById()`
* `createElement()`
* `appendChild()`
* `innerHTML`
* Event Listeners
* Form Validation
* `preventDefault()`
* `classList`
* `setTimeout()`
* Arrays and Objects
* Array Methods
* Session Storage
* Dynamic Table Rendering

## 🔮 Future Enhancements

The current project is a frontend prototype. It can be extended by integrating:

* **Java Spring Boot backend**
* **MySQL/PostgreSQL database**
* REST APIs
* Real-time fraud detection
* OTP verification
* Email notifications
* SMS alerts
* JWT authentication
* Role-based access control
* IP address tracking
* Geographic location tracking
* Machine Learning-based fraud detection

## 📈 Learning Outcomes

Through this project, I gained practical experience in:

* Frontend Development
* HTML and CSS
* JavaScript
* DOM Manipulation
* CRUD Operations
* Form Validation
* Session Management
* Dashboard Development
* Security Monitoring Concepts
* Git and GitHub

## 💼 Resume Description

**Fraud Login Detection System – Security Monitoring Dashboard**

Developed a web-based security monitoring dashboard using HTML, CSS, and JavaScript to manage users, devices, login history, fraud detection rules, alerts, notifications, and security settings. Implemented CRUD operations, dynamic data rendering, search and filtering, form validation, session-based authentication, and browser session management.

## 👩‍💻 Author

**Yazhini**

B.E. Information Technology

**Technologies:** HTML | CSS | JavaScript | SQL | Java | Spring Boot


