import { api } from "@/lib/api";
import type { Role } from "@/features/auth/token";
import type { CreateUserInput } from "./user.schema";

export function createUser(data: CreateUserInput) {
  return api<User>("/api/user", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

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
