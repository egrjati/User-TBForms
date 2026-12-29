import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { resetUserPassword, type User } from "./user.api";
import { createUserSchema } from "./user.schema";

export default function ResetPasswordButton({ user }: { user: User }) {
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");

  const mutation = useMutation({
    mutationFn: () => resetUserPassword(user.id, password),
    onSuccess: () => {
      setOpen(false);
      setPassword("");
      window.alert(`Password ${user.nama} berhasil direset`);
    },
    onError: (error) => window.alert(error.message),
  });

  const handleSave = () => {
    const result = createUserSchema.shape.password.safeParse(password);
    if (!result.success) return window.alert(result.error.issues[0].message);
    mutation.mutate();
  };

  if (!open) {
    return (
      <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
        Reset Password
      </Button>
    );
  }

  return (
    <div className="flex gap-2">
      <Input
        type="password"
        autoComplete="new-password"
        placeholder="Password baru"
        aria-label={`Password baru ${user.nama}`}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button size="sm" disabled={mutation.isPending} onClick={handleSave}>
        Simpan
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={() => {
          setOpen(false);
          setPassword("");
        }}
      >
        Batal
      </Button>
    </div>
  );
}
