import Link from "next/link";
import { CASE_STUDIES } from "@/data";
import SectionHeader from "@/components/SectionHeader";
import type { Metadata } from "next";
import type { CaseStudy } from "@/types";

export const metadata: Metadata = {
  title: "Projects & Case Studies – Predictify Analytics",
  description:
    "Real-world data analysis case studies: Python, SQL, and Power BI projects with measurable outcomes.",
};

function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article
      className="glass-card rounded-3xl border border-white/[0.07] overflow-hidden hover:border-white/[0.12] transition-all duration-300 hover:translate-y-[-3px]"
      style={{ "--accent": study.accentColor } as React.CSSProperties}
    >
      {/* Accent top bar */}
      <div
        className="h-1"
        style={{ background: `linear-gradient(90deg, ${study.accentColor}, ${study.accentColor}00)` }}
      />

      <div className="p-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <span
              className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3"
              style={{
                background: study.accentColor + "12",
                color: study.accentColor,
                border: `1px solid ${study.accentColor}30`,
              }}
            >
              {study.tag}
            </span>
            <h2 className="font-display font-bold text-xl text-white leading-snug">
              {study.title}
            </h2>
            <p className="text-gray-600 text-xs mt-1">Industry: {study.industry}</p>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-3 mb-7">
          {study.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl p-3 text-center"
              style={{
                background: study.accentColor + "08",
                border: `1px solid ${study.accentColor}20`,
              }}
            >
              <p
                className="font-display font-bold text-lg leading-tight"
                style={{ color: study.accentColor }}
              >
                {metric.value}
              </p>
              <p className="text-gray-600 text-[10px] mt-0.5 leading-tight">{metric.label}</p>
            </div>
          ))}
        </div>

        {/* Problem / Approach / Outcome */}
        <div className="flex flex-col gap-5">
          {[
            { label: "Business Problem", text: study.problem, icon: "❓" },
            { label: "Our Approach", text: study.approach, icon: "⚙️" },
            { label: "Outcome & Results", text: study.outcome, icon: "✅", highlight: true },
          ].map(({ label, text, icon, highlight }) => (
            <div
              key={label}
              className={`rounded-xl p-4 ${
                highlight
                  ? "border"
                  : "bg-white/[0.02] border border-white/[0.05]"
              }`}
              style={
                highlight
                  ? {
                      background: study.accentColor + "06",
                      borderColor: study.accentColor + "25",
                    }
                  : {}
              }
            >
              <p
                className="text-[10px] font-bold uppercase tracking-widest mb-2 flex items-center gap-1.5"
                style={{ color: highlight ? study.accentColor : "#666" }}
              >
                <span>{icon}</span>
                {label}
              </p>
              <p className="text-gray-400 text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        {/* Tools used */}
        <div className="flex flex-wrap gap-2 mt-6">
          {study.tools.map((tool) => (
            <span
              key={tool}
              className="text-xs text-gray-600 border border-white/[0.06] px-2.5 py-1 rounded-lg bg-white/[0.02]"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  return (
    <>
      {/* ── Page Hero ── */}
      <section className="relative pt-36 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grid bg-[length:80px_80px] pointer-events-none opacity-40" />
        <div className="absolute top-28 right-1/3 w-64 h-64 bg-[#FF6B35]/05 rounded-full blur-[90px] pointer-events-none" />
        <div className="max-w-5xl mx-auto relative text-center">
          <span className="inline-block text-[#00E5FF] text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            Real-World Impact
          </span>
          <h1 className="font-display font-bold text-5xl md:text-6xl text-white leading-tight tracking-tight mb-5">
            Projects &{" "}
            <span className="gradient-text">Case Studies</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Proof that data analysis drives real business outcomes. Here are three recent projects —
            the problems, the approach, and the measurable results.
          </p>
        </div>
      </section>

      {/* ── Case Study Cards ── */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-6">
            {CASE_STUDIES.map((study) => (
              <CaseStudyCard key={study.id} study={study} />
            ))}
          </div>
        </div>
      </section>

      {/* ── What We Solved Section ── */}
      <section className="py-24 px-6 bg-white/[0.01] border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            tag="Common Problems We Solve"
            title="Sound Familiar?"
            subtitle="These are the most common pain points we hear from businesses before they engage us."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                problem: '"Our Excel reports take 3 days to prepare every week."',
                solution: "Automated Python pipeline → 15-minute refresh",
                color: "#00E5FF",
              },
              {
                problem: '"We have data in 3 systems that don\'t talk to each other."',
                solution: "Unified SQL schema with cross-system joins",
                color: "#FF6B35",
              },
              {
                problem: '"Leadership can\'t see what\'s happening in real time."',
                solution: "Live Power BI dashboard with daily refresh",
                color: "#A259FF",
              },
              {
                problem: '"We don\'t know which customers are about to churn."',
                solution: "Customer cohort analysis & churn scoring",
                color: "#00FF94",
              },
              {
                problem: '"Our marketing team can\'t tell which campaigns work."',
                solution: "Campaign attribution model & ROI dashboard",
                color: "#00E5FF",
              },
              {
                problem: '"We have inventory issues but can\'t pinpoint why."',
                solution: "EDA + seasonal trend analysis in Python",
                color: "#FF6B35",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="glass-card rounded-2xl p-6 border border-white/[0.07] hover:translate-y-[-3px] transition-all duration-300"
              >
                <p className="text-gray-400 text-sm italic leading-relaxed mb-4">{item.problem}</p>
                <div
                  className="flex items-center gap-2 text-xs font-semibold"
                  style={{ color: item.color }}
                >
                  <span>→</span>
                  <span>{item.solution}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6 text-center">
        <h2 className="font-display font-bold text-3xl text-white mb-4">
          Have a similar challenge?
        </h2>
        <p className="text-gray-400 mb-8 text-sm max-w-md mx-auto">
          Book a free 30-minute consultation. Describe your data problem and we'll tell you
          what we'd do about it — no strings attached.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-8 py-4 bg-[#00E5FF] text-[#060810] font-bold rounded-xl hover:bg-[#00C8E0] transition-all shadow-xl shadow-[#00E5FF]/15"
        >
          Talk to Us About Your Data
        </Link>
      </section>
    </>
  );
}
