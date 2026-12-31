import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { getUserId } from "@/features/auth/token";
import { getForms } from "@/features/forms/form.api";
import { api } from "@/lib/api";

type Props = { formId: string; responsId: string };

export default function DeleteResponseButton({ formId, responsId }: Props) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: forms } = useQuery({ queryKey: ["forms"], queryFn: getForms });
  const form = forms?.find((f) => f.id === formId);

  const hapus = useMutation({
    mutationFn: () =>
      api(`/api/response/${formId}/${responsId}`, { method: "DELETE" }),
    onSuccess: () => {
      navigate(`/admin/forms/${formId}/responses`, { replace: true });
      // segarkan daftar & ringkasan, kecuali respons yang baru dihapus
      queryClient.invalidateQueries({
        queryKey: ["responses", formId],
        predicate: (query) => query.queryKey[2] !== responsId,
      });
    },
  });

  // backend hanya mengizinkan pemilik form
  if (form?.userId !== getUserId()) return null;

  return (
    <div>
      <Button
        variant="destructive"
        disabled={hapus.isPending}
        onClick={() => {
          if (window.confirm("Hapus respons ini? Tidak bisa dibatalkan.")) {
            hapus.mutate();
          }
        }}
      >
        Hapus respons
      </Button>
      {hapus.error && (
        <p className="text-sm text-destructive">{hapus.error.message}</p>
      )}
    </div>
  );
}
