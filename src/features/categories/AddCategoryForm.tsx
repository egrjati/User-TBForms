import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { categoryNameSchema, type CategoryNameInput } from "./schema";

export default function AddCategoryForm({ formId }: { formId: string }) {
  const queryClient = useQueryClient();
  const { register, handleSubmit, reset, formState } =
    useForm<CategoryNameInput>({
      resolver: zodResolver(categoryNameSchema),
      defaultValues: { name: "" },
    });

  const tambah = useMutation({
    mutationFn: (input: CategoryNameInput) =>
      api(`/api/category/${formId}`, {
        method: "POST",
        body: JSON.stringify(input),
      }),
    onSuccess: () => {
      reset();
      return queryClient.invalidateQueries({
        queryKey: ["categories", formId],
      });
    },
  });

  const pesan = formState.errors.name?.message ?? tambah.error?.message;

  return (
    <form onSubmit={handleSubmit((input) => tambah.mutate(input))}>
      <div className="flex gap-2">
        <Input placeholder="Nama kategori" {...register("name")} />
        <Button type="submit" disabled={tambah.isPending}>
          Tambah
        </Button>
      </div>
      {pesan && <p className="text-sm text-red-600">{pesan}</p>}
    </form>
  );
}
