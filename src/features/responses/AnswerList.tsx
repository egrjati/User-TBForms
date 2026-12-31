import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { ResponsePage, ResponseSummary } from "./type";

const skala = [
  "Sangat Tidak Puas",
  "Tidak Puas",
  "Netral",
  "Puas",
  "Sangat Puas",
];

type Props = {
  formId: string;
  answers: ResponsePage["data"][number]["answers"];
};

export default function AnswerList({ formId, answers }: Props) {
  const { data, isPending, error } = useQuery({
    queryKey: ["responses", formId, "summary"],
    queryFn: () => api<ResponseSummary>(`/api/response/${formId}/summary`),
  });

  if (isPending) return <p className="mt-3 text-sm">Memuat...</p>;
  if (error)
    return <p className="mt-3 text-sm text-destructive">{error.message}</p>;

  const soal = [
    ...data.questions,
    ...data.categories.flatMap((c) => c.questions),
  ];

  const tampilkan = (type: string, value: unknown) => {
    if (value === undefined || value === "") return "-";
    if (Array.isArray(value)) return value.join(", ") || "-";
    if (type === "SCALE") return `${value} · ${skala[Number(value) - 1]}`;
    return String(value);
  };

  return (
    <dl className="mt-3 space-y-3 border-t pt-3">
      {soal.map((q) => (
        <div key={q.id}>
          <dt className="text-sm text-gray-500">{q.label}</dt>
          <dd className="whitespace-pre-wrap">
            {tampilkan(
              q.type,
              answers.find((a) => a.questionId === q.id)?.value,
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
