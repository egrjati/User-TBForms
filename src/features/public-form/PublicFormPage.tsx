// mengambil slug dari URL
import { useParams } from "react-router";
import { usePublicForm } from "./usePublicForm";
import { FormProvider, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import QuestionField from "./QuestionField";

// usePublicForm: memberi tiga hal, yaitu datanya (form), status loading (isPending), dan error.
export default function PublicFormPage() {
  const { slug } = useParams();
  const { data: form, isPending, error } = usePublicForm(slug!);
  const methods = useForm();

  if (isPending) return <p className="p-4">Memuat...</p>;
  if (error) return <p className="p-4"> {error.message} </p>;
  return (
    <main className="mx-auto min-h-screen max-w-2xl px-4 py-8">
      <h1 className="text-2xl font-bold">{form.judul}</h1>
      <p>{form.deskripsi}</p>

      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit((values) => console.log(values))}>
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
          <Button type="submit" className="mt-6">
            Kirim
          </Button>
        </form>
      </FormProvider>
    </main>
  );
}
