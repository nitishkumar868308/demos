
"use client";

import { Menu, Sun, Moon, Bell } from "lucide-react";
import { useBarberClient } from "./client-provider";

export default function ClientHeader({ onMenu }: { onMenu: () => void }) {
    const { theme, setTheme, user } = useBarberClient();

    return (
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[var(--client-border)] bg-[var(--client-surface)]/95 px-5 backdrop-blur md:px-8">
            <div className="flex items-center gap-4">
                <button onClick={onMenu} className="text-[var(--client-muted)] lg:hidden"><Menu size={23} /></button>
                <div>
                    <p className="text-sm font-bold text-[var(--client-text)]">Client Portal</p>
                    <p className="mt-1 text-xs text-[var(--client-muted)]">Welcome back, {user?.name?.split(" ")[0] || "Gentleman"}</p>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <button aria-label="Notifications" onClick={() => window.dispatchEvent(new Event("tgd-client-notifications"))} className="relative flex size-10 items-center justify-center border border-[var(--client-border)] text-[var(--client-muted)]">
                    <Bell size={18} />
                </button>
                <button aria-label="Toggle theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="flex size-10 items-center justify-center border border-[var(--client-border)] text-[var(--client-muted)]">
                    {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                </button>
                <div className="flex size-10 items-center justify-center rounded-full bg-[var(--client-primary)] font-bold text-white">{user?.name?.charAt(0).toUpperCase() || "G"}</div>
            </div>
        </header>
    );
}
