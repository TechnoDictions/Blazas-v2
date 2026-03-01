"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, LayoutTemplate, Newspaper, Code2, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

const tools = [
  {
    title: "Articles Hub",
    description: "Read high-quality insights and news published natively on our platform.",
    href: "/articles",
    icon: Newspaper,
    internal: true,
    color: "var(--primary)",
  },
  {
    title: "Merit Calculator",
    description: "Determine your university admission merits instantly.",
    href: "/merit-calculator",
    icon: LayoutTemplate,
    internal: true,
    color: "hsl(280, 100%, 60%)",
  },
  {
    title: "CGPA Calculator",
    description: "Accurately calculate your university GPA and manage your semesters.",
    href: "/cgpa-calculator",
    icon: Sparkles,
    internal: true,
    color: "hsl(210, 100%, 50%)",
  },
  {
    title: "Aggregate Predictor",
    description: "AI-powered tool predicting aggregate scores based on historical data.",
    href: "/aggregate-predictor",
    icon: Code2,
    internal: true,
    color: "hsl(150, 80%, 40%)",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 10,
    },
  },
};

export default function Home() {
  const [topArticles, setTopArticles] = useState<any[]>([]);
  const [sliderStatus, setSliderStatus] = useState<'loading' | 'error' | 'loaded'>('loading');
  const [sliderError, setSliderError] = useState<string>('');
  const supabase = createClient();

  useEffect(() => {
    async function fetchTop() {
      try {
        const { data, error } = await supabase
          .from("articles")
          .select("title, slug, featured_image, category, views")
          .eq("is_published", true)
          .order("views", { ascending: false })
          .limit(5);

        if (error) {
          console.error("Supabase error fetching slider articles:", error);
          setSliderError(error.message);
          setSliderStatus('error');
          return;
        }

        if (data) {
          setTopArticles(data);
          setSliderStatus('loaded');
        }
      } catch (err: any) {
        console.error("Unknown error fetching slider:", err);
        setSliderError(err.message || 'Unknown error');
        setSliderStatus('error');
      }
    }
    fetchTop();
  }, [supabase]);

  return (
    <div style={{ padding: "4rem 1.5rem", maxWidth: "1200px", margin: "0 auto" }}>
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{ textAlign: "center", marginBottom: "6rem", marginTop: "2rem" }}
      >
        <h1 className="heading-1" style={{ fontSize: "clamp(3rem, 8vw, 5rem)", lineHeight: 1.1, letterSpacing: "-0.04em", maxWidth: "800px", margin: "0 auto 1.5rem auto", fontWeight: 800 }}>
          High-Performance <br />
          <span style={{ background: "linear-gradient(135deg, var(--foreground) 0%, var(--muted-foreground) 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Brand Platform.
          </span>
        </h1>

        <p className="paragraph" style={{ maxWidth: "600px", margin: "0 auto", fontSize: "1.25rem", color: "var(--muted-foreground)" }}>
          Empowering your digital presence with high-performance tools, clean modern execution, and zero-latency infrastructure.
        </p>

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginTop: "2.5rem" }}>
          <Link href="/articles" className="btn btn-primary" style={{ padding: "0.875rem 2rem", fontSize: "1rem", borderRadius: "2rem" }}>
            Read Articles
          </Link>
          <Link href="/about" className="btn btn-secondary" style={{ padding: "0.875rem 2rem", fontSize: "1rem", borderRadius: "2rem" }}>
            Learn More
          </Link>
        </div>
      </motion.div>

      {/* Top Articles Slider */}
      <motion.div variants={itemVariants} className="bento-container" style={{ padding: 0, marginBottom: "4rem", display: "block", overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <h2 className="heading-2" style={{ fontSize: "1.75rem", margin: 0 }}>Top Content</h2>
          <Link href="/articles" style={{ color: "var(--primary)", fontSize: "0.875rem", fontWeight: 600, textDecoration: "none", display: "flex", alignItems: "center", gap: "0.25rem" }}>
            View All <ArrowRight size={16} />
          </Link>
        </div>

        {sliderStatus === 'loading' && (
          <div style={{ padding: "2rem", textAlign: "center", color: "var(--muted-foreground)" }}>
            Loading top articles...
          </div>
        )}

        {sliderStatus === 'error' && (
          <div style={{ padding: "2rem", textAlign: "center", color: "hsl(0, 80%, 60%)", backgroundColor: "color-mix(in srgb, hsl(0, 80%, 60%) 10%, transparent)", borderRadius: "var(--radius)" }}>
            <p style={{ margin: 0, fontWeight: 600 }}>Error loading articles</p>
            <p style={{ margin: "0.5rem 0 0 0", fontSize: "0.875rem", opacity: 0.8 }}>{sliderError}</p>
          </div>
        )}

        {sliderStatus === 'loaded' && topArticles.length === 0 && (
          <div style={{ padding: "2rem", textAlign: "center", color: "var(--muted-foreground)", backgroundColor: "var(--secondary)", borderRadius: "var(--radius)" }}>
            No published articles found. Create one in the Admin Panel!
          </div>
        )}

        {sliderStatus === 'loaded' && topArticles.length > 0 && (
          <div className="slider-container" style={{
            display: "flex",
            gap: "1.5rem",
            overflowX: "auto",
            paddingBottom: "1.5rem",
            scrollSnapType: "x mandatory",
            WebkitOverflowScrolling: "touch",
            padding: "0.5rem"
          }}>
            <style>{`
                  .slider-container::-webkit-scrollbar { height: 8px; }
                  .slider-container::-webkit-scrollbar-track { background: transparent; }
                  .slider-container::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }
                  .slider-container::-webkit-scrollbar-thumb:hover { background: var(--muted-foreground); }
                `}</style>
            {topArticles.map(article => (
              <Link key={article.slug} href={`/article/${article.slug}`} style={{ flex: "0 0 320px", scrollSnapAlign: "start", textDecoration: "none", color: "inherit" }}>
                <div className="bento-item" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%', transition: 'transform 0.2s, box-shadow 0.2s' }}>
                  <div style={{ width: '100%', height: '180px', backgroundImage: `url(${article.featured_image})`, backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' }}>
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)" }} />
                    {article.category && (
                      <span style={{ position: 'absolute', bottom: '1rem', left: '1.5rem', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#296af5ff', backgroundColor: 'var(--primary)', padding: '0.25rem 0.75rem', borderRadius: '1rem' }}>
                        {article.category}
                      </span>
                    )}
                    <span style={{ position: 'absolute', top: '1rem', right: '1.5rem', fontSize: '0.75rem', fontWeight: 600, color: '#fff', backgroundColor: 'rgba(0,0,0,0.6)', padding: '0.25rem 0.5rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem', backdropFilter: 'blur(4px)' }}>
                      {article.views || 0} views
                    </span>
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <h3 className="heading-3" style={{ fontSize: '1.25rem', margin: '0 0 0.5rem 0', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{article.title}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </motion.div>

      {/* Tools Bento Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bento-container"
        style={{ padding: 0 }}
      >
        {tools.map((tool, index) => {
          const Icon = tool.icon;
          return (
            <motion.div key={index} variants={itemVariants}>
              <Link
                href={tool.href}
                target={tool.internal ? undefined : "_blank"}
                rel={tool.internal ? undefined : "noopener noreferrer"}
                className="bento-item"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                  textDecoration: "none",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "16px",
                    backgroundColor: `color-mix(in srgb, ${tool.color} 15%, transparent)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1.5rem",
                    color: tool.color,
                  }}
                >
                  <Icon size={24} />
                </div>
                <h2 className="heading-3">{tool.title}</h2>
                <p className="paragraph" style={{ flexGrow: 1 }}>{tool.description}</p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    color: tool.internal ? "var(--foreground)" : "var(--muted-foreground)",
                    marginTop: "1rem",
                    fontWeight: 500,
                  }}
                >
                  {tool.internal ? "Launch App" : "External Link"}
                  <ArrowRight size={16} />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
