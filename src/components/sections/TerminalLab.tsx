"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Flag, Terminal } from "lucide-react";
import {
  banner,
  initialSession,
  runCommand,
  shortcuts,
  type Output,
  type Session,
} from "@/lib/terminal";
import styles from "./TerminalLab.module.css";

type Entry = { id: number; command: string; output: Output | null };

const PROMPT = "chrishien@matrix:~$";
const SUGGESTED = "nmap -sV -sC -Pn -T4 192.168.1.105";

export function TerminalLab() {
  const [session, setSession] = useState<Session>(initialSession);
  // Starts with the solved challenge already on screen, like the design.
  const [history, setHistory] = useState<Entry[]>(() => {
    const first = runCommand("cat francoise.txt", initialSession);
    return [{ id: 0, command: "cat francoise.txt", output: first.output }];
  });
  const [value, setValue] = useState("");
  const nextId = useRef(1);
  const screenRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep the newest output in view, inside the terminal only (never scroll the page).
  useEffect(() => {
    const screen = screenRef.current;
    if (screen) screen.scrollTop = screen.scrollHeight;
  }, [history]);

  const run = (command: string) => {
    const result = runCommand(command, session);
    setSession(result.session);
    if (result.clear) {
      setHistory([]);
      return;
    }
    if (!command.trim()) return;
    setHistory((h) => [...h, { id: nextId.current++, command, output: result.output }]);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    run(value);
    setValue("");
  };

  return (
    <section className={styles.terminal} aria-label="Hands-on CTF lab">
      <header className={styles.chrome}>
        <span className={styles.lights} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <h3 className={styles.path}>chrishien@sec-matrix-0x7e2:~</h3>
        <span className={styles.chips}>
          <span>Hands-on CTF lab</span>
          <span>TTY1 // Interactive</span>
        </span>
      </header>

      <div className={styles.shortcuts}>
        <span className={styles.shortcutLabel}>
          <Terminal size={11} aria-hidden="true" /> Shortcuts:
        </span>
        {shortcuts.map((shortcut) => (
          <button key={shortcut.label} type="button" className={styles.shortcut} onClick={() => run(shortcut.command)}>
            [{shortcut.label}]
          </button>
        ))}
        <button type="button" className={`${styles.shortcut} ${styles.clear}`} onClick={() => run("clear")}>
          [Clear]
        </button>
      </div>

      <div
        ref={screenRef}
        className={styles.screen}
        role="log"
        aria-live="polite"
        tabIndex={0}
        aria-label="Terminal output"
        onClick={() => inputRef.current?.focus()}
      >
        <div className={styles.banner}>
          {banner.map((line) => (
            <p key={line.text} data-tone={line.tone}>
              {line.text}
            </p>
          ))}
        </div>

        {history.map((entry) => (
          <div key={entry.id} className={styles.entry}>
            <p className={styles.command}>
              <span>{PROMPT}</span> {entry.command}
            </p>
            {entry.output?.kind === "lines" && (
              <div className={styles.lines}>
                {entry.output.lines.map((line, i) => (
                  <p key={i} data-tone={line.tone}>
                    {line.text}
                  </p>
                ))}
              </div>
            )}
            {entry.output?.kind === "flag" && <FlagCard flag={entry.output.flag} notes={entry.output.notes} />}
          </div>
        ))}

        <form className={styles.prompt} onSubmit={onSubmit}>
          <label htmlFor="terminal-input" className={styles.promptLabel}>
            {PROMPT}
          </label>
          <input
            id="terminal-input"
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={SUGGESTED}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
          />
        </form>
      </div>
    </section>
  );
}

function FlagCard({ flag, notes }: { flag: string; notes: string[] }) {
  return (
    <div className={styles.flagCard}>
      <p className={styles.flagHead}>
        <span>
          <Flag size={11} aria-hidden="true" /> [✓] CTF challenge solved // exploit verified
        </span>
        <span className={styles.rootFlag}>Root flag</span>
      </p>
      <p className={styles.flag}>
        FLAG: <strong>{flag}</strong>
      </p>
      {notes.map((note) => (
        <p key={note} className={styles.note}>
          {note}
        </p>
      ))}
    </div>
  );
}
