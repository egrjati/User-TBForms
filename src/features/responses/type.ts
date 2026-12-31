export type ResponsePage = {
  data: {
    id: string;
    createdAt: string;
    answers: { questionId: string; value: unknown }[];
  }[];
  meta: { page: number; limit: number; total: number; totalPages: number };
};

type Soal = {
  id: string;
  label: string;
  type: string;
  total?: number;
  rataRata?: number | null;
  terbaru?: string[];
  opsi?: { opsi: string | number; jumlah: number }[];
};

export type ResponseSummary = {
  totalRespons: number;
  questions: Soal[];
  categories: {
    categoryId: string;
    name: string;
    rataRataSkor: number | null;
    questions: Soal[];
  }[];
};
