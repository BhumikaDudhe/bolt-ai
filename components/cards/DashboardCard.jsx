import styles from './DashboardCard.module.css';

export default function DashboardCard({ title, action, children, className = '' }) {
  return (
    <div className={`card ${styles.dashboardCard} ${className}`}>
      {title && (
        <div className={styles.header}>
          <h3 className={styles.title}>{title}</h3>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}
