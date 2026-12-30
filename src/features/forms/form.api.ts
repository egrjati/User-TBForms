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

// Daftar form (dipakai FormList)
export const getForms = () => api<Form[]>("/api/forms");

// Transfer Form
export function transferForm(formId: string, userId: string) {
  return api(`/api/forms/${formId}/owner`, {
    method: "PATCH",
    body: JSON.stringify({ userId }),
  });
}

// Post Form
export type CreateFormInput = { judul: string; deskripsi?: string };

export const createForm = (data: CreateFormInput) =>
  api("/api/forms", { method: "POST", body: JSON.stringify(data) });

// PATCH Form
export const getForm = (id: string) => api<Form>(`/api/forms/${id}`);

// PUT Form
export const updateForm = (id: string, data: CreateFormInput) =>
  api(`/api/forms/${id}`, { method: "PUT", body: JSON.stringify(data) });

// Update Status
export const updateFormStatus = (id: string, status: Form["status"]) =>
  api(`/api/forms/${id}`, { method: "PUT", body: JSON.stringify({ status }) });

// Delete
export const deleteForm = (id: string) =>
  api(`/api/forms/${id}`, { method: "DELETE" });
