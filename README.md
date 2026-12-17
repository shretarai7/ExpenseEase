# 💰 ExpenseEase – Personal Expense Tracker
[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-Open_App-black?style=for-the-badge)](https://expense-ease-hazel.vercel.app)

<p align="center">
  A smart and secure way to manage your personal finances.
</p>

<p align="center">
  A Full-Stack MERN Application | B.Tech IT Final-Year Mini Project
</p>

<p align="center">
  ![React](https://img.shields.io/badge/React-18+-61DAFB?logo=react&logoColor=black)
  ![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js&logoColor=white)
  ![Express](https://img.shields.io/badge/Express.js-Framework-black?logo=express)
  ![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)
  ![License](https://img.shields.io/badge/License-MIT-blue)
</p>

---

## 📌 About the Project

**ExpenseEase** is a full-stack personal expense tracking web application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

It helps users manage their personal finances by recording income and expenses, tracking spending habits, analyzing financial data through interactive charts, and generating yearly financial reports.

The application provides a secure authentication system, user-specific transaction management, and a responsive interface that works across desktop and mobile devices.

**Project Type:** B.Tech IT Final-Year Mini Project  
**Currency:** Indian Rupees (₹)  
**Architecture:** MERN Stack

## ✨ Key Features

### 🔐 Authentication & Security
- User registration and login.
- JWT-based authentication.
- Password hashing using bcryptjs.
- Protected API routes.
- User-specific transaction access.

### 💸 Transaction Management
- Add income and expense transactions.
- Edit and delete transactions.
- Categorize financial records.
- Search transactions.
- Filter by type, category, and date range.

### 📊 Interactive Dashboard
- Total balance overview.
- Total income and expenses.
- Transaction count.
- Recent transactions.
- Income vs. expense pie chart.
- Monthly expense chart.

### 📈 Financial Reports
- Yearly financial reports.
- Month-by-month income and expense analysis.
- Category-wise expense breakdown.
- Identification of top spending categories.

### 📱 User Experience
- Responsive dashboard.
- Mobile-friendly slide-in sidebar.
- Loading indicators.
- Empty states.
- Form validation.
- Success and error notifications.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS3 |
| API Communication | Axios |
| Charts | Recharts |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT |
| Password Security | bcryptjs |
| Version Control | Git & GitHub |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |

## 📂 Project Structure

```text
ExpenseEase/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── transactionController.js
│   ├── middleware/
│   ├── models/
│   │   ├── User.js
│   │   └── Transaction.js
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   └── vercel.json
│
├── docs/
│   ├── Project_Report.md
│   ├── PPT_Outline.md
│   ├── Test_Cases.md
│   └── Viva_Questions.md
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have installed:

- Node.js 18 or newer
- npm
- MongoDB Atlas account
- Git (optional)

### 1. Clone the Repository

```bash
git clone https://github.com/shretarai7/ExpenseEase.git

cd ExpenseEase
```

### 2. Configure MongoDB Atlas

1. Create a free MongoDB Atlas account.
2. Create an M0 free cluster.
3. Open Database Access and create a database user.
4. Configure Network Access.
5. Open Connect → Drivers and copy the MongoDB connection string.
6. Add the database name `expenseease` to the connection string.

Example:

```env
mongodb+srv://username:password@cluster0.example.mongodb.net/expenseease?retryWrites=true&w=majority
```

For development, you can allow access from `0.0.0.0/0`. Use strong database credentials and understand that this permits connections from any IP; use more restrictive network controls where practical.

### 3. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder.

Copy the example configuration:

```bash
# Windows PowerShell
Copy-Item .env.example .env
```

Configure the environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Generate a secure JWT secret:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Start the backend:

```bash
npm run dev
```

Or:

```bash
npm start
```

Expected output:

```text
MongoDB connected successfully
Server running on port 5000
```

Backend API:

`http://localhost:5000`

### 4. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create the frontend `.env` file:

```bash
# Windows PowerShell
Copy-Item .env.example .env
```

Add:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open your browser:

**http://localhost:5173**

Congratulations! ExpenseEase should now be running locally.

## 🔌 API Documentation

Base URL:

```text
http://localhost:5000/api
```

Protected endpoints require:

```http
Authorization: Bearer <your_jwt_token>
```

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a user |
| POST | `/auth/login` | Login user |
| GET | `/auth/me` | Get current user |

### Transaction APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/transactions` | Add transaction |
| GET | `/transactions` | Get user transactions |
| GET | `/transactions/:id` | Get transaction by ID |
| PUT | `/transactions/:id` | Update transaction |
| DELETE | `/transactions/:id` | Delete transaction |
| GET | `/transactions/summary` | Dashboard summary |
| GET | `/transactions/reports?year=2026` | Yearly reports |

### Example Transaction Request

```json
{
  "title": "Lunch at canteen",
  "amount": 120.50,
  "type": "expense",
  "category": "Food",
  "description": "Lunch expense",
  "date": "2026-12-12"
}
```

### Available Categories

**Income**
- Salary
- Business
- Freelancing
- Scholarship
- Other

**Expenses**
- Food
- Travel
- Education
- Shopping
- Entertainment
- Bills
- Healthcare
- Other

## 🧪 Testing

You can test the backend APIs using Postman.

Suggested test cases:

1. Register a new user.
2. Login and receive a JWT token.
3. Add an income transaction.
4. Add an expense transaction.
5. Retrieve all transactions.
6. Update a transaction.
7. Delete a transaction.
8. Verify dashboard calculations.
9. Test search and filters.
10. Verify that users cannot access another user's transactions.

Detailed test cases are available in:

`docs/Test_Cases.md`

## 🚀 Deployment Guide

ExpenseEase can be deployed using the following services:

| Component | Platform |
|---|---|
| Source Code | GitHub |
| Database | MongoDB Atlas |
| Backend | Render |
| Frontend | Vercel |

### Backend Deployment – Render

1. Visit https://render.com
2. Connect your GitHub account.
3. Import the ExpenseEase repository.
4. Select `backend` as the Root Directory.
5. Configure:

```text
Build Command: npm install
Start Command: npm start
```

6. Add environment variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_production_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=your_vercel_frontend_url
```

7. Deploy the backend.

### Frontend Deployment – Vercel

1. Visit https://vercel.com
2. Import the ExpenseEase GitHub repository.
3. Select `frontend` as the Root Directory.
4. Configure:

```text
Framework: Vite
Build Command: npm run build
Output Directory: dist
```

5. Add the environment variable:

```env
VITE_API_URL=https://your-backend-url.onrender.com/api
```

6. Deploy the frontend.

### Configure CORS

After frontend deployment, update `CLIENT_URL` in Render with your actual Vercel URL.

Redeploy the backend if required.

## 🔒 Security Features

- Passwords are hashed using bcryptjs.
- JWT-based authentication.
- Protected backend routes.
- User-specific database queries.
- Transaction ownership verification.
- Server-side input validation.
- Environment variables for sensitive credentials.
- Centralized error handling.
- CORS configuration.

**Security Note:** Never upload `.env` files, database passwords, JWT secrets, or other private credentials to GitHub.

## 🔮 Future Enhancements

- Monthly budget planning.
- Spending limit notifications.
- Export reports to PDF and Excel.
- Email notifications.
- Forgot password functionality.
- Dark mode.
- Recurring transactions.
- Advanced financial analytics.

## 📚 Project Documentation

Academic documentation is available in the `docs/` folder.

| File | Description |
|---|---|
| `Project_Report.md` | Complete project report |
| `PPT_Outline.md` | Presentation outline |
| `Viva_Questions.md` | Viva questions and answers |
| `Test_Cases.md` | Software testing documentation |

## 👩‍💻 Author

**Shreta Rai**

B.Tech – Information Technology

Project: ExpenseEase – Personal Expense Tracker

GitHub: [@shretarai7](https://github.com/shretarai7)

## 📄 License

This project is licensed under the MIT License.

---

<p align="center">
  ⭐ If you find ExpenseEase useful, consider giving this repository a star!
</p>

<p align="center">
  Built with ❤️ using the MERN Stack
</p>
