# 💰 Expense Management System (Full Stack)

A production-ready **Expense Management Web Application** built using modern full-stack technologies.
This system allows users to track, manage, and analyze their expenses securely with authentication and a clean UI.


---

* 🔐 Login Page
* 📝 Register Page
* 📊 Dashboard
* 💰 Expense Tracker
* 📈 Charts & Analytics

---

## 🧠 Project Overview

This project simulates a **real-world expense tracking system** with:

* Secure JWT-based authentication
* Expense CRUD operations
* Category-based expense management
* Interactive dashboard with analytics
* Clean and responsive UI

It demonstrates strong skills in:

* Full-stack development
* API design
* Database management
* UI/UX design

---

## ⚙️ Tech Stack

### 🖥️ Frontend

* React (Vite) ⚡
* Tailwind CSS 🎨
* Axios
* React Router
* Recharts (for analytics)

### 🟢 Backend

* Python (Django)
* Django REST Framework (DRF)
* JWT Authentication (SimpleJWT)

### 🗄️ Database

* MySQL
* Relational schema design

### 🔧 Tools & Practices

* REST API architecture
* MVC pattern (Django apps)
* Environment variables
* Git & GitHub

---

## 🔐 Features

### 👤 Authentication

* User Registration
* User Login
* JWT-based authentication
* Secure password handling

---

### 💰 Expense Management

* Add expenses
* View expenses
* Delete expenses
* Category-based classification
* Date-based tracking

---

### 📊 Dashboard

* Expense listing
* Real-time updates
* Data visualization (charts)
* Clean UI cards

---

### 🎨 UI/UX

* Responsive design
* Modern layout using Tailwind
* Clean dashboard experience
* User-friendly interactions

---

## 🧱 Project Structure

```bash
expense/
│
├── backend/       # Django + DRF backend
├── frontend/      # React (Vite) frontend
├── README.md
└── .gitignore
```

---

## 🚀 Getting Started

### 🔹 Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/expense-management-system.git
cd expense-management-system
```

---

### 🔹 Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

---

#### Create `.env` or update settings:

```env
DB_NAME=expense_db
DB_USER=root
DB_PASSWORD=your_password
```

---

#### Run migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

---

#### Start backend

```bash
python manage.py runserver
```

👉 Runs on: http://127.0.0.1:8000

---

### 🔹 Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

👉 Runs on: http://localhost:3000

---

## 🔌 API Endpoints

### 🔐 Auth

* POST `/api/auth/register/`
* POST `/api/token/`

### 💰 Expenses

* GET `/api/expenses/`
* POST `/api/expenses/`
* DELETE `/api/expenses/{id}/`

### 📂 Categories

* GET `/api/categories/`
* POST `/api/categories/`


## 💡 Key Highlights

* Built with **modern stack (Vite + Django)**
* Secure JWT authentication system
* Clean and scalable backend architecture
* Real-world database relationships
* Fully functional full-stack project

---

## 👨‍💻 Author

**Medapati Manmohan Reddy**

* GitHub: https://github.com/manmohangithub
* LinkedIn: https://www.linkedin.com/in/manmohangithub

---

## ⭐ Show Your Support

If you found this project useful:

👉 Star ⭐ the repo
👉 Fork 🍴 and contribute
👉 Share 🚀

---

## 📌 Final Note

This project reflects strong fundamentals in:

* Full-stack development
* API integration
* Database design
* Modern frontend practices

Built with a focus on **clean code, scalability, and real-world usability**.
