import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDownLeft,
  ArrowUpRight,
  PlusCircle,
  Receipt,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useAuth } from "../context/AuthContext";
import { getSummary } from "../services/transactionService";
import { COLORS } from "../utils/constants";
import { formatCurrency, formatDate, getErrorMessage } from "../utils/format";
import StatCard from "../components/StatCard";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";

const compactNumber = (value) => (value >= 1000 ? `${value / 1000}k` : value);

export default function Dashboard() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    getSummary()
      .then((data) => {
        if (!ignore) setSummary(data.summary);
      })
      .catch((err) => {
        if (!ignore) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  if (loading) return <Loader text="Loading your dashboard..." />;
  if (error) return <div className="alert alert-error">{error}</div>;

  const pieData = [
    { name: "Income", value: summary.totalIncome, color: COLORS.income },
    { name: "Expenses", value: summary.totalExpense, color: COLORS.expense },
  ].filter((item) => item.value > 0);

  const hasMonthlyData = summary.monthlyExpenses.some((m) => m.expense > 0);

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Hello, {user?.name?.split(" ")[0]} 👋</h1>
          <p>Here is a quick look at your finances.</p>
        </div>
        <Link to="/add-transaction" className="btn btn-primary">
          <PlusCircle size={18} /> Add Transaction
        </Link>
      </div>

      <div className="grid-4">
        <StatCard
          icon={Wallet}
          tone="blue"
          label="Total Balance"
          value={formatCurrency(summary.balance)}
          hint="Income minus expenses"
        />
        <StatCard
          icon={TrendingUp}
          tone="green"
          label="Total Income"
          value={formatCurrency(summary.totalIncome)}
        />
        <StatCard
          icon={TrendingDown}
          tone="red"
          label="Total Expenses"
          value={formatCurrency(summary.totalExpense)}
        />
        <StatCard
          icon={Receipt}
          tone="purple"
          label="Total Transactions"
          value={summary.totalTransactions}
        />
      </div>

      <div className="grid-2">
        <section className="card chart-card">
          <h3>Income vs Expenses</h3>
          {pieData.length === 0 ? (
            <EmptyState
              title="No data yet"
              message="Add your first transaction to see this chart."
            />
          ) : (
            <div className="chart-box">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius="55%"
                    outerRadius="80%"
                    paddingAngle={3}
                  >
                    {pieData.map((item) => (
                      <Cell key={item.name} fill={item.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => formatCurrency(value)} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </section>

        <section className="card chart-card">
          <h3>Monthly Expenses (last 6 months)</h3>
          {!hasMonthlyData ? (
            <EmptyState
              title="No expenses yet"
              message="Your monthly expense chart will appear here."
            />
          ) : (
            <div className="chart-box">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={summary.monthlyExpenses} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} />
                  <YAxis tickFormatter={compactNumber} tickLine={false} axisLine={false} width={44} />
                  <Tooltip formatter={(value) => formatCurrency(value)} cursor={{ fill: "#eff6ff" }} />
                  <Bar dataKey="expense" name="Expenses" fill={COLORS.primary} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </section>
      </div>

      <section className="card">
        <div className="card-head">
          <h3>Recent Transactions</h3>
          <Link to="/transactions" className="link">
            View all
          </Link>
        </div>

        {summary.recentTransactions.length === 0 ? (
          <EmptyState
            icon={Receipt}
            title="No transactions yet"
            message="Start by adding your first income or expense."
            action={
              <Link to="/add-transaction" className="btn btn-primary">
                <PlusCircle size={18} /> Add Transaction
              </Link>
            }
          />
        ) : (
          <ul className="tx-list">
            {summary.recentTransactions.map((tx) => (
              <li key={tx._id} className="tx-item">
                <span className={`tx-icon ${tx.type}`}>
                  {tx.type === "income" ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                </span>
                <div className="tx-info">
                  <strong>{tx.title}</strong>
                  <small>
                    {tx.category} · {formatDate(tx.date)}
                  </small>
                </div>
                <strong className={tx.type === "income" ? "text-income" : "text-expense"}>
                  {tx.type === "income" ? "+" : "-"}
                  {formatCurrency(tx.amount)}
                </strong>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
