import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/config/site";
import { homeSections } from "@/data/home";
import type { BlogPost } from "@/lib/blog";
import { formatDate } from "@/lib/utils";

export function BlogPreview({ posts }: { posts: BlogPost[] }) {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            eyebrow={homeSections.blog.eyebrow}
            title={homeSections.blog.title}
            description={homeSections.blog.description}
          />
          <Link
            href="/blog"
            className="shrink-0 text-sm font-semibold text-primary-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            {site.labels.viewAllPosts}
          </Link>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group lift-card flex h-full flex-col rounded-2xl border border-black/5 bg-white p-6 shadow-soft"
            >
              <p className="text-sm text-muted">
                {formatDate(post.date)} · {post.readingTime}
              </p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink">
                <Link
                  href={`/blog/${post.slug}`}
                  className="hover:text-primary-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  {post.title}
                </Link>
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {post.description}
              </p>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-5 text-sm font-semibold text-primary-strong"
              >
                {site.labels.readArticle}
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
