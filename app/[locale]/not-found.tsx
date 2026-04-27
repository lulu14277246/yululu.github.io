"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <div className="mx-auto max-w-[800px] px-6 py-32 text-center">
      <h1 className="text-8xl font-bold tracking-tighter font-[family-name:var(--font-display)]">
        <span className="gradient-text-holo">404</span>
      </h1>
      <p className="text-lg text-text-secondary mt-4">{t("message")}</p>
      <Link
        href="/"
        className="inline-block mt-8 px-6 py-3 border border-white/15 text-text-primary text-sm font-medium rounded-lg hover:border-accent/50 hover:text-accent hover:shadow-[0_0_20px_rgba(0,229,255,0.1)] transition-all duration-300"
      >
        &larr; {t("backHome")}
      </Link>
    </div>
  );
}
