import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { deleteUser } from "./user.api";

type Props = { id: string; nama: string };

export function DeleteUserButton({ id, nama }: Props) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: () => deleteUser(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
    onError: (error) => window.alert(error.message),
  });

  function handleClick() {
    if (
      window.confirm(
        `Hapus user "${nama}"? Tindakan ini tidak bisa dibatalkan.`,
      )
    ) {
      mutation.mutate();
    }
  }

  return (
    <Button
      variant="destructive"
      size="sm"
      onClick={handleClick}
      disabled={mutation.isPending}
    >
      {mutation.isPending ? "Menghapus..." : "Hapus"}
    </Button>
  );
}
