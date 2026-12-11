
"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Toaster, toast } from "react-hot-toast";
import ClientProvider, { useBarberClient } from "./client-provider";
import ClientSidebar from "./client-sidebar";
import ClientHeader from "./client-header";

function ClientWorkspace({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const { user, loading } = useBarberClient();
    const [menuOpen, setMenuOpen] = useState(false);

    const isAuthPage = pathname === "/barbershop/client/login" || pathname === "/barbershop/client/signup";

    useEffect(() => {
        if (loading) return;
        if (!user && !isAuthPage) router.replace("/barbershop/client/login");
        if (user && isAuthPage) router.replace("/barbershop/client");
    }, [user, loading, isAuthPage, router]);

    useEffect(() => {
        const handler = () => toast("No new notifications.");
        window.addEventListener("tgd-client-notifications", handler);
        return () => window.removeEventListener("tgd-client-notifications", handler);
    }, []);

    if (loading || (!user && !isAuthPage) || (user && isAuthPage)) {
        return <div className="flex min-h-screen items-center justify-center bg-[var(--client-bg)]"><div className="size-10 animate-spin rounded-full border-2 border-[var(--client-border)] border-t-[var(--client-primary)]" /></div>;
    }

    if (isAuthPage) {
        return (
            <>
                {children}
                <Toaster position="top-right" />
            </>
        );
    }

    return (
        <div className="min-h-screen bg-[var(--client-bg)]">
            <ClientSidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
            <div className="min-h-screen lg:pl-[270px]">
                <ClientHeader onMenu={() => setMenuOpen(true)} />
                <main className="mx-auto max-w-[1600px] p-5 md:p-8">{children}</main>
            </div>
            <Toaster position="top-right" />
        </div>
    );
}

export default function ClientShell({ children }: { children: ReactNode }) {
    return (
        <ClientProvider>
            <ClientWorkspace>{children}</ClientWorkspace>
        </ClientProvider>
    );
}
