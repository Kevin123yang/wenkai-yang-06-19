import styles from "./StatsPanel.module.css";

// 🔴 TODO: Accept stats prop (DashboardStats) and use its properties dynamically
// colors to use: #3498db, #e67e22, #2ecc71, #e74c3c
export function StatsPanel({totalTickets, openTickets, avgResolutionTimeSeconds, slaBreachCount}:any) {
 
  return (
    <div className={styles.grid}>
      {/* // 🔴 TODO: refer to dashboard.png, render StatCard components */}
      <StatCard title="Total Tickets" value={totalTickets} color="#3498db"></StatCard>
      <StatCard title="Open Tickets" value={openTickets} color="#e67e22"></StatCard>
      <StatCard title="Avg Solution Time" value={avgResolutionTimeSeconds} color="#2ecc71"></StatCard>
      <StatCard title="SLA Breaches" value={openTickets} color="#e74c3c"></StatCard>
      
    </div>
  );
}

// Do not modify
function StatCard({
  title,
  value,
  color,
}: {
  title: string;
  value: string | number;
  color: string;
}) {
  return (
    <div className={styles.card} style={{ borderLeft: `4px solid ${color}` }}>
      <div className={styles.cardTitle}>{title}</div>
      <div className={styles.cardValue}>{value}</div>
    </div>
  );
}
