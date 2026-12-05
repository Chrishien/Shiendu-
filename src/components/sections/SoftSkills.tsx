"use client";

import { useState } from "react";
import { FileText, Radar, Scale, Search, Users, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillsPanel } from "@/components/ui/SkillsPanel";
import { softSkills, type SoftSkill } from "@/data/skills";
import styles from "./SoftSkills.module.css";

const icons: Record<SoftSkill["icon"], LucideIcon> = {
  search: Search,
  file: FileText,
  radar: Radar,
  scale: Scale,
  users: Users,
};

export function SoftSkills() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className={`container ${styles.section}`} aria-labelledby="soft-title">
      <SectionHeading id="soft-title" kicker="Operator profile // 04" title="Soft Skills Matrix" />
      <SkillsPanel title="Soft Skills" collapseBelow="lg">
        <ul className={styles.grid}>
          {softSkills.map((skill, index) => {
            const Icon = icons[skill.icon];
            const active = index === activeIndex;
            return (
              <li key={skill.protocol} data-extra={index >= 3}>
                <button
                  type="button"
                  className={`${styles.card} ${active ? styles.active : ""}`}
                  aria-pressed={active}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className={styles.top}>
                    <span className={styles.badge}>Protocol {skill.protocol}</span>
                    <Icon size={14} aria-hidden="true" />
                  </span>

                  <span className={styles.chip}>
                    <Icon size={15} aria-hidden="true" />
                    {skill.chip}
                  </span>

                  <span className={styles.name}>{skill.name}</span>
                  <span className={styles.description}>{skill.description}</span>

                  <span className={styles.metric}>
                    <span>{skill.metric}</span>
                    <span>{skill.score}/100</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </SkillsPanel>
    </section>
  );
}
