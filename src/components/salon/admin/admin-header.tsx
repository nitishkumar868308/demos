"use client";

import { useState } from "react";
import { Menu, Search, Bell, Sun, Moon, ChevronDown } from "lucide-react";

export default function AdminHeader({
    onMenu,
    light,
    onTheme,
}: {
    onMenu: () => void;
    light: boolean;
    onTheme: () => void;
}) {
    const [search, setSearch] = useState("");

    return (
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between gap-3 border-b border-white/[0.07] bg-[#171615]/95 px-4 backdrop-blur-xl sm:px-7 lg:px-9">
            <div className="flex min-w-0 items-center gap-3">
                <button
                    onClick={onMenu}
                    className="rounded-lg p-2 text-[#C9B9A8] hover:bg-white/5 lg:hidden"
                >
                    <Menu size={21} />
                </button>
                <div className="hidden items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 py-2.5 sm:flex sm:w-64">
                    <Search size={16} className="text-[#8F8275]" />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search workspace..."
                        className="w-full bg-transparent text-xs text-[#F2E8DD] outline-none placeholder:text-[#71675E]"
                    />
                    <kbd className="rounded border border-white/10 px-1.5 py-0.5 text-[9px] text-[#81766B]">⌘ K</kbd>
                </div>
                <p className="truncate text-sm font-medium text-[#E9DED2] sm:hidden">Admin Workspace</p>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                <button
                    onClick={onTheme}
                    title="Toggle theme"
                    className="rounded-xl border border-white/[0.08] p-2.5 text-[#C9B9A8] transition hover:bg-white/5"
                >
                    {light ? <Moon size={17} /> : <Sun size={17} />}
                </button>
                <button className="relative rounded-xl border border-white/[0.08] p-2.5 text-[#C9B9A8] transition hover:bg-white/5">
                    <Bell size={17} />
                    <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#C9A77D]" />
                </button>
                <div className="hidden h-8 w-px bg-white/10 sm:block" />
                <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C9A77D]/15 text-xs font-semibold text-[#E4C49C]">
                        ME
                    </div>
                    <div className="hidden sm:block">
                        <p className="text-xs font-medium text-[#F1E6DA]">Administrator</p>
                        <p className="text-[10px] text-[#8D8175]">Salon Owner</p>
                    </div>
                    <ChevronDown size={14} className="hidden text-[#8D8175] sm:block" />
                </div>
            </div>
        </header>
    );
}