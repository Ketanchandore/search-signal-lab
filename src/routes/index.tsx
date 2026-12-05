import { createFileRoute, Link } from "@tanstack/react-router";
import { PageContainer } from "@/components/Layout";
import { Hero3D } from "@/components/Hero3D";
import { ArrowRight, Search, Code2, FileText, BarChart3, Database, FileCode } from "lucide-react";
import { motion } from "framer-motion";
import { HowItWorks, FeatureShowcase, ComparisonTable, FeaturedGuides, FAQSection, FinalCTA } from "@/components/HomeSections";

const HOME_TITLE = "SEOAcademys — SEO and AI Search Guides & Tools";
const HOME_DESC = "Source-linked guides and practical page tools for Google Search, AI Overviews, technical SEO, structured data, and analytics.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: HOME_TITLE },
      { name: "description", content: HOME_DESC },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "keywords", content: "free SEO tools, AI citation audit, GEO, generative engine optimization, ChatGPT SEO, AI Overviews, Perplexity SEO, schema generator, llms.txt, rank tracker" },
      { property: "og:title", content: HOME_TITLE },
      { property: "og:description", content: HOME_DESC },
      { property: "og:url", content: "https://seoacademys.lovable.app/" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "SEOAcademys" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: HOME_TITLE },
      { name: "twitter:description", content: HOME_DESC },

    ],
    links: [{ rel: "canonical", href: "https://seoacademys.lovable.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "SEOAcademys",
          url: "https://seoacademys.lovable.app",
          description: HOME_DESC,
          knowsAbout: ["SEO", "Generative Engine Optimization", "AI Search Optimization", "Schema Markup", "llms.txt", "Rank Tracking", "Technical SEO"],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "SEOAcademys",
          url: "https://seoacademys.lovable.app",
          potentialAction: {
            "@type": "SearchAction",
            target: "https://seoacademys.lovable.app/tools?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }),
      },
    ],
  }),
  component: Home,
});

const tools = [
  { to: "/tools/rank-tracker", icon: Search, name: "On-page keyword checker", desc: "Review keyword use on a page; this is not a Google position tracker.", color: "oklch(0.72 0.17 162)" },
  { to: "/tools/schema-generator", icon: Code2, name: "Schema generator", desc: "Create structured-data snippets for review and implementation.", color: "oklch(0.7 0.2 240)" },
  { to: "/tools/sitemap-checker", icon: FileText, name: "Sitemap checker", desc: "Inspect a sitemap's structure and listed URLs.", color: "oklch(0.65 0.2 300)" },
  { to: "/tools/meta-tag-checker", icon: BarChart3, name: "Meta tag checker", desc: "Review title, description, canonical, and social metadata on a page.", color: "oklch(0.78 0.17 70)" },
];

function Home() {
  return (
    <>
      <PageContainer>
        {/* HERO */}
        <section className="grid grid-cols-1 sm:grid-cols-[1.15fr_0.85fr] lg:grid-cols-[1.05fr_0.95fr] gap-5 lg:gap-8 items-center pt-5 sm:pt-12 pb-8 sm:pb-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="min-w-0"
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-primary/30 bg-primary/5 text-[11px] sm:text-xs text-primary mb-4 sm:mb-5 font-mono max-w-full">
              <span className="size-1.5 rounded-full bg-primary shrink-0" />
              <span className="truncate">SEO GUIDES · GEO EXPLAINED · PAGE TOOLS</span>
            </div>
            <h1 className="font-display text-[2rem] leading-[1.12] sm:text-5xl lg:text-6xl font-bold tracking-tight">
              SEO &amp; AI Search,{" "}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-br from-primary via-primary to-emerald-300 bg-clip-text text-transparent">
                  made clearer.
                </span>
                <motion.span
                  className="absolute -bottom-1 left-0 right-0 h-2 bg-primary/30 -z-0"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  style={{ transformOrigin: "left" }}
                />
              </span>
            </h1>
            <p className="mt-4 sm:mt-5 max-w-xl text-muted-foreground text-[15px] sm:text-lg leading-relaxed">
              Explore practical, source-linked guides to Google Search, AI Overviews, crawlability, content, and structured data.
              Use page-level tools to inspect visible technical signals—not to predict rankings or claim AI citations.
            </p>
            <div className="mt-5 sm:mt-7 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
              <Link
                to="/tools/ai-citation-audit"
                className="group relative inline-flex items-center justify-center gap-2 px-5 py-3 text-sm sm:text-base sm:px-6 sm:py-3.5 rounded-lg bg-primary text-primary-foreground font-semibold overflow-hidden"
              >
                <span className="relative z-10">Explore free tools</span>
                <ArrowRight className="size-4 relative z-10 group-hover:translate-x-1 transition" />
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-emerald-300 to-primary"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </Link>
              <Link
                to="/learn"
                className="inline-flex items-center justify-center px-5 py-3 text-sm sm:text-base sm:px-6 sm:py-3.5 rounded-lg border border-border hover:border-primary hover:text-primary hover:bg-primary/5 transition font-medium"
              >
                Read the guides
              </Link>
            </div>

            <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
              <span>Primary sources</span><span aria-hidden="true">·</span>
              <span>Practical checklists</span><span aria-hidden="true">·</span>
              <span>No ranking guarantees</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="min-w-0 w-full flex items-center justify-center"
          >


            <Hero3D />
          </motion.div>
        </section>


        <FeaturedGuides />

        <section className="py-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center font-display text-3xl sm:text-4xl font-bold mb-3"
          >
            Start with what you can verify
          </motion.h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            Search visibility depends on many systems. Begin with accessible pages, useful information, and reliable measurement.
          </p>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { icon: Database, title: "Crawl and index access", body: "Check that important pages can be fetched, are internally linked, and do not have unintended indexing blocks.", num: "01" },
              { icon: FileText, title: "Helpful, verifiable content", body: "Answer the reader's question clearly, cite primary sources, and explain limits or exceptions where they matter.", num: "02" },
              { icon: FileCode, title: "Accurate technical signals", body: "Use canonical URLs, metadata, sitemaps, and structured data that match the page. None guarantees a ranking or citation.", num: "03" },
            ].map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-2xl border border-border bg-surface/50 p-7 overflow-hidden"
              >
                <div className="absolute top-4 right-4 font-display font-bold text-5xl text-primary/10 group-hover:text-primary/20 transition">{p.num}</div>
                <div className="size-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition">
                  <p.icon className="size-6 text-primary group-hover:text-primary-foreground transition" />
                </div>
                <h3 className="font-display font-bold text-xl">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.body}</p>
                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-primary to-transparent scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </motion.div>
            ))}
          </div>
        </section>

        <HowItWorks />


        {/* TOOLS */}
        <section className="py-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-primary font-mono mb-2">PAGE-LEVEL UTILITIES</div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold">Tools for specific checks</h2>
            </div>
            <Link to="/learn" className="text-sm text-primary hover:underline inline-flex items-center gap-1">
              Browse learning resources <ArrowRight className="size-3" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {tools.map((t, i) => (
              <motion.div
                key={t.to}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  to={t.to}
                  className="group relative block rounded-2xl border border-border bg-surface/50 p-6 hover:border-primary transition overflow-hidden h-full"
                >
                  <div className="absolute -top-20 -right-20 size-40 rounded-full opacity-0 group-hover:opacity-30 blur-3xl transition" style={{ background: t.color }} />
                  <div className="relative flex items-start gap-4">
                    <div className="size-12 rounded-xl border border-border bg-background flex items-center justify-center shrink-0 group-hover:scale-110 transition" style={{ boxShadow: `0 4px 20px color-mix(in oklab, ${t.color} 25%, transparent)` }}>
                      <t.icon className="size-5" style={{ color: t.color }} />
                    </div>
                    <div className="flex-1">
                      <div className="font-display font-bold text-lg">{t.name}</div>
                      <div className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{t.desc}</div>
                      <div className="mt-4 text-sm font-medium inline-flex items-center gap-1.5" style={{ color: t.color }}>
                        Launch tool <ArrowRight className="size-3.5 group-hover:translate-x-1 transition" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        <FeatureShowcase />
        <ComparisonTable />
        <FAQSection />
        <FinalCTA />
        <FAQSection />
        <FinalCTA />
      </PageContainer>
    </>
  );
}

