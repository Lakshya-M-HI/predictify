import Link from "next/link";
import { PRICING_ROWS, FAQS } from "@/data";
import SectionHeader from "@/components/SectionHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing – Predictify Analytics",
  description:
    "Transparent, fixed pricing for Python, SQL, Power BI and End-to-End data analysis services. No hidden costs.",
};

export default function PricingPage() {
  return (
    <>
      {/* ── Page Hero ── */}
      <section className="relative pt-36 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grid bg-[length:80px_80px] pointer-events-none opacity-40" />
        <div className="absolute top-20 right-1/4 w-64 h-64 bg-[#00FF94]/05 rounded-full blur-[90px] pointer-events-none" />
        <div className="max-w-5xl mx-auto relative text-center">
          <span className="inline-block text-[#00E5FF] text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            Transparent Pricing
          </span>
          <h1 className="font-display font-bold text-5xl md:text-6xl text-white leading-tight tracking-tight mb-5">
            Fixed Prices.<br />
            <span className="gradient-text">No Surprises.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed mb-8">
            Every service has a clear, published price. You'll never get a hidden invoice after the
            project starts. Custom pricing available for long-term contracts.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00FF94]/08 border border-[#00FF94]/20">
            <span className="w-1.5 h-1.5 bg-[#00FF94] rounded-full" />
            <span className="text-[#00FF94] text-xs font-semibold">
              Discounts available for long-term & bundled projects
            </span>
          </div>
        </div>
      </section>

      {/* ── Pricing Summary Cards ── */}
      <section className="pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-5 mb-16">
            {[
              { label: "Python Full Package", price: "₹1,00,000", color: "#00E5FF", icon: "🐍", note: "3 sub-services bundled" },
              { label: "SQL Full Package", price: "₹50,000", color: "#FF6B35", icon: "🗄️", note: "2 sub-services bundled" },
              { label: "Power BI (Advanced)", price: "₹50,000", color: "#A259FF", icon: "📊", note: "Most comprehensive BI" },
              { label: "End-to-End Project", price: "₹1,70,000", color: "#00FF94", icon: "🚀", note: "Best value — all services", highlight: true },
            ].map((pkg) => (
              <div
                key={pkg.label}
                className={`relative rounded-2xl p-6 border transition-all duration-300 hover:translate-y-[-4px] ${
                  pkg.highlight
                    ? "border-[#00FF94]/30 bg-[#00FF94]/04"
                    : "border-white/[0.07] glass-card"
                }`}
              >
                {pkg.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#00FF94] text-[#060810] text-[10px] font-bold rounded-full whitespace-nowrap">
                    BEST VALUE
                  </div>
                )}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg mb-4"
                  style={{ background: pkg.color + "15", border: `1px solid ${pkg.color}30` }}
                >
                  {pkg.icon}
                </div>
                <p className="text-gray-400 text-xs mb-1">{pkg.label}</p>
                <p
                  className="font-display font-bold text-2xl mb-2"
                  style={{ color: pkg.color }}
                >
                  {pkg.price}
                </p>
                <p className="text-gray-600 text-xs">{pkg.note}</p>
              </div>
            ))}
          </div>

          {/* ── Full Pricing Table ── */}
          <div className="glass-card rounded-3xl border border-white/[0.07] overflow-hidden">
            {/* Table header */}
            <div className="px-8 py-5 border-b border-white/[0.06] bg-white/[0.01]">
              <h2 className="font-display font-bold text-xl text-white">Complete Pricing Table</h2>
              <p className="text-gray-500 text-sm mt-1">All services, deliverables and fixed prices in one view.</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/[0.05]">
                    <th className="text-left px-8 py-4 text-xs text-gray-500 font-semibold uppercase tracking-widest">
                      Service
                    </th>
                    <th className="text-left px-8 py-4 text-xs text-gray-500 font-semibold uppercase tracking-widest">
                      Deliverables
                    </th>
                    <th className="text-right px-8 py-4 text-xs text-gray-500 font-semibold uppercase tracking-widest">
                      Price
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PRICING_ROWS.map((row, i) => (
                    <tr
                      key={i}
                      className={`border-b border-white/[0.04] last:border-0 transition-colors ${
                        row.highlight
                          ? "bg-[#00E5FF]/02"
                          : "hover:bg-white/[0.015]"
                      }`}
                    >
                      {/* Service name */}
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          {row.highlight && (
                            <span className="w-1.5 h-1.5 bg-[#00E5FF] rounded-full shrink-0" />
                          )}
                          <span
                            className={`text-sm ${
                              row.highlight ? "text-white font-semibold" : "text-gray-300"
                            }`}
                          >
                            {row.service}
                          </span>
                          {row.highlight && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20 font-semibold">
                              BUNDLE
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Deliverables */}
                      <td className="px-8 py-5">
                        <div className="flex flex-wrap gap-1.5">
                          {row.deliverables.map((d) => (
                            <span
                              key={d}
                              className="text-xs text-gray-500 bg-white/[0.03] border border-white/[0.06] px-2 py-0.5 rounded"
                            >
                              {d}
                            </span>
                          ))}
                        </div>
                      </td>

                      {/* Price */}
                      <td className="px-8 py-5 text-right">
                        <span
                          className={`font-display font-bold text-base ${
                            row.highlight ? "text-[#00E5FF]" : "text-white"
                          }`}
                        >
                          {row.price}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Table footer note */}
            <div className="px-8 py-5 border-t border-white/[0.05] bg-white/[0.01] flex flex-wrap items-center gap-6 text-xs text-gray-500">
              <span>💡 All prices are fixed — no hidden costs after project start.</span>
              <span>🤝 Custom pricing available for long-term retainer contracts.</span>
              <span>🇮🇳 GST applicable as per Indian tax regulations.</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ Section ── */}
      <section className="py-24 px-6 border-t border-white/[0.05]">
        <div className="max-w-3xl mx-auto">
          <SectionHeader
            tag="FAQ"
            title="Common Questions About Pricing"
            align="left"
          />

          <div className="flex flex-col gap-4">
            {FAQS.map((faq, i) => (
              <details
                key={i}
                className="group glass-card rounded-2xl border border-white/[0.07] overflow-hidden"
              >
                <summary className="flex items-center justify-between px-7 py-5 cursor-pointer list-none select-none">
                  <span className="text-white font-medium text-sm pr-4">{faq.question}</span>
                  <span className="text-[#00E5FF] text-lg shrink-0 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="px-7 pb-6 border-t border-white/[0.05]">
                  <p className="text-gray-400 text-sm leading-[1.8] pt-4">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="pb-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display font-bold text-3xl text-white mb-4">
            Ready to get started?
          </h2>
          <p className="text-gray-400 mb-8 text-sm leading-relaxed">
            Tell us your requirements and we'll send you a project proposal with a detailed scope,
            timeline and confirmed price — usually within 24 hours.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#00E5FF] text-[#060810] font-bold rounded-xl hover:bg-[#00C8E0] transition-all shadow-xl shadow-[#00E5FF]/15"
            >
              Request a Proposal
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/10 text-gray-300 rounded-xl hover:border-white/20 hover:text-white transition-all"
            >
              See Case Studies →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
