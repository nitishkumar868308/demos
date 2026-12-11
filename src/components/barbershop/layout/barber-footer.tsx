import Link from "next/link";
import {
    ArrowUpRight,
    MapPin,
    Phone,
    Mail,
    Clock3,
    Scissors,
} from "lucide-react";

const footerLinks = [
    { label: "Our Story", href: "/barbershop/about" },
    { label: "Services", href: "/barbershop/services" },
    { label: "Our Barbers", href: "/barbershop/barbers" },
    { label: "Gallery", href: "/barbershop/gallery" },
    { label: "Special Offers", href: "/barbershop/offers" },
    { label: "FAQs", href: "/barbershop/faq" },
];

export function BarberFooter() {
    return (
        <footer
            className="border-t"
            style={{
                background: "var(--barber-surface)",
                borderColor: "var(--barber-border)",
            }}
        >
            <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:px-12">
                <div className="lg:col-span-1">
                    <Link href="/barbershop" className="inline-flex items-center gap-3">
                        <div
                            className="flex h-11 w-11 items-center justify-center rounded-full"
                            style={{
                                background: "var(--barber-primary)",
                                color: "#FFFFFF",
                            }}
                        >
                            <Scissors size={20} />
                        </div>

                        <div>
                            <p className="font-serif text-lg font-bold tracking-wider">
                                THE GENTLEMEN'S
                            </p>
                            <p
                                className="text-[10px] tracking-[0.4em]"
                                style={{ color: "var(--barber-primary)" }}
                            >
                                DEN
                            </p>
                        </div>
                    </Link>

                    <p
                        className="mt-6 max-w-xs text-sm leading-7"
                        style={{ color: "var(--barber-muted)" }}
                    >
                        Precision. Character. Craft. A refined grooming experience
                        for the modern gentleman.
                    </p>
                </div>

                <div>
                    <h3 className="text-xs font-bold tracking-[0.2em]">
                        EXPLORE
                    </h3>
                    <div className="mt-6 flex flex-col gap-4">
                        {footerLinks.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="text-sm transition-colors hover:text-[var(--barber-primary)]"
                                style={{ color: "var(--barber-muted)" }}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="text-xs font-bold tracking-[0.2em]">
                        GET IN TOUCH
                    </h3>

                    <div className="mt-6 space-y-5 text-sm">
                        <div className="flex gap-3">
                            <MapPin
                                size={17}
                                className="shrink-0"
                                style={{ color: "var(--barber-primary)" }}
                            />
                            <span style={{ color: "var(--barber-muted)" }}>
                                Your City, India
                            </span>
                        </div>

                        <div className="flex gap-3">
                            <Phone
                                size={17}
                                className="shrink-0"
                                style={{ color: "var(--barber-primary)" }}
                            />
                            <span style={{ color: "var(--barber-muted)" }}>
                                +91 XXXXX XXXXX
                            </span>
                        </div>

                        <div className="flex gap-3">
                            <Mail
                                size={17}
                                className="shrink-0"
                                style={{ color: "var(--barber-primary)" }}
                            />
                            <span style={{ color: "var(--barber-muted)" }}>
                                hello@example.com
                            </span>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="text-xs font-bold tracking-[0.2em]">
                        OPENING HOURS
                    </h3>

                    <div className="mt-6 flex gap-3">
                        <Clock3
                            size={18}
                            className="shrink-0"
                            style={{ color: "var(--barber-primary)" }}
                        />
                        <div className="space-y-3 text-sm">
                            <p style={{ color: "var(--barber-muted)" }}>
                                Tuesday – Sunday
                                <br />
                                <span style={{ color: "var(--barber-text)" }}>
                                    10:00 AM – 09:00 PM
                                </span>
                            </p>
                            <p style={{ color: "var(--barber-muted)" }}>
                                Monday
                                <br />
                                <span style={{ color: "var(--barber-text)" }}>
                                    Closed
                                </span>
                            </p>
                        </div>
                    </div>

                    <Link
                        href="/barbershop/booking"
                        className="mt-6 inline-flex items-center gap-2 text-xs font-bold tracking-wider"
                        style={{ color: "var(--barber-primary)" }}
                    >
                        RESERVE YOUR CHAIR <ArrowUpRight size={15} />
                    </Link>
                </div>
            </div>

            <div
                className="border-t px-5 py-6 sm:px-8 lg:px-12"
                style={{ borderColor: "var(--barber-border)" }}
            >
                <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-3 text-xs sm:flex-row">
                    <p style={{ color: "var(--barber-muted)" }}>
                        © 2026 The Gentlemen's Den. All rights reserved.
                    </p>
                    <p style={{ color: "var(--barber-muted)" }}>
                        Crafted for the modern gentleman.
                    </p>
                </div>
            </div>
        </footer>
    );
}