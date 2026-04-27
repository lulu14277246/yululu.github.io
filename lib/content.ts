import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { type Locale } from "@/i18n/config";

const contentDir = path.join(process.cwd(), "content");

export interface ContentMeta {
  title: string;
  description: string;
  date: string;
  tags?: string[];
  cover?: string;
  featured?: boolean;
  role?: string;
  timeline?: string;
  tools?: string[];
  slug: string;
}

function readContentDir(
  type: "works" | "blog",
  locale: Locale
): ContentMeta[] {
  const dir = path.join(contentDir, type, locale);
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));

  return files.map((file) => {
    const raw = fs.readFileSync(path.join(dir, file), "utf-8");
    const { data } = matter(raw);
    return {
      slug: file.replace(/\.mdx$/, ""),
      ...data,
    } as ContentMeta;
  });
}

export function getAllWorks(locale: Locale): ContentMeta[] {
  return readContentDir("works", locale).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getFeaturedWorks(locale: Locale): ContentMeta[] {
  return getAllWorks(locale).filter((w) => w.featured);
}

export function getWorkBySlug(
  slug: string,
  locale: Locale
): { meta: ContentMeta; content: string } | null {
  const filePath = path.join(contentDir, "works", locale, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { meta: { slug, ...data } as ContentMeta, content };
}

export function getAllPosts(locale: Locale): ContentMeta[] {
  return readContentDir("blog", locale).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getLatestPosts(locale: Locale, count = 3): ContentMeta[] {
  return getAllPosts(locale).slice(0, count);
}

export function getPostBySlug(
  slug: string,
  locale: Locale
): { meta: ContentMeta; content: string } | null {
  const filePath = path.join(contentDir, "blog", locale, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { meta: { slug, ...data } as ContentMeta, content };
}

export function getAllWorkSlugs(): string[] {
  const dir = path.join(contentDir, "works");
  const slugs = new Set<string>();
  if (!fs.existsSync(dir)) return [];

  for (const locale of fs.readdirSync(dir)) {
    if (!fs.statSync(path.join(dir, locale)).isDirectory()) continue;
    for (const file of fs.readdirSync(path.join(dir, locale))) {
      if (file.endsWith(".mdx")) slugs.add(file.replace(/\.mdx$/, ""));
    }
  }
  return Array.from(slugs);
}

export function getAllPostSlugs(): string[] {
  const dir = path.join(contentDir, "blog");
  const slugs = new Set<string>();
  if (!fs.existsSync(dir)) return [];

  for (const locale of fs.readdirSync(dir)) {
    if (!fs.statSync(path.join(dir, locale)).isDirectory()) continue;
    for (const file of fs.readdirSync(path.join(dir, locale))) {
      if (file.endsWith(".mdx")) slugs.add(file.replace(/\.mdx$/, ""));
    }
  }
  return Array.from(slugs);
}
