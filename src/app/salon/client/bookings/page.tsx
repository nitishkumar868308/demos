"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { CalendarDays, ArrowUpRight, Search } from "lucide-react";
import { getClientBookings, getCurrentClient } from "@/lib/salon/client-portal";

type Booking = Record<string, any>;

export default function SalonClientBookings() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [filter, setFilter] = useState("all");
    const [search, setSearch] = useState("");

    useEffect(() => {
        const user = getCurrentClient();
        if (user) setBookings(getClientBookings(user));
    }, []);

    const filtered = useMemo(() => {
        return bookings.filter((booking) => {
            const status = String(booking.status || "pending").toLowerCase();
            const matchesFilter = filter === "all" || status === filter;
            const title = String(booking.serviceName || booking.service || "").toLowerCase();
            return matchesFilter && title.includes(search.toLowerCase());
        });
    }, [bookings, filter, search]);

    return (
        <div className="space-y-7">
            <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#A68B72]">Your appointments</p>
                <h1 className="mt-2 font-serif text-4xl">My Bookings</h1>
                <p className="mt-2 text-sm text-[#A99E93]">Keep track of your salon visits and appointment status.</p>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#1A1816] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-2">
                    {["all", "pending", "confirmed", "completed", "cancelled"].map((item) => (
                        <button key={item} onClick={() => setFilter(item)} className={`rounded-full px-4 py-2 text-xs capitalize transition ${filter === item ? "bg-[#C49A75] text-[#201710]" : "bg-white/5 text-[#B7ACA2] hover:bg-white/10"}`}>
                            {item}
                        </button>
                    ))}
                </div>
                <label className="flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2.5">
                    <Search size={15} className="text-[#988B7E]" />
                    <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search service..." className="w-full bg-transparent text-xs text-white outline-none placeholder:text-[#766D65] sm:w-44" />
                </label>
            </div>

            <div className="space-y-3">
                {filtered.length ? filtered.map((booking) => (
                    <div key={booking.id} className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#1A1816] p-5 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-4">
                            <span className="rounded-xl bg-[#C49A75]/10 p-3 text-[#D5AE8B]"><CalendarDays size={21} /></span>
                            <div>
                                <h2 className="font-serif text-xl">{booking.serviceName || booking.service || "Salon Appointment"}</h2>
                                <p className="mt-1 text-xs text-[#9E9389]">{booking.date || "Date not available"} · {booking.time || "Time not set"}</p>
                                <p className="mt-2 text-xs text-[#887F76]">Booking reference: {booking.id}</p>
                            </div>
                        </div>
                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                            <span className="rounded-full bg-white/5 px-3 py-1.5 text-[10px] capitalize text-[#D0C3B7]">{booking.status || "pending"}</span>
                            <Link href={`/salon/client/bookings/${booking.id}`} className="inline-flex items-center gap-1 text-xs text-[#D8B18D] hover:underline">Details <ArrowUpRight size={14} /></Link>
                        </div>
                    </div>
                )) : (
                    <div className="rounded-2xl border border-dashed border-white/10 bg-[#1A1816] px-5 py-14 text-center">
                        <CalendarDays size={30} className="mx-auto text-[#A68B72]" />
                        <h2 className="mt-4 font-serif text-2xl">No bookings found</h2>
                        <p className="mt-2 text-sm text-[#968B81]">Try another filter or book your next salon visit.</p>
                        <Link href="/salon/booking" className="mt-5 inline-flex rounded-full bg-[#C49A75] px-5 py-3 text-xs font-semibold text-[#201710]">Book an appointment</Link>
                    </div>
                )}
            </div>
        </div>
    );
}