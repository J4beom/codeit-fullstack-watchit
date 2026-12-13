import styles from './StarRating.module.css';

export default function StarRating({ value = 0 }) {
  return (
    <span className={styles.starRating} aria-label={`별점 ${value}점`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= value ? styles.on : styles.off}>
          ★
        </span>
      ))}
    </span>
  );
}
