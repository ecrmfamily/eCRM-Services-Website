import { ContactAside } from "@/components/contact/ContactAside";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { productInterestOptions } from "@/data/products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact eCRM Services about custom software, a web or mobile app, or one of our products.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Tell us what you are trying to fix."
        description="Share a few details and we will reply. If you already know the kind of software you need, the project form is the shorter path."
      />
      <section className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-black/5 p-6 shadow-soft sm:p-8">
            <h2 className="text-2xl font-semibold text-ink">Send a message</h2>
            <div className="mt-6">
              <InquiryForm intent="contact" productOptions={productInterestOptions} />
            </div>
          </div>
          <ContactAside />
        </Container>
      </section>
    </>
  );
}
