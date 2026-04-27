import Link from "next/link";
import { NAV_LINKS } from "@/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-[#060810]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* ── Main Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-1 mb-4">
              <span className="font-display text-xl font-bold text-[#00E5FF]">Data</span>
              <span className="font-display text-xl font-bold text-white">Lens</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Data. Insights. Growth.
              <br />
              Helping businesses make confident, data-driven decisions since 2021.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {["in", "𝕏", "gh"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-xs text-gray-400 hover:text-[#00E5FF] hover:border-[#00E5FF]/30 transition-all duration-200"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-5">
              Quick Links
            </p>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 hover:text-gray-200 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-5">
              Services
            </p>
            <ul className="flex flex-col gap-2.5">
              {[
                "Python Data Analysis",
                "SQL Analysis",
                "Power BI Dashboards",
                "End-to-End Projects",
                "Consulting",
              ].map((s) => (
                <li key={s}>
                  <Link
                    href="/services"
                    className="text-sm text-gray-500 hover:text-gray-200 transition-colors duration-200"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-5">
              Contact
            </p>
            <ul className="flex flex-col gap-3">
              {[
                { icon: "✉", text: "hello@datalens.in" },
                { icon: "📞", text: "+91 98765 43210" },
                { icon: "📍", text: "India (Remote-first)" },
                { icon: "⏱", text: "Response within 24hrs" },
              ].map(({ icon, text }) => (
                <li key={text} className="flex items-center gap-2.5">
                  <span className="text-sm w-5">{icon}</span>
                  <span className="text-sm text-gray-500">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Bottom Bar ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/[0.05]">
          <p className="text-xs text-gray-600">
            © {year} DataLens Analytics. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-xs text-gray-600 hover:text-gray-400 transition-colors duration-200"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
