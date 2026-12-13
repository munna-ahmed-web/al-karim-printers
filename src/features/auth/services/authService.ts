import { axios } from "@/lib/http";

import type { LoginPayload, LoginResponse } from "../types";

// NOTE: endpoint and response shape follow the refresh endpoint in authInterceptor
// ("/api/auth/token/refresh/" -> { access, refresh }). Adjust to the real backend contract.
export function login(payload: LoginPayload): Promise<LoginResponse> {
  return axios.post<LoginResponse, LoginResponse>("/api/auth/login/", payload);
}
