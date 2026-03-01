"use client";

import { motion } from "framer-motion";

export default function ContactPage() {
    return (
        <div className="article-container" style={{ maxWidth: "600px" }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bento-item"
                style={{ padding: "3rem", margin: "2rem 0" }}
            >
                <h1 className="heading-1">Contact Us</h1>
                <p className="paragraph">
                    Have a question about our platform or tools? We'd love to hear from you. Fill out the form below or reach out via email.
                </p>

                <form style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginTop: "2rem" }} onSubmit={(e) => e.preventDefault()}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                        <label htmlFor="name" style={{ fontSize: "0.875rem", fontWeight: 500 }}>Name</label>
                        <input type="text" id="name" style={{
                            padding: "0.75rem",
                            borderRadius: "var(--radius)",
                            border: "1px solid var(--border)",
                            background: "var(--secondary)",
                            color: "var(--foreground)"
                        }} placeholder="John Doe" />
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                        <label htmlFor="email" style={{ fontSize: "0.875rem", fontWeight: 500 }}>Email Address</label>
                        <input type="email" id="email" style={{
                            padding: "0.75rem",
                            borderRadius: "var(--radius)",
                            border: "1px solid var(--border)",
                            background: "var(--secondary)",
                            color: "var(--foreground)"
                        }} placeholder="you@example.com" />
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                        <label htmlFor="message" style={{ fontSize: "0.875rem", fontWeight: 500 }}>Message</label>
                        <textarea id="message" rows={5} style={{
                            padding: "0.75rem",
                            borderRadius: "var(--radius)",
                            border: "1px solid var(--border)",
                            background: "var(--secondary)",
                            color: "var(--foreground)",
                            resize: "vertical"
                        }} placeholder="How can we help?"></textarea>
                    </div>

                    <button className="btn btn-primary" style={{ marginTop: "1rem", padding: "1rem" }}>
                        Send Message
                    </button>
                </form>
            </motion.div>
        </div>
    );
}
