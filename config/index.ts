// NEXT_PUBLIC_* values are only inlined into the browser bundle when read as a literal
// `process.env.NEXT_PUBLIC_X`. Dynamic lookups like `process.env[key]` are NOT inlined,
// so never read these through a helper that takes the key as a variable.

function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

export const API_ROOT_URL = required(
  "NEXT_PUBLIC_API_ROOT_URL",
  process.env.NEXT_PUBLIC_API_ROOT_URL,
);

// Optional integrations — empty string when not configured.
export const API_AUTH_URL = process.env.NEXT_PUBLIC_API_AUTH_URL ?? "";
export const BASE_SOCKET_URL = process.env.NEXT_PUBLIC_BASE_SOCKET_URL ?? "";
export const TEST_CHAT_SOCKET_URL = process.env.NEXT_PUBLIC_TEST_CHAT_SOCKET_URL ?? "";
export const FACEBOOK_CLIENT_ID = process.env.NEXT_PUBLIC_FACEBOOK_CLIENT_ID ?? "";
export const FACEBOOK_CONFIG_ID = process.env.NEXT_PUBLIC_FACEBOOK_CONFIG_ID ?? "";
export const FACEBOOK_AUTHORIZE_URL = process.env.NEXT_PUBLIC_FACEBOOK_AUTHORIZE_URL ?? "";
export const FACEBOOK_INTEGRATION_REDIRECT_URI =
  process.env.NEXT_PUBLIC_FACEBOOK_INTEGRATION_REDIRECT_URI ?? "";
export const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "";
export const GOOGLE_REDIRECT_URI = process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URI ?? "";
export const GOOGLE_AUTHORIZE_URL = process.env.NEXT_PUBLIC_GOOGLE_AUTHORIZE_URL ?? "";
