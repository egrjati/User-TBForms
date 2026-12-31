import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { ResponseSummary } from "./type";

export default function ScoreSummary({ formId }: { formId: string }) {
  const { data, error } = useQuery({
    queryKey: ["responses", formId, "summary"],
    queryFn: () => api<ResponseSummary>(`/api/response/${formId}/summary`),
  });

  if (error) return <p className="text-sm text-destructive">{error.message}</p>;
  if (!data || data.categories.length === 0) return null;

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {data.categories.map((c) => (
        <div key={c.categoryId} className="rounded-xl bg-white p-4">
          <p className="text-sm text-gray-500">{c.name}</p>
          <p className="text-3xl font-semibold">
            {c.rataRataSkor === null ? "-" : `${c.rataRataSkor}%`}
          </p>
          <div className="mt-2 h-2 rounded-full bg-neutral-200">
            <div
              className="h-2 rounded-full bg-blue-600"
              style={{ width: `${c.rataRataSkor ?? 0}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
