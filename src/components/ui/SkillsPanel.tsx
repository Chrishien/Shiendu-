"use client";

import { useId, useState, type ReactNode } from "react";
import styles from "./SkillsPanel.module.css";

type SkillsPanelProps = {
  title: string;
  /** Leading mark next to the title: an icon, or nothing for the default red dot. */
  icon?: ReactNode;
  /**
   * Viewport width below which the panel collapses to its first items and the
   * "Show all" button appears. Above it, everything fits and the button hides.
   */
  collapseBelow: "md" | "lg";
  children: ReactNode;
};

/**
 * Outer frame shared by the technical and soft skill rows. Children mark the
 * items that should hide while collapsed with `data-extra="true"`.
 */
export function SkillsPanel({ title, icon, collapseBelow, children }: SkillsPanelProps) {
  const [expanded, setExpanded] = useState(false);
  const bodyId = useId();

  return (
    <section className={styles.panel} data-collapse={collapseBelow} aria-label={title}>
      <header className={styles.bar}>
        <h3 className={styles.title}>
          {icon ?? <i className={styles.dot} aria-hidden="true" />}
          {title}
        </h3>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={expanded}
          aria-controls={bodyId}
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? "Show less" : "Show all"}
        </button>
      </header>
      <div id={bodyId} className={styles.body} data-collapsed={!expanded}>
        {children}
      </div>
    </section>
  );
}
