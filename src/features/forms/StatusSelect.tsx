import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getUserId } from "@/features/auth/token";
import { updateFormStatus, type Form } from "./form.api";

export default function StatusSelect({ form }: { form: Form }) {
  const queryClient = useQueryClient();
  const isOwner = form.userId === getUserId();

  const mutation = useMutation({
    mutationFn: (status: Form["status"]) => updateFormStatus(form.id, status),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["forms"] }),
  });

  return (
    <div>
      <select
        aria-label={`Status ${form.judul}`}
        value={form.status}
        disabled={!isOwner || mutation.isPending}
        onChange={(e) => mutation.mutate(e.target.value as Form["status"])}
        className="rounded-md border bg-white px-2 py-1 text-sm disabled:cursor-not-allowed disabled:opacity-50"
      >
        <option value="DRAFT">Draft</option>
        <option value="PUBLISHED">Published</option>
        <option value="CLOSED">Closed</option>
      </select>
      {mutation.isError && (
        <p className="text-sm text-red-600">{mutation.error.message}</p>
      )}
    </div>
  );
}
