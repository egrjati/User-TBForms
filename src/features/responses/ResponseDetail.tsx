import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router";
import { api } from "@/lib/api";
import AnswerList from "./AnswerList";
import type { ResponsePage } from "./type";
import DeleteResponseButton from "./DeleteResponseButton";

export default function ResponseDetail() {
  const { id: formId, responsId } = useParams();

  const { data, isPending, error } = useQuery({
    queryKey: ["responses", formId, responsId],
    queryFn: () =>
      api<ResponsePage["data"][number]>(`/api/response/${formId}/${responsId}`),
  });

  if (isPending) return <p className="p-6">Memuat...</p>;
  if (error) return <p className="p-6 text-destructive">{error.message}</p>;

  return (
    <div className="max-w-3xl space-y-4 p-6">
      <Link
        to={`/admin/forms/${formId}/responses`}
        className="text-sm text-sky-700"
      >
        ← Semua respons
      </Link>
      <h1 className="text-2xl font-semibold">
        {new Date(data.createdAt).toLocaleString("id-ID")}
      </h1>
      <div className="rounded-xl bg-white p-4">
        <AnswerList formId={formId!} answers={data.answers} />
      </div>
      <DeleteResponseButton formId={formId!} responsId={responsId!} />
    </div>
  );
}
