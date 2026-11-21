import { z } from "zod";

const phoneSchema = z
  .string()
  .trim()
  .refine((value) => {
    const digits = value.replace(/\D/g, "");
    return (
      digits.length >= 7 &&
      digits.length <= 15 &&
      /^[0-9+().\-\s]+$/.test(value)
    );
  }, "Enter a phone number we can reach you on.");

export const inquirySchema = z
  .object({
    intent: z.enum(["contact", "demo"]),
    name: z.string().trim().min(2, "Please enter your full name."),
    email: z.email("Enter a valid email address."),
    phone: phoneSchema,
    company: z.string().trim().min(2, "Enter your company name."),
    product: z.string().trim().min(1, "Select what you need."),
    message: z
      .string()
      .trim()
      .max(2000, "Please keep your message under 2,000 characters."),
    preferredDate: z.string().trim(),
    companyWebsite: z.string().optional(),
  })
  .superRefine((value, ctx) => {
    if (value.intent === "contact" && value.message.length < 10) {
      ctx.addIssue({
        code: "custom",
        path: ["message"],
        message:
          "Tell us a little more so we can reply usefully (at least 10 characters).",
      });
    }
  });

export type InquiryInput = z.infer<typeof inquirySchema>;
