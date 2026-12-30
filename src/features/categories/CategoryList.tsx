import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";
import { api } from "@/lib/api";
import type { Category } from "./type";
import CategoryHeader from "./CategoryHeader";
import AddCategoryForm from "./AddCategoryForm";
import CategoryEditor from "./CategoryEditor";
import FormTabs from "@/features/forms/FormTabs";
import { getUserId } from "@/features/auth/token";
import { getForms } from "@/features/forms/form.api";

export default function CategoryList() {
  const { id: formId } = useParams();

  const {
    data: categories,
    isPending,
    error,
  } = useQuery({
    queryKey: ["categories", formId],
    queryFn: () => api<Category[]>(`/api/category/${formId}`),
  });

  const { data: forms } = useQuery({ queryKey: ["forms"], queryFn: getForms });
  const form = forms?.find((f) => f.id === formId);
  const bisaUbah = form?.status === "DRAFT" && form.userId === getUserId();

  if (isPending) return <p>Memuat...</p>;
  if (error) return <p>{error.message}</p>;

  return (
    <div className="max-w-3xl space-y-4 p-4">
      <FormTabs />

      {form && !bisaUbah && (
        <p className="text-sm text-gray-500">
          Hanya pemilik yang bisa mengubah, dan form harus berstatus DRAFT.
        </p>
      )}

      <fieldset disabled={!bisaUbah} className="space-y-4">
        <AddCategoryForm formId={formId!} />
        {categories.length === 0 && <p>Belum ada kategori.</p>}

        {categories.map((category) => (
          <section key={category.id} className="rounded-xl bg-white p-4">
            <CategoryHeader formId={formId!} category={category} />
            <CategoryEditor formId={formId!} category={category} />
          </section>
        ))}
      </fieldset>
    </div>
  );
}
