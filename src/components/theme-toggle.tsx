"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun, Monitor } from "lucide-react";
import styles from "./theme-toggle.module.css";

export function ThemeToggle() {
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme();

    // useEffect only runs on the client, so now we can safely show the UI
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div className={styles.togglePlaceholder} aria-hidden="true" />;
    }

    const cycleTheme = () => {
        if (theme === 'light') setTheme('dark');
        else if (theme === 'dark') setTheme('system');
        else setTheme('light');
    };

    const getPillTransform = () => {
        if (theme === 'light') return 'translateX(0px)';
        if (theme === 'system') return 'translateX(28px)';
        if (theme === 'dark') return 'translateX(56px)';
        return 'translateX(28px)'; // fallback center
    };

    return (
        <div
            className={styles.toggleContainer}
            onClick={cycleTheme}
            role="button"
            tabIndex={0}
            aria-label="Toggle theme"
            onKeyDown={(e) => { if (e.key === 'Enter') cycleTheme() }}
        >
            <div className={styles.activePill} style={{ transform: getPillTransform() }} />

            <div className={`${styles.toggleButton} ${theme === "light" ? styles.active : ""}`} title="Light theme">
                <Sun size={14} />
            </div>

            <div className={`${styles.toggleButton} ${theme === "system" ? styles.active : ""}`} title="System theme">
                <Monitor size={14} />
            </div>

            <div className={`${styles.toggleButton} ${theme === "dark" ? styles.active : ""}`} title="Dark theme">
                <Moon size={14} />
            </div>
        </div>
    );
}
