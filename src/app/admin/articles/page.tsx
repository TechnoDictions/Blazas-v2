import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Plus } from "lucide-react";

export default async function AdminArticlesPage() {
    const supabase = await createClient();

    // Fetch all articles
    const { data: articles, error } = await supabase
        .from("articles")
        .select("id, title, created_at, is_published, slug, category")
        .order("created_at", { ascending: false });

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
                <h1 className="heading-1" style={{ margin: 0 }}>Articles</h1>
                <Link href="/admin/articles/new" className="btn btn-primary" style={{ gap: "0.5rem" }}>
                    <Plus size={18} /> New Article
                </Link>
            </div>

            {error && <p style={{ color: "var(--destructive)" }}>Error loading articles: {error.message}</p>}

            {!articles || articles.length === 0 ? (
                <div className="bento-item" style={{ textAlign: "center", padding: "4rem 2rem" }}>
                    <p className="paragraph">No articles found.</p>
                    <Link href="/admin/articles/new" className="btn btn-primary" style={{ marginTop: "1rem" }}>Create your first article</Link>
                </div>
            ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {articles.map(article => (
                        <div key={article.id} className="bento-item" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.5rem" }}>
                            <div>
                                <h3 className="heading-3" style={{ fontSize: "1.25rem", margin: 0, marginBottom: "0.25rem" }}>{article.title}</h3>
                                <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                                    <p className="paragraph" style={{ margin: 0, fontSize: "0.875rem" }}>
                                        {new Date(article.created_at).toLocaleDateString()}
                                    </p>
                                    {article.category && (
                                        <span style={{ fontSize: "0.75rem", padding: "0.125rem 0.5rem", border: "1px solid var(--border)", borderRadius: "4px" }}>
                                            {article.category}
                                        </span>
                                    )}
                                </div>
                            </div>
                            <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                                <a href={`/article/${article.slug}`} target="_blank" rel="noopener noreferrer" style={{ color: "var(--muted-foreground)", fontSize: "0.875rem" }}>View live</a>
                                <span style={{
                                    padding: "0.25rem 0.5rem",
                                    borderRadius: "1rem",
                                    fontSize: "0.75rem",
                                    fontWeight: 600,
                                    backgroundColor: article.is_published ? "color-mix(in srgb, var(--primary) 20%, transparent)" : "color-mix(in srgb, var(--muted) 50%, transparent)",
                                    color: article.is_published ? "var(--primary)" : "var(--muted-foreground)"
                                }}>
                                    {article.is_published ? "Published" : "Draft"}
                                </span>
                                <Link href={`/admin/articles/edit/${article.id}`} className="btn btn-secondary" style={{ padding: "0.5rem 1rem", fontSize: "0.875rem" }}>Edit</Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
