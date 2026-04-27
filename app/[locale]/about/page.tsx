import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "zh" ? "关于" : "About",
    description:
      locale === "zh"
        ? "神经产品架构师 · AI 工作流先锋 · 数字边疆探索者"
        : "Neural Product Architect · AI Workflow Pioneer · Digital Frontier Explorer",
  };
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="mx-auto max-w-[800px] px-6 py-16">
      <AboutContent locale={locale} />
    </div>
  );
}

function AboutContent({ locale }: { locale: string }) {
  const t = useTranslations("about");

  const experiences =
    locale === "zh"
      ? [
          {
            role: "AI 产品经理",
            company: "印工社数字科技有限公司",
            period: "2024.10 — 至今",
            desc: "独立主导 AI 产品全链路交付。运用 Claude Code 驱动 Vibe Coding 完成从需求定义、原型构建到落地验证的全流程，推动 3 个 AI 产品从 0→1。搭建 AI 全链路工作流，单人完成 4-5 人团队交付量。",
          },
          {
            role: "设计经理 / 团队负责人",
            company: "海尔数字科技有限公司",
            period: "2020.06 — 2024.09",
            desc: "率先将 AIGC 引入集团设计流程。主导 ComfyUI + LoRA 落地 10+ 项目，构建 Design Token 组件库。设计周期缩短 50%，沉淀 500+ 设计资产。",
          },
          {
            role: "设计总监",
            company: "联合视界数字传媒有限公司",
            period: "2017.06 — 2020.06",
            desc: "用数据验证设计决策。主导 UniUI 五个大版本迭代，点播率 20%→34%，付费率翻倍，ARPU 翻倍。",
          },
        ]
      : [
          {
            role: "AI Product Manager",
            company: "YBG Digital Tech Co., Ltd.",
            period: "2024.10 — Present",
            desc: "Independently leading end-to-end AI product delivery. Leveraging Claude Code and Vibe Coding across the full process from requirement definition through prototyping to validation, shipped 3 AI products from 0→1. Built full-stack AI workflow, solo output matching a 4-5 person team.",
          },
          {
            role: "Design Manager / Team Lead",
            company: "Haier Digital Technology",
            period: "2020.06 — 2024.09",
            desc: "First to bring AIGC into the group's design process. Led ComfyUI + LoRA across 10+ projects, built Design Token library. Design cycles cut 50%, 500+ assets accumulated.",
          },
          {
            role: "Design Director",
            company: "United Vision Digital Media",
            period: "2017.06 — 2020.06",
            desc: "Proving design decisions with data. Led UniUI through 5 major versions—on-demand rate 20%→34%, payment rate doubled, ARPU doubled.",
          },
        ];

  const skills =
    locale === "zh"
      ? [
          { name: "AI 产品设计", level: 95 },
          { name: "AI Coding（Claude / Cursor）", level: 92 },
          { name: "AIGC 工程化（ComfyUI / LoRA）", level: 90 },
          { name: "Prompt Engineering", level: 90 },
          { name: "RAG 与知识库", level: 85 },
          { name: "设计系统（Design Token）", level: 88 },
          { name: "产品规划（0→1 交付）", level: 92 },
        ]
      : [
          { name: "AI Product Design", level: 95 },
          { name: "AI Coding (Claude / Cursor)", level: 92 },
          { name: "AIGC Implementation (ComfyUI / LoRA)", level: 90 },
          { name: "Prompt Engineering", level: 90 },
          { name: "RAG & Knowledge Base", level: 85 },
          { name: "Design Systems (Design Token)", level: 88 },
          { name: "Product Planning (0→1 Delivery)", level: 92 },
        ];

  return (
    <div className="animate-fade-in-up">
      <h1 className="text-4xl font-bold tracking-tight font-[family-name:var(--font-display)]">
        <span className="gradient-text">{t("title")}</span>
      </h1>
      <p className="text-text-secondary mt-2 text-lg">{t("subtitle")}</p>

      {/* Design Manifesto */}
      <section className="mt-16">
        <h2 className="text-xl font-semibold tracking-tight mb-4 flex items-center gap-2">
          <span className="text-accent font-mono text-sm">//</span>
          {t("philosophy")}
        </h2>
        <div className="text-text-secondary leading-relaxed space-y-4">
          <p>
            {locale === "zh"
              ? "我相信，每一次技术跃迁都在重新定义「创造力」的边界。从印刷术到像素屏幕，从 GUI 到 LLM——工具在变，但人类对表达的渴望从未改变。AI 时代的意义不在于机器替代了什么，而在于它释放了什么：当技术底座的引力被打破，每一个对世界有好奇心的人，都能成为自己想法的工程师。"
              : "I believe every technological leap redefines the boundary of \"creativity.\" From the printing press to pixel screens, from GUIs to LLMs — tools change, but the human urge to express remains constant. The significance of the AI era lies not in what machines replace, but in what they unleash: when the gravity of technical foundations is broken, anyone curious about the world can become the engineer of their own ideas."}
          </p>
          <p>
            {locale === "zh"
              ? "我追求的产品，是那种让复杂变得自然、让技术变得隐形的东西。最好的 AI 产品，不是让你惊叹它的智能，而是让你忘记它在哪里——你只是在做一个以前做不到的事。这就是我想构建的未来：人机共生，能力无界。"
              : "The products I pursue make complexity feel natural and technology feel invisible. The best AI product doesn't make you marvel at its intelligence — it makes you forget where it is. You're simply doing something you couldn't do before. This is the future I want to build: human-machine symbiosis, boundless capability."}
          </p>
          <p>
            {locale === "zh"
              ? "Vibe Coding、Prompt Engineering、AI Agent——这些不是工具，是新的思维方式。当 AI 成为思考的延伸，设计师的角色从执行者进化为指挥者，从画布上的笔触变成系统背后的意图。这不是终点，而是下一次进化的起点。"
              : "Vibe Coding, Prompt Engineering, AI Agents — these are not tools but new ways of thinking. When AI becomes an extension of thought, the designer's role evolves from executor to conductor, from brushstrokes on canvas to intent behind the system. This is not the destination — it's the launchpad for the next evolution."}
          </p>
        </div>
      </section>

      {/* Experience */}
      <section className="mt-16">
        <h2 className="text-xl font-semibold tracking-tight mb-8 flex items-center gap-2">
          <span className="text-accent font-mono text-sm">//</span>
          {t("experience")}
        </h2>
        <div className="space-y-8">
          {experiences.map((exp) => (
            <div key={exp.period} className="border-l-2 pl-6 relative" style={{ borderImage: "linear-gradient(to bottom, #00E5FF, #A855F7, #E040FB) 1" }}>
              <div className="absolute left-[-5px] top-1 w-2 h-2 rounded-full bg-accent animate-pulse-glow" />
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                <div>
                  <h3 className="font-semibold">{exp.role}</h3>
                  <p className="text-sm text-text-secondary">{exp.company}</p>
                </div>
                <span className="text-xs text-text-tertiary whitespace-nowrap font-mono">
                  {exp.period}
                </span>
              </div>
              <p className="text-sm text-text-secondary mt-2">{exp.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mt-16">
        <h2 className="text-xl font-semibold tracking-tight mb-8 flex items-center gap-2">
          <span className="text-accent font-mono text-sm">//</span>
          {t("skills")}
        </h2>
        <div className="space-y-4">
          {skills.map((skill) => (
            <div key={skill.name}>
              <div className="flex justify-between mb-1.5">
                <span className="text-sm font-medium">{skill.name}</span>
                <span className="text-xs text-accent font-mono">
                  {skill.level}%
                </span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden border border-white/[0.06]" style={{ background: "rgba(15, 17, 25, 0.8)" }}>
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${skill.level}%`,
                    background: "linear-gradient(90deg, #00E5FF, #A855F7, #E040FB)",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
