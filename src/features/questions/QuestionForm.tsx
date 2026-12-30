import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getUserId } from "@/features/auth/token";
import { getForm } from "@/features/forms/form.api";
import { saveQuestions, type Question } from "./question.api";
import OptionsField from "./OptionsField";

const hasOptions = (type: Question["type"]) =>
  ["MULTIPLE_CHOICE", "CHECKBOX", "DROPDOWN"].includes(type);

const questionSchema = z
  .object({
    label: z
      .string()
      .trim()
      .min(1, "Label tidak boleh kosong")
      .max(150, "Label maksimal 150 karakter"),
    type: z.enum([
      "SHORT_TEXT",
      "LONG_TEXT",
      "MULTIPLE_CHOICE",
      "CHECKBOX",
      "DROPDOWN",
      "SCALE",
    ]),
    options: z.array(z.object({ value: z.string() })),
    required: z.boolean(),
  })
  .superRefine((q, ctx) => {
    if (!hasOptions(q.type)) return;
    if (q.options.length === 0 || q.options.some((o) => !o.value.trim())) {
      ctx.addIssue({
        code: "custom",
        path: ["options"],
        message: "Isi minimal satu opsi, jangan ada yang kosong",
      });
    }
  });

const schema = z.object({ questions: z.array(questionSchema) });
export type Values = z.infer<typeof schema>;

type Props = { formId: string; initialQuestions: Question[] };

export default function QuestionForm({ formId, initialQuestions }: Props) {
  const queryClient = useQueryClient();
  const formQuery = useQuery({
    queryKey: ["forms", formId],
    queryFn: () => getForm(formId),
  });

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      questions: initialQuestions.map((q) => ({
        label: q.label,
        type: q.type,
        options: (q.options ?? []).map((value) => ({ value })),
        required: q.required,
      })),
    },
  });

  const { fields, append, remove, move } = useFieldArray({
    control,
    name: "questions",
  });

  const mutation = useMutation({
    mutationFn: (values: Values) =>
      saveQuestions(
        formId,
        values.questions.map((q) => ({
          label: q.label,
          type: q.type,
          required: q.required,
          options: hasOptions(q.type)
            ? q.options.map((o) => o.value.trim())
            : undefined,
        })),
      ),
    onSuccess: async (_data, values) => {
      reset(values);
      await queryClient.invalidateQueries({ queryKey: ["questions", formId] });
    },
  });

  const form = formQuery.data;
  const canSave = form?.userId === getUserId() && form?.status === "DRAFT";

  return (
    <form
      onSubmit={handleSubmit((v) => mutation.mutate(v))}
      className="space-y-3"
    >
      {form && !canSave && (
        <p className="text-sm text-red-600">
          Hanya pemilik yang bisa menyimpan, dan form harus berstatus Draft.
        </p>
      )}

      {fields.map((field, index) => {
        const error = errors.questions?.[index];
        return (
          <div key={field.id} className="space-y-2 rounded-md bg-white p-3">
            <Input
              placeholder="Tulis pertanyaan"
              {...register(`questions.${index}.label`)}
            />
            {error?.label && (
              <p className="text-sm text-red-600">{error.label.message}</p>
            )}

            <div className="flex items-center gap-3">
              <select
                {...register(`questions.${index}.type`)}
                className="rounded-md border bg-white px-2 py-1 text-sm"
              >
                <option value="SHORT_TEXT">Teks pendek</option>
                <option value="LONG_TEXT">Teks panjang</option>
                <option value="MULTIPLE_CHOICE">Pilihan ganda</option>
                <option value="CHECKBOX">Kotak centang</option>
                <option value="DROPDOWN">Dropdown</option>
                <option value="SCALE">Skala 1-5</option>
              </select>
              <label className="flex items-center gap-1 text-sm">
                <input
                  type="checkbox"
                  {...register(`questions.${index}.required`)}
                />
                Wajib
              </label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                aria-label="Naikkan"
                disabled={index === 0}
                onClick={() => move(index, index - 1)}
              >
                ↑
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                aria-label="Turunkan"
                disabled={index === fields.length - 1}
                onClick={() => move(index, index + 1)}
              >
                ↓
              </Button>
              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={() => remove(index)}
              >
                Hapus
              </Button>
            </div>

            <OptionsField index={index} control={control} register={register} />
            {error?.options && (
              <p className="text-sm text-red-600">
                {error.options.root?.message ?? error.options.message}
              </p>
            )}
          </div>
        );
      })}

      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() =>
            append({
              label: "",
              type: "SHORT_TEXT",
              options: [],
              required: false,
            })
          }
        >
          + Tambah pertanyaan
        </Button>
        <Button type="submit" disabled={!canSave || mutation.isPending}>
          {mutation.isPending ? "Menyimpan..." : "Simpan"}
        </Button>
        {mutation.isSuccess && !isDirty && (
          <span className="text-sm">Tersimpan ✓</span>
        )}
      </div>
      {mutation.isError && (
        <p className="text-sm text-red-600">{mutation.error.message}</p>
      )}
    </form>
  );
}
