import Link from "next/link";
import { BLOG_POSTS } from "@/data";
import type { Metadata } from "next";
import type { BlogPost } from "@/types";

export const metadata: Metadata = {
  title: "Blog & Insights – Predictify Analytics",
  description:
    "Data analysis tips, SQL optimization, Power BI design guides, and business analytics use cases.",
};

const CATEGORIES = ["All", "Python", "SQL", "Power BI", "Strategy"];

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group glass-card rounded-2xl border border-white/[0.07] overflow-hidden hover:border-white/[0.14] hover:translate-y-[-4px] transition-all duration-300 flex flex-col"
    >
      {/* Category accent bar */}
      <div
        className="h-0.5"
        style={{ background: `linear-gradient(90deg, ${post.accentColor}, transparent)` }}
      />

      <div className="p-7 flex flex-col flex-1">
        {/* Category + Date */}
        <div className="flex items-center justify-between mb-5">
          <span
            className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full"
            style={{
              background: post.accentColor + "12",
              color: post.accentColor,
              border: `1px solid ${post.accentColor}25`,
            }}
          >
            {post.category}
          </span>
          <span className="text-gray-600 text-xs">{post.date}</span>
        </div>

        {/* Title */}
        <h2 className="font-display font-bold text-lg text-white leading-snug mb-3 group-hover:text-[#00E5FF] transition-colors">
          {post.title}
        </h2>

        {/* Excerpt */}
        <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-5">{post.excerpt}</p>

        {/* Footer */}
        <div className="flex items-center justify-between mt-auto pt-5 border-t border-white/[0.05]">
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] text-gray-600 border border-white/[0.06] px-2 py-0.5 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="text-gray-600 text-xs flex items-center gap-1 group-hover:text-[#00E5FF] transition-colors">
            {post.readTime}
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function BlogPage() {
  return (
    <>
      {/* ── Page Hero ── */}
      <section className="relative pt-36 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grid bg-[length:80px_80px] pointer-events-none opacity-40" />
        <div className="max-w-5xl mx-auto relative text-center">
          <span className="inline-block text-[#00E5FF] text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            Blog & Insights
          </span>
          <h1 className="font-display font-bold text-5xl md:text-6xl text-white leading-tight tracking-tight mb-5">
            Data Insights &{" "}
            <span className="gradient-text">Practical Guides</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed">
            Actionable articles on data cleaning, SQL optimization, Power BI design and how analytics
            drives real business results.
          </p>
        </div>
      </section>

      {/* ── Filter Tabs (static — add client-side state for interactivity) ── */}
      <section className="pb-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2 mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  cat === "All"
                    ? "bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/25"
                    : "border border-white/[0.07] text-gray-500 hover:text-gray-200 hover:border-white/15"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* ── Blog Grid ── */}
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 mb-16">
            {BLOG_POSTS.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>

          {/* ── Featured Topics ── */}
          <div className="glass-card rounded-3xl border border-white/[0.07] p-8 md:p-10">
            <h2 className="font-display font-bold text-xl text-white mb-2">
              Topics We Write About
            </h2>
            <p className="text-gray-500 text-sm mb-7">
              Our content is aimed at business owners, operations managers, and analysts who want
              to get more out of their data — with practical, jargon-free guidance.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: "🐍", title: "Python & Pandas", desc: "Data cleaning, EDA, automation scripts, real-world patterns." },
                { icon: "🗄️", title: "SQL Mastery", desc: "Query optimization, joins, indexing, reporting views." },
                { icon: "📊", title: "Power BI Design", desc: "Dashboard layout, DAX, storytelling, best practices." },
                { icon: "💡", title: "Business Analytics", desc: "Use cases, ROI, how to think about data problems." },
              ].map((topic) => (
                <div
                  key={topic.title}
                  className="bg-white/[0.02] rounded-xl p-5 border border-white/[0.05] hover:border-white/10 transition-all"
                >
                  <span className="text-xl block mb-3">{topic.icon}</span>
                  <h3 className="font-semibold text-sm text-white mb-2">{topic.title}</h3>
                  <p className="text-gray-600 text-xs leading-relaxed">{topic.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Newsletter CTA ── */}
      <section className="py-20 px-6 border-t border-white/[0.05]">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-2xl block mb-4">📬</span>
          <h2 className="font-display font-bold text-3xl text-white mb-3">
            Get Data Insights in Your Inbox
          </h2>
          <p className="text-gray-400 text-sm mb-8 leading-relaxed">
            One practical data analytics article every two weeks. No fluff, no spam — just
            actionable techniques you can apply immediately.
          </p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-600 focus:border-[#00E5FF]/40 outline-none transition-colors"
            />
            <button className="px-5 py-3 bg-[#00E5FF] text-[#060810] font-bold text-sm rounded-xl hover:bg-[#00C8E0] transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
          <p className="text-gray-700 text-xs mt-3">No spam. Unsubscribe anytime.</p>
        </div>
      </section>
    </>
  );
}
