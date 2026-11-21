import { ComingSoonCard, ProductCard } from "@/components/ui/ProductCard";
import { Container } from "@/components/ui/Container";
import { CtaSection } from "@/components/ui/CtaSection";
import { PageHeader } from "@/components/ui/PageHeader";
import { homeSections } from "@/data/home";
import { products } from "@/data/products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Products",
  description:
    "Products from eCRM Services, including eTravel CRM and eConnect CRM, alongside custom software for teams that need something built for them.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow={homeSections.products.eyebrow}
        title={homeSections.products.title}
        description="Each product is built for a kind of work. Open one to see the features, or tell us what you sell and we will point you to the right fit."
      />
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
            <ComingSoonCard />
          </div>
        </Container>
      </section>
      <CtaSection />
    </>
  );
}
