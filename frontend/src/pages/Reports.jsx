import { useEffect, useState } from "react";
import { BarChart3, Crown, TrendingDown, TrendingUp, Wallet } from "lucide-react";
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
import { getReports } from "../services/transactionService";
import { CATEGORY_COLORS, COLORS } from "../utils/constants";
import { formatCurrency, getErrorMessage } from "../utils/format";
import StatCard from "../components/StatCard";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";

const compactNumber = (value) => (value >= 1000 ? `${value / 1000}k` : value);

function CategoryTable({ title, rows, tone }) {
  return (
    <section className="card">
      <h3>{title}</h3>
      {rows.length === 0 ? (
        <p className="muted">No data for this year.</p>
      ) : (
        <div className="table-wrap">
          <table className="data-table compact">
            <thead>
              <tr>
                <th>Category</th>
                <th className="num">Transactions</th>
                <th className="num">Total</th>
                <th className="num">Share</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.category}>
                  <td>{row.category}</td>
                  <td className="num">{row.count}</td>
                  <td className={`num ${tone}`}>{formatCurrency(row.total)}</td>
                  <td className="num">{row.percentage}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default function Reports() {
  const [year, setYear] = useState(null); // null = let the server pick the current year
  const [reports, setReports] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");

    getReports(year)
      .then((data) => {
        if (!ignore) setReports(data.reports);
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
  }, [year]);

  if (!reports && loading) return <Loader text="Building your reports..." />;
  if (!reports && error) return <div className="alert alert-error">{error}</div>;

  const hasData = reports.totals.income > 0 || reports.totals.expense > 0;

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Reports</h1>
          <p>Understand how your money moved during the year.</p>
        </div>
        <div className="year-picker">
          <label htmlFor="year" className="form-label">Year</label>
          <select
            id="year"
            className="form-input"
            value={reports.year}
            onChange={(e) => setYear(Number(e.target.value))}
          >
            {reports.availableYears.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {loading && <Loader text="Updating..." />}

      {!loading && !hasData && (
        <section className="card">
          <EmptyState
            icon={BarChart3}
            title={`No transactions in ${reports.year}`}
            message="Add transactions or choose another year to see your report."
          />
        </section>
      )}

      {!loading && hasData && (
        <>
          <div className="grid-4">
            <StatCard icon={TrendingUp} tone="green" label="Income" value={formatCurrency(reports.totals.income)} />
            <StatCard icon={TrendingDown} tone="red" label="Expenses" value={formatCurrency(reports.totals.expense)} />
            <StatCard
              icon={Wallet}
              tone="blue"
              label="Savings"
              value={formatCurrency(reports.totals.balance)}
              hint="Income minus expenses"
            />
            <StatCard
              icon={Crown}
              tone="purple"
              label="Top expense category"
              value={reports.topExpenseCategory ? reports.topExpenseCategory.category : "-"}
              hint={
                reports.topExpenseCategory
                  ? `${formatCurrency(reports.topExpenseCategory.total)} (${reports.topExpenseCategory.percentage}%)`
                  : "No expenses yet"
              }
            />
          </div>

          <section className="card chart-card">
            <h3>Income vs Expenses by Month ({reports.year})</h3>
            <div className="chart-box chart-tall">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={reports.monthly} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} />
                  <YAxis tickFormatter={compactNumber} tickLine={false} axisLine={false} width={44} />
                  <Tooltip formatter={(value) => formatCurrency(value)} cursor={{ fill: "#eff6ff" }} />
                  <Legend />
                  <Bar dataKey="income" name="Income" fill={COLORS.income} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="expense" name="Expenses" fill={COLORS.expense} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          <div className="grid-2">
            <section className="card chart-card">
              <h3>Expenses by Category</h3>
              {reports.expenseByCategory.length === 0 ? (
                <p className="muted">No expenses recorded this year.</p>
              ) : (
                <div className="chart-box">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={reports.expenseByCategory}
                        dataKey="total"
                        nameKey="category"
                        outerRadius="80%"
                        paddingAngle={2}
                      >
                        {reports.expenseByCategory.map((row, index) => (
                          <Cell key={row.category} fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]} />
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
              <h3>Income by Category</h3>
              {reports.incomeByCategory.length === 0 ? (
                <p className="muted">No income recorded this year.</p>
              ) : (
                <div className="chart-box">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={reports.incomeByCategory}
                        dataKey="total"
                        nameKey="category"
                        outerRadius="80%"
                        paddingAngle={2}
                      >
                        {reports.incomeByCategory.map((row, index) => (
                          <Cell key={row.category} fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => formatCurrency(value)} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </section>
          </div>

          <div className="grid-2">
            <CategoryTable title="Expense breakdown" rows={reports.expenseByCategory} tone="text-expense" />
            <CategoryTable title="Income breakdown" rows={reports.incomeByCategory} tone="text-income" />
          </div>
        </>
      )}
    </>
  );
}
