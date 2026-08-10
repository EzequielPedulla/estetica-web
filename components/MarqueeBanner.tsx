import styles from "./MarqueeBanner.module.css";

const REPEAT = 8;

export default function MarqueeBanner() {
  return (
    <div className={styles.marquee}>
      <div className={styles.track}>
        {Array.from({ length: REPEAT * 2 }).map((_, i) => (
          <span className={styles.item} key={i}>
            <span className={styles.serif}>DIAMOND</span>
            <span className={styles.script}>Estudio</span>
            <span className={styles.dot} aria-hidden>
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
