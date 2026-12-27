import { api } from "@/lib/api.ts";
import type { PublicForm } from "./type";

export function getPublicForm(slug: string) {
  return api<PublicForm>(`/api/public/forms/${slug}`);
}

export function submitPublicForm(
  slug: string,
  values: Record<string, unknown>,
) {
  // buang jawaban kosong, lalu ubah ke format backend
  const answers = Object.entries(values)
    .filter(
      ([, v]) =>
        v !== undefined && v !== "" && !(Array.isArray(v) && v.length === 0),
    )
    .map(([questionId, value]) => ({ questionId, value }));

  return api(`/api/public/forms/${slug}/submit`, {
    method: "POST",
    body: JSON.stringify({ answers }),
  });
}
