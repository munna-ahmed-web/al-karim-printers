"use client";

import { createContext, useContext } from "react";

import type { SessionUser } from "../types";

const SessionContext = createContext<SessionUser | null>(null);

/** Hands the server-resolved user to client components. Mount it where a session is guaranteed. */
export function SessionProvider({
  user,
  children,
}: {
  user: SessionUser;
  children: React.ReactNode;
}) {
  return <SessionContext.Provider value={user}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionUser {
  const user = useContext(SessionContext);
  if (!user) {
    throw new Error("useSession must be used inside <SessionProvider>");
  }
  return user;
}
