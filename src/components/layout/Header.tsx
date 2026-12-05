"use client";

import { useEffect, useState } from "react";
import { Mail, Menu, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { links, navItems, profile } from "@/data/profile";
import styles from "./Header.module.css";

const sectionIds = navItems.map((item) => item.href.slice(1));

/** Returns the id of the section currently under the top of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState(sectionIds[0]);

  useEffect(() => {
    const update = () => {
      const probe = window.innerHeight * 0.3;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= probe) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return active;
}

export function Header() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <a href="#home" className={styles.brand} aria-label={`${profile.firstName} ${profile.lastName}, home`}>
          <span className={styles.logo}>{profile.initials}</span>
          <span className={styles.brandText}>
            <span className={styles.brandName}>{profile.initials} // COMMAND</span>
            <span className={styles.brandSub}>
              {profile.firstName} {profile.lastName}
            </span>
          </span>
        </a>

        <p className={styles.online}>
          <span className={styles.dots} aria-hidden="true">
            <i />
            <i />
          </span>
          Online // 85_CYB
        </p>

        <nav className={`${styles.nav} ${open ? styles.navOpen : ""}`} aria-label="Primary" id="primary-nav">
          <ul>
            {navItems.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={isActive ? styles.active : undefined}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.tools}>
          <a href={links.github} className={styles.iconLink} aria-label="GitHub" target="_blank" rel="noopener noreferrer">
            <GithubIcon size={15} />
          </a>
          <a href={links.linkedin} className={styles.iconLink} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
            <LinkedinIcon size={15} />
          </a>
          <a href={links.email} className={styles.iconLink} aria-label="Email">
            <Mail size={15} aria-hidden="true" />
          </a>
        </div>

        <p className={styles.node}>
          <span className={styles.avatar} aria-hidden="true" />
          <span>
            <span className={styles.nodeName}>
              {profile.initials[0]}. {profile.lastName}
            </span>
            <span className={styles.nodeSub}>Node // 0xSEC</span>
          </span>
        </p>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
    </header>
  );
}
