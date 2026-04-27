import Link from "next/link";
import { SERVICES, HERO_STATS, TOOLS, TESTIMONIALS } from "@/data";
import SectionHeader from "@/components/SectionHeader";

export default function HomePage() {
  return (
    <>
      {/* ────────────────────────────────────────────────────────────────
          HERO SECTION
      ──────────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16 px-6 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-grid bg-[length:80px_80px] pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#00E5FF]/6 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-[#A259FF]/5 rounded-full blur-[100px]" />
        </div>

        <div className="relative max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left — Copy */}
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00E5FF]/[0.08] border border-[#00E5FF]/20 text-[#00E5FF] text-xs font-semibold mb-8 animate-fade-up stagger-1">
                <span className="w-1.5 h-1.5 bg-[#00E5FF] rounded-full animate-pulse" />
                End-to-End Data Analytics Partner
              </div>

              {/* Headline */}
              <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-white mb-6 animate-fade-up stagger-2">
                Turn Raw Data<br />
                Into Real{" "}
                <span className="gradient-text">Decisions</span>
              </h1>

              {/* Subheadline */}
              <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-8 max-w-lg animate-fade-up stagger-3">
                Python · SQL · Power BI — We build analytics pipelines and dashboards that help
                businesses understand their numbers and act confidently.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 mb-14 animate-fade-up stagger-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#00E5FF] text-[#060810] font-bold text-sm rounded-xl hover:bg-[#00C8E0] transition-all duration-200 shadow-xl shadow-[#00E5FF]/15"
                >
                  Get a Free Consultation
                  <span>→</span>
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/10 text-gray-300 font-medium text-sm rounded-xl hover:border-white/20 hover:text-white transition-all duration-200"
                >
                  Explore Services
                </Link>
              </div>

              {/* Stats Row */}
              <div className="flex flex-wrap gap-10 animate-fade-up stagger-5">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-display font-bold text-3xl text-white">{stat.value}</div>
                    <div className="text-gray-500 text-xs mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Dashboard Visual */}
            <div className="hidden lg:block animate-float">
              <div className="relative">
                {/* Main card */}
                <div className="glass-card rounded-2xl p-6 border border-white/[0.08]">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-[#00E5FF] rounded-full animate-pulse" />
                      <span className="text-[#00E5FF] text-xs font-semibold">LIVE DASHBOARD</span>
                    </div>
                    <span className="text-gray-600 text-xs">Revenue · Q4 2024</span>
                  </div>

                  {/* Bar Chart Mock */}
                  <div className="flex items-end gap-2 h-28 mb-5">
                    {[55, 72, 48, 88, 65, 95, 60, 78, 91, 50, 83, 70].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-sm transition-all"
                        style={{
                          height: `${h}%`,
                          background:
                            i === 5 || i === 8
                              ? "linear-gradient(to top, #00E5FF, #A259FF)"
                              : "rgba(255,255,255,0.08)",
                        }}
                      />
                    ))}
                  </div>

                  {/* KPI Row */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Revenue", value: "₹48.2L", color: "#00E5FF", change: "+34%" },
                      { label: "Orders", value: "2,841", color: "#A259FF", change: "+18%" },
                      { label: "Avg. Ticket", value: "₹16.9K", color: "#00FF94", change: "+12%" },
                    ].map((kpi) => (
                      <div
                        key={kpi.label}
                        className="bg-white/[0.03] rounded-xl p-3 border border-white/[0.05]"
                      >
                        <p className="text-gray-500 text-xs mb-1">{kpi.label}</p>
                        <p className="font-display font-bold text-sm text-white">{kpi.value}</p>
                        <p className="text-xs mt-0.5" style={{ color: kpi.color }}>
                          {kpi.change}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating mini card */}
                <div className="absolute -bottom-6 -left-8 glass-card rounded-xl p-4 border border-white/[0.08] shadow-2xl">
                  <p className="text-xs text-gray-500 mb-1">Top Product Category</p>
                  <p className="font-bold text-white text-sm">Electronics</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-[#00FF94] text-xs">↑ 41%</span>
                    <span className="text-gray-600 text-xs">vs last period</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────
          SERVICES OVERVIEW
      ──────────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            tag="What We Do"
            title="Analytics Services Built<br/>for Business Outcomes"
            subtitle="We don't just run analysis — we translate data into decisions your team can act on immediately."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                href="/services"
                className="group glass-card rounded-2xl p-7 glow-cyan hover:translate-y-[-4px] transition-all duration-300 border border-white/[0.07]"
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-5"
                  style={{
                    background: service.accentColor + "15",
                    border: `1px solid ${service.accentColor}30`,
                  }}
                >
                  {service.icon}
                </div>

                {/* Title */}
                <h3
                  className="font-display font-bold text-base mb-3 group-hover:opacity-90 transition-opacity"
                  style={{ color: service.accentColor }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-500 text-sm leading-relaxed mb-5">
                  {service.shortDesc}
                </p>

                {/* Price */}
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-white text-lg">
                    {service.price}
                  </span>
                  <span
                    className="text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: service.accentColor }}
                  >
                    Learn more →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#00E5FF] hover:gap-3 transition-all duration-200"
            >
              View all services & pricing details →
            </Link>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────
          WHY CHOOSE US
      ──────────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            tag="Why Predictify"
            title="We Speak Business,<br/>Not Just Code"
            subtitle="We ensure you know exactly what it means and what to do next."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: "🎯",
                title: "Business-Focused",
                desc: "Every analysis ties back to a real question — what should we do, stop, or change? No analysis for analysis's sake.",
                color: "#00E5FF",
              },
              {
                icon: "🧹",
                title: "Clean & Accurate",
                desc: "Bad data in = bad decisions out. We treat data quality as non-negotiable before any analysis begins.",
                color: "#FF6B35",
              },
              {
                icon: "⚙️",
                title: "Automation-Ready",
                desc: "We build repeatable systems, not one-off reports. Your team stays productive after we deliver and leave.",
                color: "#A259FF",
              },
              {
                icon: "📈",
                title: "Insight-Driven",
                desc: "We don't dump data on you. We tell you what the numbers mean and recommend the next concrete steps.",
                color: "#00FF94",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="glass-card rounded-2xl p-7 border border-white/[0.07] hover:translate-y-[-4px] transition-all duration-300"
                style={{
                  ["--glow" as string]: item.color,
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-lg mb-5"
                  style={{
                    background: item.color + "15",
                    border: `1px solid ${item.color}25`,
                  }}
                >
                  {item.icon}
                </div>
                <h3 className="font-display font-bold text-white text-sm mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────
          TOOLS STRIP
      ──────────────────────────────────────────────────────────────── */}
      <section className="py-16 px-6 border-y border-white/[0.05]">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-xs text-gray-600 uppercase tracking-[0.2em] font-semibold mb-8">
            Tools & Technologies We Use
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {TOOLS.map((tool) => (
              <div
                key={tool.name}
                className="glass-card flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-white/[0.07] hover:border-[#00E5FF]/25 transition-all duration-200 group cursor-default"
              >
                <span className="text-base">{tool.icon}</span>
                <span className="text-sm text-gray-400 group-hover:text-gray-200 transition-colors">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────
          TESTIMONIALS
      ──────────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            tag="Client Testimonials"
            title="What Clients Say After Working With Us"
          />

          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="glass-card rounded-2xl p-7 border border-white/[0.07] glow-violet hover:translate-y-[-3px] transition-all duration-300"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="text-[#FF6B35] text-sm">★</span>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-400 text-sm leading-relaxed mb-6 italic">
                  "{t.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00E5FF] to-[#A259FF] flex items-center justify-center text-[#060810] font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{t.name}</p>
                    <p className="text-gray-600 text-xs">
                      {t.role} · {t.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────
          CTA BANNER
      ──────────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#00E5FF]/10 via-[#A259FF]/5 to-[#060810] border border-[#00E5FF]/20 p-12 md:p-16 text-center">
            {/* Glow blob */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-[#00E5FF]/10 rounded-full blur-[80px] pointer-events-none" />

            <span className="relative inline-block text-[#00E5FF] text-xs font-semibold uppercase tracking-widest mb-4">
              Free Consultation
            </span>
            <h2 className="relative font-display font-bold text-4xl md:text-5xl text-white mb-5 leading-tight">
              Not Sure Where to Start?
            </h2>
            <p className="relative text-gray-400 text-lg mb-10 max-w-xl mx-auto">
              Book a free 30-minute call. We'll look at your data, understand your goals, and tell
              you exactly what analysis would deliver the most value.
            </p>
            <div className="relative flex flex-wrap gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#00E5FF] text-[#060810] font-bold rounded-xl hover:bg-[#00C8E0] transition-all shadow-2xl shadow-[#00E5FF]/20"
              >
                Book Free Consultation
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/10 text-gray-300 rounded-xl hover:border-white/20 hover:text-white transition-all"
              >
                View Pricing →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
