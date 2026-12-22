export const COOKIE_CONSENT_STORAGE_KEY = "rsc_cookie_consent";
export const COOKIE_CONSENT_COOKIE_NAME = "rsc_cookie_consent";
export const COOKIE_CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180;
export const COOKIE_CONSENT_EVENT = "rsc:cookie-consent-updated";
export const COOKIE_BANNER_DELAY_MS = 5000;

export const DEFAULT_COOKIE_PREFERENCES = {
  necessary: true,
  analytics: false,
  marketing: false,
  parentalConsent: false,
  guardianEmail: "",
};

export const COOKIE_BANNER_CONTENT = {
  title: "We use cookies",
  description:
    "We use necessary cookies to run this site. With your consent we also use analytics and advertising cookies.",
  acceptAllLabel: "Accept all",
  rejectOptionalLabel: "Reject optional",
  manageLabel: "Manage preferences",
  parentalLabel: "Parental consent",
  privacyLabel: "Privacy Policy",
  privacyHref: "/contact#grievance",
  poweredByLabel: "Powered by Whitehats iConsento",
  poweredByHref: "https://whitehats.in",
};

export const COOKIE_PREFERENCES_CONTENT = {
  title: "Manage preferences",
  subtitle:
    "Necessary cookies stay on. Turn optional categories on or off, then save.",
  backLabel: "Back",
  parentalLabel: "Parental consent",
  saveLabel: "Save preferences",
  alwaysOnLabel: "Always on",
  privacyLabel: "Privacy Policy",
  privacyHref: "/contact#grievance",
  poweredByLabel: "Powered by Whitehats iConsento",
  poweredByHref: "https://whitehats.in",
};

export const COOKIE_CATEGORIES = [
  {
    id: "necessary",
    label: "Necessary",
    description: "Required to operate the site.",
    required: true,
    dotVariant: "necessary",
  },
  {
    id: "analytics",
    label: "Analytics",
    description: "Help us understand usage.",
    required: false,
    dotVariant: "analytics",
  },
  {
    id: "marketing",
    label: "Marketing",
    description: "Used for advertising.",
    required: false,
    dotVariant: "marketing",
  },
];

export const PARENTAL_CONSENT_CONTENT = {
  title: "Parental consent",
  subtitle:
    "Under India's DPDP Act, 2023 and global privacy regulations, verifiable parent or legal guardian consent is required for users under 18.",
  toggleLabel: "Parent / Legal Guardian Confirmation",
  toggleDescription:
    "I confirm that I am the parent or legal guardian and authorise optional analytics and advertising cookies.",
  emailLabel: "Parent / Guardian Email (optional)",
  emailPlaceholder: "guardian@example.com",
  helperNote:
    "Without verified parental or guardian consent, optional analytics and advertising cookies remain disabled.",
  backLabel: "Back",
  manageLabel: "Manage preferences",
  saveLabel: "Save parental choice",
  privacyLabel: "Privacy Policy",
  privacyHref: "/contact#grievance",
  poweredByLabel: "Powered by Whitehats iConsento",
  poweredByHref: "https://whitehats.in",
};
