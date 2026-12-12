import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, LogOut, Mail, Receipt, TrendingDown, TrendingUp, Wallet } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { getSummary } from "../services/transactionService";
import { formatCurrency, formatDate } from "../utils/format";
import StatCard from "../components/StatCard";

export default function Profile() {
  const { user, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    let ignore = false;
    getSummary()
      .then((data) => {
        if (!ignore) setSummary(data.summary);
      })
      .catch(() => {
        /* the stats are optional on this page, so errors are ignored */
      });
    return () => {
      ignore = true;
    };
  }, []);

  const handleLogout = () => {
    logout();
    toast.success("You have been logged out.");
    navigate("/login");
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Profile</h1>
          <p>Your account details and a summary of your activity.</p>
        </div>
      </div>

      <section className="card profile-card">
        <span className="avatar avatar-large">{user?.name?.charAt(0).toUpperCase()}</span>
        <div className="profile-info">
          <h2>{user?.name}</h2>
          <p>
            <Mail size={16} /> {user?.email}
          </p>
          <p>
            <Calendar size={16} /> Member since {user?.createdAt ? formatDate(user.createdAt) : "-"}
          </p>
        </div>
        <button type="button" className="btn btn-outline" onClick={handleLogout}>
          <LogOut size={18} /> Log out
        </button>
      </section>

      <h3 className="section-label">Your activity</h3>
      <div className="grid-4">
        <StatCard
          icon={Receipt}
          tone="purple"
          label="Transactions"
          value={summary ? summary.totalTransactions : "-"}
        />
        <StatCard
          icon={TrendingUp}
          tone="green"
          label="Total income"
          value={summary ? formatCurrency(summary.totalIncome) : "-"}
        />
        <StatCard
          icon={TrendingDown}
          tone="red"
          label="Total expenses"
          value={summary ? formatCurrency(summary.totalExpense) : "-"}
        />
        <StatCard
          icon={Wallet}
          tone="blue"
          label="Balance"
          value={summary ? formatCurrency(summary.balance) : "-"}
        />
      </div>
    </>
  );
}
