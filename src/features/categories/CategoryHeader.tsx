import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { categoryNameSchema, type CategoryNameInput } from "./schema";
import type { Category } from "./type";

type Props = { formId: string; category: Category };

export default function CategoryHeader({ formId, category }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const queryClient = useQueryClient();
  const { register, handleSubmit, reset, formState } =
    useForm<CategoryNameInput>({
      resolver: zodResolver(categoryNameSchema),
    });

  const refresh = () =>
    queryClient.invalidateQueries({ queryKey: ["categories", formId] });

  const rename = useMutation({
    mutationFn: (input: CategoryNameInput) =>
      api(`/api/category/${category.id}`, {
        method: "PATCH",
        body: JSON.stringify(input),
      }),
    onSuccess: async () => {
      await refresh();
      setIsEditing(false);
    },
  });

  const hapus = useMutation({
    mutationFn: () => api(`/api/category/${category.id}`, { method: "DELETE" }),
    onSuccess: refresh,
  });

  const pesan =
    formState.errors.name?.message ??
    rename.error?.message ??
    hapus.error?.message;

  return (
    <div>
      {isEditing ? (
        <form
          className="flex gap-2"
          onSubmit={handleSubmit((input) => rename.mutate(input))}
        >
          <Input {...register("name")} />
          <Button type="submit" disabled={rename.isPending}>
            Simpan
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => setIsEditing(false)}
          >
            Batal
          </Button>
        </form>
      ) : (
        <div className="flex items-center gap-2">
          <h2 className="flex-1 font-semibold">{category.name}</h2>
          <Button
            variant="outline"
            onClick={() => {
              reset({ name: category.name });
              setIsEditing(true);
            }}
          >
            Rename
          </Button>
          <Button
            variant="destructive"
            disabled={hapus.isPending}
            onClick={() => {
              if (window.confirm(`Hapus "${category.name}" beserta soalnya?`)) {
                hapus.mutate();
              }
            }}
          >
            Hapus
          </Button>
        </div>
      )}
      {pesan && <p className="text-sm text-red-600">{pesan}</p>}
    </div>
  );
}
