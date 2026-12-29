import { api } from "@/lib/api";
import type { Role } from "@/features/auth/token";

export type User = {
  id: string;
  nama: string;
  email: string;
  role: Role;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export function getUsers() {
  return api<User[]>("/api/user");
}
