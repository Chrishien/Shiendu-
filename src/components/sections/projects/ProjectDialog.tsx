"use client";

import { useEffect, useRef } from "react";
import { ExternalLink, X } from "lucide-react";
import type { Project } from "@/data/projects";
import styles from "./ProjectDialog.module.css";

type ProjectDialogProps = {
  project: Project | null;
  onClose: () => void;
};

/** Native <dialog>: focus trap, Esc to close and focus restore come from the browser. */
export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(event) => event.target === ref.current && onClose()}
    >
      {project && (
        <div className={styles.body}>
          <header className={styles.head}>
            <p className={styles.badge}>
              Project {project.number}
              {project.category ? ` // ${project.category}` : ""}
            </p>
            <button type="button" className={styles.close} onClick={onClose} aria-label="Close project">
              <X size={16} aria-hidden="true" />
            </button>
          </header>

          <h3 id="project-dialog-title" className={styles.title}>
            {project.title}
          </h3>

          <p className={styles.summary}>{project.summary ?? "Project write-up coming soon."}</p>

          {project.tags && (
            <ul className={styles.tags}>
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}

          {project.href && (
            <a className={styles.link} href={project.href} target="_blank" rel="noopener noreferrer">
              View project <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      )}
    </dialog>
  );
}
