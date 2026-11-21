import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { homeSections } from "@/data/home";
import { getAllPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Blog",
  description: homeSections.blog.description,
  path: "/blog",
});

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <PageHeader
        eyebrow={homeSections.blog.eyebrow}
        title={homeSections.blog.title}
        description={homeSections.blog.description}
      />
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group lift-card flex h-full flex-col rounded-2xl border border-black/5 bg-white p-6 shadow-soft"
              >
                <p className="text-sm text-muted">
                  {formatDate(post.date)} · {post.readingTime}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary-strong"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <h2 className="mt-4 text-xl font-semibold tracking-tight text-ink">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-primary-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {post.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
