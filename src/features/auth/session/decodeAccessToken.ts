import { z } from "zod";

import { ROLES } from "@/lib/rbac/roles";

import type { SessionUser } from "../types";

// Claim names are an assumption about the API's JWT. Adjust here if the backend differs.
const claimsSchema = z.object({
  sub: z.union([z.string(), z.number()]).transform(String),
  email: z.string().default(""),
  name: z.string().default(""),
  role: z.enum(ROLES),
});

function decodeBase64Url(input: string): string {
  const base64 = input.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
  const bytes = Uint8Array.from(atob(padded), (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

/**
 * Reads the user and role out of an access token WITHOUT verifying the signature.
 * That is fine for shaping the UI, but it is not a security boundary: the API must
 * verify the token and enforce permissions on every request.
 */
export function decodeAccessToken(token: string | undefined | null): SessionUser | null {
  if (!token) return null;

  try {
    const payload = token.split(".")[1];
    if (!payload) return null;

    const claims = claimsSchema.safeParse(JSON.parse(decodeBase64Url(payload)));
    if (!claims.success) return null;

    const { sub, email, name, role } = claims.data;
    return { id: sub, email, name, role };
  } catch {
    return null;
  }
}
