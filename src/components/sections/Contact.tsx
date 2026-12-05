import { Send, Share2 } from "lucide-react";
import { links, profile } from "@/data/profile";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <section id="contact" className={`container ${styles.wrap}`} aria-labelledby="contact-title">
      <div className={styles.card}>
        <div className={styles.copy}>
          <p className={styles.kicker}>// SEC_DISPATCH READY</p>
          <h2 id="contact-title" className={styles.title}>
            Engage with {profile.firstName} {profile.lastName}
          </h2>
          <p className={styles.text}>{profile.contactBlurb}</p>
        </div>

        <div className={styles.actions}>
          <a href={links.email} className={styles.primary}>
            <Send size={14} aria-hidden="true" />
            Transmit direct email
          </a>
          <a href={links.linkedin} className={styles.secondary} target="_blank" rel="noopener noreferrer">
            <Share2 size={14} aria-hidden="true" />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
