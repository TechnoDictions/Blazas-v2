import { ImageBlock } from "@/types/editor";
import { useState, useRef } from "react";
import { UploadCloud, Loader2, Image as ImageIcon } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { toast } from "@/components/Toast";

interface Props {
    block: ImageBlock;
    updateBlock: (block: ImageBlock) => void;
}

export function ImageBlockEditor({ block, updateBlock }: Props) {
    const [isUploading, setIsUploading] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const supabase = createClient();

    const handleUpload = async (file: File) => {
        if (!file.type.startsWith('image/')) {
            toast("Please upload an image file", "error");
            return;
        }

        setIsUploading(true);
        try {
            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;
            const filePath = `articles/${fileName}`;

            const { error: uploadError, data } = await supabase.storage
                .from('media')
                .upload(filePath, file);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('media')
                .getPublicUrl(filePath);

            updateBlock({ ...block, data: { ...block.data, url: publicUrl } });
        } catch (error: any) {
            console.error('Error uploading image:', error);
            const errorMessage = error?.message || error?.error_description || JSON.stringify(error) || "Unknown error";
            toast(`Error uploading image: ${errorMessage}. Verify you created the 'media' bucket.`, "error");
        } finally {
            setIsUploading(false);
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
            handleUpload(e.dataTransfer.files[0]);
        }
    };

    const handlePaste = (e: React.ClipboardEvent) => {
        const items = e.clipboardData?.items;
        if (!items) return;

        for (let i = 0; i < items.length; i++) {
            if (items[i].type.indexOf('image') !== -1) {
                const file = items[i].getAsFile();
                if (file) handleUpload(file);
                break;
            }
        }
    };
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }} onPaste={handlePaste}>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <label style={{ fontSize: "0.875rem", fontWeight: 500 }}>Image Source</label>

                {/* Drag & Drop Area */}
                <div
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    style={{
                        border: `2px dashed ${dragActive ? 'var(--primary)' : 'var(--border)'}`,
                        borderRadius: "calc(var(--radius) - 8px)",
                        padding: "2rem",
                        textAlign: "center",
                        cursor: "pointer",
                        backgroundColor: dragActive ? 'var(--secondary)' : 'var(--background)',
                        transition: "all 0.2s ease",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "0.5rem"
                    }}
                >
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={(e) => e.target.files && e.target.files[0] && handleUpload(e.target.files[0])}
                        accept="image/*"
                        style={{ display: 'none' }}
                    />

                    {isUploading ? (
                        <>
                            <Loader2 size={32} className="animate-spin" style={{ color: "var(--muted-foreground)" }} />
                            <p className="paragraph" style={{ margin: 0, fontSize: "0.875rem" }}>Uploading image...</p>
                        </>
                    ) : block.data.url ? (
                        <div style={{ position: "relative", width: "100%", maxWidth: "300px", borderRadius: "8px", overflow: "hidden" }}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={block.data.url} alt="Preview" style={{ width: "100%", height: "auto", display: "block" }} />
                            <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", opacity: 0, transition: "opacity 0.2s" }} onMouseEnter={(e) => e.currentTarget.style.opacity = '1'} onMouseLeave={(e) => e.currentTarget.style.opacity = '0'}>
                                <span style={{ color: "white", fontSize: "0.875rem", fontWeight: 500 }}>Click to change</span>
                            </div>
                        </div>
                    ) : (
                        <>
                            <UploadCloud size={32} style={{ color: "var(--muted-foreground)" }} />
                            <p className="paragraph" style={{ margin: 0, fontSize: "0.875rem" }}>
                                <span style={{ fontWeight: 600, color: "var(--primary)" }}>Click to upload</span>, drag and drop, or press Ctrl+V to paste
                            </p>
                            <p className="paragraph" style={{ margin: 0, fontSize: "0.75rem", opacity: 0.7 }}>SVG, PNG, JPG or WEBP (max. 5MB)</p>
                        </>
                    )}
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", margin: "0.5rem 0" }}>
                    <div style={{ height: "1px", flex: 1, backgroundColor: "var(--border)" }} />
                    <span style={{ fontSize: "0.75rem", color: "var(--muted-foreground)", textTransform: "uppercase", fontWeight: 600 }}>OR</span>
                    <div style={{ height: "1px", flex: 1, backgroundColor: "var(--border)" }} />
                </div>

                <div style={{ position: "relative" }}>
                    <ImageIcon size={16} style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--muted-foreground)" }} />
                    <input
                        type="url"
                        value={block.data.url}
                        onChange={(e) => updateBlock({ ...block, data: { ...block.data, url: e.target.value } })}
                        placeholder="Paste an external image URL..."
                        style={{
                            width: "100%",
                            padding: "0.75rem 1rem 0.75rem 2.5rem",
                            borderRadius: "calc(var(--radius) - 16px)",
                            border: "1px solid var(--border)",
                            backgroundColor: "var(--background)",
                            color: "var(--foreground)",
                            fontSize: "0.875rem"
                        }}
                    />
                </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <label style={{ fontSize: "0.875rem", fontWeight: 500 }}>Attribution Text</label>
                <input
                    type="text"
                    value={block.data.attribution}
                    onChange={(e) => updateBlock({ ...block, data: { ...block.data, attribution: e.target.value } })}
                    placeholder="Photo by John Doe on Unsplash"
                    style={{
                        width: "100%",
                        padding: "0.75rem",
                        borderRadius: "calc(var(--radius) - 16px)",
                        border: "1px solid var(--border)",
                        backgroundColor: "var(--background)",
                        color: "var(--foreground)",
                    }}
                />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <label style={{ fontSize: "0.875rem", fontWeight: 500 }}>Alt Text (Optional)</label>
                <input
                    type="text"
                    value={block.data.altText || ""}
                    onChange={(e) => updateBlock({ ...block, data: { ...block.data, altText: e.target.value } })}
                    placeholder="A description of the image"
                    style={{
                        width: "100%",
                        padding: "0.75rem",
                        borderRadius: "calc(var(--radius) - 16px)",
                        border: "1px solid var(--border)",
                        backgroundColor: "var(--background)",
                        color: "var(--foreground)",
                    }}
                />
            </div>
        </div>
    );
}
