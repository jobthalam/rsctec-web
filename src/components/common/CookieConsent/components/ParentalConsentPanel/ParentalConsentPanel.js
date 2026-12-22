import React from "react";
import styles from "./ParentalConsentPanel.module.scss";
import CookiePanelShell from "@/components/common/CookieConsent/components/CookiePanelShell/CookiePanelShell";
import CookieToggle from "@/components/common/CookieConsent/components/CookieToggle/CookieToggle";
import { PARENTAL_CONSENT_CONTENT } from "@/constants/cookieConsentData";

export default function ParentalConsentPanel({
  parentalConsent,
  guardianEmail,
  onToggleParental,
  onChangeGuardianEmail,
  onBack,
  onOpenManage,
  onSave,
}) {
  return (
    <CookiePanelShell
      titleId="parental-consent-title"
      title={PARENTAL_CONSENT_CONTENT.title}
      subtitle={PARENTAL_CONSENT_CONTENT.subtitle}
      backLabel={PARENTAL_CONSENT_CONTENT.backLabel}
      onBack={onBack}
      secondaryLinkLabel={PARENTAL_CONSENT_CONTENT.manageLabel}
      onSecondaryLink={onOpenManage}
      primaryLabel={PARENTAL_CONSENT_CONTENT.saveLabel}
      onPrimary={onSave}
      privacyLabel={PARENTAL_CONSENT_CONTENT.privacyLabel}
      privacyHref={PARENTAL_CONSENT_CONTENT.privacyHref}
      complianceLabel={PARENTAL_CONSENT_CONTENT.complianceLabel}
      complianceHref={PARENTAL_CONSENT_CONTENT.complianceHref}
    >
      <div className={styles.consentCard}>
        <div className={styles.infoRow}>
          <div className={styles.infoText}>
            <span className={styles.toggleTitle}>
              {PARENTAL_CONSENT_CONTENT.toggleLabel}
            </span>
            <span className={styles.toggleDesc}>
              {PARENTAL_CONSENT_CONTENT.toggleDescription}
            </span>
          </div>

          <CookieToggle
            id="parental-consent-toggle"
            checked={parentalConsent}
            onChange={onToggleParental}
            label={PARENTAL_CONSENT_CONTENT.toggleLabel}
          />
        </div>

        {parentalConsent && (
          <div className={styles.emailField}>
            <label htmlFor="guardian-email-input" className={styles.emailLabel}>
              {PARENTAL_CONSENT_CONTENT.emailLabel}
            </label>
            <input
              id="guardian-email-input"
              type="email"
              value={guardianEmail}
              onChange={(e) => onChangeGuardianEmail(e.target.value)}
              placeholder={PARENTAL_CONSENT_CONTENT.emailPlaceholder}
              className={styles.emailInput}
            />
          </div>
        )}
      </div>

      <p className={styles.helperNote}>{PARENTAL_CONSENT_CONTENT.helperNote}</p>
    </CookiePanelShell>
  );
}
