import * as z from "zod";

export const categoryNameSchema = z.object({
  name: z.string().trim().min(1, "Nama kategori wajib diisi"),
});

export const categoryQuestionsSchema = z
  .object({
    weightMode: z.enum(["EVEN", "CUSTOM"]),
    questions: z
      .array(
        z.object({
          label: z.string().trim().min(1, "Soal wajib diisi"),
          required: z.boolean(),
          weight: z.number().min(0, "Minimal 0").max(100, "Maksimal 100"),
        }),
      )
      .min(1, "Kategori minimal punya 1 soal"),
  })
  .superRefine((data, ctx) => {
    if (data.weightMode !== "CUSTOM") return;

    const total = data.questions.reduce(
      (sum, q) => sum + Math.round(q.weight * 100),
      0,
    );

    if (total !== 10000) {
      ctx.addIssue({
        code: "custom",
        path: ["weightMode"],
        message: "Total bobot harus 100%",
      });
    }
  });

export type CategoryQuestionsInput = z.infer<typeof categoryQuestionsSchema>;

export type CategoryNameInput = z.infer<typeof categoryNameSchema>;
