import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { type Locale } from "@/i18n/config";
import { getWorkBySlug, getAllWorkSlugs, getAllWorks } from "@/lib/content";
import { MdxContent } from "@/components/MdxContent";

interface WorkDetailPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return getAllWorkSlugs().map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: WorkDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const work = getWorkBySlug(slug, locale as Locale);
  if (!work) return {};
  return {
    title: work.meta.title,
    description: work.meta.description,
    openGraph: {
      title: work.meta.title,
      description: work.meta.description,
      images: work.meta.cover ? [{ url: work.meta.cover }] : undefined,
    },
  };
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const work = getWorkBySlug(slug, locale as Locale);
  if (!work) notFound();

  const allWorks = getAllWorks(locale as Locale);
  const currentIndex = allWorks.findIndex((w) => w.slug === slug);
  const prevWork = currentIndex > 0 ? allWorks[currentIndex - 1] : null;
  const nextWork =
    currentIndex < allWorks.length - 1 ? allWorks[currentIndex + 1] : null;

  return (
    <article>
      {/* Header */}
      <header className="mx-auto max-w-[800px] px-6 pt-16 pb-12 animate-fade-in-up">
        <Link
          href={`/${locale}/works`}
          className="text-sm text-text-tertiary hover:text-text-secondary transition-colors mb-8 inline-block"
        >
          &larr;{" "}
          {locale === "zh" ? "返回作品集" : "Back to Works"}
        </Link>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mt-4 glow-text font-[family-name:var(--font-display)]">
          <span className="gradient-text">{work.meta.title}</span>
          {work.meta.title}
        </h1>
        <p className="text-text-secondary mt-3 text-lg">
          {work.meta.description}
        </p>

        {/* Meta info */}
        <div className="flex flex-wrap gap-x-8 gap-y-2 mt-6 text-sm text-text-tertiary">
          {work.meta.role && (
            <div>
              <WorkLabel id="role" />:{" "}
              <span className="text-text-secondary">{work.meta.role}</span>
            </div>
          )}
          {work.meta.timeline && (
            <div>
              <WorkLabel id="timeline" />:{" "}
              <span className="text-text-secondary">{work.meta.timeline}</span>
            </div>
          )}
          {work.meta.tools && (
            <div>
              <WorkLabel id="tools" />:{" "}
              <span className="text-text-secondary">
                {work.meta.tools.join(", ")}
              </span>
            </div>
          )}
        </div>
      </header>

      {/* Content */}
      <div className="mx-auto max-w-[800px] px-6 pb-16">
        <div className="prose">
          <MdxContent source={work.content} />
        </div>
      </div>

      {/* Prev / Next */}
      {(prevWork || nextWork) && (
        <nav className="border-t border-white/[0.06]">
          <div className="mx-auto max-w-[800px] px-6 py-8 flex justify-between">
            {prevWork ? (
              <Link
                href={`/${locale}/works/${prevWork.slug}`}
                className="text-sm text-text-secondary hover:text-accent transition-colors"
              >
                &larr; {prevWork.title}
              </Link>
            ) : (
              <span />
            )}
            {nextWork ? (
              <Link
                href={`/${locale}/works/${nextWork.slug}`}
                className="text-sm text-text-secondary hover:text-accent transition-colors text-right"
              >
                {nextWork.title} &rarr;
              </Link>
            ) : (
              <span />
            )}
          </div>
        </nav>
      )}
    </article>
  );
}

function WorkLabel({ id }: { id: string }) {
  const t = useTranslations("works");
  return <>{t(id as Parameters<typeof t>[0])}</>;
}
