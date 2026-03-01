"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Save, Eye, Loader2 } from "lucide-react";
import { toast } from "@/components/Toast";

export default function CreateToolPage() {
    const router = useRouter();
    const supabase = createClient();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [toolData, setToolData] = useState({
        title: "",
        description: "",
        href: "",
        icon: "LayoutTemplate", // default lucide icon matching previous static config
        internal: true,
        color: "var(--primary)",
        display_order: 0,
    });

    const commonColors = [
        { label: "Default Variable", value: "var(--primary)" },
        { label: "Purple (Merit Hub)", value: "hsl(280, 100%, 60%)" },
        { label: "Blue (Merit Predictor)", value: "hsl(210, 100%, 50%)" },
        { label: "Green (APIs)", value: "hsl(150, 80%, 40%)" },
        { label: "Red", value: "hsl(0, 80%, 50%)" },
        { label: "Orange", value: "hsl(30, 90%, 50%)" },
    ];

    const saveTool = async (publish: boolean) => {
        setIsSubmitting(true);
        try {
            if (!toolData.title || !toolData.description || !toolData.href) {
                toast("Please fill out the Title, Description, and Link fields.", "error");
                setIsSubmitting(false);
                return;
            }

            const payload = {
                ...toolData,
                is_published: publish
            };

            const { error } = await supabase
                .from('tools')
                .insert([payload]);

            if (error) throw error;

            toast(publish ? "Tool published successfully!" : "Tool saved as draft!", "success");
            router.push('/admin/tools');
            router.refresh();

        } catch (error: any) {
            console.error("Error saving tool:", error);
            toast(`Failed to save: ${error.message}`, "error");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem", paddingBottom: "4rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h1 className="heading-1" style={{ margin: 0 }}>Create New Tool</h1>
                <div style={{ display: "flex", gap: "1rem" }}>
                    <button
                        onClick={() => saveTool(false)}
                        disabled={isSubmitting}
                        className="btn btn-secondary"
                        style={{ gap: "0.5rem" }}
                    >
                        <Save size={18} /> Save Draft
                    </button>
                    <button
                        onClick={() => saveTool(true)}
                        disabled={isSubmitting}
                        className="btn btn-primary"
                        style={{ gap: "0.5rem" }}
                    >
                        {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Eye size={18} />}
                        Publish Now
                    </button>
                </div>
            </div>

            <div className="bento-container" style={{ padding: 0 }}>
                <div className="bento-item" style={{ gridColumn: "1 / -1", display: "flex", flexDirection: "column", gap: "1.5rem" }}>

                    <div style={{ display: "flex", gap: "1rem" }}>
                        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                            <label style={{ fontWeight: 500 }}>Tool Title <span style={{ color: "var(--destructive)" }}>*</span></label>
                            <input
                                type="text"
                                value={toolData.title}
                                onChange={(e) => setToolData({ ...toolData, title: e.target.value })}
                                style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--foreground)" }}
                                placeholder="E.g., Merit Calculator"
                            />
                        </div>
                        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                            <label style={{ fontWeight: 500 }}>Link / URL <span style={{ color: "var(--destructive)" }}>*</span></label>
                            <input
                                type="text"
                                value={toolData.href}
                                onChange={(e) => setToolData({ ...toolData, href: e.target.value })}
                                style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--foreground)" }}
                                placeholder="/merit-calculator or https://..."
                            />
                        </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                        <label style={{ fontWeight: 500 }}>Description <span style={{ color: "var(--destructive)" }}>*</span></label>
                        <textarea
                            value={toolData.description}
                            onChange={(e) => setToolData({ ...toolData, description: e.target.value })}
                            style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--foreground)", minHeight: "80px", resize: "vertical" }}
                            placeholder="Brief description appearing on the tool card..."
                        />
                    </div>

                    <div style={{ display: "flex", gap: "1rem" }}>
                        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                            <label style={{ fontWeight: 500 }}>Icon Name (Lucide)</label>
                            <input
                                type="text"
                                value={toolData.icon}
                                onChange={(e) => setToolData({ ...toolData, icon: e.target.value })}
                                style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--foreground)" }}
                                placeholder="LayoutTemplate"
                            />
                            <span style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>Matches lucide-react export (e.g., Sparkles, Code2, Newspaper)</span>
                        </div>
                        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                            <label style={{ fontWeight: 500 }}>Display Color</label>
                            <select
                                value={toolData.color}
                                onChange={(e) => setToolData({ ...toolData, color: e.target.value })}
                                style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--foreground)" }}
                            >
                                {commonColors.map(c => (
                                    <option key={c.value} value={c.value}>{c.label}</option>
                                ))}
                            </select>
                        </div>
                        <div style={{ width: "120px", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                            <label style={{ fontWeight: 500 }}>Order</label>
                            <input
                                type="number"
                                value={toolData.display_order}
                                onChange={(e) => setToolData({ ...toolData, display_order: parseInt(e.target.value) || 0 })}
                                style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--background)", color: "var(--foreground)" }}
                            />
                        </div>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginTop: "0.5rem" }}>
                        <input
                            type="checkbox"
                            checked={toolData.internal}
                            onChange={(e) => setToolData({ ...toolData, internal: e.target.checked })}
                            style={{ width: "1.25rem", height: "1.25rem", cursor: "pointer" }}
                            id="internal-check"
                        />
                        <div>
                            <label htmlFor="internal-check" style={{ fontWeight: 500, cursor: "pointer", display: "block" }}>Internal Link?</label>
                            <span style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>Check this if the link is on the same domain (e.g. /articles)</span>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
