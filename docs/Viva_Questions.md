# ExpenseEase - Viva Questions and Answers

Answers are written in simple language and match how this project is actually built. Read the code once before the viva so you can point to the file when asked.

---

## A. Project basics

**Q1. What is your project about?**
ExpenseEase is a full stack web application for tracking personal income and expenses. A user registers, logs in, adds transactions and sees totals, charts, a searchable history and yearly reports. Each user sees only their own data.

**Q2. Why did you choose this project?**
Money management is a real everyday problem, and the project lets me use all layers of a modern web application: user interface, REST API, database, authentication and deployment.

**Q3. What is the MERN stack?**
M = MongoDB (database), E = Express.js (web framework for the API), R = React.js (front end), N = Node.js (JavaScript runtime for the server). All four use JavaScript.

**Q4. What is a full stack application?**
An application that includes both the front end (what the user sees) and the back end (server logic and database).

**Q5. Why MongoDB instead of MySQL?**
MongoDB stores flexible JSON-like documents, works naturally with JavaScript, and the free Atlas cloud service is easy to use. For this project the data is simple (users and transactions), and either type of database could work. A SQL database would also be a good choice because the data is structured.

---

## B. Frontend (React)

**Q6. What is React and why did you use it?**
React is a JavaScript library for building user interfaces from reusable components. It updates only the parts of the page that change, so the app feels fast, and components such as `TransactionForm` and `StatCard` are reused in several pages.

**Q7. What is Vite?**
Vite is a build tool and development server. It starts quickly, updates the browser instantly while coding, and creates an optimised production build with `npm run build`.

**Q8. What is a Single Page Application (SPA)? How does routing work here?**
An SPA loads one HTML page and changes the content with JavaScript instead of loading new pages from the server. React Router maps URLs such as `/dashboard` and `/reports` to components. `vercel.json` redirects all URLs to `index.html` so refreshing a deep link still works.

**Q9. What are React hooks you used?**
`useState` (store data such as form values), `useEffect` (fetch data when a page opens or filters change), `useContext` (read the logged-in user and toast messages), `useMemo` (avoid recalculating totals), and my own hook `useDebounce`.

**Q10. What is Context API and where did you use it?**
It shares data between components without passing props through every level. `AuthContext` stores the logged-in user and the login/logout functions; `ToastContext` shows success and error messages from any page.

**Q11. What is debouncing and why did you use it in search?**
Debouncing waits until the user stops typing for a short time (400 ms) before doing the work. Without it, the app would call the API on every key press. It is implemented in `hooks/useDebounce.js`.

**Q12. How are the charts made?**
With the Recharts library. The API returns real totals from the database and the components `PieChart` and `BarChart` draw them. If there is no data, an empty-state message is shown.

**Q13. How did you make the design responsive?**
Using CSS Grid and Flexbox with media queries at several widths. On phones the sidebar becomes a slide-in menu, the cards stack in one column and the history table turns into stacked cards.

---

## C. Backend (Node, Express)

**Q14. What is Node.js? What is Express.js?**
Node.js runs JavaScript on the server. Express is a minimal framework on top of Node that makes it easy to define routes, use middleware and send JSON responses.

**Q15. What is REST API? Which HTTP methods did you use?**
A REST API exposes resources through URLs and uses HTTP methods for actions: GET (read), POST (create), PUT (update) and DELETE (remove). Example: `GET /api/transactions`, `POST /api/transactions`, `PUT /api/transactions/:id`, `DELETE /api/transactions/:id`.

**Q16. What is middleware? Which middleware did you create?**
Middleware is a function that runs between the request and the final handler. I wrote `protect` (checks the JWT), `authorizeTransactionOwner` (checks that the record belongs to the user), `notFound` and `errorHandler`. I also used `cors` and `express.json`.

**Q17. Why must `/summary` and `/reports` be defined before `/:id`?**
Express matches routes in order. If `/:id` were first, a request to `/summary` would be treated as an id called "summary". Putting fixed paths first avoids that.

**Q18. How do you handle errors?**
Controllers are wrapped with `asyncHandler`, so any error goes to one central `errorHandler`. It turns validation errors, duplicate emails and invalid ids into clear JSON messages with the right status code, and hides internal details for unexpected 500 errors.

**Q19. What are the HTTP status codes you return?**
200 OK, 201 Created, 400 Bad Request (invalid data), 401 Unauthorized (no or bad token, wrong password), 404 Not Found, 409 Conflict (duplicate email) and 500 Internal Server Error.

**Q20. What is CORS and how did you configure it?**
Browsers block a page from calling an API on a different origin unless the API allows it. The backend reads the allowed frontend addresses from `CLIENT_URL` and accepts only those origins. This is why after deploying I must set `CLIENT_URL` to the Vercel address.

**Q21. Why do you use environment variables?**
To keep secrets (database URL, JWT secret) out of the source code and GitHub, and to use different values locally and in production. They are stored in `.env` locally (ignored by Git) and in the Render/Vercel dashboards in production.

---

## D. Database (MongoDB, Mongoose)

**Q22. What is Mongoose?**
An ODM (Object Data Modelling) library for MongoDB. It lets me define schemas with types and validation rules, and gives easy methods such as `find`, `create`, `save` and `deleteOne`.

**Q23. Explain your database schema.**
Two collections. `users`: name, email (unique), password (hash), timestamps. `transactions`: userId (reference to a user), title, amount, type (income/expense), category, description, date, timestamps. One user has many transactions.

**Q24. What are indexes and which did you create?**
An index makes searches faster, like the index of a book. I created a unique index on `email`, and indexes on `{userId, date}` and `{userId, type, category}` because most queries filter by user and sort or filter by date, type and category.

**Q25. What is the aggregation pipeline? Where did you use it?**
A series of stages that process documents in the database, such as `$match` (filter) and `$group` (calculate totals). I used it for the dashboard summary and the yearly report, so totals and monthly sums are calculated by MongoDB instead of in the browser.

**Q26. How do you make sure the category matches the type?**
Both in the validator and in the Mongoose schema (`pre("validate")` hook). For example, "Salary" is allowed only for income and "Food" only for expenses.

---

## E. Authentication and security

**Q27. What is JWT? How does login work in your app?**
JSON Web Token is a signed string that contains the user's id. When the user logs in with correct credentials, the server creates a token with a secret key and sends it. The browser stores it and sends it in the `Authorization: Bearer <token>` header with each request. The server verifies the signature, so it does not need to store sessions.

**Q28. What is bcrypt? Why hash passwords?**
bcrypt is a slow, salted hashing algorithm. A hash cannot be turned back into the password, so even if the database is leaked the real passwords are not exposed. A salt makes identical passwords produce different hashes. I used the `bcryptjs` package, which implements the same bcrypt algorithm in JavaScript and installs easily on all systems.

**Q29. What is the difference between authentication and authorization?**
Authentication = who are you (login, valid token). Authorization = what are you allowed to do. In my app `protect` handles authentication, and `authorizeTransactionOwner` plus the `userId` filters handle authorization.

**Q30. How do you stop one user from seeing another user's data?**
Every query includes `userId: req.user._id` (taken from the verified token, not from the request body). For single records, the middleware searches by both `_id` and `userId`; if it does not match, the API returns 404.

**Q31. Why do you return the same error for a wrong email and a wrong password?**
So attackers cannot find out which emails are registered. Both give "Invalid email or password."

**Q32. Where is the token stored on the client? Is it safe?**
In `localStorage`. It is simple and works well across Vercel and Render. The drawback is that JavaScript can read it, so a cross-site scripting (XSS) bug could expose it. A stronger option is an httpOnly cookie, which I list as future improvement together with refresh tokens and rate limiting.

**Q33. What validations did you implement?**
On the client (immediate feedback), on the server (`validators.js`, the real protection), and in the Mongoose schema. They check required fields, lengths, email format, amount greater than zero, valid type, category and date.

---

## F. Deployment, testing and improvements

**Q34. How did you deploy the project?**
Code on GitHub; database on MongoDB Atlas; backend on Render (root directory `backend`, build `npm install`, start `npm start`, environment variables set); frontend on Vercel (root `frontend`, build `npm run build`, `VITE_API_URL` pointing to the Render API). Finally `CLIENT_URL` on Render is set to the Vercel address.

**Q35. Why did the frontend show "Network Error / connection refused" during development?**
It means the browser could not reach the API address. Usually the backend was not running or `VITE_API_URL` pointed to the wrong port. After deployment the same error appears if `VITE_API_URL` still points to `localhost`.

**Q36. How did you test the application?**
Postman for every API (valid and invalid data, missing token, another user's record id), manual functional testing of each page, responsive testing in browser dev tools, and checking the database in Atlas. The detailed list is in the test-case document.

**Q37. What are the limitations of your project?**
No budgets, recurring transactions, export, password reset or email verification; token in localStorage; no rate limiting; free hosting can be slow after inactivity.

**Q38. What would you add next?**
Budgets with alerts, recurring transactions, PDF/Excel export, password reset by email, profile editing, dark mode, automated tests and rate limiting with helmet.

**Q39. What did you learn from this project?**
Building a complete MERN application, designing REST APIs, securing them with JWT and bcrypt, using MongoDB aggregation, managing state in React, handling errors and validation, and deploying to the cloud.

**Q40. What was the hardest part?**
(Answer from your own experience. Good examples: handling dates and time zones, connecting the frontend with the deployed backend (CORS and environment variables), or building the filters so they work together.)
