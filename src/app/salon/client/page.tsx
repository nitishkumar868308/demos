"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
    CalendarDays,
    Clock3,
    ArrowUpRight,
    CalendarPlus,
    Heart,
    UserRound,
    Sparkles,
} from "lucide-react";
import { getCurrentClient, getClientBookings } from "@/lib/salon/client-portal";

type Booking = Record<string, any>;

export default function SalonClientDashboard() {
    const [name, setName] = useState("");
    const [bookings, setBookings] = useState<Booking[]>([]);

    useEffect(() => {
        const user = getCurrentClient();
        if (!user) return;
        setName(user.name);
        setBookings(getClientBookings(user));
    }, []);

    const activeBookings = bookings.filter(
        (booking) => !["cancelled", "completed"].includes(String(booking.status).toLowerCase())
    );

    const upcoming = [...activeBookings]
        .filter((booking) => booking.date && new Date(booking.date) >= new Date(new Date().toDateString()))
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];

    const stats = [
        { label: "Total appointments", value: bookings.length, icon: CalendarDays },
        { label: "Upcoming appointments", value: activeBookings.length, icon: Clock3 },
        { label: "Completed visits", value: bookings.filter((b) => String(b.status).toLowerCase() === "completed").length, icon: Sparkles },
    ];

    return (
        <div className="space-y-8">
            <section className="relative overflow-hidden rounded-3xl border border-[#C49A75]/20 bg-gradient-to-br from-[#34271F] via-[#241D18] to-[#191715] p-7 sm:p-10">
                <div className="relative z-10 max-w-2xl">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[#D0A985]">Your beauty journey</p>
                    <h1 className="mt-4 font-serif text-3xl leading-tight sm:text-5xl">
                        Hello, {name.split(" ")[0] || "there"}.
                        <br />
                        <span className="text-[#D8B697]">Welcome to your lounge.</span>
                    </h1>
                    <p className="mt-4 max-w-lg text-sm leading-7 text-[#C0B2A5]">
                        Your appointments, favourite treatments and personal salon experience — all in one place.
                    </p>
                    <Link
                        href="/salon/booking"
                        className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#D1A783] px-6 py-3 text-xs font-semibold text-[#201710] transition hover:bg-[#E2BD9A]"
                    >
                        Book an appointment <ArrowUpRight size={15} />
                    </Link>
                </div>
                <Sparkles className="absolute -bottom-8 -right-5 h-52 w-52 text-[#D0A985]/10" strokeWidth={0.7} />
            </section>

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {stats.map(({ label, value, icon: Icon }) => (
                    <div key={label} className="rounded-2xl border border-white/10 bg-[#1A1816] p-5">
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-[#A99E93]">{label}</span>
                            <span className="rounded-xl bg-[#C49A75]/10 p-2.5 text-[#D5AE8B]"><Icon size={18} /></span>
                        </div>
                        <p className="mt-5 font-serif text-3xl">{value}</p>
                    </div>
                ))}
            </section>

            <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
                <div className="rounded-2xl border border-white/10 bg-[#1A1816] p-6 sm:p-7">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <p className="text-[10px] uppercase tracking-[0.22em] text-[#A68B72]">Next visit</p>
                            <h2 className="mt-2 font-serif text-2xl">Upcoming appointment</h2>
                        </div>
                        <CalendarDays className="text-[#C49A75]" size={23} />
                    </div>

                    {upcoming ? (
                        <div className="rounded-xl border border-[#C49A75]/20 bg-[#C49A75]/5 p-5">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <span className="rounded-full bg-[#C49A75]/15 px-3 py-1 text-[10px] uppercase tracking-wider text-[#D9B28F]">
                                    {upcoming.status || "Pending"}
                                </span>
                                <span className="text-xs text-[#A99E93]">{upcoming.time || "Time not set"}</span>
                            </div>
                            <h3 className="mt-5 font-serif text-2xl">{upcoming.serviceName || upcoming.service || "Salon Appointment"}</h3>
                            <p className="mt-2 text-sm text-[#A99E93]">
                                {new Date(upcoming.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                            </p>
                            <Link href={`/salon/client/bookings/${upcoming.id}`} className="mt-5 inline-flex items-center gap-2 text-xs text-[#E0B991] hover:underline">
                                View appointment details <ArrowUpRight size={14} />
                            </Link>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-dashed border-white/10 px-5 py-10 text-center">
                            <CalendarDays className="mx-auto text-[#8E8175]" size={28} />
                            <p className="mt-3 font-serif text-xl">Nothing scheduled yet</p>
                            <p className="mt-2 text-sm text-[#938980]">Your next salon visit is just a booking away.</p>
                            <Link href="/salon/booking" className="mt-5 inline-flex rounded-full bg-[#C49A75] px-5 py-2.5 text-xs font-semibold text-[#1D1712]">
                                Book your visit
                            </Link>
                        </div>
                    )}
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#1A1816] p-6 sm:p-7">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#A68B72]">Quick access</p>
                    <h2 className="mt-2 font-serif text-2xl">Your shortcuts</h2>
                    <div className="mt-6 space-y-3">
                        {[
                            { label: "Book a new appointment", href: "/salon/booking", icon: CalendarPlus },
                            { label: "Explore favourites", href: "/salon/client/favorites", icon: Heart },
                            { label: "Manage your profile", href: "/salon/client/profile", icon: UserRound },
                        ].map(({ label, href, icon: Icon }) => (
                            <Link key={href} href={href} className="flex items-center justify-between rounded-xl border border-white/10 p-4 text-sm text-[#D5CCC2] transition hover:border-[#C49A75]/40 hover:bg-white/[0.03]">
                                <span className="flex items-center gap-3"><Icon size={17} className="text-[#C49A75]" />{label}</span>
                                <ArrowUpRight size={15} className="text-[#A68B72]" />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="rounded-2xl border border-white/10 bg-[#1A1816] p-6 sm:p-7">
                <div className="mb-5 flex items-center justify-between">
                    <div>
                        <p className="text-[10px] uppercase tracking-[0.22em] text-[#A68B72]">Your history</p>
                        <h2 className="mt-2 font-serif text-2xl">Recent appointments</h2>
                    </div>
                    <Link href="/salon/client/bookings" className="text-xs text-[#D7B28F] hover:underline">View all</Link>
                </div>

                {bookings.length ? (
                    <div className="space-y-3">
                        {[...bookings].reverse().slice(0, 4).map((booking) => (
                            <Link key={booking.id} href={`/salon/client/bookings/${booking.id}`} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 p-4 transition hover:bg-white/[0.03]">
                                <div>
                                    <p className="text-sm text-[#E8DED4]">{booking.serviceName || booking.service || "Salon Appointment"}</p>
                                    <p className="mt-1 text-xs text-[#8F857B]">{booking.date || "Date not available"} · {booking.time || "Time not set"}</p>
                                </div>
                                <span className="rounded-full bg-white/5 px-3 py-1 text-[10px] capitalize text-[#C9BDB1]">{booking.status || "pending"}</span>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <p className="rounded-xl border border-dashed border-white/10 p-7 text-center text-sm text-[#938980]">
                        Your appointment history will appear here.
                    </p>
                )}
            </section>
        </div>
    );
}