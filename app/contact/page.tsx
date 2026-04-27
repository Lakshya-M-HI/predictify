"use client";

import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";

interface FormData {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

const SERVICE_OPTIONS = [
  "Python Data Analysis",
  "SQL Analysis",
  "Power BI Dashboard",
  "End-to-End Project",
  "Not sure yet — need guidance",
];

const BUDGET_OPTIONS = [
  "Under ₹30,000",
  "₹30,000 – ₹75,000",
  "₹75,000 – ₹1,50,000",
  "₹1,50,000+",
  "Let's discuss",
];

export default function ContactPage() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Simulate async submission
    await new Promise((res) => setTimeout(res, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      {/* ── Page Hero ── */}
      <section className="relative pt-36 pb-16 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grid bg-[length:80px_80px] pointer-events-none opacity-40" />
        <div className="absolute top-24 right-1/4 w-64 h-64 bg-[#00E5FF]/05 rounded-full blur-[90px] pointer-events-none" />
        <div className="max-w-5xl mx-auto relative text-center">
          <span className="inline-block text-[#00E5FF] text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            Contact Us
          </span>
          <h1 className="font-display font-bold text-5xl md:text-6xl text-white leading-tight tracking-tight mb-5">
            Let's Talk About<br />
            <span className="gradient-text">Your Data</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed">
            Tell us your challenge. We'll review it and reply within 24 hours with our assessment
            — and whether we think we can help.
          </p>
        </div>
      </section>

      {/* ── Main Content ── */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* ── Contact Form — 3 cols ── */}
            <div className="lg:col-span-3">
              {submitted ? (
                /* Success State */
                <div className="glass-card rounded-3xl border border-[#00FF94]/25 bg-[#00FF94]/03 p-12 text-center h-full flex flex-col items-center justify-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-[#00FF94]/15 border border-[#00FF94]/25 flex items-center justify-center text-3xl">
                    ✅
                  </div>
                  <h2 className="font-display font-bold text-2xl text-white">
                    Message Received!
                  </h2>
                  <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                    Thank you for reaching out. We'll review your project details and get back to
                    you within 24 hours with our initial assessment.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: "", email: "", company: "", service: "", budget: "", message: "",
                      });
                    }}
                    className="mt-4 text-sm text-[#00E5FF] hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                /* Form */
                <div className="glass-card rounded-3xl border border-white/[0.07] p-8 md:p-10">
                  <h2 className="font-display font-bold text-xl text-white mb-1">
                    Tell Us About Your Project
                  </h2>
                  <p className="text-gray-500 text-sm mb-8">
                    Fill in the form and we'll respond within 24 hours.
                  </p>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                    {/* Name + Email */}
                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Rahul Sharma"
                          className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-600 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="rahul@company.in"
                          className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-600 transition-colors"
                        />
                      </div>
                    </div>

                    {/* Company */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                        Company / Business Name
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Optional"
                        className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-600 transition-colors"
                      />
                    </div>

                    {/* Service + Budget */}
                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                          Service Interested In
                        </label>
                        <select
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                          className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-gray-400 transition-colors appearance-none"
                        >
                          <option value="">Select a service…</option>
                          {SERVICE_OPTIONS.map((s) => (
                            <option key={s} value={s} className="bg-[#0A0D1A]">
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                          Budget Range
                        </label>
                        <select
                          name="budget"
                          value={form.budget}
                          onChange={handleChange}
                          className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-gray-400 transition-colors appearance-none"
                        >
                          <option value="">Select budget…</option>
                          {BUDGET_OPTIONS.map((b) => (
                            <option key={b} value={b} className="bg-[#0A0D1A]">
                              {b}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                        Describe Your Data Challenge *
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us about your data — what you have, what problem you're trying to solve, and any context that would help us understand your needs…"
                        className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-600 transition-colors resize-none"
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 bg-[#00E5FF] text-[#060810] font-bold text-sm rounded-xl hover:bg-[#00C8E0] disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-xl shadow-[#00E5FF]/15 flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <>
                          <span className="w-4 h-4 border-2 border-[#060810]/30 border-t-[#060810] rounded-full animate-spin" />
                          Sending…
                        </>
                      ) : (
                        "Send Message →"
                      )}
                    </button>

                    <p className="text-center text-gray-600 text-xs">
                      We respond within 24 hours · No spam · No commitment required
                    </p>
                  </form>
                </div>
              )}
            </div>

            {/* ── Contact Info Sidebar — 2 cols ── */}
            <div className="lg:col-span-2 flex flex-col gap-5">
              {/* Contact Details */}
              <div className="glass-card rounded-2xl border border-white/[0.07] p-7">
                <h3 className="font-display font-bold text-base text-white mb-6">
                  Contact Details
                </h3>
                <div className="flex flex-col gap-5">
                  {[
                    { icon: "✉️", label: "Email", value: "hello@Predictify.in", link: "mailto:hello@Predictify.in" },
                    { icon: "📞", label: "Phone", value: "+91 98765 43210", link: "tel:+919876543210" },
                    { icon: "📍", label: "Location", value: "India (Remote-first)" },
                    { icon: "⏱️", label: "Response Time", value: "Within 24 business hours" },
                    { icon: "💬", label: "Free Call", value: "30-minute no-commitment consult" },
                  ].map(({ icon, label, value, link }) => (
                    <div key={label} className="flex items-start gap-3">
                      <span className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-base shrink-0">
                        {icon}
                      </span>
                      <div>
                        <p className="text-gray-600 text-xs mb-0.5">{label}</p>
                        {link ? (
                          <a
                            href={link}
                            className="text-gray-300 text-sm hover:text-[#00E5FF] transition-colors"
                          >
                            {value}
                          </a>
                        ) : (
                          <p className="text-gray-300 text-sm">{value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Free Consultation Highlight */}
              <div className="rounded-2xl p-7 border border-[#00E5FF]/20 bg-[#00E5FF]/05">
                <span className="text-2xl block mb-3">🎯</span>
                <h3 className="font-display font-bold text-base text-white mb-2">
                  Not Sure What You Need?
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-5">
                  Book a free 30-minute call. You describe your data and business challenge —
                  we'll tell you exactly what we'd do and what it would cost. Zero obligation.
                </p>
                <a
                  href="mailto:hello@Predictify.in?subject=Free Consultation Request"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#00E5FF] hover:gap-3 transition-all"
                >
                  Book Free Call →
                </a>
              </div>

              {/* Social Links */}
              <div className="glass-card rounded-2xl border border-white/[0.07] p-7">
                <h3 className="font-display font-bold text-sm text-white mb-5">Follow Us</h3>
                <div className="flex flex-col gap-3">
                  {[
                    { icon: "in", name: "LinkedIn", desc: "Company updates & case studies" },
                    { icon: "𝕏", name: "Twitter / X", desc: "Quick data tips & insights" },
                    { icon: "gh", name: "GitHub", desc: "Open-source scripts & snippets" },
                  ].map((s) => (
                    <a
                      key={s.name}
                      href="#"
                      className="flex items-center gap-3 group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-xs text-gray-500 group-hover:text-[#00E5FF] group-hover:border-[#00E5FF]/30 transition-all">
                        {s.icon}
                      </div>
                      <div>
                        <p className="text-sm text-gray-300 group-hover:text-white transition-colors">
                          {s.name}
                        </p>
                        <p className="text-[10px] text-gray-600">{s.desc}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
