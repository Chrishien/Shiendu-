import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Mail } from "lucide-react";
import { heroPanel, links, profile } from "@/data/profile";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section id="home" className={`container ${styles.hero}`} aria-labelledby="hero-title">
      <div className={styles.copy}>
        <div className={styles.tags}>
          <span className={styles.tag}>// System identity : Portfolio</span>
          <span className={`${styles.tag} ${styles.tagLive}`}>
            <i aria-hidden="true" />
            {profile.availability}
          </span>
        </div>

        <p className={styles.init}>
          <span>[ Initializing HUD ]</span>
          <span className={styles.rule} aria-hidden="true" />
          <span>Node_ID: {profile.nodeId}</span>
        </p>

        <h1 id="hero-title" className={styles.name}>
          {profile.firstName.toUpperCase()} <span className={styles.accent}>{profile.lastName.toUpperCase()}</span>
        </h1>
        <p className={styles.role}>
          <span aria-hidden="true">—</span> {profile.role}
        </p>

        <p className={styles.bio}>{profile.bio}</p>

        <p className={styles.status}>
          <span aria-hidden="true">&gt;</span>
          <span className={styles.statusText}>
            {profile.statusLine}
            <i className={styles.caret} aria-hidden="true" />
          </span>
          <span className={styles.latency}>Latency {profile.latency}</span>
        </p>

        <div className={styles.actions}>
          <Button href="#projects" iconAfter={<ArrowRight size={16} aria-hidden="true" />}>
            View my projects
          </Button>
          <Button href={links.resume} variant="ghost" size="sm" download icon={<Download size={13} aria-hidden="true" />}>
            Download resume
          </Button>
        </div>

        <div className={styles.transmission}>
          <span>Transmission //</span>
          <Button href={links.github} variant="ghost" size="sm" external icon={<GithubIcon size={12} />}>
            GitHub
          </Button>
          <Button href={links.linkedin} variant="ghost" size="sm" external icon={<LinkedinIcon size={12} />}>
            LinkedIn
          </Button>
          <Button href={links.email} variant="ghost" size="sm" icon={<Mail size={12} aria-hidden="true" />}>
            Email
          </Button>
        </div>
      </div>

      <HeroPanel />
    </section>
  );
}

/** Rotating radar sweep over range rings and crosshair axes. */
function Radar() {
  return (
    <div className={styles.radar} aria-hidden="true">
      <span className={styles.rings} />
      <span className={styles.axes} />
      <span className={styles.sweep} />
      <span className={styles.hub} />
    </div>
  );
}

/** Right-hand "live feed" frame. Shows a photo if one is set in data/profile.ts. */
function HeroPanel() {
  const { media } = heroPanel;
  return (
    <aside className={styles.panel} aria-label="Profile feed">
      <div className={styles.panelBar}>
        <span>
          <i aria-hidden="true" /> SEC_NAME: {heroPanel.handle}
        </span>
        <span>
          LOC: {heroPanel.location} // {heroPanel.coordinates}
        </span>
      </div>

      <div className={styles.feed}>
        {media ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={media.src} alt={media.alt} className={styles.media} />
        ) : null}
        <Radar />
        <span className={`${styles.corner} ${styles.cornerTl}`} aria-hidden="true" />
        <span className={`${styles.corner} ${styles.cornerTr}`} aria-hidden="true" />
        <span className={`${styles.corner} ${styles.cornerBl}`} aria-hidden="true" />
        <span className={`${styles.corner} ${styles.cornerBr}`} aria-hidden="true" />
        <span className={styles.rec}>REC // 60FPS [SYNCED]</span>
        <span className={styles.lock}>CAN_ID: 0x3F4 // HUD_LOCK</span>
      </div>

      <dl className={styles.facts}>
        <div>
          <dt>Primary role</dt>
          <dd>{heroPanel.primaryRole}</dd>
        </div>
        <div>
          <dt>Core focus</dt>
          <dd>{heroPanel.coreFocus}</dd>
        </div>
      </dl>

      <p className={styles.engine}>
        <span>ENGINE: {heroPanel.engine}</span>
        <span>
          {heroPanel.fps} FPS // STABLE
        </span>
      </p>
    </aside>
  );
}
