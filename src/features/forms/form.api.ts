import { api } from "@/lib/api";

export type Form = {
  id: string;
  judul: string;
  deskripsi: string | null;
  slug: string;
  status: "DRAFT" | "PUBLISHED" | "CLOSED";
  userId: string;
  createdAt: string;
  updatedAt: string;
  user: { id: string; nama: string };
};

export function getForms() {
  return api<Form[]>("/api/forms");
}

export function transferForm(formId: string, userId: string) {
  return api(`/api/forms/${formId}/owner`, {
    method: "PATCH",
    body: JSON.stringify({ userId }),
  });
}
