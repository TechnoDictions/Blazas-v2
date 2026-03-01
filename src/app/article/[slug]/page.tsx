import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { Metadata } from 'next';
import { ArticleData, ContentBlock } from "@/types/editor";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata(
    { params }: PageProps
): Promise<Metadata> {
    const { slug } = await params;
    const supabase = await createClient();

    const { data: article } = await supabase
        .from("articles")
        .select("title, seo_description, featured_image, created_at, category")
        .eq("slug", slug)
        .single();

    if (!article) return { title: "Article Not Found" };

    return {
        title: article.title,
        description: article.seo_description,
        openGraph: {
            title: article.title,
            description: article.seo_description,
            images: article.featured_image ? [article.featured_image] : [],
            type: 'article',
            publishedTime: article.created_at,
        },
    };
}

function renderBlock(block: ContentBlock) {
    switch (block.type) {
        case 'text':
            // Using dangerouslySetInnerHTML because we established we support H2/H3/P HTML tags.
            // In production, run this through a sanitization library like DOMPurify.
            return (
                <div
                    key={block.id}
                    className="paragraph"
                    // Simple generic styling for inner HTML tags
                    style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
                    dangerouslySetInnerHTML={{ __html: block.data.content }}
                />
            );

        case 'image':
            return (
                <figure key={block.id} style={{ margin: "2rem 0", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <img
                        src={block.data.url}
                        alt={block.data.altText || "Article image"}
                        style={{ width: "100%", borderRadius: "var(--radius)", maxHeight: "600px", objectFit: "cover", backgroundColor: "var(--secondary)" }}
                    />
                    {block.data.attribution && (
                        <figcaption style={{ fontSize: "0.875rem", color: "var(--muted-foreground)", textAlign: "center" }}>
                            {block.data.attribution}
                        </figcaption>
                    )}
                </figure>
            );

        case 'side-by-side':
            return (
                <div
                    key={block.id}
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                        gap: "2rem",
                        margin: "3rem 0",
                        alignItems: "center"
                    }}
                >
                    {block.data.imagePosition === 'left' ? (
                        <>
                            <img src={block.data.imageUrl} alt="" style={{ width: "100%", borderRadius: "var(--radius)", objectFit: "cover", aspectRatio: "1/1" }} />
                            <div className="paragraph" style={{ whiteSpace: "pre-wrap" }}>{block.data.textContent}</div>
                        </>
                    ) : (
                        <>
                            <div className="paragraph" style={{ whiteSpace: "pre-wrap" }}>{block.data.textContent}</div>
                            <img src={block.data.imageUrl} alt="" style={{ width: "100%", borderRadius: "var(--radius)", objectFit: "cover", aspectRatio: "1/1" }} />
                        </>
                    )}
                </div>
            );

        case 'quote':
            return (
                <blockquote
                    key={block.id}
                    className="bento-item"
                    style={{
                        margin: "3rem 0",
                        backgroundColor: "var(--primary)",
                        color: "var(--primary-foreground)",
                        border: "none",
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem"
                    }}
                >
                    <p style={{ fontSize: "1.5rem", fontStyle: "italic", fontWeight: 500, lineHeight: 1.4, margin: 0 }}>
                        "{block.data.quote}"
                    </p>
                    {block.data.author && (
                        <footer style={{ fontWeight: 600, fontSize: "1rem" }}>
                            — {block.data.author}
                        </footer>
                    )}
                </blockquote>
            );

        default:
            return null;
    }
}

export default async function ArticlePage({ params }: PageProps) {
    const { slug } = await params;
    const supabase = await createClient();

    // Try to fetch published article
    const { data: article, error } = await supabase
        .from("articles")
        .select("*")
        .eq("slug", slug)
        // .eq("is_published", true) // Removed for testing purposes, can add back later
        .single();

    if (error || !article) {
        notFound();
    }

    // Increment views (simple backend update)
    if (article) {
        await supabase.from("articles").update({ views: (article.views || 0) + 1 }).eq("id", article.id);
    }

    // Generate JSON-LD
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        image: article.featured_image ? [article.featured_image] : [],
        datePublished: article.created_at,
        dateModified: article.updated_at,
        author: [{
            '@type': 'Person', // Could be Organization
            name: 'Blazas Admin', // In a real app, join with profiles table or use a static name
        }]
    };

    return (
        <article className="article-container">
            {/* JSON-LD Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            <div style={{ marginBottom: "2rem" }}>
                <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "var(--muted-foreground)", fontSize: "0.875rem", marginBottom: "2rem", transition: "color 0.2s" }} className="hover-link">
                    <ArrowLeft size={16} /> Back to Hub
                </Link>
                <style>{`.hover-link:hover { color: var(--foreground) !important; }`}</style>
            </div>

            <header style={{ marginBottom: "4rem", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
                {article.category && (
                    <span style={{ fontSize: "0.875rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--primary)" }}>
                        {article.category}
                    </span>
                )}
                <h1 className="heading-1" style={{ fontSize: "3rem", maxWidth: "20ch", margin: 0 }}>
                    {article.title}
                </h1>
                <p style={{ color: "var(--muted-foreground)" }}>
                    Published on {new Date(article.created_at).toLocaleDateString()}
                </p>
            </header>

            {article.featured_image && (
                <img
                    src={article.featured_image}
                    alt="Featured Hero"
                    style={{ width: "100%", maxHeight: "60vh", objectFit: "cover", borderRadius: "calc(var(--radius) + 8px)", marginBottom: "4rem" }}
                />
            )}

            {/* Render Blocks */}
            <div style={{ display: "flex", flexDirection: "column" }}>
                {article.content.map((block: ContentBlock) => renderBlock(block))}
            </div>
        </article>
    );
}
