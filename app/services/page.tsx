import Link from "next/link";
import { SERVICES } from "@/data";
import SectionHeader from "@/components/SectionHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services – Predictify Analytics",
  description:
    "Detailed overview of our Python Data Analysis, SQL Analysis, Power BI Dashboard and End-to-End project services.",
};

export default function ServicesPage() {
  return (
    <>
      {/* ── Page Hero ── */}
      <section className="relative pt-36 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grid bg-[length:80px_80px] pointer-events-none opacity-50" />
        <div className="absolute top-24 left-1/3 w-72 h-72 bg-[#A259FF]/06 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative text-center">
          <span className="inline-block text-[#00E5FF] text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            What We Offer
          </span>
          <h1 className="font-display font-bold text-5xl md:text-6xl text-white leading-tight tracking-tight mb-5">
            Our <span className="gradient-text">Services</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            From messy spreadsheets to executive dashboards — we cover the entire data analytics
            journey. Every service is delivered with business outcomes in mind, not just technical
            outputs.
          </p>
        </div>
      </section>

      {/* ── Service Cards (detailed) ── */}
      <section className="py-6 px-6 pb-24">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          {SERVICES.map((service, idx) => (
            <div
              key={service.id}
              id={service.id}
              className="glass-card rounded-3xl border border-white/[0.07] overflow-hidden hover:border-white/[0.12] transition-all duration-300"
            >
              <div
                className="h-1 w-full"
                style={{ background: `linear-gradient(90deg, ${service.accentColor}, transparent)` }}
              />

              <div className="p-8 md:p-10">
                <div className="grid lg:grid-cols-5 gap-10">
                  {/* Left: Main Info — 3 cols */}
                  <div className="lg:col-span-3">
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-6">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                        style={{
                          background: service.accentColor + "15",
                          border: `1px solid ${service.accentColor}30`,
                        }}
                      >
                        {service.icon}
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h2
                            className="font-display font-bold text-xl md:text-2xl"
                            style={{ color: service.accentColor }}
                          >
                            {service.title}
                          </h2>
                          <span className="text-xs text-gray-600 bg-white/[0.04] px-2.5 py-1 rounded-full border border-white/[0.06]">
                            0{idx + 1}
                          </span>
                        </div>
                        <p className="font-display font-bold text-2xl text-white">
                          {service.price}
                        </p>
                      </div>
                    </div>

                    {/* Full Description */}
                    <p className="text-gray-400 text-sm leading-[1.8] mb-6">
                      {service.fullDesc}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-3 py-1 rounded-full border"
                          style={{
                            borderColor: service.accentColor + "40",
                            color: service.accentColor,
                            background: service.accentColor + "08",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-200"
                      style={{
                        background: service.accentColor,
                        color: "#060810",
                      }}
                    >
                      Request This Service →
                    </Link>
                  </div>

                  {/* Right: Details — 2 cols */}
                  <div className="lg:col-span-2 flex flex-col gap-5">
                    {/* Sub-services / Pricing breakdown */}
                    {service.subServices && service.subServices.length > 0 && (
                      <div className="bg-white/[0.02] rounded-2xl p-5 border border-white/[0.06]">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">
                          Pricing Breakdown
                        </p>
                        <div className="flex flex-col gap-3">
                          {service.subServices.map((sub) => (
                            <div
                              key={sub.name}
                              className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0"
                            >
                              <span className="text-gray-400 text-sm">{sub.name}</span>
                              <span
                                className="font-bold text-sm"
                                style={{ color: service.accentColor }}
                              >
                                {sub.price}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* What's Included */}
                    <div className="bg-white/[0.02] rounded-2xl p-5 border border-white/[0.06]">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">
                        What's Included
                      </p>
                      <ul className="flex flex-col gap-2.5">
                        {service.includes.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center text-[9px] shrink-0 font-bold"
                              style={{
                                background: service.accentColor + "20",
                                color: service.accentColor,
                              }}
                            >
                              ✓
                            </span>
                            <span className="text-gray-400 text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Process Section ── */}
      <section className="py-24 px-6 bg-white/[0.01] border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            tag="How It Works"
            title="Our Delivery Process"
            subtitle="Every project follows the same 5-step process to ensure quality, transparency, and results."
          />

          <div className="relative">
            {/* Connector line */}
            <div className="hidden lg:block absolute top-10 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="grid md:grid-cols-5 gap-6">
              {[
                { step: "01", title: "Discovery Call", desc: "30-min free call to understand your data, goals & pain points.", icon: "💬" },
                { step: "02", title: "Data Audit", desc: "We review your data sources, quality & what's actually feasible.", icon: "🔍" },
                { step: "03", title: "Proposal & Scope", desc: "Clear proposal with deliverables, timeline & fixed pricing.", icon: "📋" },
                { step: "04", title: "Analysis & Build", desc: "We execute with weekly check-ins and progress updates.", icon: "⚙️" },
                { step: "05", title: "Deliver & Handoff", desc: "Full delivery, walkthrough, documentation, and support period.", icon: "🚀" },
              ].map((step) => (
                <div key={step.step} className="relative text-center">
                  <div className="relative w-20 h-20 mx-auto mb-5">
                    <div className="absolute inset-0 bg-[#00E5FF]/05 rounded-2xl border border-[#00E5FF]/15 rotate-3" />
                    <div className="relative w-full h-full bg-[#0A0D1A] rounded-2xl border border-white/[0.08] flex items-center justify-center text-2xl">
                      {step.icon}
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#00E5FF] text-[#060810] text-[10px] font-bold rounded-full flex items-center justify-center">
                      {step.step}
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-sm text-white mb-2">{step.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
            Not sure which service fits your needs?
          </h2>
          <p className="text-gray-400 mb-8">
            Book a free 30-minute consultation. We'll help you figure out exactly what your data
            situation needs — no commitment required.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#00E5FF] text-[#060810] font-bold rounded-xl hover:bg-[#00C8E0] transition-all"
          >
            Book Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
