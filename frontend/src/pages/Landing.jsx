import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Filter,
  PieChart as PieIcon,
  ShieldCheck,
  Smartphone,
  Wallet,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const FEATURES = [
  {
    icon: Wallet,
    title: "Track income and expenses",
    text: "Add, edit and delete transactions in seconds with simple categories made for students.",
  },
  {
    icon: PieIcon,
    title: "Clear charts",
    text: "See where your money goes with a pie chart and a monthly expense chart.",
  },
  {
    icon: Filter,
    title: "Search and filter",
    text: "Find any transaction by name, category or date range instantly.",
  },
  {
    icon: BarChart3,
    title: "Yearly reports",
    text: "Compare income and expenses month by month and spot your biggest spending category.",
  },
  {
    icon: ShieldCheck,
    title: "Private and secure",
    text: "Passwords are hashed and every user can only see their own records.",
  },
  {
    icon: Smartphone,
    title: "Works on any screen",
    text: "A responsive layout that looks great on phones, tablets and laptops.",
  },
];

const STEPS = [
  { title: "Create an account", text: "Register with your email and a password." },
  { title: "Add your transactions", text: "Record every rupee you earn or spend." },
  { title: "Understand your money", text: "Check the dashboard and reports to plan better." },
];

export default function Landing() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="landing">
      <header className="landing-nav">
        <Link to="/" className="brand">
          <span className="brand-logo">
            <Wallet size={20} />
          </span>
          ExpenseEase
        </Link>
        <nav className="landing-nav-actions">
          {isAuthenticated ? (
            <Link to="/dashboard" className="btn btn-primary btn-sm">
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">
                Log in
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Get started
              </Link>
            </>
          )}
        </nav>
      </header>

      <section className="hero">
        <div className="hero-text">
          <span className="hero-badge">Personal finance made simple</span>
          <h1>
            Take control of your <span className="highlight">money</span>, one rupee at a time.
          </h1>
          <p>
            ExpenseEase helps you record your income and expenses, see clear charts and finish every
            month knowing exactly where your money went.
          </p>
          <div className="hero-actions">
            <Link to={isAuthenticated ? "/dashboard" : "/register"} className="btn btn-primary">
              {isAuthenticated ? "Open dashboard" : "Start for free"} <ArrowRight size={18} />
            </Link>
            {!isAuthenticated && (
              <Link to="/login" className="btn btn-outline">
                I already have an account
              </Link>
            )}
          </div>
          <ul className="hero-points">
            <li>
              <CheckCircle2 size={18} /> Free to use
            </li>
            <li>
              <CheckCircle2 size={18} /> Amounts in ₹ (INR)
            </li>
            <li>
              <CheckCircle2 size={18} /> Your data stays private
            </li>
          </ul>
        </div>

        <div className="hero-preview card" aria-hidden="true">
          <div className="preview-row">
            <div>
              <small>Total balance</small>
              <strong>₹42,350</strong>
            </div>
            <span className="badge badge-income">+12% this month</span>
          </div>
          <div className="preview-bars">
            {[40, 65, 50, 80, 55, 90].map((height, index) => (
              <span key={index} style={{ height: `${height}%` }} />
            ))}
          </div>
          <div className="preview-list">
            <div>
              <span>Scholarship</span>
              <strong className="text-income">+₹8,000</strong>
            </div>
            <div>
              <span>Groceries</span>
              <strong className="text-expense">-₹1,250</strong>
            </div>
            <div>
              <span>Books</span>
              <strong className="text-expense">-₹900</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Everything you need to manage your money</h2>
        <div className="feature-grid">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card feature-card">
              <div className="stat-icon tone-blue">
                <Icon size={22} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <h2 className="section-title">How it works</h2>
        <div className="steps">
          {STEPS.map((step, index) => (
            <div key={step.title} className="step">
              <span className="step-number">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2>Ready to understand your spending?</h2>
        <p>Create your free account and add your first transaction today.</p>
        <Link to={isAuthenticated ? "/dashboard" : "/register"} className="btn btn-white">
          {isAuthenticated ? "Open dashboard" : "Create free account"} <ArrowRight size={18} />
        </Link>
      </section>

      <footer className="landing-footer">
        <span>© {new Date().getFullYear()} ExpenseEase. B.Tech IT Mini Project.</span>
      </footer>
    </div>
  );
}
