import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";
import * as LucideIcons from "lucide-react";

export const revalidate = 60; // Revalidate every minute

export default async function ToolsDirectoryPage() {
    const supabase = await createClient();

    // Fetch published tools from DB
    const { data: tools } = await supabase
        .from("tools")
        .select("*")
        .eq("is_published", true)
        .order("display_order", { ascending: true });

    return (
        <div style={{ padding: "4rem 1.5rem", maxWidth: "1200px", margin: "0 auto", minHeight: "80vh" }}>
            <header style={{ textAlign: "center", marginBottom: "4rem" }}>
                <h1 className="heading-1">Platform Tools</h1>
                <p className="paragraph" style={{ maxWidth: "600px", margin: "0 auto", fontSize: "1.125rem" }}>
                    Explore all the dedicated Web Applications and API Endpoints available on the Blazas network.
                </p>
            </header>

            <div className="bento-container" style={{ padding: 0 }}>
                {tools && tools.length > 0 ? (
                    tools.map((tool) => {
                        // Dynamically render the icon from Lucide
                        const IconComponent = (LucideIcons as any)[tool.icon] || Wrench;

                        return (
                            <Link
                                key={tool.id}
                                href={tool.href}
                                target={tool.internal ? undefined : "_blank"}
                                rel={tool.internal ? undefined : "noopener noreferrer"}
                                className="bento-item"
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    height: "100%",
                                    textDecoration: "none",
                                }}
                            >
                                <div
                                    style={{
                                        width: "48px",
                                        height: "48px",
                                        borderRadius: "16px",
                                        backgroundColor: `color-mix(in srgb, ${tool.color} 15%, transparent)`,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        marginBottom: "1.5rem",
                                        color: tool.color,
                                    }}
                                >
                                    <IconComponent size={24} />
                                </div>
                                <h2 className="heading-3">{tool.title}</h2>
                                <p className="paragraph" style={{ flexGrow: 1 }}>{tool.description}</p>
                                <div
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "0.5rem",
                                        color: tool.internal ? "var(--foreground)" : "var(--muted-foreground)",
                                        marginTop: "1rem",
                                        fontWeight: 500,
                                    }}
                                >
                                    {tool.internal ? "Launch App" : "External Link"}
                                    <ArrowRight size={16} />
                                </div>
                            </Link>
                        );
                    })
                ) : (
                    <div className="bento-item" style={{ gridColumn: "1 / -1", textAlign: "center", padding: "4rem" }}>
                        <p className="paragraph" style={{ margin: 0 }}>No tools found in the database.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
