import { cookies } from "next/headers";

import { ACCESS_COOKIE, AUTH_ENFORCED } from "@/lib/constants";
import { isRole, type Role } from "@/lib/rbac/roles";

import type { SessionUser } from "../types";

import { decodeAccessToken } from "./decodeAccessToken";

const DEFAULT_PREVIEW_ROLE: Role = "admin";

/** Server-side session lookup. Call from Server Components, layouts and route handlers. */
export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const user = decodeAccessToken(cookieStore.get(ACCESS_COOKIE)?.value);
  if (user) return user;

  const mockRole = process.env.DEV_MOCK_ROLE;

  // Design phase (no backend yet): signed-out visitors get a preview user so every page is
  // reachable. DEV_MOCK_ROLE=admin|moderator|staff picks the role to preview.
  if (!AUTH_ENFORCED) {
    const role = isRole(mockRole) ? mockRole : DEFAULT_PREVIEW_ROLE;
    return { id: "preview", email: "", name: "Preview User", role };
  }

  // Auth enforced: DEV_MOCK_ROLE still works in local development, never in production.
  if (process.env.NODE_ENV !== "production" && isRole(mockRole)) {
    return { id: "dev", email: "dev@localhost", name: "Dev User", role: mockRole };
  }

  return null;
}
