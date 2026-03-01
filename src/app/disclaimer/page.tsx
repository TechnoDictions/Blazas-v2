"use client";

import { motion } from "framer-motion";

export default function DisclaimerPage() {
    return (
        <div className="article-container">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bento-item"
                style={{ padding: "3rem", margin: "2rem 0" }}
            >
                <h1 className="heading-1">Disclaimer</h1>
                <p className="paragraph">Last Updated: March 2026</p>

                <h2 className="heading-2" style={{ marginTop: "2rem" }}>General Information</h2>
                <p className="paragraph">
                    The information provided by Blazas on this website is for general informational purposes only. All information on the site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the site.
                </p>

                <h2 className="heading-2" style={{ marginTop: "2rem" }}>External Links</h2>
                <p className="paragraph">
                    The site may contain links to other websites or content belonging to or originating from third parties. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability or completeness by us.
                </p>

                <h2 className="heading-2" style={{ marginTop: "2rem" }}>Professional Advice</h2>
                <p className="paragraph">
                    The site cannot and does not contain professional engineering, legal, or financial advice. The engineering and architectural paradigms discussed are provided for generalized informational and educational purposes only and are not a substitute for professional advice.
                </p>
            </motion.div>
        </div>
    );
}
