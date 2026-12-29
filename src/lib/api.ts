import { clearToken, getToken } from "@/features/auth/token";

const BASE_URL = import.meta.env.VITE_API_URL;

export async function api<T>(path: string, options?: RequestInit): Promise<T> {
  const token = getToken();

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options?.headers,
    },
  });

  // Null if body not JSON
  const data = await res.json().catch(() => null);

  // Token habis atau tidak valid (kecuali saat proses login)
  if (res.status === 401 && token && !path.endsWith("/auth/login")) {
    clearToken();
    window.location.assign("/login");
  }

  if (!res.ok) {
    throw new Error(data?.pesan ?? "Terjadi kesalahan");
  }
  return data as T;
}
