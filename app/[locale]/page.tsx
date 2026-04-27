import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { type Locale } from "@/i18n/config";
import { getFeaturedWorks, getLatestPosts } from "@/lib/content";
import { WorkCard } from "@/components/WorkCard";
import { BlogCard } from "@/components/BlogCard";
import { HeroSection } from "@/components/HeroSection";
import { ScrollReveal } from "@/components/ScrollReveal";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  return {
    title:
      locale === "zh"
        ? "Xiao Yu — AI 产品架构师"
        : "Xiao Yu — Neural Product Architect",
    description:
      locale === "zh"
        ? "AI 产品架构师 Xiao Yu，构建 AI 原生产品的未来。浏览精选作品与产品思考。"
        : "Neural Product Architect building AI-native products for tomorrow. Browse selected works and product thinking.",
  };
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const works = getFeaturedWorks(locale as Locale);
  const posts = getLatestPosts(locale as Locale, 3);

  return (
    <div>
      <HeroSection locale={locale as Locale} />
      <ScrollReveal>
        <FeaturedWorks works={works} locale={locale as Locale} />
      </ScrollReveal>
      <ScrollReveal delay={150}>
        <LatestPosts posts={posts} locale={locale as Locale} />
      </ScrollReveal>
    </div>
  );
}

function FeaturedWorks({
  works,
  locale,
}: {
  works: ReturnType<typeof getFeaturedWorks>;
  locale: Locale;
}) {
  const t = useTranslations("home");

  if (works.length === 0) return null;

  return (
    <section className="mx-auto max-w-[1200px] px-6 py-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-semibold tracking-tight font-[family-name:var(--font-display)]">
          <span className="gradient-text">{t("featuredWorks")}</span>
        </h2>
        <Link
          href={`/${locale}/works`}
          className="text-sm text-text-secondary hover:text-accent transition-colors"
        >
          {t("viewAll")} &rarr;
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {works.map((work, i) => (
          <WorkCard key={work.slug} work={work} locale={locale} index={i} />
        ))}
      </div>
    </section>
  );
}

function LatestPosts({
  posts,
  locale,
}: {
  posts: ReturnType<typeof getLatestPosts>;
  locale: Locale;
}) {
  const t = useTranslations("home");

  if (posts.length === 0) return null;

  return (
    <section className="mx-auto max-w-[1200px] px-6 py-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-semibold tracking-tight font-[family-name:var(--font-display)]">
          <span className="gradient-text">{t("latestArticles")}</span>
        </h2>
        <Link
          href={`/${locale}/blog`}
          className="text-sm text-text-secondary hover:text-accent transition-colors"
        >
          {t("viewAll")} &rarr;
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((post, i) => (
          <BlogCard key={post.slug} post={post} locale={locale} index={i} />
        ))}
      </div>
    </section>
  );
}
