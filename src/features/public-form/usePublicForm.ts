import { useQuery } from "@tanstack/react-query";
import { getPublicForm } from "./api";

export function usePublicForm(slug: string) {
  return useQuery({
    // lable cache
    queryKey: ["public-form", slug],
    // ambil data dari api.ts
    queryFn: () => getPublicForm(slug),
    // slug salah langsung tampil error
    retry: false,
  });
}
