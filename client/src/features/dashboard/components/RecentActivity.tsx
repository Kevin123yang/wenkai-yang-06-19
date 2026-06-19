import { Link } from "react-router-dom";
import { StatusBadge } from "../../../shared/components/Badges";
import styles from "./RecentActivity.module.css";
import { formatDate } from "../../../shared/utils/formatters";

// 🔴 TODO: Accept tickets prop (Ticket[]) and render each ticket as a link with title, updated date, and status badge
export function RecentActivity({tickets}:any) {
  return (
    <div className={styles.panel}>
      <h2 className={styles.title}>Recent Activity</h2>
     { tickets.map((ticket:any)=>
          
      <div className={styles.list} key={ticket.id}>
     
        <Link to={`/tickets/${ticket.id}`} className={styles.item}>
          <div className={styles.itemRow}>
            <div>
              <div className={styles.itemTitle}>
                {ticket.title}
              </div>
              <div className={styles.itemDate}>Updated {formatDate(ticket.updatedAt)}</div>
            </div>
            <StatusBadge status="open" />
          </div>
        </Link>
      </div>
        )}
    </div>
  );
}
