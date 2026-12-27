import { z } from "zod";

export const PAYMENT_METHOD_VALUES = [
  "bank_transfer",
  "e_wallet",
  "qris",
  "cod",
] as const;

export const checkoutSchema = z.object({
  recipientName: z
    .string()
    .trim()
    .min(3, "Nama penerima minimal 3 karakter")
    .max(100, "Nama penerima maksimal 100 karakter"),

  phoneNumber: z
    .string()
    .trim()
    .regex(
      /^(?:\+62|62|0)8[1-9][0-9]{7,11}$/,
      "Nomor telepon Indonesia tidak valid (contoh: 081234567890)",
    ),

  fullAddress: z
    .string()
    .trim()
    .min(10, "Alamat lengkap minimal 10 karakter")
    .max(300, "Alamat lengkap maksimal 300 karakter"),

  city: z.string().trim().min(2, "Nama kota wajib diisi"),

  postalCode: z
    .string()
    .trim()
    .regex(/^\d{5}$/, "Kode pos harus berupa 5 digit angka"),

  paymentMethod: z.enum(PAYMENT_METHOD_VALUES, {
    message: "Pilih salah satu metode pembayaran",
  }),
});

// Tipe form otomatis mengikuti skema, jadi tidak perlu menulis interface ganda
export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
