"use client";

import { useState } from "react";
import { FolderGit2, Pause, Play } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/sections/projects/ProjectCard";
import { ProjectDialog } from "@/components/sections/projects/ProjectDialog";
import { useConveyor } from "@/hooks/useConveyor";
import { projects, type Project } from "@/data/projects";
import styles from "./Projects.module.css";

/** The belt needs three identical copies to loop without a seam (see useConveyor). */
const COPIES = [0, 1, 2];

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [userPaused, setUserPaused] = useState(false);
  const { viewportRef, trackRef, beltRef, viewportProps, wasDragged } = useConveyor({
    paused: userPaused || selected !== null,
  });

  const open = (project: Project) => {
    if (!wasDragged()) setSelected(project);
  };

  return (
    <section id="projects" className={`container ${styles.section}`} aria-labelledby="projects-title">
      <div className={styles.heading}>
        <SectionHeading id="projects-title" kicker="Selected work // 02" title="Projects" />
      </div>

      <div className={styles.frame}>
        <header className={styles.bar}>
          <h3 className={styles.title}>
            <FolderGit2 size={13} aria-hidden="true" />
            Shiendu&apos;s Projects
          </h3>
          <button
            type="button"
            className={styles.pause}
            aria-pressed={userPaused}
            onClick={() => setUserPaused((v) => !v)}
          >
            {userPaused ? <Play size={11} aria-hidden="true" /> : <Pause size={11} aria-hidden="true" />}
            {userPaused ? "Resume belt" : "Pause belt"}
          </button>
        </header>

        <div ref={beltRef} className={styles.belt}>
          <div className={styles.rail} aria-hidden="true" />
          <div ref={viewportRef} className={styles.viewport} {...viewportProps}>
            <div ref={trackRef} className={styles.track}>
              {COPIES.map((copy) => (
                <ul
                  key={copy}
                  className={styles.set}
                  aria-hidden={copy > 0 || undefined}
                  inert={copy > 0 || undefined}
                  aria-label={copy === 0 ? "Projects" : undefined}
                >
                  {projects.map((project) => (
                    <li key={project.id}>
                      <ProjectCard project={project} onOpen={open} decorative={copy > 0} />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
          <div className={styles.rail} aria-hidden="true" />
        </div>

        <p className={styles.hint}>Drag to steer the belt. Click a project to open it.</p>
      </div>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
