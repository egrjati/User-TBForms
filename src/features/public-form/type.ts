// Daftar bentuk data dari backend
// Ngasi tau TypeScript: "response form itu punya field ini, tipenya ini

// Allowed question type (match the prisma enum)
export type QuestionType =
  | "SHORT_TEXT"
  | "LONG_TEXT"
  | "MULTIPLE_CHOICE"
  | "CHECKBOX"
  | "DROPDOWN"
  | "SCALE";

// Interface => to desc.. field n function
// single question
export interface Question {
  id: string;
  label: string;
  type: QuestionType;
  options: string[] | null; //only for choice typ
  required: boolean;
  order: number; //pccny di list
  categoryId: string | null; // not in category
}

// group of questions
export interface Category {
  id: string;
  name: string;
  order: number;
  questions: Question[];
}

// Response GET slug
export interface PublicForm {
  id: string;
  judul: string;
  deskripsi: string | null;
  slug: string;
  questions: Question[];
  categories: Category[];
}
