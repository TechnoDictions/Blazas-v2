import { createClient } from "@/lib/supabase/server";

export default async function AdminDashboard() {
    const supabase = await createClient();

    // Fetch some quick stats or recent articles
    const { data: recentArticles, error } = await supabase
        .from("articles")
        .select("id, title, created_at, is_published, slug")
        .order("created_at", { ascending: false })
        .limit(5);

    return (
        <div>
            <h1 className="heading-1">Dashboard</h1>
            <p className="paragraph">Welcome to the Blazas Admin Panel.</p>

            <div className="bento-container" style={{ padding: "2rem 0", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
                {/* Stat Cards */}
                <div className="bento-item" style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "2rem" }}>
                    <h3 className="heading-3">Total Articles</h3>
                    <p style={{ fontSize: "3rem", fontWeight: "bold", margin: 0, color: "var(--primary)" }}>
                        {recentArticles?.length || 0}
                    </p>
                </div>

                <div className="bento-item" style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "2rem" }}>
                    <h3 className="heading-3">Published</h3>
                    <p style={{ fontSize: "3rem", fontWeight: "bold", margin: 0, color: "var(--primary)" }}>
                        {recentArticles?.filter(a => a.is_published).length || 0}
                    </p>
                </div>
            </div>

            <h2 className="heading-2" style={{ marginTop: "2rem" }}>Recent Articles</h2>
            {error && <p style={{ color: "var(--destructive)" }}>Error loading articles: {error.message}</p>}

            {!recentArticles || recentArticles.length === 0 ? (
                <p className="paragraph">No articles found. Go to the Articles tab to create one.</p>
            ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {recentArticles.map(article => (
                        <div key={article.id} className="bento-item" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1rem 1.5rem" }}>
                            <div>
                                <h3 className="heading-3" style={{ fontSize: "1.25rem", margin: 0 }}>{article.title}</h3>
                                <p className="paragraph" style={{ margin: 0, fontSize: "0.875rem" }}>
                                    {new Date(article.created_at).toLocaleDateString()}
                                </p>
                            </div>
                            <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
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
                                <a href={`/admin/articles/edit/${article.id}`} className="btn btn-secondary" style={{ padding: "0.5rem 1rem", fontSize: "0.875rem" }}>Edit</a>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
