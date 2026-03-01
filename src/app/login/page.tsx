"use client";

import { createClient } from "@/lib/supabase/client";
import { motion } from "framer-motion";

export default function LoginPage() {
    const supabase = createClient();

    const handleGoogleLogin = async () => {
        const { error } = await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: `${location.origin}/auth/callback`,
            },
        });

        if (error) {
            console.error("Login failed:", error.message);
        }
    };

    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "calc(100vh - 4rem)",
                padding: "1.5rem",
            }}
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bento-item"
                style={{
                    width: "100%",
                    maxWidth: "400px",
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    gap: "1.5rem",
                }}
            >
                <h1 className="heading-2" style={{ margin: 0 }}>
                    Admin Login
                </h1>
                <p className="paragraph" style={{ margin: 0 }}>
                    Access restricted to authorized platform administrators.
                </p>

                <button
                    onClick={handleGoogleLogin}
                    className="btn btn-primary"
                    style={{ width: "100%", padding: "0.75rem" }}
                >
                    Sign in with Google
                </button>
            </motion.div>
        </div>
    );
}
