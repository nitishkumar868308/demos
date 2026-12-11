"use client";

import { ReactNode, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Toaster } from "react-hot-toast";
import AdminSidebar from "./admin-sidebar";
import AdminHeader from "./admin-header";
import { getCurrentAdmin } from "@/lib/salon/admin-portal";

export default function AdminShell({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const isLogin = pathname === "/salon/admin/login";

    const [ready, setReady] = useState(false);
    const [authenticated, setAuthenticated] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [light, setLight] = useState(false);

    useEffect(() => {
        const admin = getCurrentAdmin();

        if (!admin && !isLogin) {
            router.replace("/salon/admin/login");
            return;
        }

        if (admin && isLogin) {
            router.replace("/salon/admin");
            return;
        }

        setAuthenticated(Boolean(admin));
        setReady(true);
    }, [pathname, router, isLogin]);

    useEffect(() => {
        const saved = localStorage.getItem("maison_elan_admin_theme");
        setLight(saved === "light");
    }, []);

    function toggleTheme() {
        setLight((current) => {
            const next = !current;
            localStorage.setItem("maison_elan_admin_theme", next ? "light" : "dark");
            return next;
        });
    }

    if (!ready) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#11100F]">
                <div className="text-center">
                    <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-2 border-[#C9A77D] border-t-transparent" />
                    <p className="text-sm text-[#B5A797]">Preparing your workspace...</p>
                </div>
            </div>
        );
    }

    if (isLogin) {
        return (
            <>
                <Toaster position="top-right" />
                {children}
            </>
        );
    }

    if (!authenticated) return null;

    return (
        <div className={light ? "admin-light min-h-screen bg-[#F5F1EB] text-[#28231F]" : "min-h-screen bg-[#11100F] text-[#F1E8DE]"}>
            <Toaster position="top-right" />
            <div className="flex min-h-screen">
                <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
                <div className="min-w-0 flex-1">
                    <AdminHeader
                        onMenu={() => setSidebarOpen(true)}
                        light={light}
                        onTheme={toggleTheme}
                    />
                    <main className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-7 lg:px-9 lg:py-8">
                        {children}
                    </main>
                </div>
            </div>

            <style jsx global>{`
        .admin-light {
          color-scheme: light;
        }
        .admin-light header {
          background: rgba(255,255,255,.94);
          border-color: #E7DED3;
        }
        .admin-light aside {
          background: #FFFCF8;
          border-color: #E7DED3;
        }
        .admin-light main {
          color: #28231F;
        }
        .admin-light .admin-card {
          background: #FFFFFF;
          border-color: #E7DED3;
        }
        .admin-light .admin-muted {
          color: #81766B;
        }
        .admin-light input,
        .admin-light select,
        .admin-light textarea {
          background: #FFFFFF;
          color: #28231F;
          border-color: #DED4C8;
        }
      `}</style>
        </div>
    );
}