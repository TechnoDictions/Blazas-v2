import { TableBlock } from "@/types/editor";
import { Plus, Trash2 } from "lucide-react";

interface Props {
    block: TableBlock;
    onChange: (block: TableBlock) => void;
}

export function TableBlockEditor({ block, onChange }: Props) {
    const minRows = 2;
    const minCols = 2;

    const addRow = () => {
        const cols = block.data.rows[0]?.length || minCols;
        const newRow = Array(cols).fill("");
        onChange({
            ...block,
            data: { ...block.data, rows: [...block.data.rows, newRow] }
        });
    };

    const addColumn = () => {
        const newRows = block.data.rows.map(row => [...row, ""]);
        onChange({
            ...block,
            data: { ...block.data, rows: newRows }
        });
    };

    const removeRow = (index: number) => {
        if (block.data.rows.length <= minRows) return;
        const newRows = block.data.rows.filter((_, i) => i !== index);
        onChange({ ...block, data: { ...block.data, rows: newRows } });
    };

    const removeColumn = (index: number) => {
        if (block.data.rows[0].length <= minCols) return;
        const newRows = block.data.rows.map(row => row.filter((_, i) => i !== index));
        onChange({ ...block, data: { ...block.data, rows: newRows } });
    };

    const updateCell = (rowIndex: number, colIndex: number, value: string) => {
        const newRows = [...block.data.rows];
        newRows[rowIndex][colIndex] = value;
        onChange({ ...block, data: { ...block.data, rows: newRows } });
    };

    // Ensure we start with a grid if empty
    if (!block.data.rows || block.data.rows.length === 0) {
        block.data.rows = [
            ["Header 1", "Header 2"],
            ["Data 1", "Data 2"]
        ];
    }

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--muted-foreground)" }}>Table Configuration</span>
                <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem" }}>
                    <input
                        type="checkbox"
                        checked={block.data.hasHeaders}
                        onChange={(e) => onChange({ ...block, data: { ...block.data, hasHeaders: e.target.checked } })}
                    />
                    Use First Row as Headers
                </label>
            </div>

            <div style={{ overflowX: "auto", border: "1px solid var(--border)", borderRadius: "var(--radius)" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <tbody>
                        {block.data.rows.map((row, rowIndex) => (
                            <tr key={rowIndex} style={{ borderBottom: "1px solid var(--border)" }}>
                                {row.map((cell, colIndex) => (
                                    <td key={colIndex} style={{ padding: "0" }}>
                                        <div style={{ display: "flex" }}>
                                            <input
                                                type="text"
                                                value={cell}
                                                onChange={(e) => updateCell(rowIndex, colIndex, e.target.value)}
                                                style={{
                                                    width: "100%",
                                                    padding: "0.75rem",
                                                    border: "none",
                                                    borderRight: colIndex < row.length - 1 ? "1px solid var(--border)" : "none",
                                                    background: block.data.hasHeaders && rowIndex === 0 ? "var(--secondary)" : "transparent",
                                                    color: "var(--foreground)",
                                                    fontWeight: block.data.hasHeaders && rowIndex === 0 ? 600 : 400,
                                                    outline: "none"
                                                }}
                                                placeholder={`Cell ${rowIndex + 1}-${colIndex + 1}`}
                                            />
                                            {rowIndex === 0 && row.length > minCols && (
                                                <button
                                                    onClick={() => removeColumn(colIndex)}
                                                    style={{ padding: "0 0.5rem", color: "var(--destructive)", background: "transparent", border: "none" }}
                                                    title="Remove Column"
                                                ><Trash2 size={14} /></button>
                                            )}
                                        </div>
                                    </td>
                                ))}
                                {block.data.rows.length > minRows && (
                                    <td style={{ width: "40px", textAlign: "center", padding: 0 }}>
                                        <button
                                            onClick={() => removeRow(rowIndex)}
                                            style={{ color: "var(--destructive)", padding: "0.5rem" }}
                                            title="Remove Row"
                                        ><Trash2 size={16} /></button>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div style={{ display: "flex", gap: "1rem" }}>
                <button onClick={addRow} className="btn btn-secondary" style={{ flex: 1, gap: "0.5rem" }}>
                    <Plus size={16} /> Add Row
                </button>
                <button onClick={addColumn} className="btn btn-secondary" style={{ flex: 1, gap: "0.5rem" }}>
                    <Plus size={16} /> Add Column
                </button>
            </div>
        </div>
    );
}
