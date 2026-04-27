import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { type Locale } from "@/i18n/config";
import { getAllPosts } from "@/lib/content";
import Link from "next/link";

interface BlogPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "zh" ? "博客" : "Blog",
    description:
      locale === "zh"
        ? "设计思考与学习笔记，分享产品设计经验和洞察。"
        : "Design thinking and learnings — sharing product design experience and insights.",
  };
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const posts = getAllPosts(locale as Locale);

  return (
    <div className="mx-auto max-w-[800px] px-6 py-16">
      <BlogHeader />

      {posts.length === 0 ? (
        <p className="text-text-tertiary text-center py-20">
          {locale === "zh" ? "暂无文章" : "No posts yet"}
        </p>
      ) : (
        <div className="mt-10 space-y-0">
          {posts.map((post, i) => (
            <Link
              key={post.slug}
              href={`/${locale}/blog/${post.slug}`}
              className="group flex items-start gap-6 py-6 border-b border-white/[0.06] animate-fade-in-up hover:bg-white/[0.02] px-3 -mx-3 rounded-lg transition-colors"
              style={{ animationDelay: `${i * 0.05}s`, opacity: 0 }}
            >
              <time className="text-xs text-holo-cyan/40 uppercase tracking-wider pt-1 whitespace-nowrap min-w-[80px] font-mono">
                {post.date}
              </time>
              <div>
                <h2 className="font-semibold text-base tracking-tight group-hover:text-accent transition-colors font-[family-name:var(--font-display)]">
                  {post.title}
                </h2>
                <p className="text-sm text-text-secondary mt-1 line-clamp-2">
                  {post.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function BlogHeader() {
  const t = useTranslations("blog");

  return (
    <div className="animate-fade-in-up">
      <h1 className="text-4xl font-bold tracking-tight font-[family-name:var(--font-display)]">
        <span className="gradient-text">{t("title")}</span>
      </h1>
      <p className="text-text-secondary mt-2">{t("subtitle")}</p>
    </div>
  );
}
