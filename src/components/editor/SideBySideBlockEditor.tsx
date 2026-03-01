import { SideBySideBlock } from "@/types/editor";

interface Props {
    block: SideBySideBlock;
    updateBlock: (block: SideBySideBlock) => void;
}

export function SideBySideBlockEditor({ block, updateBlock }: Props) {
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <label style={{ fontSize: "0.875rem", fontWeight: 500 }}>Text Content</label>
                <textarea
                    value={block.data.textContent}
                    onChange={(e) => updateBlock({ ...block, data: { ...block.data, textContent: e.target.value } })}
                    placeholder="Enter text content here..."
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
                <label style={{ fontSize: "0.875rem", fontWeight: 500 }}>Image URL</label>
                <input
                    type="url"
                    value={block.data.imageUrl}
                    onChange={(e) => updateBlock({ ...block, data: { ...block.data, imageUrl: e.target.value } })}
                    placeholder="https://example.com/image.jpg"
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
                <label style={{ fontSize: "0.875rem", fontWeight: 500 }}>Image Position</label>
                <select
                    value={block.data.imagePosition}
                    onChange={(e) => updateBlock({ ...block, data: { ...block.data, imagePosition: e.target.value as 'left' | 'right' } })}
                    style={{
                        width: "100%",
                        padding: "0.75rem",
                        borderRadius: "calc(var(--radius) - 16px)",
                        border: "1px solid var(--border)",
                        backgroundColor: "var(--background)",
                        color: "var(--foreground)",
                    }}
                >
                    <option value="left">Image on Left, Text on Right</option>
                    <option value="right">Text on Left, Image on Right</option>
                </select>
            </div>
        </div>
    );
}
