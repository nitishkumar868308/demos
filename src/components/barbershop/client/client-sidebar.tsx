
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard, CalendarDays, UserRound, Settings,
    Scissors, LogOut, X, Crown,
} from "lucide-react";
import { useBarberClient } from "./client-provider";

const links = [
    { href: "/barbershop/client", label: "Overview", icon: LayoutDashboard },
    { href: "/barbershop/client/bookings", label: "My Bookings", icon: CalendarDays },
    { href: "/barbershop/client/profile", label: "My Profile", icon: UserRound },
    { href: "/barbershop/client/settings", label: "Settings", icon: Settings },
];

export default function ClientSidebar({
    open,
    onClose,
}: {
    open: boolean;
    onClose: () => void;
}) {
    const pathname = usePathname();
    const { logout, user } = useBarberClient();

    return (
        <>
            {open && <button aria-label="Close menu overlay" onClick={onClose} className="fixed inset-0 z-40 bg-black/60 lg:hidden" />}

            <aside className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-[var(--client-border)] bg-[var(--client-surface)] transition-transform duration-300 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
                <div className="flex h-20 items-center justify-between border-b border-[var(--client-border)] px-6">
                    <Link href="/barbershop" className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center bg-[var(--client-primary)] text-white"><Scissors size={20} /></div>
                        <div>
                            <p className="text-sm font-bold tracking-wider text-[var(--client-text)]">THE GENTLEMEN'S</p>
                            <p className="text-xs tracking-[.25em] text-[var(--client-primary)]">DEN · CLIENT</p>
                        </div>
                    </Link>
                    <button onClick={onClose} className="lg:hidden"><X size={20} /></button>
                </div>

                <div className="border-b border-[var(--client-border)] p-5">
                    <div className="flex items-center gap-3">
                        <div className="flex size-11 items-center justify-center rounded-full bg-[var(--client-primary)] text-lg font-bold text-white">{user?.name?.charAt(0).toUpperCase() || "G"}</div>
                        <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-[var(--client-text)]">{user?.name || "Guest"}</p>
                            <p className="text-xs text-[var(--client-muted)]">Member Account</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 space-y-2 p-4">
                    <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[.25em] text-[var(--client-muted)]">Workspace</p>
                    {links.map((link) => {
                        const Icon = link.icon;
                        const active = pathname === link.href;
                        return (
                            <Link key={link.href} href={link.href} onClick={onClose} className={`flex items-center gap-3 px-4 py-3.5 text-sm transition ${active ? "bg-[var(--client-primary)] text-white" : "text-[var(--client-muted)] hover:bg-[var(--client-bg)] hover:text-[var(--client-text)]"}`}>
                                <Icon size={18} /> {link.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="border-t border-[var(--client-border)] p-4">
                    <Link href="/barbershop" className="mb-2 flex items-center gap-3 px-4 py-3 text-sm text-[var(--client-muted)] hover:text-[var(--client-primary)]"><Crown size={18} /> Visit Website</Link>
                    <button onClick={logout} className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10"><LogOut size={18} /> Logout</button>
                </div>
            </aside>
        </>
    );
}
