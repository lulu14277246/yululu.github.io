import Link from "next/link";
import { useTranslations } from "next-intl";
import { type Locale } from "@/i18n/config";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const t = useTranslations("footer");

  const socialLinks = [
    { label: "Email", href: "mailto:1661562544@qq.com" },
    { label: "小红书", href: "https://www.xiaohongshu.com/user/profile/5b8092c87484ed000150d4e4" },
    { label: "人人都是产品经理", href: "https://www.woshipm.com/u/282617" },
  ];

  return (
    <footer className="mt-auto">
      {/* Holographic gradient line */}
      <div className="holo-gradient-line" />
      <div className="mx-auto max-w-[1200px] px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <p className="font-semibold tracking-tight font-[family-name:var(--font-display)]">
              <span className="gradient-text">Xiao Yu</span>
            </p>
            <p className="text-sm text-text-tertiary mt-1">
              &copy; {new Date().getFullYear()} {t("copyright")}
            </p>
          </div>

          <div className="flex flex-wrap gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-text-secondary hover:text-holo-cyan transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
