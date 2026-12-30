import { api } from "@/lib/api";

export type Question = {
  id: string;
  label: string;
  type:
    | "SHORT_TEXT"
    | "LONG_TEXT"
    | "MULTIPLE_CHOICE"
    | "CHECKBOX"
    | "DROPDOWN"
    | "SCALE";
  options: string[] | null;
  required: boolean;
  order: number;
};

export const getQuestions = async (formId: string) => {
  const res = await api<{ data: Question[] }>(`/api/question/${formId}`);
  return res.data;
};

export type QuestionInput = Pick<Question, "label" | "type" | "required"> & {
  options?: string[];
};

export const saveQuestions = (formId: string, questions: QuestionInput[]) =>
  api(`/api/question/${formId}`, {
    method: "PUT",
    body: JSON.stringify({ questions }),
  });
