"use client";

import Link from "next/link";
import { MoveRight } from "lucide-react";
import { motion } from "framer-motion";

export default function NotFound() {
    return (
        <div style={{ minHeight: "80vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "2rem" }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.5rem", maxWidth: "400px" }}
            >
                <div style={{
                    fontSize: "8rem",
                    fontWeight: 900,
                    lineHeight: 1,
                    background: "linear-gradient(135deg, var(--foreground) 0%, var(--muted-foreground) 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                }}>
                    404
                </div>

                <h1 className="heading-2" style={{ margin: 0 }}>Page Not Found</h1>

                <p className="paragraph" style={{ color: "var(--muted-foreground)" }}>
                    The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                </p>

                <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
                    <Link href="/" className="btn btn-primary" style={{ gap: "0.5rem" }}>
                        Go Home <MoveRight size={16} />
                    </Link>
                    <Link href="/articles" className="btn btn-secondary">
                        Browse Articles
                    </Link>
                </div>
            </motion.div>
        </div>
    );
}
