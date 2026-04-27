import Link from "next/link";
import { ABOUT_STATS, TOOLS, TESTIMONIALS } from "@/data";
import SectionHeader from "@/components/SectionHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us – Predictify Analytics",
  description:
    "Learn about Predictify — our story, mission, experience, and the industries we serve.",
};

export default function AboutPage() {
  return (
    <>
      {/* ── Page Hero ── */}
      <section className="relative pt-36 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grid bg-[length:80px_80px] pointer-events-none opacity-40" />
        <div className="absolute top-20 left-1/4 w-80 h-80 bg-[#A259FF]/05 rounded-full blur-[110px] pointer-events-none" />
        <div className="max-w-5xl mx-auto relative text-center">
          <span className="inline-block text-[#00E5FF] text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            About Us
          </span>
          <h1 className="font-display font-bold text-5xl md:text-6xl text-white leading-tight tracking-tight mb-6">
            Data Analysts.<br />
            <span className="gradient-text">Business Partners.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            We're not just number crunchers. We embed ourselves in your business context to deliver
            analysis that actually drives decisions — not just reports that collect dust.
          </p>
        </div>
      </section>

      {/* ── Stats Row ── */}
      <section className="pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {ABOUT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="glass-card rounded-2xl p-6 border border-white/[0.07] text-center hover:border-[#00E5FF]/20 transition-all duration-300"
              >
                <span className="text-2xl block mb-3">{stat.icon}</span>
                <p className="font-display font-bold text-3xl text-[#00E5FF] mb-1">{stat.value}</p>
                <p className="text-gray-500 text-xs">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Who We Are ── */}
      <section className="py-24 px-6 bg-white/[0.01] border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <SectionHeader
                tag="Who We Are"
                title="We Started With a Simple Frustration"
                align="left"
              />
              <div className="flex flex-col gap-5 text-gray-400 text-sm leading-[1.9]">
                <p>
                  Predictify was founded in 2021 after watching too many businesses make critical
                  decisions based on gut feeling — not because they lacked data, but because no one
                  had helped them understand it.
                </p>
                <p>
                  We started as a freelance analytics practice and grew into a dedicated service
                  studio focused on Python, SQL, and Power BI. Every client we work with has one
                  thing in common: they have data, but they're not using it to its full potential.
                </p>
                <p>
                  We work remote-first and take on a limited number of projects per month to ensure
                  every client gets our full attention. We're not a factory — we're a specialist
                  analytics partner.
                </p>
              </div>
            </div>

            {/* Visual: Team Values */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "🎯", title: "Mission", text: "Make data-driven decision-making accessible to every business, not just the Fortune 500." },
                { icon: "🔭", title: "Vision", text: "A world where every SME has the same analytical edge as large enterprises." },
                { icon: "💎", title: "Our Values", text: "Honesty, clarity, business-first thinking, and work that delivers real ROI." },
                { icon: "🤝", title: "Partnership", text: "We treat every engagement as a partnership, not a transaction." },
              ].map((item) => (
                <div
                  key={item.title}
                  className="glass-card rounded-2xl p-5 border border-white/[0.07] hover:border-[#00E5FF]/20 transition-all duration-300"
                >
                  <span className="text-xl block mb-3">{item.icon}</span>
                  <h3 className="font-display font-bold text-sm text-white mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Industries Served ── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            tag="Industries"
            title="Industries We've Worked In"
            subtitle="Data challenges vary by industry, but the need for clear insights is universal."
          />

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { icon: "🛒", name: "Retail", desc: "Sales analysis, inventory, seasonal trends" },
              { icon: "🛍️", name: "E-Commerce", desc: "CLV, churn, funnel analysis, attribution" },
              { icon: "🏭", name: "Manufacturing", desc: "OEE, production KPIs, downtime tracking" },
              { icon: "💰", name: "Finance", desc: "Budget variance, risk metrics, forecasting" },
              { icon: "🏥", name: "Healthcare", desc: "Patient data, operational efficiency" },
              { icon: "📱", name: "SaaS", desc: "Product analytics, cohorts, feature adoption" },
              { icon: "🎓", name: "EdTech", desc: "Learner analytics, engagement, completion" },
              { icon: "🏘️", name: "Real Estate", desc: "Market trends, property analytics" },
              { icon: "🚚", name: "Logistics", desc: "Route efficiency, delivery KPIs" },
              { icon: "🍽️", name: "F&B", desc: "Menu performance, location analytics" },
            ].map((industry) => (
              <div
                key={industry.name}
                className="glass-card rounded-2xl p-5 border border-white/[0.07] text-center hover:border-[#00E5FF]/20 hover:translate-y-[-3px] transition-all duration-300 group"
              >
                <span className="text-2xl block mb-3">{industry.icon}</span>
                <p className="font-semibold text-sm text-white mb-1.5 group-hover:text-[#00E5FF] transition-colors">
                  {industry.name}
                </p>
                <p className="text-gray-600 text-[11px] leading-relaxed">{industry.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tech Stack ── */}
      <section className="py-24 px-6 bg-white/[0.01] border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            tag="Tech Stack"
            title="Tools We're Expert In"
            subtitle="We've spent years mastering these tools — so your project benefits from deep, practical expertise."
          />
          <div className="flex flex-wrap justify-center gap-3">
            {TOOLS.map((tool) => (
              <div
                key={tool.name}
                className="group glass-card flex items-center gap-3 px-5 py-3 rounded-xl border border-white/[0.07] hover:border-[#00E5FF]/25 hover:translate-y-[-2px] transition-all duration-200 cursor-default"
              >
                <span className="text-lg">{tool.icon}</span>
                <div className="text-left">
                  <p className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                    {tool.name}
                  </p>
                  <p className="text-[10px] text-gray-600">{tool.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            tag="Testimonials"
            title="What Clients Say"
          />

          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="glass-card rounded-2xl p-7 border border-white/[0.07] glow-violet hover:translate-y-[-3px] transition-all duration-300"
              >
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="text-[#FF6B35] text-sm">★</span>
                  ))}
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00E5FF] to-[#A259FF] flex items-center justify-center text-[#060810] font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{t.name}</p>
                    <p className="text-gray-600 text-xs">{t.role} · {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="pb-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display font-bold text-3xl text-white mb-4">
            Want to work with us?
          </h2>
          <p className="text-gray-400 text-sm mb-8">
            We'd love to hear about your data challenges. Drop us a message or book a free
            consultation call directly.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#00E5FF] text-[#060810] font-bold rounded-xl hover:bg-[#00C8E0] transition-all shadow-xl shadow-[#00E5FF]/15"
          >
            Get In Touch →
          </Link>
        </div>
      </section>
    </>
  );
}
