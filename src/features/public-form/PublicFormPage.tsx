// mengambil slug dari URL
import { useParams } from "react-router";
import { usePublicForm } from "./usePublicForm";
import { FormProvider, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import QuestionField from "./QuestionField";
import { zodResolver } from "@hookform/resolvers/zod";
import { buildSchema } from "./schema";
import { useMutation } from "@tanstack/react-query";
import { submitPublicForm } from "./api";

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

  if (isPending) return <p className="p-4">Memuat...</p>;
  if (error) return <p className="p-4"> {error.message} </p>;
  if (submit.isSuccess)
    return (
      <p className="p-4 text-center">Terima kasih, jawabanmu sudah terkirim.</p>
    );
  return (
    <main className="mx-auto min-h-screen max-w-2xl px-4 py-8">
      <h1 className="text-2xl font-bold">{form.judul}</h1>
      <p>{form.deskripsi}</p>

      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit((values) => submit.mutate(values))}
        >
          {/* section questions dan categories */}

          {/* questions */}
          <section className="mt-6 space-y-3">
            {form.questions.map((question) => (
              <QuestionField key={question.id} question={question} />
            ))}
          </section>

          {form.categories.map((category) => (
            <section key={category.id} className="mt-6 space-y-3">
              <h2 className="text-lg font-semibold">{category.name}</h2>
              {category.questions.map((question) => (
                <QuestionField key={question.id} question={question} />
              ))}
            </section>
          ))}

          {/* Button */}
          {submit.error && (
            <p className="mt-4 text-red-600">{submit.error.message}</p>
          )}

          <Button type="submit" className="mt-6" disabled={submit.isPending}>
            {submit.isPending ? "Mengirim..." : "Kirim"}
          </Button>
        </form>
      </FormProvider>
    </main>
  );
}
