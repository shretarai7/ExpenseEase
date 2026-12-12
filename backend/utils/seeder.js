/**
 * OPTIONAL demo-data seeder (kept separate from the real app on purpose).
 *
 *   npm run seed            -> creates a demo user + about 5 months of transactions
 *   npm run seed:destroy    -> removes the demo user and all of their transactions
 *
 * Demo login:  demo@expenseease.com  /  Demo@123
 */
require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });

const mongoose = require("mongoose");
const User = require("../models/User");
const Transaction = require("../models/Transaction");

const DEMO_EMAIL = "demo@expenseease.com";
const DEMO_PASSWORD = "Demo@123";

// day = day of the month the transaction happened
const MONTHLY_TEMPLATE = [
  { title: "Monthly scholarship", type: "income", category: "Scholarship", amount: 8000, day: 1 },
  { title: "Freelance web project", type: "income", category: "Freelancing", amount: 12000, day: 12 },
  { title: "Pocket money from home", type: "income", category: "Other", amount: 3000, day: 20 },
  { title: "Canteen and groceries", type: "expense", category: "Food", amount: 2800, day: 3 },
  { title: "Metro and bus pass", type: "expense", category: "Travel", amount: 900, day: 5 },
  { title: "Books and course fees", type: "expense", category: "Education", amount: 1500, day: 8 },
  { title: "Online shopping", type: "expense", category: "Shopping", amount: 2200, day: 14 },
  { title: "Movie and dinner", type: "expense", category: "Entertainment", amount: 850, day: 18 },
  { title: "Mobile recharge", type: "expense", category: "Bills", amount: 399, day: 22 },
  { title: "Electricity bill", type: "expense", category: "Bills", amount: 1100, day: 25 },
  { title: "Medicines", type: "expense", category: "Healthcare", amount: 480, day: 27 },
];

const buildTransactions = (userId) => {
  const now = new Date();
  const list = [];

  for (let monthsAgo = 4; monthsAgo >= 0; monthsAgo -= 1) {
    MONTHLY_TEMPLATE.forEach((item, index) => {
      const date = new Date(
        Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - monthsAgo, item.day)
      );
      if (date > now) return; // do not create transactions in the future

      // small predictable variation so the charts do not look flat
      const factor = 1 + ((monthsAgo + index) % 4) * 0.05;

      list.push({
        userId,
        title: item.title,
        type: item.type,
        category: item.category,
        amount: Math.round(item.amount * factor),
        description: "Demo data",
        date,
      });
    });
  }
  return list;
};

const run = async () => {
  if (!process.env.MONGO_URI) {
    console.error("MONGO_URI is missing in backend/.env");
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGO_URI);
  const destroy = process.argv.includes("--destroy");

  const existing = await User.findOne({ email: DEMO_EMAIL });

  if (destroy) {
    if (existing) {
      await Transaction.deleteMany({ userId: existing._id });
      await existing.deleteOne();
    }
    console.log("Demo user and demo transactions removed.");
  } else {
    let demoUser = existing;
    if (demoUser) {
      await Transaction.deleteMany({ userId: demoUser._id });
    } else {
      demoUser = await User.create({
        name: "Demo Student",
        email: DEMO_EMAIL,
        password: DEMO_PASSWORD,
      });
    }

    const transactions = buildTransactions(demoUser._id);
    await Transaction.insertMany(transactions);

    console.log(`Created ${transactions.length} demo transactions.`);
    console.log(`Login with  ${DEMO_EMAIL}  /  ${DEMO_PASSWORD}`);
  }

  await mongoose.disconnect();
};

run().catch((error) => {
  console.error("Seeder failed:", error.message);
  process.exit(1);
});
