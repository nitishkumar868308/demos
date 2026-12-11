"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard, CalendarDays, Users, Scissors, UserRound,
    BadgePercent, Images, Star, MessageSquare, ChartNoAxesCombined,
    Settings, LogOut, X, Sparkles, PanelLeftClose,
} from "lucide-react";
import { adminLogout } from "@/lib/salon/admin-portal";

const navigation = [
    { label: "Overview", href: "/salon/admin", icon: LayoutDashboard },
    { label: "Appointments", href: "/salon/admin/appointments", icon: CalendarDays },
    { label: "Customers", href: "/salon/admin/customers", icon: Users },
    { label: "Services", href: "/salon/admin/services", icon: Scissors },
    { label: "Stylists & Team", href: "/salon/admin/stylists", icon: UserRound },
    { label: "Offers & Coupons", href: "/salon/admin/offers", icon: BadgePercent },
    { label: "Gallery", href: "/salon/admin/gallery", icon: Images },
    { label: "Reviews", href: "/salon/admin/reviews", icon: Star },
    { label: "Messages", href: "/salon/admin/messages", icon: MessageSquare },
    { label: "Reports", href: "/salon/admin/reports", icon: ChartNoAxesCombined },
    { label: "Settings", href: "/salon/admin/settings", icon: Settings },
];

export default function AdminSidebar({
    open,
    onClose,
}: {
    open: boolean;
    onClose: () => void;
}) {
    const pathname = usePathname();
    const router = useRouter();

    function logout() {
        adminLogout();
        router.replace("/salon/admin/login");
    }

    return (
        <>
            {open && (
                <button
                    aria-label="Close sidebar"
                    onClick={onClose}
                    className="fixed inset-0 z-40 bg-black/70 lg:hidden"
                />
            )}

            <aside className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-white/[0.07] bg-[#171615] transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"
                }`}>
                <div className="flex h-[82px] items-center justify-between border-b border-white/[0.07] px-6">
                    <Link href="/salon/admin" className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C9A77D] text-[#211B15]">
                            <Scissors size={21} />
                        </div>
                        <div>
                            <p className="font-serif text-lg tracking-[0.13em] text-[#F4E9DC]">MAISON ÉLAN</p>
                            <p className="text-[9px] tracking-[0.25em] text-[#A58B70]">ADMIN STUDIO</p>
                        </div>
                    </Link>
                    <button onClick={onClose} className="text-[#A99C8E] lg:hidden">
                        <X size={20} />
                    </button>
                </div>

                <div className="px-5 pb-2 pt-6">
                    <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#74695F]">
                        Workspace
                    </p>
                </div>

                <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-5">
                    {navigation.map(({ label, href, icon: Icon }) => {
                        const active =
                            pathname === href ||
                            (href !== "/salon/admin" && pathname.startsWith(href));

                        return (
                            <Link
                                key={href}
                                href={href}
                                onClick={onClose}
                                className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] transition ${active
                                        ? "bg-[#C9A77D]/[0.13] font-semibold text-[#E6C69F]"
                                        : "text-[#A99F94] hover:bg-white/[0.045] hover:text-[#F4E9DC]"
                                    }`}
                            >
                                <Icon size={18} strokeWidth={1.8} />
                                <span>{label}</span>
                                {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#C9A77D]" />}
                            </Link>
                        );
                    })}
                </nav>

                <div className="border-t border-white/[0.07] p-4">
                    <div className="mb-3 rounded-xl border border-[#C9A77D]/15 bg-[#C9A77D]/[0.06] p-3">
                        <div className="mb-1 flex items-center gap-2 text-[#D6B58E]">
                            <Sparkles size={14} />
                            <span className="text-xs font-medium">Maison Élan Studio</span>
                        </div>
                        <p className="text-[11px] leading-5 text-[#93877A]">
                            Your salon, beautifully managed.
                        </p>
                    </div>
                    <button
                        onClick={logout}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-[#B9A99A] transition hover:bg-red-400/10 hover:text-red-300"
                    >
                        <LogOut size={17} /> Sign out
                    </button>
                </div>
            </aside>
        </>
    );
}