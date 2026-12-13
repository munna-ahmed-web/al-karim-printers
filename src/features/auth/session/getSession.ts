import { cookies } from "next/headers";

import { ACCESS_COOKIE } from "@/lib/constants";
import { isRole } from "@/lib/rbac/roles";

import type { SessionUser } from "../types";

import { decodeAccessToken } from "./decodeAccessToken";

/** Server-side session lookup. Call from Server Components, layouts and route handlers. */
export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const user = decodeAccessToken(cookieStore.get(ACCESS_COOKIE)?.value);
  if (user) return user;

  // Local development only: set DEV_MOCK_ROLE=admin|moderator|staff in .env.local to browse
  // the dashboard as that role without a backend. Never active in production builds.
  const mockRole = process.env.DEV_MOCK_ROLE;
  if (process.env.NODE_ENV !== "production" && isRole(mockRole)) {
    return { id: "dev", email: "dev@localhost", name: "Dev User", role: mockRole };
  }

  return null;
}
