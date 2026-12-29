import { z } from "zod";

// Single Source of Truth untuk data pengguna
// Analoginya sebagai model untuk data User
export const userSchema = z.object({
  id: z.string(),
  name: z.string().trim().min(3, "Nama minimal menggunakan 3 karakter"),
  email: z.string().trim().toLowerCase().email("Email belum terdaftar"),
  phone: z
    .string()
    .trim()
    .regex(
      /^(?:\+62|62|0)8[1-9][0-9]{7,11}$/,
      "Nomor telepon Indonesia tidak valid (contoh: 081234567890)",
    ),
  address: z.string().trim().min(10, "Alamat minimal menggunakan 10 karakter"),
});

// Type User yang diambil dari schema
export type User = z.infer<typeof userSchema>;

// Auth schema (untuk login)
export const authSchema = userSchema
  .pick({
    email: true,
  })
  .extend({
    password: z.string().min(8, "Password minimal menggunakan 8 karakter"),
  });

// Profile schema
export const profileSchema = userSchema.pick({
  name: true,
  phone: true,
  address: true,
});

// Type untuk melakukan validation lanjutan pada bussiness logic
export type AuthFormValues = z.infer<typeof authSchema>;
export type ProfileFormValues = z.infer<typeof profileSchema>;
