import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";
import { z } from "zod";

const blogDirectory = path.join(process.cwd(), "content", "blog");

const frontmatterSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  author: z.string().min(1),
  tags: z.array(z.string()).default([]),
});

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  tags: string[];
  content: string;
  readingTime: string;
};

function toIsoDate(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const year = value.getUTCFullYear();
    const month = String(value.getUTCMonth() + 1).padStart(2, "0");
    const day = String(value.getUTCDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  return String(value).slice(0, 10);
}

function readingTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(blogDirectory)) return [];

  const files = fs
    .readdirSync(blogDirectory)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  return files
    .map((file) => {
      const slug = file.replace(/\.mdx?$/, "");
      const raw = fs.readFileSync(path.join(blogDirectory, file), "utf8");
      const parsed = matter(raw);
      const frontmatter = frontmatterSchema.safeParse({
        ...parsed.data,
        date: toIsoDate(parsed.data.date),
        tags: parsed.data.tags ?? [],
      });

      if (!frontmatter.success) {
        throw new Error(
          `Invalid frontmatter in content/blog/${file}: ${frontmatter.error.message}`,
        );
      }

      return {
        slug,
        ...frontmatter.data,
        content: parsed.content,
        readingTime: readingTime(parsed.content),
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): BlogPost | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}
