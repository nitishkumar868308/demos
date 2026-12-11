
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CalendarDays, Clock, Scissors, ArrowUpRight, Plus, UserRound } from "lucide-react";
import { useBarberClient } from "./client-provider";
import { getClientBookings, type ClientBooking } from "@/lib/barbershop/client-storage";

export default function ClientDashboard() {
    const { user } = useBarberClient();
    const [bookings, setBookings] = useState<ClientBooking[]>([]);

    useEffect(() => {
        if (user) setBookings(getClientBookings(user.id));
    }, [user]);

    const upcoming = bookings.filter((b) => ["Pending", "Confirmed"].includes(b.status));
    const completed = bookings.filter((b) => b.status === "Completed");

    const stats = [
        { label: "Total Bookings", value: bookings.length, icon: CalendarDays },
        { label: "Upcoming", value: upcoming.length, icon: Clock },
        { label: "Completed", value: completed.length, icon: Scissors },
    ];

    return (
        <div className="space-y-8">
            <section className="relative overflow-hidden bg-[#25272A] p-7 md:p-10">
                <div className="absolute -right-16 -top-24 size-72 rounded-full border-[45px] border-[#B8734E]/10" />
                <div className="relative">
                    <p className="text-xs font-bold uppercase tracking-[.3em] text-[#B8734E]">Member Workspace</p>
                    <h1 className="mt-4 text-3xl font-bold text-white md:text-5xl">Good to see you, {user?.name?.split(" ")[0]}.</h1>
                    <p className="mt-4 max-w-xl text-sm leading-7 text-white/65">Your grooming appointments, preferences and account details are all in one place.</p>
                    <Link href="/barbershop/booking" className="mt-7 inline-flex items-center gap-2 bg-[#B8734E] px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-white hover:opacity-85"><Plus size={17} /> Book Appointment</Link>
                </div>
            </section>

            <section className="grid gap-5 sm:grid-cols-3">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.label} className="border border-[var(--client-border)] bg-[var(--client-surface)] p-6">
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-[var(--client-muted)]">{stat.label}</p>
                                <Icon className="text-[var(--client-primary)]" size={21} />
                            </div>
                            <p className="mt-5 text-4xl font-bold text-[var(--client-text)]">{stat.value}</p>
                        </div>
                    );
                })}
            </section>

            <section className="border border-[var(--client-border)] bg-[var(--client-surface)]">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--client-border)] p-6">
                    <div><h2 className="text-xl font-bold text-[var(--client-text)]">Recent Appointments</h2><p className="mt-1 text-xs text-[var(--client-muted)]">Your latest booking activity</p></div>
                    <Link href="/barbershop/client/bookings" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--client-primary)]">View All <ArrowUpRight size={17} /></Link>
                </div>

                {bookings.length === 0 ? (
                    <div className="px-6 py-14 text-center">
                        <CalendarDays size={35} className="mx-auto text-[var(--client-primary)]" />
                        <h3 className="mt-4 font-bold text-[var(--client-text)]">No appointments yet</h3>
                        <p className="mt-2 text-sm text-[var(--client-muted)]">Your bookings will appear here once you book an appointment.</p>
                        <Link href="/barbershop/booking" className="mt-5 inline-flex bg-[var(--client-primary)] px-6 py-3 text-xs font-bold uppercase tracking-widest text-white">Book Now</Link>
                    </div>
                ) : (
                    <div className="divide-y divide-[var(--client-border)]">
                        {bookings.slice(0, 4).map((booking) => (
                            <div key={booking.id} className="flex flex-wrap items-center justify-between gap-4 p-6">
                                <div className="flex items-center gap-4">
                                    <div className="flex size-11 items-center justify-center bg-[var(--client-bg)] text-[var(--client-primary)]"><Scissors size={20} /></div>
                                    <div><p className="font-bold text-[var(--client-text)]">{booking.service}</p><p className="mt-1 text-xs text-[var(--client-muted)]">{booking.date} · {booking.time}</p></div>
                                </div>
                                <span className="border border-[var(--client-border)] px-3 py-2 text-xs text-[var(--client-primary)]">{booking.status}</span>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            <section className="grid gap-5 md:grid-cols-2">
                <Link href="/barbershop/client/profile" className="flex items-center justify-between border border-[var(--client-border)] bg-[var(--client-surface)] p-6 hover:border-[var(--client-primary)]">
                    <div className="flex items-center gap-4"><UserRound className="text-[var(--client-primary)]" size={25} /><div><p className="font-bold text-[var(--client-text)]">Your Profile</p><p className="mt-1 text-xs text-[var(--client-muted)]">Manage your personal information</p></div></div>
                    <ArrowUpRight className="text-[var(--client-muted)]" />
                </Link>
                <Link href="/barbershop/booking" className="flex items-center justify-between border border-[var(--client-border)] bg-[var(--client-surface)] p-6 hover:border-[var(--client-primary)]">
                    <div className="flex items-center gap-4"><CalendarDays className="text-[var(--client-primary)]" size={25} /><div><p className="font-bold text-[var(--client-text)]">New Appointment</p><p className="mt-1 text-xs text-[var(--client-muted)]">Reserve your next grooming session</p></div></div>
                    <ArrowUpRight className="text-[var(--client-muted)]" />
                </Link>
            </section>
        </div>
    );
}
