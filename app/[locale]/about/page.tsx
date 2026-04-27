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
        ? "AI 产品架构师 · AI 工作流先锋 · 数字边疆探索者"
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
            period: "2024",
            phase: "觉醒期",
            headline: "当 AI 成为思考的延伸",
            company: "印工社数字科技有限公司 · AI 产品经理",
            body: "一个人，一支 AI 工作流，三个从零到一的产品。这不是效率的叠加，而是能力的跃迁——Claude Code 是我的结对工程师，Vibe Coding 是我的设计语言。我开始相信：未来的产品团队，不在于人数，而在于人与 AI 的共振频率。",
            metrics: ["3 个 AI 产品 0→1", "单人 = 4-5 人团队交付量", "AI 全链路工作流"],
          },
          {
            period: "2020",
            phase: "融合期",
            headline: "把 AIGC 带进工业流水线",
            company: "海尔数字科技有限公司 · 设计经理 / 团队负责人",
            body: "在一个传统工业集团里率先引入 AIGC，不是技术选择，是认知选择。ComfyUI + LoRA 不是工具链，是一条重新定义「设计生产关系」的管道。当设计周期被压缩一半，当 500+ 资产从无到有沉淀下来，我看到了 AI 重新分配创造力的起点。",
            metrics: ["ComfyUI + LoRA 落地 10+ 项目", "设计周期 -50%", "500+ 设计资产"],
          },
          {
            period: "2017",
            phase: "验证期",
            headline: "用数据给设计一个答案",
            company: "联合视界数字传媒有限公司 · 设计总监",
            body: "UniUI 五个大版本迭代，每一次都有用户行为数据在背后推动。点播率从 20% 到 34%，付费率翻倍——这些数字不是终点，而是证明：好的设计可以被量化，可以被迭代，可以被工程化。这是我从设计师走向产品人的原点。",
            metrics: ["UniUI 5 个大版本", "点播率 20%→34%", "付费率 ×2 · ARPU ×2"],
          },
        ]
      : [
          {
            period: "2024",
            phase: "Awakening",
            headline: "When AI becomes an extension of thought",
            company: "YBG Digital Tech Co., Ltd. · AI Product Manager",
            body: "One person, one AI workflow, three products from zero to one. This isn't incremental efficiency — it's a capability leap. Claude Code is my pair engineer, Vibe Coding is my design language. I've come to believe: the future product team isn't measured by headcount, but by the resonance frequency between human and AI.",
            metrics: ["3 AI products 0→1", "Solo = 4-5 person output", "Full-stack AI workflow"],
          },
          {
            period: "2020",
            phase: "Convergence",
            headline: "Bringing AIGC into the industrial pipeline",
            company: "Haier Digital Technology · Design Manager / Team Lead",
            body: "Being the first to introduce AIGC into a legacy industrial group wasn't a technology choice — it was a cognitive one. ComfyUI + LoRA wasn't a toolchain but a pipeline that redefined the \"design production relationship.\" When design cycles compress by half and 500+ assets accumulate from nothing, you witness the starting point of AI redistributing creativity.",
            metrics: ["ComfyUI + LoRA across 10+ projects", "Design cycle -50%", "500+ design assets"],
          },
          {
            period: "2017",
            phase: "Validation",
            headline: "Giving design a data-driven answer",
            company: "United Vision Digital Media · Design Director",
            body: "UniUI through five major versions, each driven by user behavior data behind the scenes. On-demand rate from 20% to 34%, payment rate doubled — these numbers aren't the destination but the proof: good design can be quantified, iterated, and engineered. This was the origin of my evolution from designer to product thinker.",
            metrics: ["UniUI 5 major versions", "On-demand 20%→34%", "Payment ×2 · ARPU ×2"],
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
        <div className="space-y-12">
          {experiences.map((exp) => (
            <div key={exp.period} className="border-l-2 pl-8 relative group" style={{ borderImage: "linear-gradient(to bottom, #00E5FF, #A855F7, #E040FB) 1" }}>
              <div className="absolute left-[-5px] top-1 w-2 h-2 rounded-full bg-accent animate-pulse-glow" />
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-xs text-accent font-mono tracking-wider">{exp.period}</span>
                <span className="text-xs text-text-tertiary font-mono uppercase tracking-[0.2em]">{exp.phase}</span>
              </div>
              <h3 className="text-lg font-semibold font-[family-name:var(--font-display)] tracking-tight mb-1">
                <span className="gradient-text">{exp.headline}</span>
              </h3>
              <p className="text-sm text-text-tertiary mb-3">{exp.company}</p>
              <p className="text-sm text-text-secondary leading-relaxed">{exp.body}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {exp.metrics.map((m) => (
                  <span
                    key={m}
                    className="text-xs text-accent/70 bg-accent/[0.06] border border-accent/[0.12] px-2.5 py-1 rounded font-mono"
                  >
                    {m}
                  </span>
                ))}
              </div>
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
