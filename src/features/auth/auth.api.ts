import type { LoginInput } from "./auth.schema";
import { api } from "@/lib/api.ts";

type LoginResponse = {
  token: string;
  user: { id: string; nama: string; email: string };
};

export function login(data: LoginInput) {
  return api<LoginResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
