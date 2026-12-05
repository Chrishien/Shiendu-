"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";
import { credentials } from "@/data/credentials";
import styles from "./Credentials.module.css";

export function Credentials() {
  const [index, setIndex] = useState(0);
  const current = credentials[index];
  const step = (delta: number) => setIndex((i) => (i + delta + credentials.length) % credentials.length);

  return (
    <section id="credentials" className={styles.vault} aria-labelledby="vault-title">
      <header className={styles.head}>
        <h3 id="vault-title" className={styles.title}>
          <ShieldCheck size={15} aria-hidden="true" />
          Accreditation Vault
        </h3>
        <span className={styles.badges}>
          <span>CV // Cyber_Defense</span>
          <span className={styles.signed}>
            <i aria-hidden="true" /> Verified // Crypto signed
          </span>
        </span>
      </header>

      <div className={styles.carousel}>
        <button type="button" className={styles.arrow} onClick={() => step(-1)} aria-label="Previous credential">
          <ChevronLeft size={16} aria-hidden="true" />
        </button>
        <div className={styles.tabs} role="tablist" aria-label="Credentials">
          {credentials.map((credential, i) => (
            <button
              key={credential.id}
              type="button"
              role="tab"
              id={`tab-${credential.id}`}
              aria-selected={i === index}
              aria-controls="credential-detail"
              tabIndex={i === index ? 0 : -1}
              className={styles.tab}
              onClick={() => setIndex(i)}
            >
              <span>{credential.issuer}</span>
              {credential.tabLabel}
            </button>
          ))}
        </div>
        <button type="button" className={styles.arrow} onClick={() => step(1)} aria-label="Next credential">
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </div>

      <div className={styles.dots} aria-hidden="true">
        {credentials.map((credential, i) => (
          <i key={credential.id} data-active={i === index} />
        ))}
      </div>

      <article
        id="credential-detail"
        role="tabpanel"
        aria-labelledby={`tab-${current.id}`}
        className={styles.detail}
      >
        <header className={styles.detailHead}>
          <ShieldCheck size={28} aria-hidden="true" className={styles.seal} />
          <div>
            <p className={styles.issuer}>
              {current.issuer} certification
              {current.status && <span className={styles.status}>{current.status}</span>}
            </p>
            <h4 className={styles.name}>{current.title}</h4>
          </div>
        </header>

        {current.credentialId || current.accreditationDate ? (
          <dl className={styles.meta}>
            {current.credentialId && (
              <div>
                <dt>Credential ident:</dt>
                <dd>{current.credentialId}</dd>
              </div>
            )}
            {current.accreditationDate && (
              <div>
                <dt>Accreditation date:</dt>
                <dd>{current.accreditationDate}</dd>
              </div>
            )}
          </dl>
        ) : (
          <p className={styles.pending}>Credential details will be added here.</p>
        )}

        {current.skills && (
          <div className={styles.skills}>
            <p>Validated skills &amp; protocols:</p>
            <ul>
              {current.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        )}

        {current.proofHash && (
          <div className={styles.proof}>
            <p>
              <span>Cryptographic proof</span>
              {current.ledger && <span>Digital ledger: {current.ledger}</span>}
            </p>
            <code>SHA-256: {current.proofHash}</code>
          </div>
        )}
      </article>

      {current.verifyUrl ? (
        <a className={styles.verify} href={current.verifyUrl} target="_blank" rel="noopener noreferrer">
          <ShieldCheck size={12} aria-hidden="true" /> Verify badge
        </a>
      ) : (
        <button type="button" className={styles.verify} disabled title="Verification link not added yet">
          <ShieldCheck size={12} aria-hidden="true" /> Verify badge
        </button>
      )}
    </section>
  );
}
