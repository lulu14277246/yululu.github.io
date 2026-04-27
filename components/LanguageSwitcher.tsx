"use client";

import { usePathname, useRouter } from "next/navigation";
import { type Locale } from "@/i18n/config";

interface LanguageSwitcherProps {
  locale: Locale;
}

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = (newLocale: Locale) => {
    const segments = pathname.split("/");
    segments[1] = newLocale;
    router.push(segments.join("/"));
  };

  return (
    <div className="flex items-center gap-1 text-sm">
      <button
        onClick={() => switchLocale("zh")}
        className={`px-2 py-0.5 rounded transition-colors ${
          locale === "zh"
            ? "text-text-primary font-medium"
            : "text-text-tertiary hover:text-text-secondary"
        }`}
      >
        中
      </button>
      <span className="text-text-tertiary">/</span>
      <button
        onClick={() => switchLocale("en")}
        className={`px-2 py-0.5 rounded transition-colors ${
          locale === "en"
            ? "text-text-primary font-medium"
            : "text-text-tertiary hover:text-text-secondary"
        }`}
      >
        EN
      </button>
    </div>
  );
}
