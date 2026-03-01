"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, AlertCircle } from "lucide-react";

export const toast = (message: string, type: "error" | "success" | "info" = "info") => {
    if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("trigger-toast", { detail: { message, type } }));
    }
};

interface ToastMessage {
    id: number;
    message: string;
    type: "error" | "success" | "info";
}

export function ToastProvider() {
    const [toasts, setToasts] = useState<ToastMessage[]>([]);

    useEffect(() => {
        const handleToast = (e: Event) => {
            const customEvent = e as CustomEvent;
            const newToast = {
                id: Date.now(),
                message: customEvent.detail.message,
                type: customEvent.detail.type,
            };
            setToasts((prev) => [...prev, newToast]);

            // Auto dismiss after 5 seconds
            setTimeout(() => {
                setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
            }, 5000);
        };

        window.addEventListener("trigger-toast", handleToast);
        return () => window.removeEventListener("trigger-toast", handleToast);
    }, []);

    const removeToast = (id: number) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    };

    return (
        <div style={{
            position: "fixed",
            bottom: "2rem",
            right: "2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            zIndex: 9999,
            pointerEvents: "none",
        }}>
            <AnimatePresence>
                {toasts.map((t) => (
                    <motion.div
                        key={t.id}
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                        style={{
                            pointerEvents: "auto",
                            background: t.type === "error" ? "var(--destructive)" : "var(--card)",
                            color: t.type === "error" ? "var(--destructive-foreground)" : "var(--card-foreground)",
                            backdropFilter: "blur(12px)",
                            border: `1px solid ${t.type === "error" ? "transparent" : "var(--border)"}`,
                            padding: "1rem 1.5rem",
                            borderRadius: "1rem",
                            boxShadow: "0 20px 40px -10px rgba(0,0,0,0.2)",
                            display: "flex",
                            alignItems: "center",
                            gap: "1rem",
                            maxWidth: "400px",
                        }}
                    >
                        {t.type === "error" && <AlertCircle size={20} />}
                        <p style={{ margin: 0, fontSize: "0.875rem", fontWeight: 500, lineHeight: 1.4, flex: 1 }}>
                            {t.message}
                        </p>
                        <button
                            onClick={() => removeToast(t.id)}
                            style={{
                                color: "inherit",
                                opacity: 0.7,
                                padding: "0.25rem",
                                borderRadius: "50%",
                                display: "flex",
                                cursor: "pointer",
                                border: "none",
                                background: "none"
                            }}
                            onMouseOver={(e) => (e.currentTarget.style.opacity = "1")}
                            onMouseOut={(e) => (e.currentTarget.style.opacity = "0.7")}
                        >
                            <X size={16} />
                        </button>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}
