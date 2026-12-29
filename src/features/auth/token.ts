const KEY = "token";
const ROLE_KEY = "role";

export type Role = "SUPERADMIN" | "ADMIN";

export const getToken = () => localStorage.getItem(KEY);
export const setToken = (token: string) => localStorage.setItem(KEY, token);

export const getRole = () => localStorage.getItem(ROLE_KEY) as Role | null;
export const setRole = (role: Role) => localStorage.setItem(ROLE_KEY, role);

export const clearToken = () => {
  localStorage.removeItem(KEY);
  localStorage.removeItem(ROLE_KEY);
};
