import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const revalidate = 60; // Revalidate every minute

export default async function NewsArticlesPage() {
    const supabase = await createClient();

    // Fetch only news articles
    const { data: articles } = await supabase
        .from("articles")
        .select("title, slug, seo_description, created_at, category")
        .ilike("category", "%news%")
        .order("created_at", { ascending: false });

    return (
        <div className="article-container" style={{ maxWidth: "1000px" }}>
            <header style={{ textAlign: "center", marginBottom: "4rem" }}>
                <h1 className="heading-1">Company News</h1>
                <p className="paragraph" style={{ maxWidth: "600px", margin: "0 auto", fontSize: "1.125rem" }}>
                    Updates, announcements, and thoughts surrounding the Blazas platform.
                </p>
            </header>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                {articles && articles.length > 0 ? (
                    articles.map((article) => (
                        <Link key={article.slug} href={`/article/${article.slug}`} style={{ textDecoration: "none" }}>
                            <div className="bento-item" style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                                    <div>
                                        <h2 className="heading-2" style={{ margin: 0 }}>{article.title}</h2>
                                    </div>
                                    <ArrowRight size={24} style={{ color: "var(--muted-foreground)" }} />
                                </div>
                                <p className="paragraph" style={{ margin: 0 }}>{article.seo_description}</p>
                                <span style={{ fontSize: "0.875rem", color: "var(--muted-foreground)" }}>
                                    {new Date(article.created_at).toLocaleDateString()}
                                </span>
                            </div>
                        </Link>
                    ))
                ) : (
                    <div className="bento-item" style={{ textAlign: "center", padding: "4rem" }}>
                        <p className="paragraph" style={{ margin: 0 }}>No news articles published yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
