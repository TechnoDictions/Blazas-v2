"use client";

import Link from "next/link";
import Image from "next/image";
import { ThemeToggle } from "./theme-toggle";
import { Search, Menu, X, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { User } from "@supabase/supabase-js";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./header.module.css";

export default function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [user, setUser] = useState<User | null>(null);
    const [userRole, setUserRole] = useState<string>("user");
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const profileRef = useRef<HTMLDivElement>(null);
    const supabase = createClient();

    // Close dropdowns when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
                setIsProfileOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Fetch user and role on mount
    useEffect(() => {
        async function fetchUser() {
            const { data: { session } } = await supabase.auth.getSession();
            if (session?.user) {
                setUser(session.user);

                // Fetch role from users table
                const { data } = await supabase
                    .from('users')
                    .select('role')
                    .eq('id', session.user.id)
                    .single();

                if (data?.role) {
                    setUserRole(data.role);
                }
            }
        }
        fetchUser();

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
            if (session?.user) {
                setUser(session.user);
                const { data } = await supabase.from('users').select('role').eq('id', session.user.id).single();
                if (data?.role) setUserRole(data.role);
            } else {
                setUser(null);
                setUserRole("user");
            }
        });

        return () => subscription.unsubscribe();
    }, [supabase]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        setIsProfileOpen(false);
        window.location.href = '/';
    };

    return (
        <header className={styles.header}>
            <div className={styles.container}>
                {/* Logo */}
                <Link href="/" className={styles.logo}>
                    <Image src="/logo.svg" alt="Blazas Logo" width={140} height={40} style={{ objectFit: 'contain' }} priority />
                </Link>

                {/* Desktop Navigation */}
                <nav className={styles.desktopNav}>
                    <Link href="/" className={styles.navLink}>Home</Link>
                    <Link href="/about" className={styles.navLink}>About</Link>
                    <Link href="/contact" className={styles.navLink}>Contact</Link>
                    <Link href="/articles" className={styles.navLink}>Articles</Link>
                    <Link href="/tools" className={styles.navLink}>Tools</Link>

                    <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border)', margin: '0 0.5rem' }} />

                    <Link href="/search" className={styles.searchButton} aria-label="Search">
                        <Search size={18} />
                    </Link>

                    <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border)', margin: '0 0.5rem' }} />

                    <ThemeToggle />

                    <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border)', margin: '0 0.5rem' }} />

                    {user ? (
                        <div className={styles.dropdownContainer} ref={profileRef} style={{ display: 'flex', alignItems: 'center' }}>
                            <button
                                onClick={() => setIsProfileOpen(!isProfileOpen)}
                                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center', borderRadius: '50%', overflow: 'hidden' }}
                            >
                                {user.user_metadata?.avatar_url ? (
                                    <Image src={user.user_metadata.avatar_url} alt="User Avatar" width={32} height={32} style={{ borderRadius: '50%' }} />
                                ) : (
                                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--primary)', color: 'var(--primary-foreground)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                                        {user.email?.charAt(0).toUpperCase()}
                                    </div>
                                )}
                            </button>

                            <AnimatePresence>
                                {isProfileOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        transition={{ duration: 0.2 }}
                                        className={styles.dropdownMenu}
                                        style={{ right: 0, left: 'auto', transform: 'none' }}
                                    >
                                        <div style={{ padding: '0.5rem 0.75rem', borderBottom: '1px solid var(--border)', marginBottom: '0.25rem' }}>
                                            <p style={{ margin: 0, fontSize: '0.875rem', fontWeight: 600, color: 'var(--foreground)' }}>{user.user_metadata?.full_name || 'User'}</p>
                                            <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--muted-foreground)', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '180px' }}>{user.email}</p>
                                        </div>

                                        {userRole === 'admin' && (
                                            <Link href="/admin" className={styles.dropdownItem} onClick={() => setIsProfileOpen(false)}>Admin Panel</Link>
                                        )}

                                        <button onClick={handleLogout} className={styles.dropdownItem} style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer' }}>
                                            Logout
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <Link href="/login" className="btn btn-secondary" style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}>
                            Login
                        </Link>
                    )}
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className={styles.mobileMenuButton}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.nav
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className={styles.mobileNav}
                    >
                        <div className={styles.mobileNavContent}>
                            <Link href="/" className={styles.mobileNavLink} onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
                            <Link href="/about" className={styles.mobileNavLink} onClick={() => setIsMobileMenuOpen(false)}>About</Link>
                            <Link href="/contact" className={styles.mobileNavLink} onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
                            <Link href="/articles" className={styles.mobileNavLink} onClick={() => setIsMobileMenuOpen(false)}>Articles</Link>
                            <Link href="/tools" className={styles.mobileNavLink} onClick={() => setIsMobileMenuOpen(false)}>Tools</Link>

                            <div className={styles.mobileThemeToggle}>
                                <span className="paragraph" style={{ margin: 0 }}>Theme</span>
                                <ThemeToggle />
                            </div>

                            <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {user ? (
                                    <>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 0' }}>
                                            {user.user_metadata?.avatar_url ? (
                                                <Image src={user.user_metadata.avatar_url} alt="User Avatar" width={32} height={32} style={{ borderRadius: '50%' }} />
                                            ) : (
                                                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--primary)', color: 'var(--primary-foreground)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                                                    {user.email?.charAt(0).toUpperCase()}
                                                </div>
                                            )}
                                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--foreground)' }}>{user.user_metadata?.full_name || 'User'}</span>
                                                <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>{user.email}</span>
                                            </div>
                                        </div>

                                        {userRole === 'admin' && (
                                            <Link href="/admin" className={styles.mobileNavLink} onClick={() => setIsMobileMenuOpen(false)}>Admin Panel</Link>
                                        )}

                                        <button onClick={handleLogout} className={styles.mobileNavLink} style={{ background: 'none', border: 'none', textAlign: 'left', width: '100%' }}>
                                            Logout
                                        </button>
                                    </>
                                ) : (
                                    <Link href="/login" className="btn btn-primary" style={{ textAlign: 'center', width: '100%' }} onClick={() => setIsMobileMenuOpen(false)}>
                                        Login
                                    </Link>
                                )}
                            </div>
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
}
