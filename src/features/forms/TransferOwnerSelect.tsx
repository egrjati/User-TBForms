import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getUsers } from "@/features/users/user.api";
import { transferForm, type Form } from "./form.api";

export default function TransferOwnerSelect({ form }: { form: Form }) {
  const queryClient = useQueryClient();
  const { data: users = [] } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  const mutation = useMutation({
    mutationFn: (userId: string) => transferForm(form.id, userId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["forms"] }),
    onError: (error) => window.alert(error.message),
  });

  // hanya user aktif, selain pemilik sekarang
  const targets = users.filter((u) => u.isActive && u.id !== form.userId);

  const handleChange = (userId: string) => {
    const target = targets.find((u) => u.id === userId);
    if (!target) return;
    if (window.confirm(`Pindahkan "${form.judul}" ke ${target.nama}?`)) {
      mutation.mutate(userId);
    }
  };

  return (
    <select
      value=""
      disabled={mutation.isPending}
      onChange={(e) => handleChange(e.target.value)}
      aria-label={`Pindahkan form ${form.judul}`}
      className="rounded-md border bg-white p-2 text-sm"
    >
      <option value="" disabled>
        {mutation.isPending ? "Memindahkan..." : "Pindahkan ke..."}
      </option>
      {targets.map((u) => (
        <option key={u.id} value={u.id}>
          {u.nama}
        </option>
      ))}
    </select>
  );
}
