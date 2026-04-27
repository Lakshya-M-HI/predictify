import type {
  ServiceItem,
  PricingRow,
  CaseStudy,
  BlogPost,
  Stat,
  Testimonial,
  Tool,
  FAQ,
  NavLink,
} from "@/types";

// ─── Navigation ───────────────────────────────────────────────────────────────

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// ─── Services ─────────────────────────────────────────────────────────────────

export const SERVICES: ServiceItem[] = [
  {
    id: "python",
    icon: "🐍",
    title: "Python Data Analysis",
    price: "₹1,00,000",
    shortDesc: "Cleaning, EDA, automation & insight-driven reports using Pandas, NumPy & Matplotlib.",
    fullDesc:
      "Our Python Data Analysis service takes your raw, messy data and transforms it into clear, actionable insights. From initial data cleaning and preprocessing to advanced statistical analysis and automated reporting pipelines — we handle the entire analytical workflow.",
    tags: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-learn"],
    accentColor: "#00E5FF",
    subServices: [
      { name: "Data Cleaning & Processing", price: "₹40,000" },
      { name: "Exploratory Data Analysis (EDA)", price: "₹30,000" },
      { name: "Advanced Analysis & Automation", price: "₹30,000" },
    ],
    includes: [
      "Data preprocessing & cleaning",
      "Outlier detection & handling",
      "Statistical analysis & hypothesis testing",
      "Visual EDA with Matplotlib / Seaborn",
      "Automation scripts for recurring reports",
      "Insight-driven final report (PDF)",
    ],
  },
  {
    id: "sql",
    icon: "🗄️",
    title: "SQL Analysis",
    price: "₹50,000",
    shortDesc: "Optimized queries, joins, reporting views & business metrics from your databases.",
    fullDesc:
      "We connect to your existing databases (MySQL, PostgreSQL) and build optimized SQL queries that surface the business metrics you actually care about — customer lifetime value, churn, cohort performance, and more.",
    tags: ["MySQL", "PostgreSQL", "Views", "Stored Procs", "Indexing"],
    accentColor: "#FF6B35",
    subServices: [
      { name: "Database Connection & Queries", price: "₹25,000" },
      { name: "Complex Joins & Reports", price: "₹25,000" },
    ],
    includes: [
      "Schema review & optimization",
      "Optimized SQL queries with indexing",
      "Complex multi-table joins",
      "Reporting views for BI tools",
      "Business metrics extraction (CLV, churn)",
      "Query performance documentation",
    ],
  },
  {
    id: "powerbi",
    icon: "📊",
    title: "Power BI Dashboards",
    price: "From ₹30,000",
    shortDesc: "KPI dashboards, interactive filters & business storytelling visuals.",
    fullDesc:
      "We design and build Power BI dashboards that give leadership real-time visibility into business performance. From simple KPI trackers to advanced multi-page business intelligence suites with drill-through, bookmarks, and live data connections.",
    tags: ["DAX", "Power Query", "KPIs", "Drill-through", "Live Data"],
    accentColor: "#A259FF",
    subServices: [
      { name: "Basic Dashboard", price: "₹30,000" },
      { name: "Interactive Dashboard", price: "₹40,000" },
      { name: "Advanced Business Dashboard", price: "₹50,000" },
    ],
    includes: [
      "Data source connection & modeling",
      "DAX measures & calculated columns",
      "KPI cards, charts & tables",
      "Interactive slicers & filters",
      "Drill-through & drill-down",
      "Business storytelling layout",
    ],
  },
  {
    id: "endtoend",
    icon: "🚀",
    title: "End-to-End Project",
    price: "₹1,70,000",
    shortDesc: "Full pipeline — raw data to executive dashboards. Python + SQL + Power BI.",
    fullDesc:
      "Our flagship service covers the entire data analytics lifecycle. We collect, clean, model, and visualize your data — then automate the pipeline so your team gets fresh insights without manual effort.",
    tags: ["Full Pipeline", "Automation", "All Tools", "Executive Reports"],
    accentColor: "#00FF94",
    subServices: [],
    includes: [
      "Data collection & ingestion setup",
      "Full Python cleaning & analysis",
      "SQL schema design & optimization",
      "Automated data pipeline",
      "Executive Power BI dashboard",
      "Documentation & team handoff",
      "30-day post-delivery support",
    ],
  },
];

// ─── Pricing ──────────────────────────────────────────────────────────────────

export const PRICING_ROWS: PricingRow[] = [
  {
    service: "Python – Data Cleaning & Processing",
    deliverables: ["Data preprocessing", "Missing value handling", "Outlier detection"],
    price: "₹40,000",
  },
  {
    service: "Python – Exploratory Data Analysis",
    deliverables: ["Statistical summary", "Visual EDA", "Correlation analysis"],
    price: "₹30,000",
  },
  {
    service: "Python – Advanced Analysis & Automation",
    deliverables: ["Automation scripts", "Scheduled reports", "Insight document"],
    price: "₹30,000",
  },
  {
    service: "Python Full Package",
    deliverables: ["All 3 Python services bundled", "Final report", "Scripts delivered"],
    price: "₹1,00,000",
    highlight: true,
  },
  {
    service: "SQL – Database & Queries",
    deliverables: ["Schema review", "Optimized queries", "Index tuning"],
    price: "₹25,000",
  },
  {
    service: "SQL – Complex Joins & Reports",
    deliverables: ["Multi-table joins", "Reporting views", "Business metrics"],
    price: "₹25,000",
  },
  {
    service: "SQL Full Package",
    deliverables: ["Both SQL services bundled", "Query documentation"],
    price: "₹50,000",
    highlight: true,
  },
  {
    service: "Power BI – Basic Dashboard",
    deliverables: ["Static KPI cards", "Bar & line charts", "1 data source"],
    price: "₹30,000",
  },
  {
    service: "Power BI – Interactive Dashboard",
    deliverables: ["Slicers & filters", "Drill-through", "2 data sources"],
    price: "₹40,000",
  },
  {
    service: "Power BI – Advanced Dashboard",
    deliverables: ["Full business suite", "Live data", "Multiple pages"],
    price: "₹50,000",
  },
  {
    service: "End-to-End Project (All Services)",
    deliverables: ["Python + SQL + Power BI", "Automated pipeline", "30-day support"],
    price: "₹1,70,000",
    highlight: true,
  },
];

// ─── Case Studies ─────────────────────────────────────────────────────────────

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "retail-python",
    tag: "Python",
    accentColor: "#00E5FF",
    title: "Retail Chain Sales Analysis",
    industry: "Retail",
    tools: ["Python", "Pandas", "Matplotlib", "Excel"],
    problem:
      "A retail chain had 500K+ unclean sales records spread across departments, with no way to identify top-performing products or seasonal trends. Reports took a full week to produce manually.",
    approach:
      "We built an automated Python pipeline that ingested raw CSV exports, cleaned and deduplicated records, ran statistical EDA, and generated weekly insight reports automatically via a scheduled script.",
    outcome:
      "The top 20% of products were identified as driving 80% of revenue. Manual reporting time dropped by 32%. The team now runs reports in minutes, not days.",
    metrics: [
      { value: "32%", label: "Reduction in reporting time" },
      { value: "500K+", label: "Records processed" },
      { value: "20%", label: "Products → 80% revenue" },
    ],
  },
  {
    id: "ecommerce-sql",
    tag: "SQL",
    accentColor: "#FF6B35",
    title: "E-Commerce CLV Tracking",
    industry: "E-Commerce",
    tools: ["PostgreSQL", "MySQL", "Power BI"],
    problem:
      "An e-commerce company couldn't track customer lifetime value (CLV) or identify churn risk because their data lived across 3 disconnected databases with no unified reporting layer.",
    approach:
      "We unified the schema with a star schema model, wrote complex multi-table joins to calculate CLV and purchase frequency, then built reporting views consumable directly by the marketing team.",
    outcome:
      "Marketing spend was reallocated toward high-CLV segments, resulting in an 18% increase in ROI within 60 days. Churn prediction models became possible for the first time.",
    metrics: [
      { value: "18%", label: "ROI increase in 60 days" },
      { value: "3", label: "Databases unified" },
      { value: "60 days", label: "Time to measurable results" },
    ],
  },
  {
    id: "manufacturing-powerbi",
    tag: "Power BI",
    accentColor: "#A259FF",
    title: "Manufacturing Plant KPI Dashboard",
    industry: "Manufacturing",
    tools: ["Power BI", "DAX", "SQL Server", "Excel"],
    problem:
      "Manufacturing firm leadership had zero real-time visibility into plant KPIs. They relied on a monthly Excel report — by the time issues were identified, they had already cost significant production time.",
    approach:
      "We connected Power BI directly to the plant's SQL Server, designed a live dashboard with drill-down by shift, production line, and product SKU, with automated alerts for KPIs falling below threshold.",
    outcome:
      "Production bottlenecks were identified in real time. A recurring 3-hour downtime issue was spotted and resolved within the first week. 15% efficiency improvement within one quarter.",
    metrics: [
      { value: "15%", label: "Efficiency improvement" },
      { value: "Real-time", label: "KPI visibility" },
      { value: "1 week", label: "To first major insight" },
    ],
  },
];

// ─── Blog Posts ───────────────────────────────────────────────────────────────

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    slug: "data-cleaning-best-practices",
    title: "Data Cleaning Best Practices for Business Analysts",
    excerpt:
      "Garbage in, garbage out. Learn the systematic approach to cleaning messy business data before analysis — including handling nulls, deduplication, and outlier strategies.",
    category: "Python",
    accentColor: "#00E5FF",
    readTime: "8 min read",
    date: "Dec 12, 2024",
    tags: ["Python", "Pandas", "Data Quality"],
  },
  {
    id: "2",
    slug: "sql-optimization-tips",
    title: "10 SQL Query Optimization Tips That Actually Matter",
    excerpt:
      "Slow queries kill dashboards and frustrate users. These 10 optimization techniques — from proper indexing to avoiding SELECT * — will dramatically speed up your SQL.",
    category: "SQL",
    accentColor: "#FF6B35",
    readTime: "6 min read",
    date: "Nov 28, 2024",
    tags: ["SQL", "Performance", "MySQL"],
  },
  {
    id: "3",
    slug: "power-bi-dashboard-design",
    title: "Power BI Dashboard Design: What Makes Executives Actually Use Them",
    excerpt:
      "Most dashboards are ignored. This guide covers the design principles — layout, hierarchy, color coding, and storytelling — that make leaders open your dashboard every morning.",
    category: "Power BI",
    accentColor: "#A259FF",
    readTime: "10 min read",
    date: "Nov 15, 2024",
    tags: ["Power BI", "Design", "UX"],
  },
  {
    id: "4",
    slug: "business-analytics-use-cases",
    title: "5 Business Analytics Use Cases That Deliver Immediate ROI",
    excerpt:
      "Not all analytics projects are equal. These 5 use cases — churn prediction, inventory optimization, campaign attribution, pricing analysis, and CLV — deliver fast, measurable returns.",
    category: "Strategy",
    accentColor: "#00FF94",
    readTime: "7 min read",
    date: "Oct 30, 2024",
    tags: ["Strategy", "ROI", "Business"],
  },
];

// ─── Stats ────────────────────────────────────────────────────────────────────

export const HERO_STATS: Stat[] = [
  { value: "50+", label: "Projects Delivered" },
  { value: "₹25K", label: "Starting Price" },
  { value: "3+", label: "Years Experience" },
  { value: "100%", label: "Client Satisfaction" },
];

export const ABOUT_STATS: Stat[] = [
  { value: "3+", label: "Years Experience", icon: "📅" },
  { value: "50+", label: "Projects Done", icon: "🚀" },
  { value: "10+", label: "Industries Served", icon: "🏭" },
  { value: "100%", label: "On-Time Delivery", icon: "✅" },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Rahul Sharma",
    role: "Head of Operations",
    company: "RetailCo India",
    quote:
      "DataLens transformed how we make decisions. What used to take us a week of manual Excel work now happens automatically every Monday morning. The Python automation alone was worth every rupee.",
    avatar: "RS",
  },
  {
    name: "Priya Mehta",
    role: "Marketing Director",
    company: "Shopify Store (₹2Cr/month)",
    quote:
      "The SQL analysis revealed that our top 15% of customers were generating 70% of revenue — something we had no idea about. We restructured our entire retention budget and saw ROI jump in 60 days.",
    avatar: "PM",
  },
  {
    name: "Arun Verma",
    role: "Plant Manager",
    company: "Manufacturing SME",
    quote:
      "The Power BI dashboard they built is the first thing I check every morning. Real-time KPIs, drill-down by shift and line — it's like finally having a control room for our factory.",
    avatar: "AV",
  },
];

// ─── Tools ────────────────────────────────────────────────────────────────────

export const TOOLS: Tool[] = [
  { name: "Python", category: "Language", description: "Core analysis language", icon: "🐍" },
  { name: "Pandas", category: "Python", description: "Data manipulation & cleaning", icon: "🐼" },
  { name: "NumPy", category: "Python", description: "Numerical computing", icon: "🔢" },
  { name: "Matplotlib", category: "Python", description: "Data visualization", icon: "📉" },
  { name: "Seaborn", category: "Python", description: "Statistical charts", icon: "🎨" },
  { name: "MySQL", category: "Database", description: "Relational database", icon: "🗄️" },
  { name: "PostgreSQL", category: "Database", description: "Advanced SQL database", icon: "🐘" },
  { name: "Power BI", category: "BI Tool", description: "Business dashboards", icon: "📊" },
  { name: "Excel", category: "Spreadsheet", description: "Data & quick analysis", icon: "📋" },
  { name: "DAX", category: "Power BI", description: "Power BI formulas", icon: "➗" },
  { name: "Power Query", category: "Power BI", description: "Data transformation", icon: "🔄" },
  { name: "Jupyter", category: "Environment", description: "Notebook environment", icon: "📓" },
];

// ─── FAQs ─────────────────────────────────────────────────────────────────────

export const FAQS: FAQ[] = [
  {
    question: "How long does a typical project take?",
    answer:
      "A Python or SQL analysis project typically takes 1–2 weeks. A Power BI dashboard takes 3–7 days. An End-to-End project usually runs 3–4 weeks including testing and handoff.",
  },
  {
    question: "Do I need to share access to my actual database?",
    answer:
      "We work with whatever format you're comfortable with — CSV/Excel exports, read-only DB access, or cloud storage. We sign NDAs before any data sharing and follow strict data handling practices.",
  },
  {
    question: "What if I don't know exactly what analysis I need?",
    answer:
      "That's perfectly fine — and honestly very common. Book a free consultation and we'll assess your data, business goals, and recommend the right service. No commitment required.",
  },
  {
    question: "Can you work with small businesses or just enterprises?",
    answer:
      "We work with businesses of all sizes. Our starting price of ₹25,000 is designed to be accessible to SMEs and startups. Most of our clients are small-to-mid-size businesses.",
  },
  {
    question: "Do you offer ongoing maintenance or monthly retainers?",
    answer:
      "Yes! After project delivery, we offer monthly retainer packages for dashboard maintenance, data refreshes, and new analysis requests. Ask us about retainer pricing during your consultation.",
  },
];
