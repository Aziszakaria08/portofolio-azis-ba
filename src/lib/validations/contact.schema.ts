import { z } from "zod";

export const contactSchema = z.object({
  sender_name: z
    .string()
    .trim()
    .min(2, "Nama minimal 2 karakter.")
    .max(100, "Nama maksimal 100 karakter."),
  sender_email: z
    .string()
    .trim()
    .email("Format email tidak valid.")
    .max(150, "Email maksimal 150 karakter."),
  message: z
    .string()
    .trim()
    .min(10, "Pesan minimal 10 karakter agar konteks kebutuhan Anda jelas.")
    .max(2000, "Pesan maksimal 2000 karakter."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
