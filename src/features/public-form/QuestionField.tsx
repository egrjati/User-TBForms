import { Controller, useFormContext, useFormState } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { Question } from "./type";

type Props = { question: Question };

const SKALA = [
  { nilai: 1, label: "Sangat Tidak Puas" },
  { nilai: 2, label: "Tidak Puas" },
  { nilai: 3, label: "Netral" },
  { nilai: 4, label: "Puas" },
  { nilai: 5, label: "Sangat Puas" },
];

// kotak pilihan: berubah warna saat terpilih
const pilihan =
  "rounded-lg border px-3 transition-colors hover:bg-slate-50 has-data-checked:border-primary has-data-checked:bg-primary/5";
const labelPilihan = "flex-1 cursor-pointer py-3 font-normal";

export default function QuestionField({ question }: Props) {
  const { register, control } = useFormContext();
  const { errors } = useFormState({ control, name: question.id });
  const error = errors[question.id];
  const labelId = `${question.id}-label`;

  return (
    <Field
      data-invalid={!!error}
      className="px-6 py-5 data-[invalid=true]:bg-red-50/60"
    >
      <FieldLabel id={labelId} htmlFor={question.id} className="text-base">
        {question.label}
      </FieldLabel>

      {question.type === "SHORT_TEXT" && (
        <Input
          id={question.id}
          placeholder="Jawabanmu"
          aria-invalid={!!error}
          {...register(question.id)}
        />
      )}

      {question.type === "LONG_TEXT" && (
        <Textarea
          id={question.id}
          placeholder="Jawabanmu"
          className="min-h-24"
          aria-invalid={!!error}
          {...register(question.id)}
        />
      )}

      {question.type === "MULTIPLE_CHOICE" && (
        <Controller
          name={question.id}
          control={control}
          render={({ field }) => (
            <RadioGroup
              aria-labelledby={labelId}
              value={field.value ?? ""}
              onValueChange={field.onChange}
              className="gap-2"
            >
              {question.options?.map((option) => (
                <Field
                  key={option}
                  orientation="horizontal"
                  className={pilihan}
                >
                  <RadioGroupItem
                    id={`${question.id}-${option}`}
                    value={option}
                  />
                  <FieldLabel
                    htmlFor={`${question.id}-${option}`}
                    className={labelPilihan}
                  >
                    {option}
                  </FieldLabel>
                </Field>
              ))}
            </RadioGroup>
          )}
        />
      )}

      {/* Skala: menurun di HP, lima kolom di layar lebar */}
      {question.type === "SCALE" && (
        <Controller
          name={question.id}
          control={control}
          render={({ field }) => (
            <RadioGroup
              aria-labelledby={labelId}
              value={field.value ?? null}
              onValueChange={field.onChange}
              className="grid gap-2 sm:grid-cols-5"
            >
              {SKALA.map(({ nilai, label }) => (
                <Field
                  key={nilai}
                  orientation="horizontal"
                  className={`${pilihan} sm:flex-col sm:pt-3 sm:text-center`}
                >
                  <RadioGroupItem
                    id={`${question.id}-${nilai}`}
                    value={nilai}
                  />
                  <FieldLabel
                    htmlFor={`${question.id}-${nilai}`}
                    className={`${labelPilihan} sm:justify-center sm:pt-0 sm:text-xs`}
                  >
                    {label}
                  </FieldLabel>
                </Field>
              ))}
            </RadioGroup>
          )}
        />
      )}

      {question.type === "CHECKBOX" && (
        <Controller
          name={question.id}
          control={control}
          render={({ field }) => {
            const terpilih: string[] = field.value ?? [];
            return (
              <div className="space-y-2">
                {question.options?.map((option) => (
                  <Field
                    key={option}
                    orientation="horizontal"
                    className={pilihan}
                  >
                    <Checkbox
                      id={`${question.id}-${option}`}
                      checked={terpilih.includes(option)}
                      onCheckedChange={(checked) =>
                        field.onChange(
                          checked
                            ? [...terpilih, option]
                            : terpilih.filter((item) => item !== option),
                        )
                      }
                    />
                    <FieldLabel
                      htmlFor={`${question.id}-${option}`}
                      className={labelPilihan}
                    >
                      {option}
                    </FieldLabel>
                  </Field>
                ))}
              </div>
            );
          }}
        />
      )}

      {question.type === "DROPDOWN" && (
        <Controller
          name={question.id}
          control={control}
          render={({ field }) => (
            <Select value={field.value ?? null} onValueChange={field.onChange}>
              <SelectTrigger
                id={question.id}
                className="w-full"
                aria-invalid={!!error}
              >
                <SelectValue placeholder="Pilih salah satu" />
              </SelectTrigger>
              <SelectContent>
                {question.options?.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      )}

      <FieldError errors={[error as { message?: string } | undefined]} />
    </Field>
  );
}
