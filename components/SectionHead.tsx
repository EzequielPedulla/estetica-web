import styles from "./SectionHead.module.css";

type SectionHeadProps = {
  eyebrow: string;
  title: string;
  description?: string;
  isPlaceholder?: boolean;
};

export default function SectionHead({
  eyebrow,
  title,
  description,
  isPlaceholder,
}: SectionHeadProps) {
  return (
    <div className={styles.sectionHead}>
      <span className={styles.eyebrow}>{eyebrow}</span>
      <h2>{title}</h2>
      {description && (
        <p className={isPlaceholder ? "placeholder" : undefined}>
          {description}
        </p>
      )}
    </div>
  );
}
