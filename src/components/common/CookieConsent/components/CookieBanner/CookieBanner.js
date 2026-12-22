import React from "react";
import Link from "next/link";
import styles from "./CookieBanner.module.scss";
import { COOKIE_BANNER_CONTENT } from "@/constants/cookieConsentData";

export default function CookieBanner({
  onAcceptAll,
  onRejectOptional,
  onManagePreferences,
  onParentalConsent,
}) {
  return (
    <section
      className={styles.bannerWrapper}
      role="dialog"
      aria-live="polite"
      aria-label={COOKIE_BANNER_CONTENT.title}
    >
      <div className={styles.bannerCard}>
        <div className={styles.headerRow}>
          <div className={styles.iconBox} aria-hidden="true">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="8.5" cy="11.5" r="1.25" fill="currentColor" />
              <circle cx="11.5" cy="16" r="1.25" fill="currentColor" />
              <circle cx="15" cy="13" r="1.25" fill="currentColor" />
            </svg>
          </div>

          <div className={styles.copyBlock}>
            <h2 className={styles.title}>{COOKIE_BANNER_CONTENT.title}</h2>
            <p className={styles.description}>
              {COOKIE_BANNER_CONTENT.description}
            </p>
          </div>
        </div>

        <div className={styles.actionsRow}>
          <button
            type="button"
            className={styles.acceptBtn}
            onClick={onAcceptAll}
          >
            {COOKIE_BANNER_CONTENT.acceptAllLabel}
          </button>

          <button
            type="button"
            className={styles.rejectBtn}
            onClick={onRejectOptional}
          >
            {COOKIE_BANNER_CONTENT.rejectOptionalLabel}
          </button>

          <button
            type="button"
            className={styles.textActionBtn}
            onClick={onManagePreferences}
          >
            {COOKIE_BANNER_CONTENT.manageLabel}
          </button>

          <button
            type="button"
            className={styles.textActionBtn}
            onClick={onParentalConsent}
          >
            {COOKIE_BANNER_CONTENT.parentalLabel}
          </button>
        </div>

        <div className={styles.footerRow}>
          <Link
            href={COOKIE_BANNER_CONTENT.privacyHref}
            className={styles.footerLink}
          >
            {COOKIE_BANNER_CONTENT.privacyLabel}
          </Link>
          <a
            href={COOKIE_BANNER_CONTENT.poweredByHref}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.complianceLink}
          >
            {COOKIE_BANNER_CONTENT.poweredByLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
