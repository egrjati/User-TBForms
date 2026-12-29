import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { updateUserStatus, type User } from "./user.api";

export default function UserStatusButton({ user }: { user: User }) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: () => updateUserStatus(user.id, !user.isActive),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
    onError: (error) => window.alert(error.message),
  });

  const label = user.isActive ? "Nonaktifkan" : "Aktifkan";

  const handleClick = () => {
    if (window.confirm(`${label} user ${user.nama}?`)) mutation.mutate();
  };

  return (
    <Button
      size="sm"
      variant={user.isActive ? "destructive" : "outline"}
      disabled={mutation.isPending}
      onClick={handleClick}
    >
      {mutation.isPending ? "Memproses..." : label}
    </Button>
  );
}
