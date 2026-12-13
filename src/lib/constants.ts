export const SUPPORTED_LOCALES = ["en", "bn"] as const;
export const DEFAULT_LOCALE = "en";

export const SITE_NAME = "Al Karim Printers";
export const SITE_DESCRIPTION = "Business management software for Al Karim Printers.";

export const ACCESS_COOKIE = "alap_access_Token";
export const REFRESH_COOKIE = "alap_refresh_token";

// Design phase: there is no backend yet, so the dashboard is open to everyone. While this is
// false, a signed-out visitor gets a preview user (role from DEV_MOCK_ROLE, default "admin").
// Set to true once the API exists to require login and send signed-out users to /login.
export const AUTH_ENFORCED = false as boolean;
