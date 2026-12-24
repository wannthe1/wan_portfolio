"use server";

import { Resend } from "resend";
import { profile } from "@/data/portfolio";
import { defaultLocale, isLocale } from "@/i18n/config";
import { fill, ui } from "@/i18n/ui";

export interface ContactState {
  status: "idle" | "success" | "error" | "fallback";
  message: string;
  fieldErrors?: Partial<Record<"name" | "email" | "message", string>>;
  /** Echo of submitted values so the form keeps them after a failed submit */
  values?: { name: string; email: string; message: string };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Reply in the language the visitor was reading the page in.
  const requested = formData.get("locale");
  const locale = isLocale(requested) ? requested : defaultLocale;
  const email = { email: profile.email };

  // Honeypot: real users never fill this hidden field.
  if (String(formData.get("company") ?? "").trim()) {
    return { status: "success", message: ui.sent[locale] };
  }

  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };

  const fieldErrors: ContactState["fieldErrors"] = {};
  if (values.name.length < 2 || values.name.length > 100) fieldErrors.name = ui.nameError[locale];
  if (!EMAIL_RE.test(values.email) || values.email.length > 200) fieldErrors.email = ui.emailError[locale];
  if (values.message.length < 10 || values.message.length > 5000)
    fieldErrors.message = ui.messageError[locale];

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: ui.fixFields[locale], fieldErrors, values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return {
      status: "fallback",
      message: fill(ui.notConnected, email)[locale],
      values,
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL || profile.formInbox,
      replyTo: values.email,
      subject: `Portfolio enquiry from ${values.name}`,
      text: `From: ${values.name} <${values.email}>\n\n${values.message}`,
      html: `<p><strong>From:</strong> ${escapeHtml(values.name)} &lt;${escapeHtml(values.email)}&gt;</p><p style="white-space:pre-wrap">${escapeHtml(values.message)}</p>`,
    });
    if (error) throw new Error(error.message);
    return { status: "success", message: ui.sent[locale] };
  } catch (err) {
    console.error("[contact] send failed:", err);
    return {
      status: "error",
      message: fill(ui.sendFailed, email)[locale],
      values,
    };
  }
}
