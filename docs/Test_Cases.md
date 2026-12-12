# ExpenseEase - Test Cases

**How to use this file:** run each test yourself (UI in the browser, API in Postman), then fill the **Actual result** and **Status** columns (Pass / Fail) and the date. The *Expected result* column describes what the code is written to do.

> Status of this document: the test cases were written together with the code, but they have **not been executed** by the author of this file (the build environment had no MongoDB connection or package installation). Only the validation rules were checked automatically with plain Node.js scripts (see the bottom of this file).

Tester: ______________  Date: ______________  Backend URL: ______________  Frontend URL: ______________

## A. Authentication

| ID | Test scenario | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| TC-01 | Register with valid details | Open /register, enter name, email, password (6+ chars), same confirm password, submit | Account created, success message, redirected to dashboard | | |
| TC-02 | Register with an existing email | Register again with the same email | Error: "An account with this email already exists." | | |
| TC-03 | Register with invalid data | Name 1 letter, bad email, password of 3 characters | Messages shown under each field; no request is accepted | | |
| TC-04 | Passwords do not match | Enter different confirm password | "Passwords do not match." | | |
| TC-05 | Login with valid credentials | Enter registered email and password | Success message, redirected to dashboard | | |
| TC-06 | Login with wrong password | Correct email, wrong password | Error: "Invalid email or password." | | |
| TC-07 | Login with unknown email | Email that is not registered | Same error: "Invalid email or password." | | |
| TC-08 | Password stored as a hash | Open the user in MongoDB Atlas | `password` starts with `$2a$` / `$2b$`, not the plain text | | |
| TC-09 | Session survives refresh | Log in, press F5 on /dashboard | Still logged in | | |
| TC-10 | Logout | Click "Log out" | Redirected to login; /dashboard now redirects to /login | | |
| TC-11 | Private page without login | Open /dashboard in a new private window | Redirected to /login | | |
| TC-12 | Logged-in user opens /login | While logged in, open /login | Redirected to /dashboard | | |

## B. Transactions (CRUD)

| ID | Test scenario | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| TC-13 | Add an expense | Add Transaction -> Expense, title "Lunch", ₹120, Food, today | Success message; shows in History; dashboard expenses increase by ₹120 | | |
| TC-14 | Add an income | Income, "Scholarship", ₹8000, Scholarship | Success message; dashboard income increases by ₹8,000; balance updates | | |
| TC-15 | Category list follows type | Switch the toggle between Expense and Income | Category options change (e.g. Salary only for income) | | |
| TC-16 | Validation - empty title | Submit with empty title | "Title must be at least 2 characters." | | |
| TC-17 | Validation - amount 0 or negative | Enter 0 and then -5 | "Amount must be greater than 0." | | |
| TC-18 | Validation - description too long | Paste more than 300 characters | Counter stops at 300 / error shown | | |
| TC-19 | Edit a transaction | History -> pencil icon -> change amount -> Save | Success message; History and dashboard show the new amount | | |
| TC-20 | Edit form is pre-filled | Open an edit page | All fields contain the saved values, including the date | | |
| TC-21 | Delete a transaction | Click the bin icon -> Delete | Confirmation popup first; after confirming the row disappears; dashboard totals decrease | | |
| TC-22 | Cancel delete | Click the bin icon -> Cancel | Nothing is deleted | | |
| TC-23 | Open a non-existing edit page | Go to /transactions/123/edit | "Transaction not found" message | | |

## C. Search and filters

| ID | Test scenario | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| TC-24 | Search by title | Type part of a title | Only matching rows are listed (after a short delay) | | |
| TC-25 | Filter by type | Choose Income | Only income rows | | |
| TC-26 | Filter by category | Choose Food | Only Food rows | | |
| TC-27 | Filter by date range | Choose From and To dates | Only rows between the dates (both days included) | | |
| TC-28 | Combined filters | Type + category + dates + search | Rows satisfy all filters | | |
| TC-29 | Invalid date range | From date after To date | Error message shown, no results | | |
| TC-30 | Clear filters | Click "Clear all filters" | Full list returns | | |
| TC-31 | No results | Search "zzzzzz" | "No matching transactions" empty state | | |

## D. Dashboard, charts and reports

| ID | Test scenario | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| TC-32 | New user dashboard | Log in with a brand new account | Zero values and empty states, no fake data | | |
| TC-33 | Totals are correct | Add known amounts, compare with the cards | Balance = income - expenses; count = number of transactions | | |
| TC-34 | Pie chart | Add income and expense | Chart shows both slices with correct amounts on hover | | |
| TC-35 | Monthly expense chart | Add expenses in different months | Bars for the last 6 months, correct values | | |
| TC-36 | Recent transactions | Add 6+ transactions | Only the 5 newest are shown | | |
| TC-37 | Reports for a year | Open Reports | Monthly chart, category charts and tables match your data | | |
| TC-38 | Change report year | Pick another year in the list | Data refreshes for that year | | |
| TC-39 | Reports with no data | Pick a year with no records | "No transactions in <year>" empty state | | |
| TC-40 | Profile page | Open Profile | Name, email, member-since date and activity cards are correct | | |

## E. Security and data isolation (use Postman)

| ID | Test scenario | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| TC-41 | API without token | `GET /api/transactions` with no Authorization header | 401 "Not authorized. Please log in." | | |
| TC-42 | API with invalid token | Send `Authorization: Bearer abc` | 401 "Session expired or invalid..." | | |
| TC-43 | User isolation (list) | Create transactions as User A; log in as User B; `GET /api/transactions` | User B sees only their own (empty) list | | |
| TC-44 | User isolation (read) | As User B call `GET /api/transactions/<A's id>` | 404 "Transaction not found." | | |
| TC-45 | User isolation (update) | As User B call `PUT /api/transactions/<A's id>` | 404; A's data unchanged | | |
| TC-46 | User isolation (delete) | As User B call `DELETE /api/transactions/<A's id>` | 404; the record still exists | | |
| TC-47 | Wrong category for type | `POST` with `type: expense`, `category: Salary` | 400 "Category "Salary" is not valid for expense." | | |
| TC-48 | Password never returned | Inspect register, login and `/auth/me` responses | No `password` field in any response | | |
| TC-49 | Unknown route | `GET /api/unknown` | 404 JSON "Route not found" | | |
| TC-50 | Malformed JSON | Send broken JSON | 400 "Invalid JSON in request body." | | |

## F. Responsive design

| ID | Test scenario | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| TC-51 | Phone width (375 px) | Browser dev tools -> phone size | No horizontal page scroll; cards stack in one column | | |
| TC-52 | Sidebar on phone | Tap the menu icon | Sidebar slides in; tapping a link or the dark area closes it | | |
| TC-53 | History table on phone | Open History at phone width | Rows appear as stacked cards with labels | | |
| TC-54 | Tablet width (768 px) | Resize | Two-column cards, charts fit the screen | | |
| TC-55 | Desktop (1366 px) | Resize | Fixed sidebar, four summary cards in a row | | |

## G. Deployment

| ID | Test scenario | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| TC-56 | API health | Open the Render URL | `{"success":true,"message":"ExpenseEase API is running."}` | | |
| TC-57 | Frontend uses production API | Log in on the Vercel site; check the Network tab | Requests go to the Render URL, not localhost | | |
| TC-58 | CORS | Use the Vercel site | No CORS errors in the console | | |
| TC-59 | Page refresh on a deep link | Refresh on /reports | Page loads (no 404) | | |

---

## Automated checks that were actually run (during development of this project)

These were run with plain Node.js, without a database:

- All backend `.js` files pass `node --check` (syntax).
- All 28 frontend `.js`, `.jsx` and `.css` files parse successfully with esbuild.
- All relative imports in `frontend/src` resolve to existing files.
- Validator checks (registration, login, transactions) passed 14 of 14: valid data accepted; bad name/email/password rejected; amount 0, negative and text rejected; "Salary" as an expense and "Food" as an income rejected; invalid type and invalid date rejected; empty body reports every required field.

**Not run in the build environment:** `npm install`, starting the servers, MongoDB connection, browser testing and deployment. Please run sections A-G above on your machine.
