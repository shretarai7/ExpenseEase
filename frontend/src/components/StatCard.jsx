// One summary card (e.g. "Total Income ₹50,000").
// tone: "blue" | "green" | "red" | "purple"
export default function StatCard({ icon: Icon, label, value, hint, tone = "blue" }) {
  return (
    <div className="card stat-card">
      <div className={`stat-icon tone-${tone}`}>
        <Icon size={22} />
      </div>
      <div className="stat-body">
        <span className="stat-label">{label}</span>
        <strong className="stat-value">{value}</strong>
        {hint && <span className="stat-hint">{hint}</span>}
      </div>
    </div>
  );
}
