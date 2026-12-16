"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { submitContactMessage } from "@/actions/contact.actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  contactSchema,
  type ContactFormValues,
} from "@/lib/validations/contact.schema";

export function ContactForm() {
  const [statusMessage, setStatusMessage] = React.useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      sender_name: "",
      sender_email: "",
      message: "",
    },
  });

  async function onSubmit(values: ContactFormValues) {
    setStatusMessage(null);
    const result = await submitContactMessage(values);

    if (result.success) {
      setStatusMessage({ type: "success", text: result.message });
      reset();
      return;
    }

    setStatusMessage({ type: "error", text: result.message });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div className="space-y-1.5">
        <label
          htmlFor="sender_name"
          className="text-xs font-medium text-muted-foreground"
        >
          Nama Lengkap
        </label>
        <Input
          id="sender_name"
          placeholder="Contoh: Budi Santoso (HR / Project Manager)"
          {...register("sender_name")}
        />
        {errors.sender_name ? (
          <p className="text-xs text-destructive">{errors.sender_name.message}</p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="sender_email"
          className="text-xs font-medium text-muted-foreground"
        >
          Email
        </label>
        <Input
          id="sender_email"
          type="email"
          placeholder="nama@perusahaan.com"
          {...register("sender_email")}
        />
        {errors.sender_email ? (
          <p className="text-xs text-destructive">
            {errors.sender_email.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="message"
          className="text-xs font-medium text-muted-foreground"
        >
          Pesan / Kebutuhan Proyek
        </label>
        <Textarea
          id="message"
          placeholder="Ceritakan kebutuhan rekrutmen, implementasi ERP, pemetaan BPMN, atau kolaborasi proyek..."
          {...register("message")}
        />
        {errors.message ? (
          <p className="text-xs text-destructive">{errors.message.message}</p>
        ) : null}
      </div>

      {statusMessage ? (
        <div
          role="status"
          className={
            statusMessage.type === "success"
              ? "flex items-start gap-2 rounded-xl bg-accent/40 p-3 text-xs text-foreground"
              : "flex items-start gap-2 rounded-xl bg-destructive/10 p-3 text-xs text-destructive"
          }
        >
          {statusMessage.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          ) : null}
          <span>{statusMessage.text}</span>
        </div>
      ) : null}

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Mengirim Pesan...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Kirim Pesan
          </>
        )}
      </Button>
    </form>
  );
}
