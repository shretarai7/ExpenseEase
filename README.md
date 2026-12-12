# ExpenseEase - Personal Expense Tracker

A full stack MERN web application to record income and expenses, search and filter transactions, and view charts and yearly reports. Built as a B.Tech IT final-year mini project.

- **Frontend:** React.js (Vite), CSS3, Axios, Recharts, Lucide React
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas with Mongoose
- **Auth:** JWT + password hashing with bcrypt (`bcryptjs`, the pure JavaScript bcrypt implementation, so it installs without a C++ compiler)
- **Currency:** Indian Rupees (₹)

---

## 1. Features

- Register and log in (passwords are hashed, never stored as plain text)
- Add, edit and delete income and expense transactions
- Transaction history with **search**, **type / category filter** and **date range filter**
- Dashboard: total balance, income, expenses, transaction count, recent transactions, income vs expense pie chart, monthly expense chart
- Reports page: month-by-month income vs expense for any year, category breakdown, top spending category
- Every user sees **only their own** records (enforced on the server)
- Loading indicators, empty states, form validation, success / error messages
- Responsive layout with a sidebar that becomes a slide-in menu on phones

---

## 2. Folder structure

```
ExpenseEase/
├── backend/
│   ├── config/db.js                      MongoDB connection
│   ├── models/User.js, Transaction.js    Mongoose schemas
│   ├── controllers/                      Business logic (auth, transactions)
│   ├── routes/                           URL -> controller mapping
│   ├── middleware/                       protect (JWT), ownership check, error handler
│   ├── utils/                            validators, constants, token helper, demo seeder
│   ├── server.js                         App entry point
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/favicon.svg
│   ├── src/
│   │   ├── components/                   Layout, forms, modal, loader, cards
│   │   ├── pages/                        9 pages + NotFound
│   │   ├── context/                      AuthContext, ToastContext
│   │   ├── services/                     Axios instance + API functions
│   │   ├── hooks/                        useDebounce
│   │   ├── utils/                        constants and formatting helpers
│   │   ├── App.jsx, main.jsx, index.css
│   ├── index.html, vite.config.js, vercel.json
│   ├── package.json
│   └── .env.example
├── docs/                                 College report, PPT outline, viva Q&A, test cases
├── README.md
└── .gitignore
```

---

## 3. Run it on your computer

### Requirements
- Node.js 18 or newer (`node --version`)
- A free MongoDB Atlas account
- Git (optional, for GitHub)

### Step 1 - Create the database (MongoDB Atlas)
1. Sign up at https://www.mongodb.com/atlas and create a **free (M0) cluster**.
2. **Database Access** -> *Add New Database User* -> choose a username and password (avoid special characters like `@` or `#` in the password, or URL-encode them). Remember both.
3. **Network Access** -> *Add IP Address* -> for development choose **Allow access from anywhere** (`0.0.0.0/0`). (Render needs this too, because its IP changes.)
4. **Database** -> *Connect* -> *Drivers* -> copy the connection string. It looks like:
   `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`
5. Put the database name `expenseease` before the `?`:
   `mongodb+srv://myuser:mypass@cluster0.xxxxx.mongodb.net/expenseease?retryWrites=true&w=majority`

### Step 2 - Start the backend
```bash
cd backend
npm install
cp .env.example .env        # Windows: copy .env.example .env
```
Open `backend/.env` and fill in:
```
PORT=5000
MONGO_URI=<your Atlas connection string from Step 1>
JWT_SECRET=<a long random text>
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```
Generate a secret with: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`

```bash
npm run dev      # auto-restarts on changes (uses nodemon)
# or
npm start
```
You should see:
```
MongoDB connected: cluster0-shard-00-00.xxxxx.mongodb.net
Server running on port 5000
```
Open http://localhost:5000 - you should see `{"success":true,"message":"ExpenseEase API is running."}`.

### Step 3 - Start the frontend (new terminal)
```bash
cd frontend
npm install
cp .env.example .env        # Windows: copy .env.example .env
npm run dev
```
`frontend/.env` must contain `VITE_API_URL=http://localhost:5000/api` (the port must match the backend's `PORT`).
Open http://localhost:5173.

### Step 4 (optional) - Demo data
```bash
cd backend
npm run seed            # creates demo@expenseease.com / Demo@123 with ~5 months of transactions
npm run seed:destroy    # removes the demo user and its data again
```
The seeder is separate from the app. The dashboard never shows fake data on its own.

---

## 4. API reference

Base URL: `http://localhost:5000/api`
Protected routes need the header `Authorization: Bearer <token>`.

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/auth/register` | No | Create account. Body: `name`, `email`, `password` |
| POST | `/auth/login` | No | Log in. Body: `email`, `password`. Returns `token` and `user` |
| GET | `/auth/me` | Yes | Current user |
| POST | `/transactions` | Yes | Add a transaction |
| GET | `/transactions` | Yes | List own transactions. Query: `search`, `type`, `category`, `startDate`, `endDate` |
| GET | `/transactions/:id` | Yes | One transaction (own only) |
| PUT | `/transactions/:id` | Yes | Update a transaction (own only) |
| DELETE | `/transactions/:id` | Yes | Delete a transaction (own only) |
| GET | `/transactions/summary` | Yes | Totals, recent 5, last 6 months of expenses |
| GET | `/transactions/reports?year=2026` | Yes | Monthly and category report for a year |

Transaction body:
```json
{
  "title": "Lunch at canteen",
  "amount": 120.5,
  "type": "expense",
  "category": "Food",
  "description": "optional note",
  "date": "2026-12-12"
}
```
Categories - **income:** Salary, Business, Freelancing, Scholarship, Other. **expense:** Food, Travel, Education, Shopping, Entertainment, Bills, Healthcare, Other.

Errors always look like `{ "success": false, "message": "..." }` (plus an `errors` array for field errors).

---

## 5. Test the API with Postman

1. **Register** - `POST http://localhost:5000/api/auth/register`, Body -> raw -> JSON:
   ```json
   { "name": "Test User", "email": "test@example.com", "password": "secret123" }
   ```
   (Or use **login** with the demo user after running the seeder.)
2. **Login** - `POST http://localhost:5000/api/auth/login`:
   ```json
   { "email": "test@example.com", "password": "secret123" }
   ```
   Copy the `token` from the response.
3. In every next request open **Authorization** -> type **Bearer Token** -> paste the token.
4. **Add data** - `POST http://localhost:5000/api/transactions` with the transaction JSON shown above.
5. **Read** - `GET http://localhost:5000/api/transactions`, `GET .../transactions/summary`, `GET .../transactions/reports`.
6. **Update / Delete** - `PUT` / `DELETE http://localhost:5000/api/transactions/<id>` (use an `_id` from the list response).

Tip: in Postman, add a collection variable `baseUrl` = `http://localhost:5000/api` and a variable `token`, then use `{{baseUrl}}` and `{{token}}`.

---

## 5a. Common problems

| Problem | Reason and fix |
|---|---|
| Browser shows `ERR_CONNECTION_REFUSED` / "Network Error" | The backend is not running, or the frontend points to the wrong port. Start the backend and make sure `VITE_API_URL` uses the same port as `PORT`. Restart `npm run dev` after editing `.env`. |
| `MongoDB connection failed` | Wrong `MONGO_URI`, wrong password, or your IP is not allowed in Atlas -> Network Access. |
| `JWT_SECRET is missing` | You did not create `backend/.env`. |
| CORS error in the browser console | `CLIENT_URL` in the backend does not match the frontend address exactly (no trailing slash). |
| After deploying, the site calls `localhost` | `VITE_API_URL` was not set in Vercel before building. Set it and **redeploy**. |
| Render backend answers slowly on the first request | Free Render services sleep after inactivity. Open the API URL once before your demo. |

---

## 6. Deployment

Deploy in this order: **GitHub -> MongoDB Atlas -> Render (backend) -> Vercel (frontend) -> update CORS**.

### 6.1 Upload the project to GitHub
```bash
cd ExpenseEase
git init
git add .
git status          # make sure .env files are NOT listed (only .env.example)
git commit -m "ExpenseEase: initial commit"
git branch -M main
```
Create an empty repository on https://github.com/new (no README), then:
```bash
git remote add origin https://github.com/<your-username>/expenseease.git
git push -u origin main
```
The root `.gitignore` already excludes `node_modules` and `.env`. **Never push real secrets.**

### 6.2 Database - MongoDB Atlas
Already created in Section 3. For production make sure Network Access allows `0.0.0.0/0` (Render's outgoing IP is not fixed).

### 6.3 Backend - Render
1. https://render.com -> **New** -> **Web Service** -> connect your GitHub repository.
2. Settings:
   - **Root Directory:** `backend`
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance type:** Free
3. **Environment Variables:**

   | Key | Value |
   |---|---|
   | `MONGO_URI` | your Atlas connection string |
   | `JWT_SECRET` | a long random secret (not the same as local if you can avoid it) |
   | `JWT_EXPIRES_IN` | `7d` |
   | `CLIENT_URL` | `https://your-app.vercel.app` (set after step 6.4, then redeploy) |

   Do not set `PORT` - Render provides it.
4. Deploy. Your API URL will be like `https://expenseease-api.onrender.com`. Open it - you should see the "API is running" message.

### 6.4 Frontend - Vercel
1. https://vercel.com -> **Add New** -> **Project** -> import the same GitHub repository.
2. Settings:
   - **Root Directory:** `frontend`
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. **Environment Variable:** `VITE_API_URL` = `https://expenseease-api.onrender.com/api` (note the `/api` at the end).
4. Deploy. `frontend/vercel.json` makes page refreshes work for routes like `/dashboard`.

Alternative with the CLI:
```bash
npm i -g vercel
cd frontend
vercel          # first deploy (preview)
vercel --prod   # production deploy
```

### 6.5 Connect them (CORS)
1. Copy your Vercel address, e.g. `https://expenseease.vercel.app` (no trailing slash).
2. In Render -> your service -> **Environment** -> set `CLIENT_URL` to that address -> save (Render redeploys).
3. Several addresses are allowed with commas: `https://expenseease.vercel.app,http://localhost:5173`.

### 6.6 Test the live application
1. Open the Render API URL once (wakes it up).
2. Open the Vercel URL -> **Register** a new account.
3. Add an income and an expense -> check the dashboard totals and charts.
4. Edit and delete a transaction; try search and filters.
5. Log out, register a second account and confirm it does **not** see the first account's data.
6. In MongoDB Atlas -> Browse Collections, check `users` (password is a long `$2a$...` hash) and `transactions`.

---

## 7. Security summary

- Passwords hashed with bcrypt (salt rounds 10); the hash is never returned by the API (`select: false` + `toJSON` filter).
- JWT sent as a Bearer token; the `protect` middleware verifies it on every transaction route.
- Every transaction query includes the logged-in `userId`; a second middleware answers "not found" for other users' ids.
- Input validated on the client and again on the server; Mongoose schema rules are a third layer.
- Secrets live only in environment variables; `.env` is git-ignored.
- CORS only allows the frontend addresses listed in `CLIENT_URL`.
- Error responses never include stack traces or internal details.

Not included (listed as future scope): rate limiting, refresh tokens, email verification, password reset.

---

## 8. Notes

- Dates are stored and displayed as calendar dates in UTC, so a transaction dated 12 Dec always shows 12 Dec regardless of time zone.
- Reports and the dashboard monthly chart group by UTC month for the same reason.
- The Profile page shows account details and activity statistics, and offers logout (editing profile details is outside the required scope).
