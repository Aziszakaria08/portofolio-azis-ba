"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  contactSchema,
  type ContactFormValues,
} from "@/lib/validations/contact.schema";

export interface ContactActionResult {
  success: boolean;
  message: string;
  fieldErrors?: Partial<Record<keyof ContactFormValues, string>>;
}

/**
 * Server Action untuk memvalidasi dan menyimpan pesan kontak ke Supabase (`contact_messages`).
 */
export async function submitContactMessage(
  input: ContactFormValues
): Promise<ContactActionResult> {
  const parsed = contactSchema.safeParse(input);

  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof ContactFormValues, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (
        field === "sender_name" ||
        field === "sender_email" ||
        field === "message"
      ) {
        fieldErrors[field] = issue.message;
      }
    }

    return {
      success: false,
      message: "Mohon periksa kembali data yang Anda masukkan.",
      fieldErrors,
    };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return {
      success: false,
      message:
        "Koneksi database Supabase belum dikonfigurasi (.env.local). Silakan hubungi langsung lewat Email atau WhatsApp.",
    };
  }

  const { error } = await supabase.from("contact_messages").insert({
    sender_name: parsed.data.sender_name,
    sender_email: parsed.data.sender_email,
    message: parsed.data.message,
  });

  if (error) {
    return {
      success: false,
      message:
        "Gagal mengirim pesan saat ini. Silakan coba beberapa saat lagi.",
    };
  }

  return {
    success: true,
    message:
      "Terima kasih! Pesan Anda telah tersimpan dan akan segera saya tindak lanjuti.",
  };
}
