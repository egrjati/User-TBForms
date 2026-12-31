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
    <div className="space-y-4 p-6">
      <div>
        <h1 className="text-2xl font-semibold">Buat form baru</h1>
        <p className="text-sm text-muted-foreground">
          Pertanyaan bisa ditambahkan setelah form disimpan.
        </p>
      </div>

      <form
        onSubmit={handleSubmit((v) => mutation.mutate(v))}
        className="rounded-xl bg-white"
      >
        <div className="space-y-4 p-6">
          <div className="space-y-2">
            <label htmlFor="judul" className="text-sm font-medium">
              Judul form
            </label>
            <Input
              id="judul"
              placeholder="Contoh: Survei Kedai Kopi"
              aria-invalid={!!errors.judul}
              {...register("judul")}
            />
            {errors.judul && (
              <p className="text-sm text-destructive">{errors.judul.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="deskripsi" className="text-sm font-medium">
              Deskripsi{" "}
              <span className="font-normal text-muted-foreground">
                (opsional)
              </span>
            </label>
            <Textarea
              id="deskripsi"
              placeholder="Jelaskan tujuan form ini kepada responden"
              className="min-h-24"
              {...register("deskripsi")}
            />
          </div>

          {mutation.isError && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-sm text-destructive"
            >
              {mutation.error.message}
            </p>
          )}
        </div>

        <div className="flex justify-end gap-2 border-t px-6 py-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/admin/forms")}
          >
            Batal
          </Button>
          <Button
            type="submit"
            disabled={mutation.isPending}
            className="bg-indigo-600 text-white hover:bg-indigo-700"
          >
            {mutation.isPending ? "Menyimpan..." : "Simpan form"}
          </Button>
        </div>
      </form>
    </div>
  );
}
