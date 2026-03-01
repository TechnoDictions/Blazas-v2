"use client";

import { motion } from "framer-motion";

export default function TermsConditionsPage() {
    return (
        <div className="article-container">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bento-item"
                style={{ padding: "3rem", margin: "2rem 0" }}
            >
                <h1 className="heading-1">Terms & Conditions</h1>
                <p className="paragraph">Last Updated: March 2026</p>

                <h2 className="heading-2" style={{ marginTop: "2rem" }}>1. Acceptance of Terms</h2>
                <p className="paragraph">
                    By accessing and using the Blazas platform, you accept and agree to be bound by the terms and provision of this agreement.
                </p>

                <h2 className="heading-2" style={{ marginTop: "2rem" }}>2. Use License</h2>
                <p className="paragraph">
                    Permission is granted to temporarily view the materials on Blazas's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.
                </p>

                <h2 className="heading-2" style={{ marginTop: "2rem" }}>3. Limitations</h2>
                <p className="paragraph">
                    In no event shall Blazas or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Blazas's website.
                </p>
            </motion.div>
        </div>
    );
}
