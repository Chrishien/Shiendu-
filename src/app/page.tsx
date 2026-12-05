import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { SoftSkills } from "@/components/sections/SoftSkills";
import { TerminalLab } from "@/components/sections/TerminalLab";
import { Credentials } from "@/components/sections/Credentials";
import { Contact } from "@/components/sections/Contact";
import { SectionHeading } from "@/components/ui/SectionHeading";
import styles from "./page.module.css";

/** Page order: hero, projects, lab + credentials, soft skills, contact. */
export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <div className={styles.projects}>
          <Projects />
        </div>

        <div id="lab" className={`container ${styles.lab}`}>
          <SectionHeading
            id="lab-title"
            kicker="Live environment // 03"
            title="Hands-on Lab & Accreditations"
          />
          <div className={styles.labRow}>
            <TerminalLab />
            <Credentials />
          </div>
        </div>

        <div id="skills" className={styles.skills}>
          <SoftSkills />
        </div>

        <Contact />
      </main>
    </>
  );
}
