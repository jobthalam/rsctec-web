import React from "react";
import styles from "./CookieToggle.module.scss";

export default function CookieToggle({ checked, onChange, label, id }) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`${styles.toggle} ${checked ? styles.checked : ""}`}
    >
      <span className={styles.thumb} aria-hidden="true" />
    </button>
  );
}
