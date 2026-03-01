import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Plus, Edit, Trash2 } from "lucide-react";
import { revalidatePath } from "next/cache";

export default async function AdminToolsPage() {
    const supabase = await createClient();

    const { data: tools, error } = await supabase
        .from("tools")
        .select("*")
        .order("display_order", { ascending: true });

    async function deleteTool(formData: FormData) {
        "use server";
        const id = formData.get("id");
        if (id) {
            const supabase = await createClient();
            await supabase.from("tools").delete().eq("id", id);
            revalidatePath("/admin/tools");
        }
    }

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
                <div>
                    <h1 className="heading-1" style={{ margin: 0 }}>Manage Tools</h1>
                    <p className="paragraph" style={{ margin: 0 }}>Add and organize the utility cards shown on the website.</p>
                </div>
                <Link href="/admin/tools/new" className="btn btn-primary" style={{ gap: "0.5rem" }}>
                    <Plus size={18} /> Add Tool
                </Link>
            </div>

            {error && (
                <div style={{ padding: "1rem", backgroundColor: "color-mix(in srgb, var(--destructive) 10%, transparent)", color: "var(--destructive)", borderRadius: "8px", marginBottom: "2rem" }}>
                    Error loading tools: {error.message}
                </div>
            )}

            {!tools || tools.length === 0 ? (
                <div className="bento-item" style={{ textAlign: "center", padding: "4rem 2rem" }}>
                    <p className="paragraph" style={{ margin: "0 0 1rem 0" }}>No tools created yet.</p>
                    <Link href="/admin/tools/new" className="btn btn-primary" style={{ gap: "0.5rem" }}>
                        <Plus size={18} /> Create your first Tool
                    </Link>
                </div>
            ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {tools.map((tool) => (
                        <div key={tool.id} className="bento-item" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.5rem" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                                <div style={{
                                    width: "48px", height: "48px", borderRadius: "12px",
                                    backgroundColor: `color-mix(in srgb, ${tool.color} 15%, transparent)`,
                                    border: `1px solid color-mix(in srgb, ${tool.color} 30%, transparent)`,
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    fontWeight: "bold", color: tool.color
                                }}>
                                    {tool.icon.substring(0, 2).toUpperCase()}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
                                        <h3 className="heading-3" style={{ margin: 0, fontSize: "1.125rem" }}>{tool.title}</h3>
                                        <span style={{ fontSize: "0.75rem", padding: "0.125rem 0.375rem", borderRadius: "4px", backgroundColor: tool.is_published ? "color-mix(in srgb, var(--primary) 15%, transparent)" : "color-mix(in srgb, var(--muted) 30%, transparent)", color: tool.is_published ? "var(--primary)" : "var(--muted-foreground)" }}>
                                            {tool.is_published ? "Live" : "Draft"}
                                        </span>
                                    </div>
                                    <p className="paragraph" style={{ margin: 0, fontSize: "0.875rem", maxWidth: "400px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{tool.description}</p>
                                </div>
                            </div>

                            <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                                <span style={{ fontSize: "0.875rem", color: "var(--muted-foreground)", marginRight: "1rem" }}>
                                    Order: {tool.display_order}
                                </span>
                                <Link href={`/admin/tools/edit/${tool.id}`} className="btn btn-secondary" style={{ padding: "0.5rem" }} title="Edit Tool">
                                    <Edit size={16} />
                                </Link>
                                <form action={deleteTool}>
                                    <input type="hidden" name="id" value={tool.id} />
                                    <button
                                        type="submit"
                                        className="btn btn-secondary"
                                        style={{ padding: "0.5rem", color: "var(--destructive)" }}
                                        title="Delete Tool"
                                        onClick={(e) => {
                                            if (!confirm("Are you sure you want to delete this tool?")) e.preventDefault();
                                        }}
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </form>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
