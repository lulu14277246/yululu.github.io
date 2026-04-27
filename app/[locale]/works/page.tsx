import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { type Locale } from "@/i18n/config";
import { getAllWorks } from "@/lib/content";
import { WorkCard } from "@/components/WorkCard";

interface WorksPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: WorksPageProps): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "zh" ? "作品集" : "Works",
    description:
      locale === "zh"
        ? "精选产品设计项目，涵盖移动端、Web、设计系统等领域。"
        : "Selected product design projects across mobile, web, and design systems.",
  };
}

export default async function WorksPage({ params }: WorksPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const works = getAllWorks(locale as Locale);

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16">
      <WorksHeader />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
        {works.map((work, i) => (
          <WorkCard key={work.slug} work={work} locale={locale} index={i} />
        ))}
      </div>
      {works.length === 0 && (
        <p className="text-text-tertiary text-center py-20">
          {locale === "zh" ? "暂无作品" : "No works yet"}
        </p>
      )}
    </div>
  );
}

function WorksHeader() {
  const t = useTranslations("works");

  return (
    <div className="animate-fade-in-up">
      <h1 className="text-4xl font-bold tracking-tight font-[family-name:var(--font-display)]">
        <span className="gradient-text">{t("title")}</span>
      </h1>
      <p className="text-text-secondary mt-2">{t("subtitle")}</p>
    </div>
  );
}
