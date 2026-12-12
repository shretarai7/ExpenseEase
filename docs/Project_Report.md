# ExpenseEase - Personal Expense Tracker

**A Mini Project Report**
Submitted in partial fulfilment of the requirements for the degree of **Bachelor of Technology in Information Technology**

| | |
|---|---|
| Student name | ______________________ |
| Roll number | ______________________ |
| Semester / Year | ______________________ |
| Guide / Mentor | ______________________ |
| College / University | ______________________ |
| Academic year | ______________________ |

> How to use this file: fill the blanks above, copy the content into Word or Google Docs, render the diagrams (see the note in Section 12) and insert your own screenshots (see Section 20).

---

## 1. Project Abstract

ExpenseEase is a full stack web application that helps individuals record and understand their personal income and expenses. Users create a private account, add income and expense transactions with a category and date, and instantly see their total income, total expenses and remaining balance. The application provides a searchable and filterable transaction history, a dashboard with an income-versus-expense pie chart and a monthly expense chart, and a reports page with yearly month-by-month analysis and category breakdowns.

The system is built with the MERN stack: MongoDB Atlas (database), Express.js and Node.js (REST API) and React.js with Vite (user interface). Authentication uses JSON Web Tokens (JWT) and passwords are hashed with bcrypt. Every database query is restricted to the logged-in user, so one user can never view or change another user's data. The interface is responsive and works on phones, tablets and computers. All amounts are shown in Indian Rupees (₹).

**Keywords:** Expense tracker, MERN stack, REST API, JWT authentication, MongoDB, React, data visualisation.

---

## 2. Introduction

Managing money well starts with knowing where it goes. Many students and young professionals either do not track their spending or use paper notes and spreadsheets that are hard to search, easy to lose and give no visual summary. With the growth of web technologies, a simple online tool can replace these manual methods.

ExpenseEase is a personal finance web application that lets a user maintain a digital record of money earned and spent. It converts the raw records into totals, charts and reports so that the user can make better decisions. The project demonstrates the practical use of a modern full stack architecture: a React front end that talks to a Node/Express REST API, which stores data in a cloud MongoDB database.

---

## 3. Problem Statement

People often lose track of their spending because:

1. Manual records (notebooks, spreadsheets) are time-consuming and easily lost.
2. There is no quick way to search old entries or filter by category and date.
3. Totals and balances must be calculated by hand, which causes mistakes.
4. Raw numbers do not show spending patterns, such as which category uses most of the money.
5. Many free tools are cluttered, need unnecessary permissions, or do not keep data private.

**There is a need for a simple, secure and visual web application where each user can manage personal income and expenses and see automatic summaries of their finances.**

---

## 4. Objectives

1. Allow users to register and log in securely.
2. Allow users to add, edit and delete income and expense transactions.
3. Show a complete, searchable transaction history with category and date filters.
4. Automatically calculate total income, total expenses and remaining balance.
5. Present data through charts (pie chart, monthly bar chart) and yearly reports.
6. Ensure that every user can access only their own financial records.
7. Provide a clean, responsive interface usable on mobile and desktop.
8. Apply good software practices: layered backend, validation, error handling and environment-based configuration.
9. Deploy the application so it can be demonstrated live (Vercel, Render, MongoDB Atlas).

---

## 5. Project Scope

**In scope**

- User registration, login, logout and session handling with JWT.
- CRUD operations on transactions (create, read, update, delete).
- Search, filter by type, category and date range.
- Dashboard summary, charts and reports for any year.
- Responsive web interface in an Indian Rupee (₹) context.
- Cloud deployment.

**Out of scope (for this version)**

- Bank account or UPI integration and automatic import of transactions.
- Budgets, savings goals and recurring transactions.
- Multiple currencies and exchange rates.
- Email verification, password reset and social login.
- Native mobile applications.
- Export to PDF or Excel.

---

## 6. Existing System

Typical ways in which people track money today:

| Method | Limitation |
|---|---|
| Paper notebook / diary | Cannot be searched, calculations are manual, can be lost or damaged |
| Spreadsheets (Excel / Google Sheets) | Needs manual formulas, no automatic charts for beginners, hard on phones |
| Banking apps / statements | Show only bank transactions, not cash spending, categories are limited |
| Large commercial finance apps | Complex, may require payment or bank access, data stored with third parties |

**Drawbacks of the existing systems:** manual effort, calculation errors, poor searching, no personalised categories, limited visualisation and privacy concerns.

---

## 7. Proposed System

ExpenseEase is a web application with a three-tier architecture (browser, API server, database). It removes the manual work of the existing methods.

**Advantages**

- Automatic totals, balance and monthly summaries computed by the server.
- Fast search and filters on any combination of title, type, category and dates.
- Visual understanding through charts and yearly reports.
- Private data: password hashing, token-based login and per-user data isolation.
- Accessible from any device with a browser; no installation.
- Simple categories designed for students and individuals.
- Free to host and easy to extend.

---

## 8. Software Requirement Specification (SRS)

### 8.1 Purpose
This section describes the requirements of ExpenseEase so that developers, testers and evaluators share the same understanding of the system.

### 8.2 Intended users
Individual users (students, job holders, freelancers) who want to track personal money.

### 8.3 Product perspective
A stand-alone web application consisting of a React single page application, a REST API and a MongoDB database.

### 8.4 Operating environment

| Item | Requirement |
|---|---|
| Client | Any modern browser (Chrome, Edge, Firefox, Safari) with JavaScript enabled |
| Server | Node.js 18 or newer |
| Database | MongoDB Atlas (free M0 cluster is sufficient) |
| Network | Internet connection |

### 8.5 Development tools and technologies

| Layer | Technology |
|---|---|
| Frontend | React.js 18, Vite, React Router, CSS3 |
| Charts / icons | Recharts, Lucide React |
| HTTP client | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose ODM |
| Security | JWT (jsonwebtoken), bcrypt (bcryptjs), CORS |
| Hosting | Vercel (frontend), Render (backend) |
| Tools | VS Code, Git, GitHub, Postman |

### 8.6 Design and implementation constraints
- Amounts are stored as numbers in rupees; dates are stored in UTC.
- A transaction category must match its type (for example "Salary" is only valid for income).
- Free hosting tiers may sleep when idle, so the first request after inactivity can be slow.

### 8.7 Assumptions
- Users have a working internet connection and a modern browser.
- Each user registers with a unique email address.

---

## 9. Functional Requirements

| ID | Requirement |
|---|---|
| FR-1 | The system shall allow a visitor to register with name, email and password. |
| FR-2 | The system shall reject registration if the email already exists or the data is invalid. |
| FR-3 | The system shall allow a registered user to log in with email and password. |
| FR-4 | The system shall store passwords only as bcrypt hashes. |
| FR-5 | The system shall keep the user logged in using a JWT and allow logout. |
| FR-6 | The system shall block access to private pages and APIs without a valid token. |
| FR-7 | The system shall allow the user to add an income or expense transaction with title, amount, type, category, optional description and date. |
| FR-8 | The system shall allow the user to edit any of their own transactions. |
| FR-9 | The system shall allow the user to delete their own transactions after confirmation. |
| FR-10 | The system shall display the history of the user's transactions, newest first. |
| FR-11 | The system shall allow searching by text and filtering by type, category and date range. |
| FR-12 | The system shall calculate total income, total expenses, balance and transaction count. |
| FR-13 | The system shall show the five most recent transactions on the dashboard. |
| FR-14 | The system shall show an income vs expense pie chart and a monthly expense chart. |
| FR-15 | The system shall provide a yearly report with monthly income, expense, category totals and percentages. |
| FR-16 | The system shall prevent a user from reading, changing or deleting another user's transactions. |
| FR-17 | The system shall show success and error messages, loading indicators and empty states. |
| FR-18 | The system shall display the user's profile details and activity statistics. |

---

## 10. Non-functional Requirements

| Category | Requirement |
|---|---|
| Security | Hashed passwords, JWT authentication, authorisation on every record, input validation, secrets in environment variables, restricted CORS |
| Performance | Common pages load within a few seconds; MongoDB indexes on `userId`, `date`, `type` and `category` keep queries fast |
| Usability | Clean layout, clear labels, validation messages next to fields, confirmation before deleting |
| Responsiveness | Usable from 320 px wide phones to desktop screens |
| Reliability | Central error handler returns safe JSON errors; the server stops early if configuration is missing |
| Maintainability | Layered code (routes, controllers, models, middleware), consistent naming, small reusable components |
| Portability | Runs on Windows, Linux and macOS; deployable on common cloud platforms |
| Scalability | Stateless API (JWT) allows running more server instances; MongoDB Atlas can be upgraded |

---

## 11. System Architecture

The system follows a **three-tier client-server architecture** with a REST API.

```mermaid
flowchart LR
    subgraph Client["Presentation tier - Browser"]
        UI["React SPA (Vite)\nPages, Components, Context"]
        AX["Axios service layer\n(adds JWT header)"]
        UI --> AX
    end

    subgraph Server["Application tier - Node.js + Express"]
        R["Routes\n/api/auth, /api/transactions"]
        M["Middleware\nCORS, JSON parser, protect (JWT),\nauthorizeTransactionOwner, errorHandler"]
        C["Controllers\nauthController, transactionController"]
        MD["Mongoose Models\nUser, Transaction"]
        R --> M --> C --> MD
    end

    subgraph Data["Data tier"]
        DB[("MongoDB Atlas\nusers, transactions")]
    end

    AX -- "HTTPS / JSON" --> R
    MD -- "Mongoose driver" --> DB
```

**Request flow (example: add a transaction)**

1. The user submits the form; the React form validates the data.
2. `transactionService.createTransaction` sends `POST /api/transactions` with the JWT in the `Authorization` header.
3. The `protect` middleware verifies the token and loads the user.
4. The controller validates the body again and saves a `Transaction` with `userId` = logged-in user.
5. The API replies with the saved transaction; the UI shows a success message and opens the dashboard, which fetches fresh totals.

**Authentication flow:** Register/Login -> server verifies credentials -> server returns a signed JWT -> browser stores it in `localStorage` -> Axios attaches it to every request -> `GET /api/auth/me` restores the session on page reload.

---

## 12. ER Diagram

> **Rendering note:** paste the code block below into https://mermaid.live (or use the Mermaid preview in VS Code / GitHub), then export as PNG and insert into your report.

```mermaid
erDiagram
    USERS ||--o{ TRANSACTIONS : "owns"

    USERS {
        ObjectId _id PK
        string name
        string email UK
        string password "bcrypt hash"
        date createdAt
        date updatedAt
    }

    TRANSACTIONS {
        ObjectId _id PK
        ObjectId userId FK "references USERS._id"
        string title
        number amount
        string type "income | expense"
        string category
        string description
        date date
        date createdAt
        date updatedAt
    }
```

**Relationship:** one user can own many transactions (1 : N). Each transaction belongs to exactly one user through `userId`.

---

## 13. DFD Level 0 (Context Diagram)

```mermaid
flowchart LR
    U["User"] -- "Registration / login details,\ntransaction data, search & filter requests" --> S(("0\nExpenseEase\nSystem"))
    S -- "Auth token, transaction lists,\nsummary, charts, reports,\nmessages" --> U
    S <-- "Store / retrieve users\nand transactions" --> DB[("MongoDB Atlas")]
```

---

## 14. DFD Level 1

```mermaid
flowchart TB
    U["User"]

    P1(("1.0\nManage\nAccount"))
    P2(("2.0\nAuthenticate\nRequest"))
    P3(("3.0\nManage\nTransactions"))
    P4(("4.0\nSearch &\nFilter"))
    P5(("5.0\nGenerate Summary\n& Reports"))

    D1[("D1: Users")]
    D2[("D2: Transactions")]

    U -- "name, email, password" --> P1
    P1 -- "hashed user record" --> D1
    P1 -- "JWT + profile" --> U

    U -- "JWT with every request" --> P2
    D1 -- "user lookup" --> P2
    P2 -- "verified user id" --> P3
    P2 -- "verified user id" --> P4
    P2 -- "verified user id" --> P5

    U -- "add / edit / delete data" --> P3
    P3 <-- "create, update, delete\n(only own records)" --> D2
    P3 -- "confirmation / errors" --> U

    U -- "search text, type, category, dates" --> P4
    D2 -- "matching own records" --> P4
    P4 -- "transaction list" --> U

    D2 -- "own records (aggregated)" --> P5
    P5 -- "totals, charts data, yearly report" --> U
```

| Process | Description |
|---|---|
| 1.0 Manage Account | Registers a user (hashing the password) and logs the user in, issuing a JWT |
| 2.0 Authenticate Request | Verifies the JWT on each protected request and identifies the user |
| 3.0 Manage Transactions | Creates, updates and deletes transactions, always restricted to the owner |
| 4.0 Search & Filter | Returns the user's transactions matching search text, type, category and dates |
| 5.0 Generate Summary & Reports | Aggregates the user's data into totals, monthly series and category breakdowns |

---

## 15. Database Schema

**Database name:** `expenseease`  |  **Collections:** `users`, `transactions`

### 15.1 `users`

| Field | Type | Rules |
|---|---|---|
| `_id` | ObjectId | Primary key (auto) |
| `name` | String | Required, trimmed, 2-50 characters |
| `email` | String | Required, unique, lowercase, valid email format |
| `password` | String | Required, bcrypt hash, hidden from queries by default (`select: false`) |
| `createdAt` | Date | Auto (timestamps) |
| `updatedAt` | Date | Auto (timestamps) |

Indexes: unique index on `email`.

### 15.2 `transactions`

| Field | Type | Rules |
|---|---|---|
| `_id` | ObjectId | Primary key (auto) |
| `userId` | ObjectId | Required, reference to `users._id` |
| `title` | String | Required, trimmed, 2-100 characters |
| `amount` | Number | Required, at least 0.01 |
| `type` | String | Required, `income` or `expense` |
| `category` | String | Required, must be a valid category for the chosen type |
| `description` | String | Optional, up to 300 characters |
| `date` | Date | Required, default now |
| `createdAt` / `updatedAt` | Date | Auto (timestamps) |

Indexes: `{ userId: 1, date: -1 }` (history and recent items) and `{ userId: 1, type: 1, category: 1 }` (filters and reports).

**Categories:** Income - Salary, Business, Freelancing, Scholarship, Other. Expense - Food, Travel, Education, Shopping, Entertainment, Bills, Healthcare, Other.

---

## 16. API Documentation

Base URL: `{BACKEND_URL}/api`. Responses are JSON. Protected routes need `Authorization: Bearer <token>`.

### 16.1 Authentication

**POST `/auth/register`** - create an account

Request:
```json
{ "name": "Asha Verma", "email": "asha@example.com", "password": "secret123" }
```
Response `201`:
```json
{ "success": true, "message": "Account created successfully.", "token": "<jwt>", "user": { "_id": "...", "name": "Asha Verma", "email": "asha@example.com", "createdAt": "...", "updatedAt": "..." } }
```
Errors: `400` validation, `409` email already registered.

**POST `/auth/login`** - log in

Request: `{ "email": "asha@example.com", "password": "secret123" }`
Response `200`: same shape as register with `message: "Logged in successfully."`.
Errors: `400` validation, `401` invalid email or password.

**GET `/auth/me`** (protected) - returns `{ "success": true, "user": { ... } }`. Error `401` if the token is missing or invalid.

### 16.2 Transactions (all protected)

| Method and path | Purpose | Success | Errors |
|---|---|---|---|
| `POST /transactions` | Create | `201` with `transaction` | `400` validation |
| `GET /transactions` | List (query: `search`, `type`, `category`, `startDate`, `endDate`) | `200` with `count`, `transactions` | `400` invalid filter |
| `GET /transactions/:id` | Get one | `200` with `transaction` | `404` not found / not yours |
| `PUT /transactions/:id` | Update (send the full object) | `200` with `transaction` | `400`, `404` |
| `DELETE /transactions/:id` | Delete | `200` with message | `404` |
| `GET /transactions/summary` | Dashboard data | `200` with `summary` | `401` |
| `GET /transactions/reports?year=YYYY` | Yearly report | `200` with `reports` | `400` invalid year |

Transaction object:
```json
{ "title": "Lunch", "amount": 120.5, "type": "expense", "category": "Food", "description": "", "date": "2026-12-12" }
```

`summary` contains: `totalIncome`, `totalExpense`, `balance`, `totalTransactions`, `recentTransactions` (5 items) and `monthlyExpenses` (last 6 months, `[ { month, expense } ]`).

`reports` contains: `year`, `availableYears`, `totals`, `monthly` (12 items with `income`, `expense`, `savings`), `expenseByCategory`, `incomeByCategory` (each with `category`, `total`, `count`, `percentage`) and `topExpenseCategory`.

### 16.3 Error format
```json
{ "success": false, "message": "Amount must be greater than 0.", "errors": [ { "field": "amount", "message": "Amount must be greater than 0." } ] }
```

---

## 17. Module Description

| Module | Description | Main files |
|---|---|---|
| **Authentication** | Registration, login, token creation and verification, session restore, protected routes on both client and server | `authController.js`, `authMiddleware.js`, `AuthContext.jsx`, `ProtectedRoute.jsx`, `Login.jsx`, `Register.jsx` |
| **Transaction management** | Create, read, update, delete with validation and ownership checks | `transactionController.js`, `authorizeTransaction.js`, `TransactionForm.jsx`, `AddTransaction.jsx`, `EditTransaction.jsx` |
| **History, search and filter** | Table of transactions with debounced search, type, category and date filters, delete confirmation | `TransactionHistory.jsx`, `ConfirmModal.jsx`, `useDebounce.js` |
| **Dashboard** | Summary cards, recent transactions, pie chart and monthly expense chart | `Dashboard.jsx`, `StatCard.jsx`, `getSummary` in the controller |
| **Reports** | Yearly month-by-month analysis and category breakdown | `Reports.jsx`, `getReports` in the controller |
| **Profile** | Account details, activity statistics and logout | `Profile.jsx` |
| **Common / UI** | Layout with sidebar, loader, empty state, toast messages, landing page | `Layout.jsx`, `Loader.jsx`, `EmptyState.jsx`, `ToastContext.jsx`, `Landing.jsx` |
| **Error handling and validation** | Shared validators, custom `AppError`, central error middleware | `validators.js`, `AppError.js`, `errorMiddleware.js` |

---

## 18. Implementation Details

### 18.1 Backend
- **Entry point (`server.js`)** loads environment variables, configures CORS from `CLIENT_URL`, parses JSON, mounts the routes, registers the 404 and error handlers and starts listening only after MongoDB is connected.
- **Password security:** a `pre("save")` hook in the `User` model hashes the password with bcrypt (10 salt rounds). The password field is `select: false` and removed in `toJSON`, so it never leaves the server.
- **JWT:** `generateToken` signs `{ id }` with `JWT_SECRET` and `JWT_EXPIRES_IN`. The `protect` middleware reads the Bearer token, verifies it, loads the user and stores it in `req.user`.
- **Authorisation:** `authorizeTransactionOwner` looks up the transaction with `{ _id, userId: req.user._id }`. If it is not found (including when it belongs to someone else) the API answers 404, so other users' ids are not revealed. List, summary and report queries all start with `userId = req.user._id`.
- **Validation:** `validators.js` checks every field (types, lengths, amount greater than zero, category valid for the type, valid date). The Mongoose schema adds a second layer, including a `pre("validate")` hook that links category and type.
- **Aggregation:** the summary and reports use MongoDB's aggregation pipeline (`$match`, `$group`, `$year`, `$month`, `$sum`) so totals are computed in the database. The monthly series is filled so months without data show as zero.
- **Errors:** controllers are wrapped with `asyncHandler`; the central handler converts validation, cast, duplicate-key and unexpected errors into safe JSON and hides internal details for 500 errors.
- **Seeder:** `utils/seeder.js` is an optional script that creates a demo user and demo data; the application itself never shows fake data.

### 18.2 Frontend
- **Routing (`App.jsx`)** uses React Router with a public landing page, public-only login/register routes and a protected group of pages rendered inside the `Layout` (sidebar).
- **State:** `AuthContext` keeps the user and token (in `localStorage`) and restores the session by calling `/auth/me`. `ToastContext` provides success and error messages.
- **API layer:** a single Axios instance (`services/api.js`) uses `VITE_API_URL`, attaches the token automatically and logs the user out when the server answers 401.
- **Forms:** `TransactionForm` is reused for add and edit; switching between Income and Expense updates the category list; fields are validated before submission.
- **Search:** `useDebounce` waits 400 ms after typing before calling the API; stale responses are ignored with a cleanup flag so older results cannot overwrite newer ones.
- **Charts:** Recharts `PieChart` and `BarChart` render the real data returned by the API. Empty states are shown when there is no data.
- **Responsive design:** CSS Grid/Flexbox with breakpoints at 1100, 900, 700 and 560 px; the sidebar becomes a slide-in menu, and the history table becomes stacked cards on phones.

### 18.3 Key design decisions
- `bcryptjs` is used instead of the native `bcrypt` package. It implements the same bcrypt algorithm in JavaScript and avoids installation problems on Windows and hosting platforms.
- Dates are handled in UTC so that a transaction dated 12 December is shown as 12 December for every user.
- The token is sent in the `Authorization` header (not cookies), which keeps CORS configuration simple for a Vercel + Render deployment.

---

## 19. Testing and Test Cases

The full test table is in `docs/Test_Cases.md` (execution columns are left blank for you to fill during your own testing). Summary of the testing approach:

| Type | What is checked |
|---|---|
| Unit-level checks | Input validation rules for registration, login and transactions |
| API testing (Postman) | Every endpoint with valid and invalid data; token required; user isolation |
| Functional testing (UI) | Registration, login, add/edit/delete, search, filters, charts, reports |
| Security testing | Password stored as hash; access without token; accessing another user's transaction id |
| Responsive testing | Phone, tablet and desktop widths; sidebar menu; table layout |
| Deployment testing | Production URLs, CORS, environment variables |

Sample test cases:

| ID | Scenario | Expected result |
|---|---|---|
| TC-01 | Register with valid details | Account created, user lands on dashboard |
| TC-02 | Register with an email that exists | Error "An account with this email already exists." |
| TC-06 | Login with wrong password | Error "Invalid email or password." |
| TC-13 | Add an expense of ₹120 | Appears in history; dashboard expense total increases by ₹120 |
| TC-44 | Open another user's transaction id via API | 404 "Transaction not found." |
| TC-24 | Search by part of a title | Only matching transactions are listed |
| TC-11 | Open a private page without logging in | Redirected to the login page |

---

## 20. Screenshots Guide

Capture these screens (browser window around 1366x768, and phone width for items 12-13). Use a demo account with realistic data (the seeder helps). Add a caption "Figure N: ..." under each.

| No. | Screen | What it must show |
|---|---|---|
| 1 | Landing page | Hero section, features, call-to-action |
| 2 | Registration page | Empty form; then a validation error example |
| 3 | Login page | Form and an error message for a wrong password |
| 4 | Dashboard | Four summary cards, pie chart, monthly chart, recent transactions |
| 5 | Add Transaction | Expense form, and the Income variant |
| 6 | Transaction History | Table with several rows |
| 7 | Search and filter | A search term and a category filter applied |
| 8 | Delete confirmation | The "Delete this transaction?" popup |
| 9 | Edit Transaction | Form pre-filled with existing data |
| 10 | Reports | Monthly chart, category pie charts and tables |
| 11 | Profile | Account details and activity cards |
| 12 | Dashboard on phone | Mobile layout |
| 13 | Sidebar menu on phone | Open slide-in menu |
| 14 | MongoDB Atlas - users | A user document showing the hashed password |
| 15 | MongoDB Atlas - transactions | Transaction documents with `userId` |
| 16 | Postman | A successful login and a protected request with Bearer token |
| 17 | Deployed site | Browser address bar showing the Vercel URL |

---

## 21. Conclusion

ExpenseEase meets the aim of giving individuals a simple, secure and visual way to manage personal finances. The project covers the complete life cycle of a full stack application: requirement analysis, database design, REST API development, authentication and authorisation, a responsive React interface, data visualisation and cloud deployment. Through this project the author gained practical experience with the MERN stack, JWT-based security, MongoDB aggregation, component-based UI design and deployment workflows.

---

## 22. Future Scope

1. Monthly budgets per category with alerts when a limit is close.
2. Recurring transactions (rent, subscriptions, salary).
3. Export reports to PDF and Excel / CSV.
4. Email verification, password reset and profile editing.
5. Refresh tokens, rate limiting and HTTP security headers (helmet) for stronger security.
6. Savings goals and progress tracking.
7. Multi-currency support.
8. Receipt photo upload.
9. Dark mode and installable Progressive Web App (PWA).
10. Insights using simple analytics, such as spending predictions.
11. Automated tests (Jest, Supertest, React Testing Library) and a CI pipeline.

---

## 23. References

1. React documentation - https://react.dev
2. Vite documentation - https://vite.dev
3. React Router documentation - https://reactrouter.com
4. Express.js documentation - https://expressjs.com
5. Node.js documentation - https://nodejs.org/docs
6. MongoDB Atlas documentation - https://www.mongodb.com/docs/atlas/
7. Mongoose documentation - https://mongoosejs.com/docs/
8. Recharts documentation - https://recharts.org
9. Axios documentation - https://axios-http.com/docs/intro
10. Lucide icons - https://lucide.dev
11. M. Jones, J. Bradley, N. Sakimura, "JSON Web Token (JWT)", RFC 7519, IETF, 2015 - https://datatracker.ietf.org/doc/html/rfc7519
12. N. Provos and D. Mazieres, "A Future-Adaptable Password Scheme", USENIX Annual Technical Conference, 1999 (the bcrypt algorithm).
13. OWASP Top Ten Web Application Security Risks - https://owasp.org/www-project-top-ten/
14. Render documentation - https://render.com/docs
15. Vercel documentation - https://vercel.com/docs
