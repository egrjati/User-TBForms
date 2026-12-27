import { Controller, useFormContext, useFormState } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import type { Question } from "./type";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Props = { question: Question };

const SKALA = [
  { nilai: 1, label: "Sangat Tidak Puas" },
  { nilai: 2, label: "Tidak Puas" },
  { nilai: 3, label: "Netral" },
  { nilai: 4, label: "Puas" },
  { nilai: 5, label: "Sangat Puas" },
];

export default function QuestionField({ question }: Props) {
  const { register, control } = useFormContext();
  const { errors } = useFormState({ control, name: question.id });
  const error = errors[question.id];
  const labelId = `${question.id}-label`;

  return (
    <Field data-invalid={!!error}>
      <FieldLabel id={labelId} htmlFor={question.id}>
        {question.label}
      </FieldLabel>

      {/* Short text */}
      {question.type === "SHORT_TEXT" && (
        <Input
          id={question.id}
          aria-invalid={!!error}
          {...register(question.id)}
        />
      )}

      {/* Long text */}
      {question.type === "LONG_TEXT" && (
        <Textarea
          id={question.id}
          aria-invalid={!!error}
          {...register(question.id)}
        />
      )}

      {/* Multiple Choice */}
      {question.type === "MULTIPLE_CHOICE" && (
        <Controller
          name={question.id}
          control={control}
          render={({ field }) => (
            <RadioGroup
              aria-labelledby={labelId}
              value={field.value ?? ""}
              onValueChange={field.onChange}
            >
              {question.options?.map((option) => (
                <Field key={option} orientation="horizontal">
                  <RadioGroupItem
                    id={`${question.id}-${option}`}
                    value={option}
                  />
                  <FieldLabel htmlFor={`${question.id}-${option}`}>
                    {option}
                  </FieldLabel>
                </Field>
              ))}
            </RadioGroup>
          )}
        />
      )}

      {/* Scale */}
      {question.type === "SCALE" && (
        <Controller
          name={question.id}
          control={control}
          render={({ field }) => (
            <RadioGroup
              aria-labelledby={labelId}
              value={field.value ?? null}
              onValueChange={field.onChange}
            >
              {SKALA.map(({ nilai, label }) => (
                <Field key={nilai} orientation="horizontal">
                  <RadioGroupItem
                    id={`${question.id}-${nilai}`}
                    value={nilai}
                  />
                  <FieldLabel htmlFor={`${question.id}-${nilai}`}>
                    {label}
                  </FieldLabel>
                </Field>
              ))}
            </RadioGroup>
          )}
        />
      )}

      {/* CheckBox */}
      {question.type === "CHECKBOX" && (
        <Controller
          name={question.id}
          control={control}
          render={({ field }) => {
            const terpilih: string[] = field.value ?? [];
            return (
              <>
                {question.options?.map((option) => (
                  <Field key={option} orientation="horizontal">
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
                    <FieldLabel htmlFor={`${question.id}-${option}`}>
                      {option}
                    </FieldLabel>
                  </Field>
                ))}
              </>
            );
          }}
        />
      )}

      {/* Dropdown */}
      {question.type === "DROPDOWN" && (
        <Controller
          name={question.id}
          control={control}
          render={({ field }) => (
            <Select value={field.value ?? null} onValueChange={field.onChange}>
              <SelectTrigger id={question.id}>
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

      {/* Pesan error */}
      <FieldError errors={[error as { message?: string } | undefined]} />
    </Field>
  );
}
