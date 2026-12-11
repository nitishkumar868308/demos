"use client";

import { useEffect, useState } from "react";
import { Bell, ChevronDown, UserRound } from "lucide-react";
import Link from "next/link";
import { getCurrentClient } from "@/lib/salon/client-portal";

export default function SalonClientHeader() {
    const [name, setName] = useState("Guest");

    useEffect(() => {
        const user = getCurrentClient();
        if (user) setName(user.name);
    }, []);

    return (
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-white/10 bg-[#11100F]/95 px-5 backdrop-blur-xl sm:px-8">
            <div className="pl-12 lg:pl-0">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#94877B]">
                    Maison Élan / Client Lounge
                </p>
                <p className="mt-1 text-sm text-[#EDE5DA]">
                    Welcome back, <span className="font-medium text-[#D6B18D]">{name}</span>
                </p>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
                <button
                    aria-label="Notifications"
                    className="relative rounded-full border border-white/10 p-2.5 text-[#B9AEA3] hover:bg-white/5"
                >
                    <Bell size={17} />
                    <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#D7A77B]" />
                </button>
                <Link
                    href="/salon/client/profile"
                    className="flex items-center gap-2 rounded-full border border-white/10 p-1.5 pr-3 hover:bg-white/5"
                >
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-[#B58A65]/20 text-[#E8C8A7]">
                        <UserRound size={16} />
                    </span>
                    <span className="hidden text-xs text-[#D9D0C7] sm:inline">My Account</span>
                    <ChevronDown size={14} className="hidden text-[#94877B] sm:block" />
                </Link>
            </div>
        </header>
    );
}