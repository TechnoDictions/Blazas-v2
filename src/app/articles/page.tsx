import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const revalidate = 60; // Revalidate every minute

export default async function ArticlesPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
    const supabase = await createClient();
    const params = await searchParams;
    const activeCategory = typeof params.category === 'string' ? params.category : null;

    // Hardcoded Categories requested by user
    const specificCategories = ["Education", "AI", "Science", "Astrology", "Geology", "Rankings", "Universities"];

    // Fetch filtered articles
    let query = supabase
        .from("articles")
        .select("title, slug, seo_description, created_at, category, featured_image, read_time, author_name, views")
        .order("created_at", { ascending: false });

    if (activeCategory) {
        query = query.ilike("category", `%${activeCategory}%`);
    }

    const { data: articles } = await query;

    // Generate JSON-LD Schema for the ItemList
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "itemListElement": articles?.map((article, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "url": `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/article/${article.slug}`,
            "name": article.title,
            "description": article.seo_description || "",
            "image": article.featured_image
        })) || []
    };

    return (
        <div style={{ padding: "4rem 1.5rem", maxWidth: "1200px", margin: "0 auto", minHeight: "80vh" }}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            <header style={{ textAlign: "center", marginBottom: "4rem" }}>
                <h1 className="heading-1">Platform News & Insights</h1>
                <p className="paragraph" style={{ maxWidth: "600px", margin: "0 auto", fontSize: "1.125rem" }}>
                    Explore our latest thoughts, engineering deep-dives, and company news.
                </p>
            </header>

            {/* Category Filters */}
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", justifyContent: "center", marginBottom: "4rem" }}>
                <Link
                    href="/articles"
                    className={`btn ${!activeCategory ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ borderRadius: "2rem", padding: "0.5rem 1rem", fontSize: "0.875rem" }}
                >
                    All
                </Link>
                {specificCategories.map(cat => (
                    <Link
                        key={cat}
                        href={`/articles?category=${encodeURIComponent(cat)}`}
                        className={`btn ${activeCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
                        style={{ borderRadius: "2rem", padding: "0.5rem 1rem", fontSize: "0.875rem" }}
                    >
                        {cat}
                    </Link>
                ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "2rem" }}>
                {articles && articles.length > 0 ? (
                    articles.map((article) => (
                        <Link key={article.slug} href={`/article/${article.slug}`} style={{ textDecoration: "none", color: "inherit", display: "flex" }}>
                            <article className="bento-item" style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column", flex: 1, transition: "transform 0.2s ease, border-color 0.2s" }}>

                                {/* Featured Image Header */}
                                <div style={{
                                    width: "100%",
                                    height: "220px",
                                    backgroundColor: "var(--muted)",
                                    position: "relative",
                                    backgroundImage: `url(${article.featured_image})`,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center"
                                }}>
                                    {/* Overlay Gradient for readability */}
                                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)" }} />

                                    {article.category && (
                                        <span style={{
                                            position: "absolute",
                                            bottom: "1rem",
                                            left: "1.5rem",
                                            fontSize: "0.75rem",
                                            fontWeight: 700,
                                            textTransform: "uppercase",
                                            letterSpacing: "0.05em",
                                            color: "#296af5ff",
                                            backgroundColor: "var(--primary)",
                                            padding: "0.25rem 0.75rem",
                                            borderRadius: "1rem"
                                        }}>
                                            {article.category}
                                        </span>
                                    )}

                                    <span style={{
                                        position: 'absolute',
                                        top: '1rem',
                                        right: '1.5rem',
                                        fontSize: '0.75rem',
                                        fontWeight: 600,
                                        color: '#fff',
                                        backgroundColor: 'rgba(0,0,0,0.6)',
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '0.5rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.25rem',
                                        backdropFilter: 'blur(4px)'
                                    }}>
                                        {article.views || 0} views
                                    </span>
                                </div>

                                {/* Content Body */}
                                <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", flex: 1 }}>
                                    <h2 className="heading-3" style={{ margin: "0 0 0.75rem 0", fontSize: "1.25rem", lineHeight: 1.4 }}>
                                        {article.title}
                                    </h2>

                                    <p className="paragraph" style={{
                                        margin: "0 0 1.5rem 0",
                                        fontSize: "0.875rem",
                                        color: "var(--muted-foreground)",
                                        display: "-webkit-box",
                                        WebkitLineClamp: 3,
                                        WebkitBoxOrient: "vertical",
                                        overflow: "hidden",
                                        flex: 1
                                    }}>
                                        {article.seo_description || "Read more about this topic inside..."}
                                    </p>

                                    {/* Footer Meta */}
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--border)", paddingTop: "1rem", marginTop: "auto" }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                            <span style={{ fontSize: "0.75rem", fontWeight: 500 }}>{article.author_name}</span>
                                            <span style={{ color: "var(--muted-foreground)" }}>•</span>
                                            <span style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>{new Date(article.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                                        </div>
                                        <ArrowRight size={16} style={{ color: "var(--primary)" }} />
                                    </div>
                                </div>
                            </article>
                        </Link>
                    ))
                ) : (
                    <div className="bento-item" style={{ gridColumn: "1 / -1", textAlign: "center", padding: "4rem" }}>
                        <p className="paragraph" style={{ margin: 0 }}>No articles found in this category.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
