"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { SalonButton } from "../ui/salon-button";
import { SalonThemeToggle } from "../ui/salon-theme-toggle";

const links = [
    { label: "Home", href: "/salon" },
    { label: "Our Story", href: "/salon/about" },
    { label: "Services", href: "/salon/services" },
    { label: "Stylists", href: "/salon/stylists" },
    { label: "Gallery", href: "/salon/gallery" },
    { label: "Offers", href: "/salon/offers" },
    { label: "Contact", href: "/salon/contact" },
];

export function SalonHeader() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="relative z-50 border-b border-current/10 bg-[#171513] text-[#F5F0E8]">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
                <Link href="/salon" className="leading-none">
                    <span className="block font-serif text-2xl tracking-[0.12em]">
                        MAISON <span className="text-[#C6A477]">ÉLAN</span>
                    </span>
                    <span className="mt-2 block text-[8px] uppercase tracking-[0.42em] text-current/50">
                        Hair · Beauty · Artistry
                    </span>
                </Link>

                <nav className="hidden items-center gap-6 xl:flex">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-[9px] font-medium uppercase tracking-[0.15em] text-current/65 transition hover:text-[#C6A477]"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="hidden items-center gap-3 xl:flex">
                    <SalonThemeToggle />
                    <SalonButton href="/salon/client">My Account</SalonButton>
                    <SalonButton href="/salon/booking" variant="outline">
                        Book Now
                    </SalonButton>
                </div>

                <div className="flex items-center gap-3 xl:hidden">
                    <SalonThemeToggle />
                    <button
                        type="button"
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        onClick={() => setMenuOpen((open) => !open)}
                        className="flex h-10 w-10 items-center justify-center border border-current/15"
                    >
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {menuOpen && (
                <div className="absolute left-0 top-full w-full border-b border-white/10 bg-[#171513] px-6 py-5 text-[#F5F0E8] shadow-2xl xl:hidden">
                    <nav className="flex flex-col">
                        {links.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className="border-b border-white/10 py-4 text-xs uppercase tracking-[0.18em] text-white/70 transition hover:text-[#C6A477]"
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link
                            href="/salon/booking"
                            onClick={() => setMenuOpen(false)}
                            className="py-4 text-xs uppercase tracking-[0.18em] text-[#C6A477]"
                        >
                            Book Appointment
                        </Link>
                        <Link
                            href="/salon/client"
                            onClick={() => setMenuOpen(false)}
                            className="py-4 text-xs uppercase tracking-[0.18em] text-white/70"
                        >
                            My Account
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}