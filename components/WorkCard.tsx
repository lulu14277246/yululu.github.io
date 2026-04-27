import Link from "next/link";
import { type ContentMeta } from "@/lib/content";

interface WorkCardProps {
  work: ContentMeta;
  locale: string;
  index?: number;
}

export function WorkCard({ work, locale, index = 0 }: WorkCardProps) {
  return (
    <Link
      href={`/${locale}/works/${work.slug}`}
      className="group block animate-fade-in-up"
      style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}
    >
      <div className="glass rounded-xl overflow-hidden holo-border shimmer-hover transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_0_25px_rgba(0,229,255,0.12),0_0_50px_rgba(168,85,247,0.08)]">
        {/* Cover Image */}
        <div className="aspect-video overflow-hidden relative">
          {work.cover ? (
            <>
              <img
                src={work.cover}
                alt={work.title}
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent transition-opacity duration-500 group-hover:opacity-0" />
              <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-transparent to-accent-secondary/0 group-hover:from-accent/5 group-hover:to-accent-secondary/5 transition-all duration-500" />
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center text-text-tertiary text-xs bg-card">
              {work.title}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-5">
          <h3 className="font-semibold text-base tracking-tight mb-1 group-hover:text-accent transition-colors font-[family-name:var(--font-display)]">
            {work.title}
          </h3>
          <p className="text-sm text-text-secondary line-clamp-2">
            {work.description}
          </p>
          {work.tags && (
            <div className="flex flex-wrap gap-2 mt-3">
              {work.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-text-tertiary bg-white/[0.04] border border-white/[0.06] px-2 py-0.5 rounded transition-colors group-hover:border-accent/20 group-hover:text-text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
