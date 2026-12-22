"use client";

import React, {
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { usePathname } from "next/navigation";
import styles from "./CookieConsent.module.scss";
import { useApp } from "@/context/AppContext";
import {
  COOKIE_BANNER_DELAY_MS,
  DEFAULT_COOKIE_PREFERENCES,
} from "@/constants/cookieConsentData";
import {
  getCookieConsentServerSnapshot,
  getCookieConsentSnapshot,
  parseCookieConsentSnapshot,
  saveStoredCookieConsent,
  SSR_CONSENT_SENTINEL,
  subscribeCookieConsent,
} from "@/lib/cookieConsent";
import CookieBanner from "@/components/common/CookieConsent/components/CookieBanner/CookieBanner";
import CookiePreferencesPanel from "@/components/common/CookieConsent/components/CookiePreferencesPanel/CookiePreferencesPanel";
import ParentalConsentPanel from "@/components/common/CookieConsent/components/ParentalConsentPanel/ParentalConsentPanel";

export default function CookieConsent() {
  const pathname = usePathname();
  const { cookieModalView, openCookiePreferences, closeCookiePreferences } =
    useApp();

  const snapshot = useSyncExternalStore(
    subscribeCookieConsent,
    getCookieConsentSnapshot,
    getCookieConsentServerSnapshot,
  );

  const [draft, setDraft] = useState(null);
  const [isDelayElapsed, setIsDelayElapsed] = useState(false);

  const isHydrated = snapshot !== SSR_CONSENT_SENTINEL;
  const isAdminRoute = Boolean(pathname?.startsWith("/admin"));
  const savedConsent = parseCookieConsentSnapshot(snapshot);
  const activeView =
    cookieModalView || (!savedConsent && isDelayElapsed ? "banner" : null);
  const isModalOpen = activeView === "preferences" || activeView === "parental";

  useEffect(() => {
    if (!isHydrated || savedConsent || isAdminRoute || isDelayElapsed) {
      return;
    }

    const timer = window.setTimeout(() => {
      setIsDelayElapsed(true);
    }, COOKIE_BANNER_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [isHydrated, savedConsent, isAdminRoute, isDelayElapsed]);

  const currentPreferences =
    draft || savedConsent || DEFAULT_COOKIE_PREFERENCES;

  const handleCloseModal = useCallback(() => {
    setDraft(null);
    closeCookiePreferences();
  }, [closeCookiePreferences]);

  useEffect(() => {
    if (!isHydrated || !isModalOpen || pathname?.startsWith("/admin")) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        handleCloseModal();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isHydrated, isModalOpen, pathname, handleCloseModal]);

  if (!isHydrated || isAdminRoute || !activeView) {
    return null;
  }

  const commitConsent = (nextPrefs) => {
    saveStoredCookieConsent(nextPrefs);
    setDraft(null);
    closeCookiePreferences();
  };

  const handleAcceptAll = () => {
    commitConsent({
      ...currentPreferences,
      necessary: true,
      analytics: true,
      marketing: true,
    });
  };

  const handleRejectOptional = () => {
    commitConsent({
      necessary: true,
      analytics: false,
      marketing: false,
      parentalConsent: false,
      guardianEmail: "",
    });
  };

  const handleToggleCategory = (categoryId, nextValue) => {
    setDraft((prev) => ({
      ...(prev || savedConsent || DEFAULT_COOKIE_PREFERENCES),
      [categoryId]: nextValue,
    }));
  };

  const handleSavePreferences = () => {
    commitConsent({
      ...currentPreferences,
      necessary: true,
    });
  };

  const handleSaveParental = () => {
    commitConsent({
      ...currentPreferences,
      necessary: true,
      analytics: currentPreferences.parentalConsent
        ? currentPreferences.analytics
        : false,
      marketing: currentPreferences.parentalConsent
        ? currentPreferences.marketing
        : false,
      guardianEmail: currentPreferences.parentalConsent
        ? currentPreferences.guardianEmail
        : "",
    });
  };

  if (activeView === "banner") {
    return (
      <CookieBanner
        onAcceptAll={handleAcceptAll}
        onRejectOptional={handleRejectOptional}
        onManagePreferences={() => openCookiePreferences("preferences")}
        onParentalConsent={() => openCookiePreferences("parental")}
      />
    );
  }

  const dialogLabelId =
    activeView === "parental"
      ? "parental-consent-title"
      : "cookie-preferences-title";

  return (
    <div
      className={styles.modalOverlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby={dialogLabelId}
      onClick={handleCloseModal}
    >
      <div
        className={styles.modalContainer}
        onClick={(event) => event.stopPropagation()}
      >
        {activeView === "preferences" ? (
          <CookiePreferencesPanel
            preferences={currentPreferences}
            onToggleCategory={handleToggleCategory}
            onBack={handleCloseModal}
            onOpenParental={() => openCookiePreferences("parental")}
            onSave={handleSavePreferences}
          />
        ) : (
          <ParentalConsentPanel
            parentalConsent={currentPreferences.parentalConsent}
            guardianEmail={currentPreferences.guardianEmail}
            onToggleParental={(nextValue) =>
              handleToggleCategory("parentalConsent", nextValue)
            }
            onChangeGuardianEmail={(email) =>
              handleToggleCategory("guardianEmail", email)
            }
            onBack={handleCloseModal}
            onOpenManage={() => openCookiePreferences("preferences")}
            onSave={handleSaveParental}
          />
        )}
      </div>
    </div>
  );
}
