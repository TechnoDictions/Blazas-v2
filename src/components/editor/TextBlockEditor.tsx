import { TextBlock } from "@/types/editor";

interface Props {
    block: TextBlock;
    updateBlock: (block: TextBlock) => void;
}

export function TextBlockEditor({ block, updateBlock }: Props) {
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label style={{ fontSize: "0.875rem", fontWeight: 500 }}>Content (H2/H3/P supported via HTML)</label>
            <div style={{ position: "relative" }}>
                {/* Simple textarea for MVP. Real-world would use a lightweight WYSIWYG */}
                <textarea
                    value={block.data.content}
                    onChange={(e) => updateBlock({ ...block, data: { content: e.target.value } })}
                    placeholder="<p>Enter your text here...</p>"
                    style={{
                        width: "100%",
                        minHeight: "150px",
                        padding: "0.75rem",
                        borderRadius: "calc(var(--radius) - 16px)",
                        border: "1px solid var(--border)",
                        backgroundColor: "var(--background)",
                        color: "var(--foreground)",
                        fontFamily: "monospace",
                        resize: "vertical",
                    }}
                />
                <div style={{ position: "absolute", bottom: "0.5rem", right: "0.5rem", fontSize: "0.75rem", color: "var(--muted-foreground)" }}>
                    HTML supported
                </div>
            </div>
        </div>
    );
}
