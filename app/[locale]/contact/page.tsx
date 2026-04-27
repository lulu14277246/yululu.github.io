"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";

export default function ContactPage() {
  const t = useTranslations("contact");

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setSent(false);
    setError(false);

    try {
      const res = await fetch("https://formsubmit.co/ajax/1661562544@qq.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });

      if (!res.ok) throw new Error();
      setSent(true);
      setForm({ name: "", email: "", message: "" });
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto max-w-[600px] px-6 py-16 animate-fade-in-up">
      <h1 className="text-4xl font-bold tracking-tight font-[family-name:var(--font-display)]">
        <span className="gradient-text">{t("title")}</span>
      </h1>
      <p className="text-text-secondary mt-2 text-lg">{t("subtitle")}</p>

      <form onSubmit={handleSubmit} className="mt-12 space-y-6">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-text-secondary mb-2"
          >
            {t("name")}
          </label>
          <input
            id="name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.06] rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent focus:shadow-[0_0_15px_rgba(0,229,255,0.1)] transition-all"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-text-secondary mb-2"
          >
            {t("email")}
          </label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.06] rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent focus:shadow-[0_0_15px_rgba(0,229,255,0.1)] transition-all"
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-text-secondary mb-2"
          >
            {t("message")}
          </label>
          <textarea
            id="message"
            rows={5}
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full px-4 py-3 bg-surface border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={sending}
          className="w-full px-6 py-3 border border-white/15 text-accent text-sm font-medium rounded-lg hover:bg-accent/10 hover:border-accent/50 hover:shadow-[0_0_20px_rgba(0,229,255,0.1)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {sending ? t("sending") : sent ? t("sent") : t("send")}
        </button>

        {error && (
          <p className="text-sm text-red-500 text-center">{t("error")}</p>
        )}
      </form>

      <div className="mt-16 pt-8 border-t border-white/[0.06]">
        <div className="flex flex-col gap-3 text-sm text-text-secondary">
          <a
            href="mailto:1661562544@qq.com"
            className="hover:text-holo-cyan transition-colors"
          >
            1661562544@qq.com
          </a>
          <a
            href="https://www.xiaohongshu.com/user/profile/5b8092c87484ed000150d4e4"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-holo-cyan transition-colors"
          >
            小红书
          </a>
          <a
            href="https://www.woshipm.com/u/282617"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-holo-cyan transition-colors"
          >
            人人都是产品经理
          </a>
        </div>
      </div>
    </div>
  );
}
