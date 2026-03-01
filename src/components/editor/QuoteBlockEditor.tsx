import { QuoteBlock } from "@/types/editor";

interface Props {
    block: QuoteBlock;
    updateBlock: (block: QuoteBlock) => void;
}

export function QuoteBlockEditor({ block, updateBlock }: Props) {
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <label style={{ fontSize: "0.875rem", fontWeight: 500 }}>Quote</label>
                <textarea
                    value={block.data.quote}
                    onChange={(e) => updateBlock({ ...block, data: { ...block.data, quote: e.target.value } })}
                    placeholder="Quote text..."
                    style={{
                        width: "100%",
                        minHeight: "100px",
                        padding: "0.75rem",
                        borderRadius: "calc(var(--radius) - 16px)",
                        border: "1px solid var(--border)",
                        backgroundColor: "var(--background)",
                        color: "var(--foreground)",
                        resize: "vertical",
                    }}
                />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <label style={{ fontSize: "0.875rem", fontWeight: 500 }}>Author (Optional)</label>
                <input
                    type="text"
                    value={block.data.author || ""}
                    onChange={(e) => updateBlock({ ...block, data: { ...block.data, author: e.target.value } })}
                    placeholder="Author Name"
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
