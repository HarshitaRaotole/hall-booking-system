# Hall Booking System

This is a full-stack Hall Booking application developed as part of the Ascentech Internship Evaluation Exercise.

The application allows users to:
- Create new hall bookings
- View all bookings
- Update existing bookings
- Delete bookings

All operations are performed using ORM and the system follows best practices for configuration management using environment variables.

---

## 🛠 Tech Stack

### Frontend
- React.js
- HTML, CSS, JavaScript

### Backend
- Node.js
- Express.js
- Sequelize ORM

### Database
- PostgreSQL (Self-hosted)

---

## 📁 Project Structure

```
Hall_Booking_System/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── models/
│   │   ├── routes/
│   │   └── index.js
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   └── components/
│   │       └── Booking.js
│   ├── .env
│   └── package.json
│
└── README.md
```

---

## ⚙️ Prerequisites

Make sure you have the following installed:
- Node.js (v16+ recommended)
- PostgreSQL
- npm or yarn

---

## 🗄 Database Setup (PostgreSQL)

1. Start PostgreSQL service
2. Create a database:
```sql
CREATE DATABASE hall_booking_db;
```

3. Update backend `.env` file with your database credentials

---

## 🔐 Environment Variables

### Backend (`backend/.env`)
```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=hall_booking_db
DB_USER=postgres
DB_PASSWORD=your_password
```

### Frontend (`frontend/.env`)
```env
REACT_APP_API_URL=http://localhost:5000
```

⚠️ Notes:
- `.env` files are added to `.gitignore`
- No credentials or URLs are hardcoded in source code

---

## ▶️ How to Run the Project

### 1️⃣ Run Backend
```bash
cd backend
npm install
npm start
```

Backend runs at:
```
http://localhost:5000
```

---

### 2️⃣ Run Frontend
```bash
cd frontend
npm install
npm start
```

Frontend runs at:
```
http://localhost:3000
```

---

## ✅ Features Implemented

- Create Booking
- View Booking List
- Update Booking
- Delete Booking
- Form Validation
- Auto-calculation of Total Amount
- Environment-based configuration
- ORM-based database operations

---

## 🎥 Demo Video

Loom Video Link:  
https://www.loom.com/share/da94e0752e1542e78cea74325453eef2

---

## 👩‍💻 Author

**Harshita Raotole**  
MCA, VESIT Mumbai

---

## 📌 Notes for Evaluators

- All CRUD operations are implemented using Sequelize ORM
- PostgreSQL is self-hosted
- Environment variables are used for configuration
- Clean, modular project structure
```
