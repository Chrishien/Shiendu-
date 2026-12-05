import { ArrowUpRight, Bug, Network, Target, Zap, type LucideIcon } from "lucide-react";
import type { Project } from "@/data/projects";
import styles from "./ProjectCard.module.css";

const icons: Record<Project["icon"], LucideIcon> = {
  target: Target,
  bug: Bug,
  network: Network,
  zap: Zap,
};

type ProjectCardProps = {
  project: Project;
  onOpen: (project: Project) => void;
  /** Cards in the repeated copies are decoration only: no focus, hidden from screen readers. */
  decorative?: boolean;
};

export function ProjectCard({ project, onOpen, decorative }: ProjectCardProps) {
  const Icon = icons[project.icon];
  return (
    <button
      type="button"
      className={styles.card}
      onClick={() => onOpen(project)}
      tabIndex={decorative ? -1 : undefined}
      aria-label={decorative ? undefined : `Open project: ${project.title}`}
    >
      <span className={styles.badge}>
        Project {project.number}
        {project.category ? ` // ${project.category}` : ""}
      </span>
      <span className={styles.thumb}>
        <span className={styles.iconRing}>
          <Icon size={22} aria-hidden="true" />
        </span>
        <span className={styles.caption}>{project.caption}</span>
      </span>
      <span className={styles.name}>{project.title}</span>
      <span className={styles.open}>
        Open file <ArrowUpRight size={12} aria-hidden="true" />
      </span>
    </button>
  );
}
