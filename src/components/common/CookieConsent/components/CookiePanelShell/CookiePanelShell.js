import React from "react";
import Link from "next/link";
import styles from "./CookiePanelShell.module.scss";

export default function CookiePanelShell({
  titleId,
  title,
  subtitle,
  children,
  backLabel,
  onBack,
  secondaryLinkLabel,
  onSecondaryLink,
  primaryLabel,
  onPrimary,
  privacyLabel,
  privacyHref,
  poweredByLabel,
  poweredByHref,
}) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>

      <div className={styles.body}>
        <div className={styles.content}>{children}</div>

        <div className={styles.actionsRow}>
          <button
            type="button"
            className={styles.backBtn}
            onClick={onBack}
          >
            {backLabel}
          </button>

          <button
            type="button"
            className={styles.secondaryLinkBtn}
            onClick={onSecondaryLink}
          >
            {secondaryLinkLabel}
          </button>

          <button
            type="button"
            className={styles.saveBtn}
            onClick={onPrimary}
          >
            {primaryLabel}
          </button>
        </div>

        <div className={styles.footerRow}>
          <Link href={privacyHref} className={styles.privacyLink}>
            {privacyLabel}
          </Link>
          <a
            href={poweredByHref}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.complianceLink}
          >
            {poweredByLabel}
          </a>
        </div>
      </div>
    </div>
  );
}
