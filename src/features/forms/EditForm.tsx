import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router";
import { getForm, updateForm } from "./form.api";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  judul: z.string().trim().min(1, "Judul wajib diisi"),
  deskripsi: z.string().trim().optional(),
});
type Values = z.infer<typeof schema>;

export default function EditForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["forms", id],
    queryFn: () => getForm(id!),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    values: query.data && {
      judul: query.data.judul,
      deskripsi: query.data.deskripsi ?? "",
    },
  });

  const mutation = useMutation({
    mutationFn: (data: Values) => updateForm(id!, data),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["forms"] });
      navigate("/admin/forms");
    },
  });

  if (query.isPending) return <p>Memuat...</p>;
  if (query.isError)
    return <p className="text-red-600">{query.error.message}</p>;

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
