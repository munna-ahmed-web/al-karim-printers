"use client";

import { useMutation } from "@tanstack/react-query";
import { setCookie } from "cookies-next/client";

import { login } from "@/features/auth/services/authService";
import { useRouter } from "@/i18n/navigation";
import { ACCESS_COOKIE, REFRESH_COOKIE } from "@/lib/constants";
import { useAuthStore } from "@/store/auth.store";

export function useLogin() {
  const router = useRouter();
  const setToken = useAuthStore((s) => s.setToken);

  return useMutation({
    mutationFn: login,
    onSuccess: ({ access, refresh }) => {
      setCookie(ACCESS_COOKIE, access, { maxAge: 60 * 60 * 24 * 7 });
      setCookie(REFRESH_COOKIE, refresh, { maxAge: 60 * 60 * 24 * 90 });
      setToken(access);
      router.replace("/dashboard");
    },
  });
}
