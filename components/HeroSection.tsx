"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { type Locale } from "@/i18n/config";

export function HeroSection({ locale }: { locale: Locale }) {
  const t = useTranslations("hero");
  const greeting = t("greeting");
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Typing animation
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < greeting.length) {
        setDisplayed(greeting.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
        setTimeout(() => setDone(true), 500);
      }
    }, 60);
    return () => clearInterval(timer);
  }, [greeting]);

  // Mouse follow glow
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      section.style.setProperty("--mouse-x", `${x}px`);
      section.style.setProperty("--mouse-y", `${y}px`);
    };

    section.addEventListener("mousemove", handleMove);
    return () => section.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="hero-mouse-glow relative overflow-hidden min-h-screen flex items-center"
    >
      {/* Video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/videos/hero-bg-poster.jpg"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-25 pointer-events-none"
      >
        <source src="/videos/hero-bg.mp4?v=1" type="video/mp4" />
      </video>

      {/* Mouse-follow glow — positioned via CSS custom properties */}
      <div
        className="absolute pointer-events-none w-[400px] h-[400px] rounded-full opacity-0 transition-opacity duration-300"
        style={{
          left: "var(--mouse-x, 50%)",
          top: "var(--mouse-y, 50%)",
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, rgba(0,229,255,0.08) 0%, rgba(168,85,247,0.04) 40%, transparent 70%)",
        }}
      />

      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] rounded-full bg-accent-secondary/5 blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-[1200px] px-6 w-full flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-16 animate-fade-in-up">
        {/* Left: Name */}
        <div>
          <p className="text-accent/70 text-xs md:text-sm mb-4 font-mono tracking-[0.3em] h-5">
            {displayed}
            <span
              className={`inline-block w-[2px] h-[14px] bg-accent/70 ml-0.5 align-middle ${
                done ? "animate-blink" : ""
              }`}
            />
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[0.9] glow-text">
            <span className="glitch-text gradient-text-holo" data-text="Xiao Yu">
              Xiao Yu
            </span>
          </h1>
        </div>

        {/* Right: Description + CTA */}
        <div className="md:text-right">
          <p className="text-text-secondary text-base md:text-lg max-w-sm md:ml-auto leading-relaxed mb-6">
            {t("role")}
          </p>
          <Link
            href={`/${locale}/works`}
            className="group/btn relative inline-flex items-center gap-3 px-8 py-3.5 text-sm font-medium tracking-[0.15em] uppercase overflow-hidden rounded-lg border border-white/15 transition-all duration-500 hover:border-accent/40 hover:bg-accent/10 hover:shadow-[0_0_30px_rgba(0,229,255,0.15)] hover:animate-pulse-glow"
          >
            <span className="relative z-10 text-text-primary group-hover/btn:text-accent transition-colors duration-300">
              {t("cta")}
            </span>
            <span className="relative z-10 text-text-primary group-hover/btn:text-accent transition-transform duration-300 group-hover/btn:translate-x-1">
              &rarr;
            </span>
          </Link>
        </div>
      </div>

      {/* Decorative holographic gradient line */}
      <div className="absolute bottom-0 left-0 right-0">
        <div className="holo-gradient-line" />
      </div>
    </section>
  );
}
