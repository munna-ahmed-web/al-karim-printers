"use client";

import { useQueryClient } from "@tanstack/react-query";
import { deleteCookie } from "cookies-next/client";

import { useRouter } from "@/i18n/navigation";
import { ACCESS_COOKIE, REFRESH_COOKIE } from "@/lib/constants";
import { useAuthStore } from "@/store/auth.store";

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const setUser = useAuthStore((s) => s.setUser);
  const setToken = useAuthStore((s) => s.setToken);

  return () => {
    deleteCookie(ACCESS_COOKIE);
    deleteCookie(REFRESH_COOKIE);
    setUser(null);
    setToken(null);
    queryClient.clear();
    router.replace("/login");
  };
}
