"use client";

import { motion } from "framer-motion";

export default function PrivacyPolicyPage() {
    return (
        <div className="article-container">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bento-item"
                style={{ padding: "3rem", margin: "2rem 0" }}
            >
                <h1 className="heading-1">Privacy Policy</h1>
                <p className="paragraph">Last Updated: March 2026</p>

                <h2 className="heading-2" style={{ marginTop: "2rem" }}>1. Information We Collect</h2>
                <p className="paragraph">
                    We collect information you provide directly to us when you create an account, subscribe to our newsletter, or communicate with us. This may include your name, email address, and any other information you choose to provide.
                </p>

                <h2 className="heading-2" style={{ marginTop: "2rem" }}>2. How We Use Information</h2>
                <p className="paragraph">
                    We use the information we collect to deliver and improve our services, communicate with you, and ensure platform security. Your data is not sold to third-party data brokers.
                </p>

                <h2 className="heading-2" style={{ marginTop: "2rem" }}>3. Data Security</h2>
                <p className="paragraph">
                    We implement modern security measures to protect your personal information, including encryption and secure authentication protocols.
                </p>
            </motion.div>
        </div>
    );
}
