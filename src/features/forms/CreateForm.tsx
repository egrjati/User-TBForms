import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createForm } from "./form.api";

const schema = z.object({
  judul: z.string().trim().min(1, "Judul wajib diisi"),
  deskripsi: z.string().trim().optional(),
});
type Values = z.infer<typeof schema>;

export default function FormCreate() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
  });

  const mutation = useMutation({
    mutationFn: createForm,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["forms"] });
      navigate("/admin/forms");
    },
  });

  return (
    <form
      onSubmit={handleSubmit((v) => mutation.mutate(v))}
      className="max-w-md space-y-4"
    >
      <Input placeholder="Judul form" {...register("judul")} />
      {errors.judul && (
        <p className="text-sm text-red-600">{errors.judul.message}</p>
      )}

      <Textarea placeholder="Deskripsi (opsional)" {...register("deskripsi")} />

      {mutation.isError && (
        <p className="text-sm text-red-600">{mutation.error.message}</p>
      )}

      <Button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Menyimpan..." : "Simpan"}
      </Button>
    </form>
  );
}
