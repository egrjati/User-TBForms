const BASE_URL = import.meta.env.VITE_API_URL;

export async function api<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options?.headers },
  });

  // Null if body not JSON
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(data?.pesan ?? "Terjadi kesalahan");
  }
  return data as T;
}
