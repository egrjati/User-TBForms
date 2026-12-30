import {
  useFieldArray,
  useWatch,
  type Control,
  type UseFormRegister,
} from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Values } from "./QuestionForm";

type Props = {
  index: number;
  control: Control<Values>;
  register: UseFormRegister<Values>;
};

export default function OptionsField({ index, control, register }: Props) {
  const type = useWatch({ control, name: `questions.${index}.type` });
  const { fields, append, remove } = useFieldArray({
    control,
    name: `questions.${index}.options`,
  });

  if (!["MULTIPLE_CHOICE", "CHECKBOX", "DROPDOWN"].includes(type)) return null;

  return (
    <div className="space-y-2">
      {fields.map((field, i) => (
        <div key={field.id} className="flex gap-2">
          <Input
            placeholder={`Opsi ${i + 1}`}
            {...register(`questions.${index}.options.${i}.value`)}
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => remove(i)}
          >
            ✕
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => append({ value: "" })}
      >
        + Tambah opsi
      </Button>
    </div>
  );
}
