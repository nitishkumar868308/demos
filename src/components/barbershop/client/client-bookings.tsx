
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays, Clock, Scissors, X, Plus } from "lucide-react";
import { toast } from "react-hot-toast";
import { useBarberClient } from "./client-provider";
import {
    getClientBookings,
    updateClientBookingStatus,
    type ClientBooking,
} from "@/lib/barbershop/client-storage";

const filters = ["All", "Pending", "Confirmed", "Completed", "Cancelled"];

export default function ClientBookings() {
    const { user } = useBarberClient();
    const [bookings, setBookings] = useState<ClientBooking[]>([]);
    const [filter, setFilter] = useState("All");
    const [selected, setSelected] = useState<string | null>(null);

    function refresh() {
        if (user) setBookings(getClientBookings(user.id));
    }

    useEffect(() => {
        refresh();
    }, [user]);

    const filtered = bookings.filter((booking) =>
        filter === "All" || booking.status === filter
    );

    function cancelBooking() {
        if (!user || !selected) return;

        updateClientBookingStatus(selected, user.id, "Cancelled");
        setSelected(null);
        refresh();
        toast.success("Appointment cancelled.");
    }

    return (
        <div className="space-y-7">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[.25em] text-[var(--client-primary)]">Your Appointments</p>
                    <h1 className="mt-3 text-3xl font-bold text-[var(--client-text)] md:text-4xl">My Bookings</h1>
                    <p className="mt-2 text-sm text-[var(--client-muted)]">Track and manage your grooming appointments.</p>
                </div>
                <Link href="/barbershop/booking" className="inline-flex items-center gap-2 bg-[var(--client-primary)] px-5 py-3.5 text-xs font-bold uppercase tracking-widest text-white"><Plus size={17} /> New Booking</Link>
            </div>

            <div className="flex flex-wrap gap-2">
                {filters.map((item) => (
                    <button key={item} onClick={() => setFilter(item)} className={`border px-4 py-2.5 text-xs font-bold transition ${filter === item ? "border-[var(--client-primary)] bg-[var(--client-primary)] text-white" : "border-[var(--client-border)] text-[var(--client-muted)] hover:border-[var(--client-primary)]"}`}>
                        {item}
                    </button>
                ))}
            </div>

            {filtered.length === 0 ? (
                <div className="border border-[var(--client-border)] bg-[var(--client-surface)] px-6 py-16 text-center">
                    <CalendarDays size={38} className="mx-auto text-[var(--client-primary)]" />
                    <h2 className="mt-4 text-xl font-bold text-[var(--client-text)]">No bookings found</h2>
                    <p className="mt-2 text-sm text-[var(--client-muted)]">There are no appointments in this category.</p>
                    <Link href="/barbershop/booking" className="mt-6 inline-flex bg-[var(--client-primary)] px-6 py-3 text-xs font-bold uppercase tracking-widest text-white">Book Appointment</Link>
                </div>
            ) : (
                <div className="space-y-4">
                    {filtered.map((booking) => (
                        <article key={booking.id} className="border border-[var(--client-border)] bg-[var(--client-surface)] p-6">
                            <div className="flex flex-wrap items-start justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="flex size-12 items-center justify-center bg-[var(--client-bg)] text-[var(--client-primary)]"><Scissors size={22} /></div>
                                    <div>
                                        <p className="font-bold text-[var(--client-text)]">{booking.service}</p>
                                        <p className="mt-1 text-xs text-[var(--client-muted)]">Booking ID: {booking.id}</p>
                                    </div>
                                </div>
                                <span className={`border px-3 py-2 text-xs font-semibold ${booking.status === "Confirmed" ? "border-emerald-500/40 text-emerald-500" : booking.status === "Completed" ? "border-blue-500/40 text-blue-500" : booking.status === "Cancelled" ? "border-red-500/40 text-red-400" : "border-[var(--client-primary)]/40 text-[var(--client-primary)]"}`}>{booking.status}</span>
                            </div>

                            <div className="mt-6 grid gap-4 border-t border-[var(--client-border)] pt-5 sm:grid-cols-3">
                                <div><p className="text-xs text-[var(--client-muted)]">Appointment Date</p><p className="mt-2 flex items-center gap-2 text-sm text-[var(--client-text)]"><CalendarDays size={16} className="text-[var(--client-primary)]" />{booking.date}</p></div>
                                <div><p className="text-xs text-[var(--client-muted)]">Appointment Time</p><p className="mt-2 flex items-center gap-2 text-sm text-[var(--client-text)]"><Clock size={16} className="text-[var(--client-primary)]" />{booking.time}</p></div>
                                <div><p className="text-xs text-[var(--client-muted)]">Preferred Barber</p><p className="mt-2 text-sm text-[var(--client-text)]">{booking.barber}</p></div>
                            </div>

                            {booking.status === "Pending" && (
                                <div className="mt-5 flex justify-end border-t border-[var(--client-border)] pt-5">
                                    <button onClick={() => setSelected(booking.id)} className="border border-red-500/40 px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-red-400 hover:bg-red-500/10">Cancel Request</button>
                                </div>
                            )}
                        </article>
                    ))}
                </div>
            )}

            {selected && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-5">
                    <div role="dialog" aria-modal="true" aria-labelledby="cancel-title" className="w-full max-w-md border border-[var(--client-border)] bg-[var(--client-surface)] p-7">
                        <div className="flex size-12 items-center justify-center bg-red-500/10 text-red-400"><X size={23} /></div>
                        <h2 id="cancel-title" className="mt-5 text-xl font-bold text-[var(--client-text)]">Cancel Appointment?</h2>
                        <p className="mt-3 text-sm leading-7 text-[var(--client-muted)]">Are you sure you want to cancel this appointment request?</p>
                        <div className="mt-7 flex justify-end gap-3">
                            <button onClick={() => setSelected(null)} className="border border-[var(--client-border)] px-5 py-3 text-xs font-bold text-[var(--client-text)]">Keep Booking</button>
                            <button onClick={cancelBooking} className="bg-red-600 px-5 py-3 text-xs font-bold text-white">Yes, Cancel</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
