# ExpenseEase - Presentation Outline (12 slides)

Suggested time: 8-10 minutes + questions. Theme: white background with light-blue (#2563eb / #dbeafe) accents, one idea per slide, large text, screenshots instead of paragraphs.

---

### Slide 1 - Title
- **ExpenseEase - Personal Expense Tracker**
- A MERN stack full stack web application
- Your name, roll number, branch (B.Tech IT), guide name, college, year
- Visual: logo + a dashboard screenshot on the right

### Slide 2 - Introduction and Problem Statement
- People lose track of money: notebooks and spreadsheets are manual, unsearchable, error-prone
- No automatic totals, no charts, privacy concerns with some apps
- Need: a simple, secure, visual expense manager
- Visual: "Before vs After" (messy notebook vs ExpenseEase dashboard)

### Slide 3 - Objectives
- Secure register and login
- Add, edit, delete income and expenses
- Search and filter history
- Automatic totals and balance
- Charts and yearly reports
- Each user sees only their own data
- Responsive UI + live deployment

### Slide 4 - Technology Stack
- Frontend: React.js (Vite), CSS3, Recharts, Lucide, Axios
- Backend: Node.js, Express.js
- Database: MongoDB Atlas + Mongoose
- Security: JWT + bcrypt
- Hosting: Vercel (frontend), Render (backend)
- Visual: logo row grouped by layer

### Slide 5 - System Architecture
- Three-tier diagram: Browser (React) -> REST API (Express) -> MongoDB Atlas
- Show JWT in the request header
- Visual: the architecture diagram from Section 11 of the report

### Slide 6 - Database Design
- Two collections: `users` and `transactions`
- One-to-many relationship (`userId`)
- Indexes for fast queries
- Visual: the ER diagram from Section 12

### Slide 7 - Authentication and Security
- Password -> bcrypt hash (never plain text)
- Login -> JWT token -> sent in the `Authorization` header
- `protect` middleware on every transaction route
- Ownership check: queries always include `userId`
- Validation on client and server; secrets in environment variables; CORS restricted
- Visual: login flow diagram (Login -> token -> protected request)

### Slide 8 - Features Demo (screenshots)
- Landing page, Register/Login
- Dashboard with cards and charts
- Add Transaction form
- Visual: 3-4 screenshots in a grid (see Screenshots Guide, items 1-5)

### Slide 9 - Search, Filters and Reports
- History table with search, type, category and date filters
- Reports page: monthly income vs expense, category pie charts, top category
- Visual: screenshots 6, 7 and 10

### Slide 10 - Testing
- API tested with Postman (auth, CRUD, invalid data)
- Functional UI testing, responsive testing on phone/tablet/desktop
- Security tests: no token, another user's record id -> blocked
- Visual: small table of test results from `Test_Cases.md` (only report results you have really run)

### Slide 11 - Deployment and Live Demo
- GitHub -> Render (API) + Vercel (UI) + MongoDB Atlas
- Show the live URLs
- **Live demo script (2 min):** register -> add income -> add expense -> dashboard updates -> search -> edit -> delete -> reports -> logout
- Backup plan: record a screen video in case the internet fails; open the Render URL once before presenting (free tier sleeps)

### Slide 12 - Conclusion, Future Scope and Thank You
- Achieved: complete secure expense tracker with charts and reports
- Learned: MERN stack, JWT, MongoDB aggregation, deployment
- Future: budgets, recurring transactions, export to PDF/Excel, password reset, dark mode, PWA
- "Thank you - Questions?" + GitHub and live URLs / QR code

---

## Presenting tips
- Keep text to 4-6 short lines per slide; speak the details.
- Practise the live demo twice with a fresh account.
- Keep MongoDB Atlas and Postman open in tabs, in case you are asked to show the data or the API.
- Be ready to open a source file (for example `transactionController.js`) and explain one function line by line.
