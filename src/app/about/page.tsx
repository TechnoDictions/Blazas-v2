"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
    return (
        <div className="article-container">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bento-item"
                style={{ padding: "3rem", margin: "2rem 0" }}
            >
                <h1 className="heading-1">About Blazas</h1>
                <p className="paragraph" style={{ fontSize: "1.125rem", color: "var(--foreground)" }}>
                    We are building the future of high-performance brand platforms. Blazas sits at the intersection of modern design,
                    performant engineering, and intelligent tools designed to elevate digital properties.
                </p>

                <h2 className="heading-2" style={{ marginTop: "3rem" }}>Our Mission</h2>
                <p className="paragraph">
                    To assemble the most capable engineering and design frameworks into an intuitive suite of products that serve the next generation of internet users. From the dynamic block-based CMS to the advanced AI-driven Merit Predictor, everything is engineered for zero-latency, seamless interactions, and striking visual presentation.
                </p>

                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "2rem",
                    marginTop: "3rem"
                }}>
                    <div className="bento-item" style={{ padding: "1.5rem", background: "var(--secondary)" }}>
                        <h3 className="heading-3">Speed</h3>
                        <p className="paragraph" style={{ margin: 0 }}>Built on Next.js 15 Turbopack for instantaneous delivery.</p>
                    </div>
                    <div className="bento-item" style={{ padding: "1.5rem", background: "var(--secondary)" }}>
                        <h3 className="heading-3">Design</h3>
                        <p className="paragraph" style={{ margin: 0 }}>Antigravity-inspired aesthetic focusing on clean typography and motion.</p>
                    </div>
                    <div className="bento-item" style={{ padding: "1.5rem", background: "var(--secondary)" }}>
                        <h3 className="heading-3">Scale</h3>
                        <p className="paragraph" style={{ margin: 0 }}>Powered by Supabase and PostgreSQL for infinite structural integrity.</p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
