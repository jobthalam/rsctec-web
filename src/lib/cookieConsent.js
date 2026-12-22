import {
  COOKIE_CONSENT_COOKIE_NAME,
  COOKIE_CONSENT_EVENT,
  COOKIE_CONSENT_MAX_AGE_SECONDS,
  COOKIE_CONSENT_STORAGE_KEY,
  DEFAULT_COOKIE_PREFERENCES,
} from "@/constants/cookieConsentData";

export const SSR_CONSENT_SENTINEL = "__ssr__";

export function normalizeConsent(raw) {
  if (!raw || typeof raw !== "object") {
    return null;
  }

  return {
    necessary: true,
    analytics: Boolean(raw.analytics),
    marketing: Boolean(raw.marketing),
    parentalConsent: Boolean(raw.parentalConsent),
    guardianEmail:
      typeof raw.guardianEmail === "string" ? raw.guardianEmail.trim() : "",
    updatedAt:
      typeof raw.updatedAt === "string"
        ? raw.updatedAt
        : new Date().toISOString(),
  };
}

export function getCookieConsentSnapshot() {
  if (typeof window === "undefined") {
    return SSR_CONSENT_SENTINEL;
  }

  try {
    const stored = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (stored) {
      return stored;
    }
  } catch {
    // Ignore storage access errors and fall back to document.cookie
  }

  try {
    const prefix = `${COOKIE_CONSENT_COOKIE_NAME}=`;
    const match = document.cookie
      .split("; ")
      .find((entry) => entry.startsWith(prefix));
    if (match) {
      return decodeURIComponent(match.slice(prefix.length));
    }
  } catch {
    // Ignore cookie read errors
  }

  return "";
}

export function getCookieConsentServerSnapshot() {
  return SSR_CONSENT_SENTINEL;
}

export function subscribeCookieConsent(onStoreChange) {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleStorage = (event) => {
    if (!event.key || event.key === COOKIE_CONSENT_STORAGE_KEY) {
      onStoreChange();
    }
  };

  window.addEventListener(COOKIE_CONSENT_EVENT, onStoreChange);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(COOKIE_CONSENT_EVENT, onStoreChange);
    window.removeEventListener("storage", handleStorage);
  };
}

export function parseCookieConsentSnapshot(snapshot) {
  if (!snapshot || snapshot === SSR_CONSENT_SENTINEL) {
    return null;
  }

  try {
    return normalizeConsent(JSON.parse(snapshot));
  } catch {
    return null;
  }
}

export function saveStoredCookieConsent(preferences) {
  const payload = normalizeConsent({
    ...DEFAULT_COOKIE_PREFERENCES,
    ...preferences,
    necessary: true,
    updatedAt: new Date().toISOString(),
  });

  if (typeof window === "undefined") {
    return payload;
  }

  const serialized = JSON.stringify(payload);

  try {
    window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota or private mode failures
  }

  try {
    const secureFlag =
      window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${COOKIE_CONSENT_COOKIE_NAME}=${encodeURIComponent(
      serialized
    )}; Path=/; Max-Age=${COOKIE_CONSENT_MAX_AGE_SECONDS}; SameSite=Lax${secureFlag}`;
  } catch {
    // Ignore cookie write failures
  }

  try {
    window.dispatchEvent(
      new CustomEvent(COOKIE_CONSENT_EVENT, { detail: payload })
    );
  } catch {
    // Ignore custom event dispatch errors
  }

  return payload;
}
