"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ContentEditor } from "@/components/editor/ContentEditor";
import { ArticleData } from "@/types/editor";
import { Save, Eye, UploadCloud, Loader2 } from "lucide-react";
import { toast } from "@/components/Toast";

export default function EditArticlePage() {
    const router = useRouter();
    const params = useParams();
    const articleId = params.id as string;

    const supabase = createClient();
    const [isLoadingInitial, setIsLoadingInitial] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isUploadingImage, setIsUploadingImage] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [article, setArticle] = useState<ArticleData>({
        title: "",
        slug: "",
        category: "",
        featured_image: "",
        seo_description: "",
        author_name: "",
        publish_date: new Date().toISOString().split('T')[0],
        read_time: "",
        content: [],
        is_published: false,
    });

    useEffect(() => {
        async function fetchArticle() {
            try {
                const { data, error } = await supabase
                    .from("articles")
                    .select("*")
                    .eq("id", articleId)
                    .single();

                if (error) throw error;
                if (data) {
                    setArticle({
                        title: data.title || "",
                        slug: data.slug || "",
                        category: data.category || "",
                        featured_image: data.featured_image || "",
                        seo_description: data.seo_description || "",
                        author_name: data.author_name || "",
                        publish_date: data.publish_date || new Date().toISOString().split('T')[0],
                        read_time: data.read_time || "",
                        content: data.content || [],
                        is_published: data.is_published || false,
                    });
                }
            } catch (err: any) {
                console.error("Error fetching article:", err);
                toast(`Error loading article: ${err.message}`, "error");
                router.push("/admin/articles");
            } finally {
                setIsLoadingInitial(false);
            }
        }

        if (articleId) fetchArticle();
    }, [articleId, router, supabase]);

    const generateSlug = (title: string) => {
        return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    };

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const title = e.target.value;
        setArticle({ ...article, title, slug: generateSlug(title) });
    };

    const handleImageUpload = async (file: File) => {
        if (!file.type.startsWith('image/')) {
            toast("Please upload an image file", "error");
            return;
        }

        setIsUploadingImage(true);
        try {
            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;
            const filePath = `articles/featured/${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('media')
                .upload(filePath, file);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('media')
                .getPublicUrl(filePath);

            setArticle({ ...article, featured_image: publicUrl });
        } catch (error: any) {
            console.error('Error uploading image:', error);
            const errorMessage = error?.message || error?.error_description || JSON.stringify(error) || "Unknown error";
            toast(`Error uploading featured image: ${errorMessage}`, "error");
        } finally {
            setIsUploadingImage(false);
        }
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleImageUpload(e.dataTransfer.files[0]);
        }
    };

    const updateArticle = async (publish: boolean) => {
        setIsSubmitting(true);
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error("Not authenticated");

            const payload = {
                title: article.title,
                slug: article.slug,
                category: article.category,
                featured_image: article.featured_image,
                seo_description: article.seo_description,
                author_name: article.author_name,
                publish_date: article.publish_date,
                read_time: article.read_time,
                content: article.content,
                author_id: user.id,
                is_published: publish
            };

            // Compulsory fields check
            if (!payload.title || !payload.featured_image || !payload.author_name || !payload.publish_date || !payload.read_time) {
                toast("Please fill out all compulsory fields.", "error");
                setIsSubmitting(false);
                return;
            }

            const { error } = await supabase
                .from('articles')
                .update(payload)
                .eq("id", articleId);

            if (error) throw error;

            router.push('/admin/articles');
            router.refresh();
            toast("Article updated successfully!", "success");

        } catch (error: any) {
            console.error("Error updating article:", error);
            toast(`Failed to update: ${error.message}`, "error");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoadingInitial) {
        return (
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "50vh", flexDirection: "column", gap: "1rem" }}>
                <Loader2 size={32} className="animate-spin" style={{ color: "var(--muted-foreground)" }} />
                <p className="paragraph">Loading article data...</p>
            </div>
        )
    }

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem", paddingBottom: "4rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h1 className="heading-1" style={{ margin: 0 }}>Edit Article</h1>
                <div style={{ display: "flex", gap: "1rem" }}>
                    <button
                        onClick={() => updateArticle(false)}
                        disabled={isSubmitting || isUploadingImage}
                        className="btn btn-secondary"
                        style={{ gap: "0.5rem", opacity: isUploadingImage ? 0.5 : 1 }}
                    >
                        {(isSubmitting && !isUploadingImage) ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                        {isUploadingImage ? "Uploading Image..." : "Update Draft"}
                    </button>
                    <button
                        onClick={() => updateArticle(true)}
                        disabled={isSubmitting || isUploadingImage}
                        className="btn btn-primary"
                        style={{ gap: "0.5rem", opacity: isUploadingImage ? 0.5 : 1 }}
                    >
                        {(isSubmitting && !isUploadingImage) ? <Loader2 size={18} className="animate-spin" /> : <Eye size={18} />}
                        {isUploadingImage ? "Wait..." : "Publish Update"}
                    </button>
                </div>
            </div>

            <div className="bento-container" style={{ padding: 0 }}>
                {/* Metadata Section */}
                <div className="bento-item" style={{ gridColumn: "1 / -1", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                    <h2 className="heading-2" style={{ margin: 0 }}>Metadata Details</h2>

                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                        <label style={{ fontWeight: 500 }}>Article Title</label>
                        <input
                            type="text"
                            value={article.title}
                            onChange={handleTitleChange}
                            style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--foreground)" }}
                            placeholder="E.g., The Future of AI in Education"
                        />
                    </div>

                    <div style={{ display: "flex", gap: "1rem" }}>
                        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                            <label style={{ fontWeight: 500 }}>URL Slug</label>
                            <input
                                type="text"
                                value={article.slug}
                                onChange={(e) => setArticle({ ...article, slug: e.target.value })}
                                style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--foreground)" }}
                            />
                        </div>
                        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                            <label style={{ fontWeight: 500 }}>Category <span style={{ color: "var(--destructive)" }}>*</span></label>
                            <input
                                type="text"
                                value={article.category}
                                onChange={(e) => setArticle({ ...article, category: e.target.value })}
                                style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--foreground)" }}
                                placeholder="E.g., Engineering, Updates"
                            />
                        </div>
                    </div>

                    <div style={{ display: "flex", gap: "1rem" }}>
                        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                            <label style={{ fontWeight: 500 }}>Author Name <span style={{ color: "var(--destructive)" }}>*</span></label>
                            <input
                                type="text"
                                value={article.author_name}
                                onChange={(e) => setArticle({ ...article, author_name: e.target.value })}
                                style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--foreground)" }}
                                placeholder="John Doe"
                                required
                            />
                        </div>
                        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                            <label style={{ fontWeight: 500 }}>Publish Date <span style={{ color: "var(--destructive)" }}>*</span></label>
                            <input
                                type="date"
                                value={article.publish_date}
                                onChange={(e) => setArticle({ ...article, publish_date: e.target.value })}
                                style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--foreground)" }}
                                required
                            />
                        </div>
                    </div>

                    <div style={{ display: "flex", gap: "1rem" }}>
                        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                            <label style={{ fontWeight: 500 }}>Read Time <span style={{ color: "var(--destructive)" }}>*</span></label>
                            <input
                                type="text"
                                value={article.read_time}
                                onChange={(e) => setArticle({ ...article, read_time: e.target.value })}
                                style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--foreground)" }}
                                placeholder="e.g., 5 min read"
                                required
                            />
                        </div>
                        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                            <label style={{ fontWeight: 500 }}>Featured Image <span style={{ color: "var(--destructive)" }}>*</span></label>

                            <div
                                onDragEnter={handleDrag}
                                onDragLeave={handleDrag}
                                onDragOver={handleDrag}
                                onDrop={handleDrop}
                                onClick={() => fileInputRef.current?.click()}
                                style={{
                                    border: `2px dashed ${dragActive ? 'var(--primary)' : 'var(--border)'}`,
                                    borderRadius: "8px",
                                    padding: "1.5rem",
                                    textAlign: "center",
                                    cursor: "pointer",
                                    backgroundColor: dragActive ? 'var(--secondary)' : 'var(--background)',
                                    transition: "all 0.2s ease",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: "0.5rem",
                                    height: "100%",
                                    minHeight: "120px"
                                }}
                            >
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={(e) => e.target.files && e.target.files[0] && handleImageUpload(e.target.files[0])}
                                    accept="image/*"
                                    style={{ display: 'none' }}
                                />

                                {isUploadingImage ? (
                                    <>
                                        <Loader2 size={24} className="animate-spin" style={{ color: "var(--muted-foreground)" }} />
                                        <p style={{ margin: 0, fontSize: "0.875rem" }}>Uploading...</p>
                                    </>
                                ) : article.featured_image ? (
                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                                        <div style={{ color: "var(--primary)", fontWeight: 500, fontSize: "0.875rem" }}>Image Uploaded Successfully!</div>
                                        <div style={{ fontSize: "0.75rem", color: "var(--muted-foreground)", wordBreak: "break-all" }}>{article.featured_image.split('/').pop()}</div>
                                        <div style={{ fontSize: "0.75rem", textDecoration: "underline" }}>Click to replace</div>
                                    </div>
                                ) : (
                                    <>
                                        <UploadCloud size={24} style={{ color: "var(--muted-foreground)" }} />
                                        <p style={{ margin: 0, fontSize: "0.875rem" }}>
                                            <span style={{ fontWeight: 600, color: "var(--primary)" }}>Click to upload</span> or drag and drop
                                        </p>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                        <label style={{ fontWeight: 500 }}>SEO Description</label>
                        <textarea
                            value={article.seo_description}
                            onChange={(e) => setArticle({ ...article, seo_description: e.target.value })}
                            style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--foreground)", minHeight: "80px", resize: "vertical" }}
                            placeholder="Brief description for search engines..."
                        />
                    </div>
                </div>

                {/* Content Builder Section */}
                <div style={{ gridColumn: "1 / -1" }}>
                    <h2 className="heading-2" style={{ marginBottom: "1rem" }}>Content Blocks</h2>
                    <ContentEditor
                        initialBlocks={article.content}
                        onChange={(blocks) => setArticle({ ...article, content: blocks })}
                    />
                </div>
            </div>
        </div>
    );
}
