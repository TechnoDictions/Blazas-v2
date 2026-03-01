"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Search as SearchIcon, ArrowRight, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { ArticleData } from "@/types/editor";
import * as LucideIcons from "lucide-react";

interface DatabaseTool {
    id: string;
    title: string;
    description: string;
    href: string;
    icon: string;
    internal: boolean;
    color: string;
}

function SearchContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const query = searchParams.get('q') || '';

    const [inputValue, setInputValue] = useState(query);
    const [isSearching, setIsSearching] = useState(false);
    const [toolResults, setToolResults] = useState<DatabaseTool[]>([]);
    const [articleResults, setArticleResults] = useState<ArticleData[]>([]);

    const supabase = createClient();

    useEffect(() => {
        if (!query) {
            setToolResults([]);
            setArticleResults([]);
            return;
        }

        const performSearch = async () => {
            setIsSearching(true);

            // 1. Search DB Tools
            const { data: toolsData, error: toolsError } = await supabase
                .from('tools')
                .select('*')
                .eq('is_published', true)
                .or(`title.ilike.%${query}%,description.ilike.%${query}%`)
                .order('display_order', { ascending: true })
                .limit(5);

            if (!toolsError && toolsData) {
                setToolResults(toolsData);
            }

            // 2. Search Articles DB (Title or Category)
            const { data: articlesData, error: articlesError } = await supabase
                .from('articles')
                .select('title, slug, category, seo_description, read_time, publish_date')
                .eq('is_published', true)
                .or(`title.ilike.%${query}%,category.ilike.%${query}%,seo_description.ilike.%${query}%`)
                .order('publish_date', { ascending: false })
                .limit(10);

            if (!articlesError && articlesData) {
                setArticleResults(articlesData as unknown as ArticleData[]);
            }

            setIsSearching(false);
        };

        performSearch();
    }, [query, supabase]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (inputValue.trim()) {
            router.push(`/search?q=${encodeURIComponent(inputValue.trim())}`);
        }
    };

    return (
        <div style={{ maxWidth: "800px", margin: "0 auto", padding: "4rem 1rem", minHeight: "80vh" }}>
            <h1 className="heading-1" style={{ textAlign: "center", marginBottom: "2rem" }}>Global Search</h1>

            <form onSubmit={handleSearch} style={{ position: "relative", marginBottom: "3rem" }}>
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Search articles, tools, or categories..."
                    style={{
                        width: "100%",
                        padding: "1rem 1rem 1rem 3rem",
                        fontSize: "1.125rem",
                        borderRadius: "12px",
                        border: "1px solid var(--border)",
                        background: "var(--secondary)",
                        color: "var(--foreground)",
                        outline: "none"
                    }}
                    autoFocus
                />
                <SearchIcon size={20} style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--muted-foreground)" }} />
                <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ position: "absolute", right: "0.5rem", top: "50%", transform: "translateY(-50%)", padding: "0.5rem 1rem" }}
                >
                    Search
                </button>
            </form>

            {isSearching ? (
                <div style={{ display: "flex", justifyContent: "center", padding: "2rem", color: "var(--muted-foreground)" }}>
                    <Loader2 size={32} className="animate-spin" />
                </div>
            ) : query ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
                    {/* Tool Results */}
                    {toolResults.length > 0 && (
                        <div>
                            <h2 className="heading-3" style={{ borderBottom: "1px solid var(--border)", paddingBottom: "0.5rem", marginBottom: "1rem" }}>Tools & Pages</h2>
                            <div style={{ display: "grid", gap: "1rem" }}>
                                {toolResults.map(tool => {
                                    const IconComponent = (LucideIcons as any)[tool.icon] || LucideIcons.Wrench;
                                    return (
                                        <Link key={tool.id} href={tool.href} className="bento-item" style={{ padding: "1.5rem", display: "flex", alignItems: "flex-start", gap: "1rem", textDecoration: "none", color: "inherit", transition: "border-color 0.2s" }}>
                                            <div style={{ color: tool.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                                <IconComponent size={32} />
                                            </div>
                                            <div>
                                                <h3 style={{ fontSize: "1.125rem", fontWeight: 600, margin: "0 0 0.25rem 0" }}>{tool.title}</h3>
                                                <p style={{ margin: 0, color: "var(--muted-foreground)", fontSize: "0.875rem" }}>{tool.description}</p>
                                            </div>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Article Results */}
                    {articleResults.length > 0 && (
                        <div>
                            <h2 className="heading-3" style={{ borderBottom: "1px solid var(--border)", paddingBottom: "0.5rem", marginBottom: "1rem" }}>Articles</h2>
                            <div style={{ display: "grid", gap: "1rem" }}>
                                {articleResults.map(article => (
                                    <Link key={article.slug} href={`/article/${article.slug}`} className="bento-item" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.5rem", textDecoration: "none", color: "inherit", transition: "border-color 0.2s" }}>
                                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                                            <h3 style={{ fontSize: "1.25rem", fontWeight: 600, margin: 0 }}>{article.title}</h3>
                                            <ArrowRight size={18} style={{ color: "var(--muted-foreground)" }} />
                                        </div>
                                        {article.seo_description && (
                                            <p style={{ margin: 0, color: "var(--muted-foreground)", fontSize: "0.875rem", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                                                {article.seo_description}
                                            </p>
                                        )}
                                        <div style={{ display: "flex", gap: "1rem", fontSize: "0.75rem", color: "var(--muted)", marginTop: "0.5rem" }}>
                                            <span style={{ padding: "0.1rem 0.6rem", borderRadius: "100px", background: "var(--secondary)", color: "var(--foreground)", fontWeight: 500 }}>{article.category}</span>
                                            <span style={{ display: "flex", alignItems: "center" }}>{new Date(article.publish_date).toLocaleDateString()}</span>
                                            <span style={{ display: "flex", alignItems: "center" }}>{article.read_time}</span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* No Results */}
                    {toolResults.length === 0 && articleResults.length === 0 && (
                        <div style={{ textAlign: "center", padding: "3rem", color: "var(--muted-foreground)" }}>
                            <SearchIcon size={48} style={{ opacity: 0.2, marginBottom: "1rem" }} />
                            <p className="paragraph">No results found for <strong>"{query}"</strong>.</p>
                        </div>
                    )}
                </div>
            ) : null}
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={
            <div style={{ display: "flex", justifyContent: "center", padding: "4rem", color: "var(--muted-foreground)" }}>
                <Loader2 size={32} className="animate-spin" />
            </div>
        }>
            <SearchContent />
        </Suspense>
    );
}
