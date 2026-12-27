import { api } from "@/lib/api.ts";
import type { PublicForm } from "./type";

export function getPublicForm(slug: string) {
  return api<PublicForm>(`/api/public/forms/${slug}`);
}
