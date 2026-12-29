import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createUser } from "./user.api";
import { createUserSchema, type CreateUserInput } from "./user.schema";

const fields = [
  { name: "nama", label: "Nama", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "password", label: "Password", type: "password" },
] as const;

export default function CreateUserForm() {
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateUserInput>({ resolver: zodResolver(createUserSchema) });

  const mutation = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      reset();
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  return (
    <form
      onSubmit={handleSubmit((values) => mutation.mutate(values))}
      noValidate
      className="grid gap-3 rounded-lg bg-white p-4 md:grid-cols-[1fr_1fr_1fr_auto] md:items-start"
    >
      <h2 className="col-span-full font-semibold">Tambah User</h2>

      {fields.map((field) => (
        <div key={field.name} className="space-y-1">
          <Label htmlFor={field.name}>{field.label}</Label>
          <Input
            id={field.name}
            type={field.type}
            autoComplete={field.name === "password" ? "new-password" : "off"}
            {...register(field.name)}
          />
          {errors[field.name] && (
            <p className="text-sm text-destructive">
              {errors[field.name]?.message}
            </p>
          )}
        </div>
      ))}

      <Button type="submit" className="md:mt-4.5" disabled={mutation.isPending}>
        {mutation.isPending ? "Menyimpan..." : "Tambah"}
      </Button>

      {mutation.isError && (
        <p role="alert" className="col-span-full text-sm text-destructive">
          {mutation.error.message}
        </p>
      )}
    </form>
  );
}
