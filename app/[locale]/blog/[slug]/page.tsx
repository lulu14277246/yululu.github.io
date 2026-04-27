import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import Link from "next/link";
import { type Locale } from "@/i18n/config";
import { getPostBySlug, getAllPostSlugs } from "@/lib/content";
import { MdxContent } from "@/components/MdxContent";

interface PostDetailPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: PostDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPostBySlug(slug, locale as Locale);
  if (!post) return {};
  return {
    title: post.meta.title,
    description: post.meta.description,
    openGraph: {
      title: post.meta.title,
      description: post.meta.description,
      type: "article",
      publishedTime: post.meta.date,
    },
  };
}

export default async function PostDetailPage({ params }: PostDetailPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const post = getPostBySlug(slug, locale as Locale);
  if (!post) notFound();

  return (
    <article>
      <header className="mx-auto max-w-[800px] px-6 pt-16 pb-8 animate-fade-in-up">
        <Link
          href={`/${locale}/blog`}
          className="text-sm text-text-tertiary hover:text-text-secondary transition-colors mb-8 inline-block"
        >
          &larr;{" "}
          {locale === "zh" ? "返回博客" : "Back to Blog"}
        </Link>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mt-4 glow-text font-[family-name:var(--font-display)]">
          <span className="gradient-text">{post.meta.title}</span>
          {post.meta.title}
        </h1>
        <time className="text-sm text-holo-cyan/40 mt-3 block font-mono">
          {post.meta.date}
        </time>
      </header>

      <div className="mx-auto max-w-[800px] px-6 pb-16">
        <div className="prose">
          <MdxContent source={post.content} />
        </div>
      </div>
    </article>
  );
}
