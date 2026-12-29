import { z } from "zod";

export const createUserSchema = z.object({
  nama: z
    .string()
    .trim()
    .min(1, "Nama wajib diisi")
    .max(150, "Nama terlalu panjang"),
  email: z
    .email("Format email tidak valid")
    .toLowerCase()
    .max(100, "Email terlalu panjang"),
  password: z
    .string()
    .min(8, "Password minimal 8 karakter")
    .max(70, "Password terlalu panjang"),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
