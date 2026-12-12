// Only needed locally for MongoDB DNS issues; skip on Vercel
if (process.env.NODE_ENV !== "production") {
  require("dns").setServers(["8.8.8.8"]);
}
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const transactionRoutes = require("./routes/transactionRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");
const AppError = require("./utils/AppError");

// Stop early with a clear message if the secret is missing.
if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is missing. Create backend/.env (see .env.example).");
  process.exit(1);
}

const app = express();
app.disable("x-powered-by");

// ---- CORS: only the frontend addresses listed in CLIENT_URL may call the API ----
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((url) => url.trim().replace(/\/$/, ""))
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // no origin = tools like Postman or server-to-server calls
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new AppError(`Origin ${origin} is not allowed by CORS.`, 403));
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "10kb" }));

// ---- Routes ----
app.get("/", (req, res) => {
  res.json({ success: true, message: "ExpenseEase API is running." });
});
app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);

// ---- Errors (must be last) ----
app.use(notFound);
app.use(errorHandler);

// ---- Start: connect to the database first, then listen ----
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Allowed frontend origins: ${allowedOrigins.join(", ")}`);
  });
});
