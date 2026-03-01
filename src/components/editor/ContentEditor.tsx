"use client";

import { useState } from "react";
import { ContentBlock, BlockType } from "@/types/editor";
import { TextBlockEditor } from "./TextBlockEditor";
import { ImageBlockEditor } from "./ImageBlockEditor";
import { SideBySideBlockEditor } from "./SideBySideBlockEditor";
import { QuoteBlockEditor } from "./QuoteBlockEditor";
import { TableBlockEditor } from "./TableBlockEditor";
import { Plus, Trash2, GripVertical, ChevronUp, ChevronDown } from "lucide-react";

interface Props {
    initialBlocks?: ContentBlock[];
    onChange: (blocks: ContentBlock[]) => void;
}

export function ContentEditor({ initialBlocks = [], onChange }: Props) {
    const [blocks, setBlocks] = useState<ContentBlock[]>(initialBlocks);

    const addBlock = (type: BlockType) => {
        const newBlock: ContentBlock = createEmptyBlock(type);
        const updatedBlocks = [...blocks, newBlock];
        setBlocks(updatedBlocks);
        onChange(updatedBlocks);
    };

    const updateBlock = (index: number, updatedBlock: ContentBlock) => {
        const updatedBlocks = [...blocks];
        updatedBlocks[index] = updatedBlock;
        setBlocks(updatedBlocks);
        onChange(updatedBlocks);
    };

    const removeBlock = (index: number) => {
        const updatedBlocks = blocks.filter((_, i) => i !== index);
        setBlocks(updatedBlocks);
        onChange(updatedBlocks);
    };

    const moveBlock = (index: number, direction: 'up' | 'down') => {
        if (direction === 'up' && index === 0) return;
        if (direction === 'down' && index === blocks.length - 1) return;

        const newIndex = direction === 'up' ? index - 1 : index + 1;
        const updatedBlocks = [...blocks];
        const temp = updatedBlocks[index];
        updatedBlocks[index] = updatedBlocks[newIndex];
        updatedBlocks[newIndex] = temp;

        setBlocks(updatedBlocks);
        onChange(updatedBlocks);
    };

    const renderBlockEditor = (block: ContentBlock, index: number) => {
        switch (block.type) {
            case 'text':
                return <TextBlockEditor block={block} updateBlock={(b) => updateBlock(index, b)} />;
            case 'image':
                return <ImageBlockEditor block={block} updateBlock={(b) => updateBlock(index, b)} />;
            case 'side-by-side':
                return <SideBySideBlockEditor block={block} updateBlock={(b) => updateBlock(index, b)} />;
            case 'quote':
                return <QuoteBlockEditor block={block} updateBlock={(b) => updateBlock(index, b)} />;
            case 'table':
                return <TableBlockEditor block={block} onChange={(b) => updateBlock(index, b)} />;
            default:
                return <div>Unknown block type</div>;
        }
    };

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {blocks.map((block, index) => (
                    <div key={block.id} className="bento-item" style={{ display: "flex", gap: "1rem", padding: "1rem" }}>

                        {/* Block Controls */}
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem", borderRight: "1px solid var(--border)", paddingRight: "1rem" }}>
                            <div style={{ color: "var(--muted-foreground)", cursor: "grab" }}>
                                <GripVertical size={20} />
                            </div>
                            <span style={{ fontSize: "0.75rem", fontWeight: "bold", textTransform: "uppercase", color: "var(--muted-foreground)" }}>
                                {block.type}
                            </span>
                            <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem", marginTop: "auto" }}>
                                <button onClick={() => moveBlock(index, 'up')} disabled={index === 0} style={{ padding: "0.25rem", color: index === 0 ? "var(--muted)" : "var(--foreground)" }}>
                                    <ChevronUp size={16} />
                                </button>
                                <button onClick={() => moveBlock(index, 'down')} disabled={index === blocks.length - 1} style={{ padding: "0.25rem", color: index === blocks.length - 1 ? "var(--muted)" : "var(--foreground)" }}>
                                    <ChevronDown size={16} />
                                </button>
                                <button onClick={() => removeBlock(index)} style={{ padding: "0.25rem", color: "var(--destructive)", marginTop: "0.5rem" }} title="Remove block">
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>

                        {/* Block Content */}
                        <div style={{ flex: 1 }}>
                            {renderBlockEditor(block, index)}
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Block Menu */}
            <div className="bento-item" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem", borderStyle: "dashed" }}>
                <h3 className="heading-3" style={{ margin: 0 }}>Add Content Block</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}>
                    <button onClick={() => addBlock('text')} className="btn btn-secondary" style={{ gap: "0.5rem" }}><Plus size={16} /> Text</button>
                    <button onClick={() => addBlock('image')} className="btn btn-secondary" style={{ gap: "0.5rem" }}><Plus size={16} /> Image</button>
                    <button onClick={() => addBlock('side-by-side')} className="btn btn-secondary" style={{ gap: "0.5rem" }}><Plus size={16} /> Side-by-Side</button>
                    <button onClick={() => addBlock('quote')} className="btn btn-secondary" style={{ gap: "0.5rem" }}><Plus size={16} /> Quote</button>
                    <button onClick={() => addBlock('table')} className="btn btn-secondary" style={{ gap: "0.5rem" }}><Plus size={16} /> Table</button>
                </div>
            </div>
        </div>
    );
}

function createEmptyBlock(type: BlockType): ContentBlock {
    const id = Math.random().toString(36).substring(2, 9);

    switch (type) {
        case 'text':
            return { id, type, data: { content: '' } };
        case 'image':
            return { id, type, data: { url: '', attribution: '' } };
        case 'side-by-side':
            return { id, type, data: { textContent: '', imageUrl: '', imagePosition: 'left' } };
        case 'quote':
            return { id, type, data: { quote: '' } };
        case 'table':
            return { id, type, data: { rows: [["Header 1", "Header 2"], ["Data 1", "Data 2"]], hasHeaders: true } };
    }
}
