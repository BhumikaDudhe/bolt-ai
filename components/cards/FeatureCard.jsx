import styles from './FeatureCard.module.css';

export default function FeatureCard({ icon: Icon, iconBg, title, description }) {
  return (
    <div className={styles.feature}>
      <span className={styles.iconWrap} style={{ background: iconBg }}>
        <Icon size={22} strokeWidth={1.8} />
      </span>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </div>
  );
}
