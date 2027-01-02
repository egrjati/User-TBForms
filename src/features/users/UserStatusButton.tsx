import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
// sesuaikan 2 import ini dengan isi user.api.ts
import { updateUserStatus, type User } from "@/features/users/user.api";

export default function UserStatusButton({ user }: { user: User }) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: () => updateUserStatus(user.id, !user.isActive),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
    onError: (error) => window.alert(error.message),
  });

  function handleClick() {
    if (user.isActive && !window.confirm(`Nonaktifkan ${user.nama}?`)) return;
    mutation.mutate();
  }

  return (
    <Button
      size="sm"
      variant={user.isActive ? "default" : "outline"}
      onClick={handleClick}
      disabled={mutation.isPending}
    >
      {user.isActive ? "Aktif" : "Nonaktif"}
    </Button>
  );
}
