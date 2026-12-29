import type { LoginInput } from "./auth.schema";
import { api } from "@/lib/api.ts";
import type { Role } from "./token";

type LoginResponse = {
  token: string;
  user: { id: string; nama: string; email: string; role: Role };
};

export function login(data: LoginInput) {
  return api<LoginResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
