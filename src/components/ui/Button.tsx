import type { ReactNode } from "react";
import styles from "./Button.module.css";

type ButtonProps = {
  href: string;
  variant?: "primary" | "ghost";
  size?: "md" | "sm";
  icon?: ReactNode;
  iconAfter?: ReactNode;
  children: ReactNode;
  /** Opens in a new tab and adds the safe `rel` values. */
  external?: boolean;
  download?: boolean;
};

/** Link styled as a button. Use for navigation; use <button> for in-page actions. */
export function Button({
  href,
  variant = "primary",
  size = "md",
  icon,
  iconAfter,
  children,
  external,
  download,
}: ButtonProps) {
  return (
    <a
      href={href}
      className={`${styles.button} ${styles[variant]} ${styles[size]}`}
      download={download}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {icon}
      <span>{children}</span>
      {iconAfter}
    </a>
  );
}
