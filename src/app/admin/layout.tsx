import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LogOut, LayoutDashboard, FileText, Settings, Wrench } from "lucide-react";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    return (
        <div style={{ display: "flex", minHeight: "calc(100vh - 4rem)" }}>
            {/* Sidebar Navigation */}
            <aside
                style={{
                    width: "250px",
                    borderRight: "1px solid var(--border)",
                    backgroundColor: "var(--card)",
                    padding: "1.5rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "2rem",
                }}
            >
                <div style={{ paddingBottom: "1.5rem", borderBottom: "1px solid var(--border)" }}>
                    <p className="paragraph" style={{ margin: 0, fontSize: "0.875rem" }}>Logged in as:</p>
                    <p style={{ fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={user.email}>
                        {user.email}
                    </p>
                </div>

                <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <Link href="/admin" className="btn btn-secondary" style={{ justifyContent: "flex-start", gap: "0.75rem" }}>
                        <LayoutDashboard size={18} />
                        Dashboard
                    </Link>
                    <Link href="/admin/articles" className="btn btn-secondary" style={{ justifyContent: "flex-start", gap: "0.75rem" }}>
                        <FileText size={18} />
                        Articles
                    </Link>
                    <Link href="/admin/tools" className="btn btn-secondary" style={{ justifyContent: "flex-start", gap: "0.75rem" }}>
                        <Wrench size={18} />
                        Tools
                    </Link>
                    <Link href="/admin/settings" className="btn btn-secondary" style={{ justifyContent: "flex-start", gap: "0.75rem" }}>
                        <Settings size={18} />
                        Settings
                    </Link>
                </nav>

                <div style={{ marginTop: "auto" }}>
                    <form action="/auth/signout" method="post">
                        <button type="submit" className="btn" style={{ width: "100%", justifyContent: "flex-start", gap: "0.75rem", color: "var(--destructive)", border: "1px solid var(--destructive)" }}>
                            <LogOut size={18} />
                            Sign Out
                        </button>
                    </form>
                </div>
            </aside>

            {/* Main Content Area */}
            <main style={{ flex: 1, padding: "2rem", overflowY: "auto" }}>
                <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
                    {children}
                </div>
            </main>
        </div>
    );
}
