import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Suspense } from "react";

import { Container } from "@/components/ui/Container";
import { CtaSection } from "@/components/ui/CtaSection";
import { site } from "@/config/site";
import { getAllPosts, getPost } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

type BlogParams = { slug: string };

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<BlogParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article" };

  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
  });
}

function ArticleFallback() {
  return (
    <Container className="py-20">
      <div className="h-8 w-2/3 animate-pulse rounded-lg bg-surface" />
      <div className="mt-4 h-4 w-40 animate-pulse rounded bg-surface" />
    </Container>
  );
}

async function Article({ params }: { params: Promise<BlogParams> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = getAllPosts()
    .filter((item) => item.slug !== post.slug)
    .slice(0, 2);

  return (
    <>
      <article className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <Link
            href="/blog"
            className="text-sm font-semibold text-primary-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            {site.labels.backToBlog}
          </Link>
          <p className="mt-6 text-sm text-muted">
            {formatDate(post.date)} · {post.readingTime} · {post.author}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{post.description}</p>
          <div className="prose prose-neutral mt-10 max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-ink prose-p:text-muted prose-li:text-muted prose-a:text-primary-strong prose-strong:text-ink">
            <MDXRemote source={post.content} />
          </div>
        </Container>
      </article>
      {related.length > 0 ? (
        <section className="bg-surface py-16">
          <Container className="max-w-3xl">
            <h2 className="text-2xl font-semibold text-ink">More from the blog</h2>
            <ul className="mt-6 space-y-4">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/blog/${item.slug}`}
                    className="font-semibold text-ink hover:text-primary-strong"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}
      <CtaSection />
    </>
  );
}

export default function BlogArticlePage({
  params,
}: {
  params: Promise<BlogParams>;
}) {
  return (
    <Suspense fallback={<ArticleFallback />}>
      <Article params={params} />
    </Suspense>
  );
}
