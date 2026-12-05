import styles from "./SectionHeading.module.css";

type SectionHeadingProps = {
  kicker: string;
  title: string;
  id?: string;
};

export function SectionHeading({ kicker, title, id }: SectionHeadingProps) {
  return (
    <header className={styles.heading}>
      <p className={styles.kicker}>
        <span aria-hidden="true">— </span>
        {kicker}
      </p>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
    </header>
  );
}
