import React from "react";
import styles from "./CookiePreferencesPanel.module.scss";
import CookiePanelShell from "@/components/common/CookieConsent/components/CookiePanelShell/CookiePanelShell";
import CookieToggle from "@/components/common/CookieConsent/components/CookieToggle/CookieToggle";
import {
  COOKIE_CATEGORIES,
  COOKIE_PREFERENCES_CONTENT,
} from "@/constants/cookieConsentData";

export default function CookiePreferencesPanel({
  preferences,
  onToggleCategory,
  onBack,
  onOpenParental,
  onSave,
}) {
  return (
    <CookiePanelShell
      titleId="cookie-preferences-title"
      title={COOKIE_PREFERENCES_CONTENT.title}
      subtitle={COOKIE_PREFERENCES_CONTENT.subtitle}
      backLabel={COOKIE_PREFERENCES_CONTENT.backLabel}
      onBack={onBack}
      secondaryLinkLabel={COOKIE_PREFERENCES_CONTENT.parentalLabel}
      onSecondaryLink={onOpenParental}
      primaryLabel={COOKIE_PREFERENCES_CONTENT.saveLabel}
      onPrimary={onSave}
      privacyLabel={COOKIE_PREFERENCES_CONTENT.privacyLabel}
      privacyHref={COOKIE_PREFERENCES_CONTENT.privacyHref}
      complianceLabel={COOKIE_PREFERENCES_CONTENT.complianceLabel}
      complianceHref={COOKIE_PREFERENCES_CONTENT.complianceHref}
    >
      {COOKIE_CATEGORIES.map((category) => {
        const dotClass = styles[category.dotVariant] || styles.necessary;
        const isEnabled = Boolean(preferences[category.id]);

        return (
          <div key={category.id} className={styles.categoryRow}>
            <div className={styles.categoryInfo}>
              <span className={`${styles.dot} ${dotClass}`} aria-hidden="true" />
              <div className={styles.textGroup}>
                <span className={styles.categoryTitle}>{category.label}</span>
                <span className={styles.categoryDesc}>
                  {category.description}
                </span>
              </div>
            </div>

            {category.required ? (
              <span className={styles.alwaysOnBadge}>
                {COOKIE_PREFERENCES_CONTENT.alwaysOnLabel}
              </span>
            ) : (
              <CookieToggle
                id={`cookie-toggle-${category.id}`}
                checked={isEnabled}
                onChange={(nextValue) =>
                  onToggleCategory(category.id, nextValue)
                }
                label={`Toggle ${category.label} cookies`}
              />
            )}
          </div>
        );
      })}
    </CookiePanelShell>
  );
}
