import { createTransport } from "nodemailer";
import { Resend } from "resend";

import type { InquiryInput } from "@/lib/validation";

function messageBody(input: InquiryInput): string {
  const lines = [
    `Intent: ${input.intent === "demo" ? "Demo request" : "Contact form"}`,
    `Name: ${input.name}`,
    `Email: ${input.email}`,
    `Phone: ${input.phone}`,
    `Company: ${input.company}`,
    `Product: ${input.product}`,
    input.preferredDate ? `Preferred date: ${input.preferredDate}` : "",
    "",
    input.message || "(no message)",
  ];

  return lines.filter((line) => line !== "").join("\n");
}

export async function sendInquiryEmail(
  input: InquiryInput,
): Promise<{ delivered: boolean }> {
  const to = process.env.CONTACT_TO_EMAIL;
  const subject =
    input.intent === "demo"
      ? `Demo request from ${input.name}`
      : `Website inquiry from ${input.name}`;
  const text = messageBody(input);

  if (!to) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] CONTACT_TO_EMAIL is not set. Inquiry:\n" + text);
      return { delivered: false };
    }
    throw new Error("Contact email is not configured.");
  }

  if (process.env.RESEND_API_KEY) {
    const from = process.env.CONTACT_FROM_EMAIL;
    if (!from) {
      throw new Error("CONTACT_FROM_EMAIL is not set.");
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const result = await resend.emails.send({
      from,
      to,
      replyTo: input.email,
      subject,
      text,
    });

    if (result.error) {
      throw new Error(result.error.message);
    }

    return { delivered: true };
  }

  if (process.env.SMTP_HOST) {
    const port = Number(process.env.SMTP_PORT ?? 587);
    const transporter = createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: process.env.SMTP_SECURE === "true" || port === 465,
      auth: process.env.SMTP_USER
        ? {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          }
        : undefined,
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM ?? process.env.SMTP_USER,
      to,
      replyTo: input.email,
      subject,
      text,
    });

    return { delivered: true };
  }

  if (process.env.NODE_ENV !== "production") {
    console.info(
      "[contact] No email provider configured. Inquiry logged:\n" + text,
    );
    return { delivered: false };
  }

  throw new Error("No email provider configured.");
}
