import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";
import { getQuestions } from "./question.api";
import QuestionForm from "./QuestionForm";
import FormTabs from "@/features/forms/FormTabs";

export default function QuestionEditor() {
  const { id } = useParams();
  const query = useQuery({
    queryKey: ["questions", id],
    queryFn: () => getQuestions(id!),
  });

  if (query.isPending) return <p className="p-4">Memuat...</p>;
  if (query.isError)
    return <p className="p-4 text-red-600">{query.error.message}</p>;

  return (
    <div className="max-w-2xl space-y-3 p-4">
      <FormTabs />
      <h1 className="text-xl font-semibold">Pertanyaan</h1>
      {query.data.length === 0 && <p>Belum ada pertanyaan.</p>}
      <QuestionForm key={id} formId={id!} initialQuestions={query.data} />
    </div>
  );
}
