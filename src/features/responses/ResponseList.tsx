import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link, useParams } from "react-router";
import { getForms } from "@/features/forms/form.api";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import type { ResponsePage } from "./type";
import ScoreSummary from "./ScoreSummary";

export default function ResponseList() {
  const { id: formId } = useParams();
  const [page, setPage] = useState(1);

  const { data, isPending, error, isPlaceholderData } = useQuery({
    queryKey: ["responses", formId, page],
    queryFn: () =>
      api<ResponsePage>(`/api/response/${formId}?page=${page}&limit=10`),
    placeholderData: keepPreviousData,
  });

  const { data: forms } = useQuery({ queryKey: ["forms"], queryFn: getForms });
  const form = forms?.find((f) => f.id === formId);

  if (isPending) return <p className="p-6">Memuat...</p>;
  if (error) return <p className="p-6 text-destructive">{error.message}</p>;

  return (
    <div className="max-w-3xl space-y-4 p-6">
      <Link to="/admin/forms" className="text-sm text-sky-700">
        ← Daftar Form
      </Link>
      <h1 className="text-2xl font-semibold">
        Hasil: {form?.judul} ({data.meta.total})
      </h1>
      <ScoreSummary formId={formId!} />
      <Link
        to={`/admin/forms/${formId}/responses/rekap`}
        className="inline-block text-sm text-sky-700 underline"
      >
        Lihat rekap per pertanyaan →
      </Link>

      {data.data.length === 0 && <p>Belum ada respons.</p>}
      {data.data.map((r) => (
        <Link
          key={r.id}
          to={`/admin/forms/${formId}/responses/${r.id}`}
          className="block rounded-xl bg-white p-4 hover:bg-neutral-50"
        >
          <p className="font-semibold">
            {new Date(r.createdAt).toLocaleString("id-ID")}
          </p>
          <p className="text-sm text-gray-500">{r.answers.length} jawaban</p>
        </Link>
      ))}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Sebelumnya
        </Button>
        <span className="text-sm">
          Halaman {page} dari {Math.max(data.meta.totalPages, 1)}
        </span>
        <Button
          variant="outline"
          disabled={isPlaceholderData || page >= data.meta.totalPages}
          onClick={() => setPage(page + 1)}
        >
          Berikutnya
        </Button>
      </div>
    </div>
  );
}
