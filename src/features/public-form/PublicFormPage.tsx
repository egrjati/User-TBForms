// mengambil slug dari URL
import { useParams } from "react-router";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePublicForm } from "./usePublicForm";
import QuestionField from "./QuestionField";
import { buildSchema } from "./schema";
import { submitPublicForm } from "./api";

// warna tema halaman publik, cukup diubah di sini
const pageClass =
  "min-h-screen bg-slate-100 px-4 py-8 [--primary:#2556af] [--primary-foreground:#ffffff] [--ring:#2556af]";
const cardClass =
  "mx-auto max-w-2xl overflow-hidden rounded-xl border bg-white";

// usePublicForm: memberi tiga hal, yaitu datanya (form), status loading (isPending), dan error.
export default function PublicFormPage() {
  const { slug } = useParams();
  const { data: form, isPending, error } = usePublicForm(slug!);
  const semuaPertanyaan = form
    ? [...form.questions, ...form.categories.flatMap((c) => c.questions)]
    : [];

  const methods = useForm({
    resolver: zodResolver(buildSchema(semuaPertanyaan)),
  });

  const submit = useMutation({
    mutationFn: (values: Record<string, unknown>) =>
      submitPublicForm(slug!, values),
  });

  if (isPending) return <p className={`${pageClass} text-center`}>Memuat...</p>;
  if (error)
    return <p className={`${pageClass} text-center`}>{error.message}</p>;

  if (submit.isSuccess)
    return (
      <main className={pageClass}>
        <div
          className={`${cardClass} border-t-8 border-t-primary p-6 text-center`}
        >
          <CircleCheck className="mx-auto mb-3 size-12 text-green-600" />
          <h1 className="text-xl font-semibold">Jawabanmu sudah terkirim</h1>
          <p className="text-muted-foreground">
            Terima kasih sudah mengisi {form.judul}.
          </p>
        </div>
      </main>
    );

  return (
    <main className={pageClass}>
      <div className={cardClass}>
        <div className="h-2 bg-primary" />
        <header className="border-b p-6">
          <h1 className="text-2xl font-bold">{form.judul}</h1>
          {form.deskripsi && (
            <p className="mt-2 whitespace-pre-line text-muted-foreground">
              {form.deskripsi}
            </p>
          )}
        </header>

        <FormProvider {...methods}>
          <form
            onSubmit={methods.handleSubmit((values) => submit.mutate(values))}
            className="divide-y"
          >
            {form.questions.map((question) => (
              <QuestionField key={question.id} question={question} />
            ))}

            {form.categories.map((category) => (
              <section key={category.id} className="divide-y">
                <h2 className="bg-primary/10 px-6 py-3 font-semibold text-primary">
                  {category.name}
                </h2>
                {category.questions.map((question) => (
                  <QuestionField key={question.id} question={question} />
                ))}
              </section>
            ))}

            {submit.error && (
              <p
                role="alert"
                className="bg-red-50 px-6 py-3 text-sm text-red-700"
              >
                {submit.error.message}
              </p>
            )}

            <div className="flex justify-end p-6">
              <Button
                type="submit"
                className="w-full sm:w-40"
                disabled={submit.isPending}
              >
                {submit.isPending ? "Mengirim..." : "Kirim"}
              </Button>
            </div>
          </form>
        </FormProvider>
      </div>
    </main>
  );
}
