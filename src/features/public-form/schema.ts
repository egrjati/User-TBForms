import * as z from "zod";
import type { Question } from "./type";

function fieldSchema({ type, required }: Question): z.ZodType {
  const pesan = "Wajib diisi";

  if (type === "SCALE") {
    const angka = z.number({ error: pesan }).min(1).max(5);
    return required ? angka : angka.optional();
  }

  if (type === "CHECKBOX") {
    const list = z.array(z.string(), { error: pesan }).min(1, pesan);
    return required ? list : z.array(z.string()).optional();
  }

  const teks = z
    .string({ error: pesan })
    .trim()
    .max(2000, "Maksimal 2000 karakter");
  return required ? teks.min(1, pesan) : teks.optional();
}

export function buildSchema(questions: Question[]) {
  return z.object(
    Object.fromEntries(questions.map((q) => [q.id, fieldSchema(q)])),
  );
}
