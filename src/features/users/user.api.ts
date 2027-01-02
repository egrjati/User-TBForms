import { api } from "@/lib/api";
import type { Role } from "@/features/auth/token";
import type { CreateUserInput } from "./user.schema";

// Create User
export function createUser(data: CreateUserInput) {
  return api<User>("/api/user", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// Type, pindah nanti
export type User = {
  id: string;
  nama: string;
  email: string;
  role: Role;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

// Get
export function getUsers() {
  return api<User[]>("/api/user");
}

// Update Status
export function updateUserStatus(id: string, isActive: boolean) {
  return api(`/api/user/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ isActive }),
  });
}

// Reset pw
export function resetUserPassword(id: string, password: string) {
  return api(`/api/user/${id}/password`, {
    method: "PATCH",
    body: JSON.stringify({ password }),
  });
}

// Delete User
// Delete User
export function deleteUser(id: string) {
  return api(`/api/user/${id}`, { method: "DELETE" });
}
