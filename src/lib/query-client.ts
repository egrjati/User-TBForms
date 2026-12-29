// Disinilah pusat pengaturan dan penyimpanan cache untuk TanStack Query
import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // data dianggap masih segar selama 1 mnt
      staleTime: 60 * 1000,
    },
  },
});
