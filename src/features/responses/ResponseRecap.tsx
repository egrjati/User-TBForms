import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { api } from "@/lib/api";
import type { ResponseSummary } from "./type";

export default function ResponseRecap() {
  const { id: formId } = useParams();
  const { data, isPending, error } = useQuery({
    queryKey: ["responses", formId, "summary"],
    queryFn: () => api<ResponseSummary>(`/api/response/${formId}/summary`),
  });

  if (isPending) return <p className="p-6">Memuat...</p>;
  if (error) return <p className="p-6 text-destructive">{error.message}</p>;

  const soal = [
    ...data.questions,
    ...data.categories.flatMap((c) => c.questions),
  ];

  return (
    <div className="max-w-3xl space-y-4 p-6">
      <Link
        to={`/admin/forms/${formId}/responses`}
        className="text-sm text-sky-700"
      >
        ← Kembali ke Hasil
      </Link>
      <h1 className="text-2xl font-semibold">Rekap per Pertanyaan</h1>

      {soal.map((q) => (
        <section key={q.id} className="rounded-xl bg-white p-4">
          <h2 className="font-semibold">{q.label}</h2>
          {q.rataRata != null && (
            <p className="text-sm text-gray-500">
              Rata-rata {q.rataRata} dari 5
            </p>
          )}

          {q.opsi ? (
            <ResponsiveContainer width="100%" height={q.opsi.length * 40 + 30}>
              <BarChart data={q.opsi} layout="vertical">
                <XAxis type="number" allowDecimals={false} />
                <YAxis type="category" dataKey="opsi" width={120} />
                <Tooltip />
                <Bar dataKey="jumlah" fill="#2563eb" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <ul className="mt-2 list-disc pl-5">
              {q.terbaru?.map((jawaban, i) => (
                <li key={i}>{jawaban}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
