const KEY = "token";
const ROLE_KEY = "role";

export type Role = "SUPERADMIN" | "ADMIN";

export const getToken = () => localStorage.getItem(KEY);
export const setToken = (token: string) => localStorage.setItem(KEY, token);

export const getRole = () => localStorage.getItem(ROLE_KEY) as Role | null;
export const setRole = (role: Role) => localStorage.setItem(ROLE_KEY, role);

const USER_ID_KEY = "userId";

export const getUserId = () => localStorage.getItem(USER_ID_KEY);
export const setUserId = (id: string) => localStorage.setItem(USER_ID_KEY, id);

export const clearToken = () => {
  localStorage.removeItem(KEY);
  localStorage.removeItem(ROLE_KEY);
};
