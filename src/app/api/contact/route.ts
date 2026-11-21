import { NextResponse } from "next/server";

import { isProductInterest } from "@/data/products";
import { sendInquiryEmail } from "@/lib/mail";
import { inquirySchema } from "@/lib/validation";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");

  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return NextResponse.json(
          { ok: false, message: "This form can only be sent from the site." },
          { status: 403 },
        );
      }
    } catch {
      return NextResponse.json(
        { ok: false, message: "Invalid request." },
        { status: 400 },
      );
    }
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request." },
      { status: 400 },
    );
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the form and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  if (parsed.data.companyWebsite) {
    return NextResponse.json({ ok: true, delivered: true });
  }

  if (!isProductInterest(parsed.data.product)) {
    return NextResponse.json(
      { ok: false, message: "Select a service from the list." },
      { status: 400 },
    );
  }

  try {
    const result = await sendInquiryEmail(parsed.data);
    return NextResponse.json({ ok: true, delivered: result.delivered });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {
        ok: false,
        message: "We could not send your message. Please email us directly.",
      },
      { status: 500 },
    );
  }
}
