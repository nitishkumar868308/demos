"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    CalendarDays,
    Heart,
    UserRound,
    Settings,
    LogOut,
    Scissors,
    X,
} from "lucide-react";
import { logoutClient } from "@/lib/salon/client-portal";
import { useState } from "react";

const links = [
    { label: "Overview", href: "/salon/client", icon: LayoutDashboard },
    { label: "My Bookings", href: "/salon/client/bookings", icon: CalendarDays },
    { label: "Favourites", href: "/salon/client/favorites", icon: Heart },
    { label: "My Profile", href: "/salon/client/profile", icon: UserRound },
    { label: "Settings", href: "/salon/client/settings", icon: Settings },
];

export default function SalonClientSidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const [open, setOpen] = useState(false);

    function handleLogout() {
        logoutClient();
        router.replace("/salon/client/login");
    }

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="fixed left-4 top-4 z-40 rounded-xl border border-white/10 bg-[#211E1B] p-3 text-white lg:hidden"
                aria-label="Open navigation"
            >
                <Scissors size={19} />
            </button>

            {open && (
                <button
                    aria-label="Close navigation overlay"
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 z-40 bg-black/70 lg:hidden"
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-white/10 bg-[#191715] px-5 py-7 transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="mb-12 flex items-center justify-between">
                    <Link href="/salon" className="block">
                        <span className="font-serif text-2xl tracking-[0.16em] text-[#E8C8A7]">
                            MAISON ÉLAN
                        </span>
                        <span className="mt-1 block text-[9px] uppercase tracking-[0.3em] text-[#91877D]">
                            Client Private Lounge
                        </span>
                    </Link>
                    <button
                        onClick={() => setOpen(false)}
                        className="rounded-lg p-2 text-[#B6ACA2] hover:bg-white/5 lg:hidden"
                        aria-label="Close navigation"
                    >
                        <X size={18} />
                    </button>
                </div>

                <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#82796F]">
                    Your account
                </p>

                <nav className="space-y-1">
                    {links.map(({ label, href, icon: Icon }) => {
                        const active =
                            pathname === href ||
                            (href !== "/salon/client" && pathname.startsWith(href));

                        return (
                            <Link
                                key={href}
                                href={href}
                                onClick={() => setOpen(false)}
                                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${active
                                        ? "bg-[#B58A65]/15 text-[#E8C8A7]"
                                        : "text-[#AAA198] hover:bg-white/5 hover:text-white"
                                    }`}
                            >
                                <Icon size={17} strokeWidth={1.7} />
                                {label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="mt-auto border-t border-white/10 pt-5">
                    <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-[#B8A69A] transition hover:bg-red-500/10 hover:text-red-300"
                    >
                        <LogOut size={17} />
                        Sign out
                    </button>
                    <p className="mt-5 px-3 text-[10px] tracking-wide text-[#706961]">
                        © 2026 MAISON ÉLAN
                    </p>
                </div>
            </aside>
        </>
    );
}