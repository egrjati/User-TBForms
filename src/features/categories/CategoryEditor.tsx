import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { categoryQuestionsSchema, type CategoryQuestionsInput } from "./schema";
import type { Category } from "./type";
import { useFieldArray, useForm, useWatch } from "react-hook-form";

type Props = { formId: string; category: Category };

const toFormValues = (category: Category): CategoryQuestionsInput => ({
  weightMode: category.weightMode,
  questions: category.questions.map((q) => ({
    label: q.label,
    required: q.required,
    weight: q.weight / 100,
  })),
});

export default function CategoryEditor({ formId, category }: Props) {
  const queryClient = useQueryClient();
  const { register, control, handleSubmit, formState, reset } =
    useForm<CategoryQuestionsInput>({
      resolver: zodResolver(categoryQuestionsSchema),
      defaultValues: toFormValues(category),
    });
  const { fields, append, remove } = useFieldArray({
    control,
    name: "questions",
  });
  const weightMode = useWatch({ control, name: "weightMode" });
  const questions = useWatch({ control, name: "questions" });
  const total = questions.reduce(
    (sum, q) => sum + Math.round(q.weight * 100),
    0,
  );

  const simpan = useMutation({
    mutationFn: ({ weightMode, questions }: CategoryQuestionsInput) =>
      api<Category>(`/api/category/${category.id}/questions`, {
        method: "PUT",
        body: JSON.stringify({
          weightMode,
          questions: questions.map((q) => ({
            ...q,
            type: "SCALE",
            weight: Math.round(q.weight * 100),
          })),
        }),
      }),
    onSuccess: (saved) => {
      reset(toFormValues(saved));
      return queryClient.invalidateQueries({
        queryKey: ["categories", formId],
      });
    },
  });

  const errors = formState.errors.questions;

  return (
    <form
      className="mt-3 space-y-2"
      onSubmit={handleSubmit((input) => simpan.mutate(input))}
    >
      <div className="flex gap-4 text-sm">
        <label>
          <input type="radio" value="EVEN" {...register("weightMode")} />{" "}
          Ratakan
        </label>
        <label>
          <input type="radio" value="CUSTOM" {...register("weightMode")} />{" "}
          Custom
        </label>
      </div>

      {fields.map((field, index) => (
        <div key={field.id}>
          <div className="flex gap-2">
            <Input
              placeholder="Tulis soal"
              {...register(`questions.${index}.label`)}
            />

            {/* di dalam fields.map, setelah <Input> soal */}
            {weightMode === "CUSTOM" && (
              <Input
                type="number"
                step="0.01"
                className="w-24"
                {...register(`questions.${index}.weight`, {
                  setValueAs: (v) => Number(v),
                })}
              />
            )}

            <Button
              type="button"
              variant="outline"
              onClick={() => remove(index)}
            >
              ✕
            </Button>
          </div>
          <p className="text-sm text-red-600">
            {errors?.[index]?.label?.message}
          </p>

          {/* di bawah error label */}
          <p className="text-sm text-red-600">
            {errors?.[index]?.weight?.message}
          </p>
        </div>
      ))}

      <p className="text-sm text-red-600">
        {errors?.message ?? errors?.root?.message ?? simpan.error?.message}
      </p>

      {/* sebelum tombol-tombol bawah */}
      {weightMode === "CUSTOM" && (
        <p className="text-sm">Total: {total / 100}%</p>
      )}
      <p className="text-sm text-red-600">
        {formState.errors.weightMode?.message}
      </p>

      <div className="flex justify-between">
        <Button
          type="button"
          variant="outline"
          onClick={() => append({ label: "", required: true, weight: 0 })}
        >
          + Tambah soal
        </Button>
        <Button type="submit" disabled={simpan.isPending}>
          {simpan.isPending ? "Menyimpan..." : "Simpan"}
        </Button>
      </div>
    </form>
  );
}
