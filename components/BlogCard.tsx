import Link from "next/link";
import { type ContentMeta } from "@/lib/content";

interface BlogCardProps {
  post: ContentMeta;
  locale: string;
  index?: number;
}

export function BlogCard({ post, locale, index = 0 }: BlogCardProps) {
  return (
    <Link
      href={`/${locale}/blog/${post.slug}`}
      className="group block animate-fade-in-up"
      style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}
    >
      <article className="relative p-5 glass rounded-xl holo-border shimmer-hover transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[0_0_20px_rgba(0,229,255,0.1),0_0_40px_rgba(168,85,247,0.06)] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-transparent to-accent-secondary/0 group-hover:from-accent/5 group-hover:to-accent-secondary/5 transition-all duration-500 pointer-events-none" />
        <time className="text-xs text-holo-cyan/40 uppercase tracking-wider font-mono">
          {post.date}
        </time>
        <h3 className="font-semibold text-base mt-2 mb-1 tracking-tight group-hover:text-accent transition-colors font-[family-name:var(--font-display)]">
          {post.title}
        </h3>
        <p className="text-sm text-text-secondary line-clamp-2">
          {post.description}
        </p>
      </article>
    </Link>
  );
}
