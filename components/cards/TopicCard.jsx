import ProgressBar from './ProgressBar';
import styles from './TopicCard.module.css';

export default function TopicCard({ icon: Icon, name, progress, lessons, difficultyLow, difficultyHigh }) {
  return (
    <div className={`card ${styles.topicCard}`}>
      <div className={styles.header}>
        <span className={styles.iconWrap}>
          <Icon size={20} strokeWidth={2} />
        </span>
        <h3 className={styles.name}>{name}</h3>
      </div>

      <div className={styles.stats}>
        <span className={styles.percent}>{progress}%</span>
        <span className={styles.lessons}>{lessons} lessons</span>
      </div>

      <ProgressBar value={progress} />

      <div className={styles.difficultyRow}>
        <span className={`difficulty ${difficultyLow.toLowerCase()}`}>{difficultyLow}</span>
        <span className={`difficulty ${difficultyHigh.toLowerCase()}`}>{difficultyHigh}</span>
      </div>
    </div>
  );
}
