import type { Role } from "@/lib/rbac/roles";

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  token: string;
};

/** The signed-in user as the UI sees it, derived from the access token. */
export type SessionUser = {
  id: string;
  email: string;
  name: string;
  role: Role;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type LoginResponse = {
  access: string;
  refresh: string;
};
