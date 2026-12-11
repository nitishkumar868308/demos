"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import {
    Menu,
    X,
    Scissors,
    ArrowUpRight,
    UserRound,
} from "lucide-react";
import { BarberThemeToggle } from "../ui/barber-theme-toggle";

const navigation = [
    { label: "Home", href: "/barbershop" },
    { label: "Our Story", href: "/barbershop/about" },
    { label: "Services", href: "/barbershop/services" },
    { label: "Our Barbers", href: "/barbershop/barbers" },
    { label: "Gallery", href: "/barbershop/gallery" },
    { label: "Offers", href: "/barbershop/offers" },
    { label: "Contact", href: "/barbershop/contact" },
];

export function BarberHeader() {
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();

    return (
        <header
            className="sticky top-0 z-50 border-b backdrop-blur-xl"
            style={{
                background: "color-mix(in srgb, var(--barber-bg) 92%, transparent)",
                borderColor: "var(--barber-border)",
            }}
        >
            <div className="mx-auto flex h-[82px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
                <Link
                    href="/barbershop"
                    className="flex items-center gap-3"
                    onClick={() => setMenuOpen(false)}
                >
                    <div
                        className="flex h-11 w-11 items-center justify-center rounded-full"
                        style={{
                            background: "var(--barber-primary)",
                            color: "#FFFFFF",
                        }}
                    >
                        <Scissors size={21} />
                    </div>

                    <div>
                        <p className="font-serif text-lg font-bold tracking-[0.12em]">
                            THE GENTLEMEN'S
                        </p>
                        <p
                            className="text-[10px] font-semibold tracking-[0.42em]"
                            style={{ color: "var(--barber-primary)" }}
                        >
                            DEN
                        </p>
                    </div>
                </Link>

                <nav className="hidden items-center gap-7 xl:flex">
                    {navigation.map((item) => {
                        const active =
                            item.href === "/barbershop"
                                ? pathname === item.href
                                : pathname.startsWith(item.href);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="text-[12px] font-medium tracking-wide transition-colors hover:text-[var(--barber-primary)]"
                                style={{
                                    color: active
                                        ? "var(--barber-primary)"
                                        : "var(--barber-text)",
                                }}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="hidden items-center gap-3 xl:flex">
                    <BarberThemeToggle />

                    <Link
                        href="/barbershop/client/login"
                        className="flex h-10 items-center gap-2 rounded-full border px-4 text-xs font-semibold"
                        style={{
                            borderColor: "var(--barber-border)",
                            color: "var(--barber-text)",
                        }}
                    >
                        <UserRound size={15} />
                        Sign In
                    </Link>

                    <Link
                        href="/barbershop/booking"
                        className="flex h-11 items-center gap-2 rounded-full px-5 text-xs font-bold tracking-wide text-white transition-all hover:brightness-110"
                        style={{ background: "var(--barber-primary)" }}
                    >
                        BOOK YOUR CHAIR
                        <ArrowUpRight size={15} />
                    </Link>
                </div>

                <div className="flex items-center gap-2 xl:hidden">
                    <BarberThemeToggle />

                    <button
                        type="button"
                        onClick={() => setMenuOpen((open) => !open)}
                        className="flex h-10 w-10 items-center justify-center rounded-full border"
                        style={{ borderColor: "var(--barber-border)" }}
                        aria-label="Toggle navigation"
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? <X size={21} /> : <Menu size={21} />}
                    </button>
                </div>
            </div>

            {menuOpen && (
                <div
                    className="border-t px-5 pb-6 pt-4 xl:hidden"
                    style={{
                        background: "var(--barber-surface)",
                        borderColor: "var(--barber-border)",
                    }}
                >
                    <nav className="flex flex-col">
                        {navigation.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                className="border-b py-3 text-sm"
                                style={{
                                    borderColor: "var(--barber-border)",
                                    color: pathname === item.href
                                        ? "var(--barber-primary)"
                                        : "var(--barber-text)",
                                }}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="mt-5 grid grid-cols-2 gap-3">
                        <Link
                            href="/barbershop/client/login"
                            onClick={() => setMenuOpen(false)}
                            className="rounded-full border py-3 text-center text-xs font-semibold"
                            style={{ borderColor: "var(--barber-border)" }}
                        >
                            Client Login
                        </Link>

                        <Link
                            href="/barbershop/booking"
                            onClick={() => setMenuOpen(false)}
                            className="rounded-full py-3 text-center text-xs font-bold text-white"
                            style={{ background: "var(--barber-primary)" }}
                        >
                            Book Now
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}