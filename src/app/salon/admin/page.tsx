"use client";

import { useEffect, useState } from "react";
import {
    CalendarCheck, Users, Wallet, Clock, ArrowUpRight,
    ArrowDownRight, CalendarDays, Scissors, TrendingUp,
} from "lucide-react";
import AdminPage from "@/components/salon/admin/admin-page";
import {
    getAdminRecords,
    AdminRecord,
} from "@/lib/salon/admin-portal";

function money(value: number) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(value);
}

export default function AdminDashboard() {
    const [appointments, setAppointments] = useState<AdminRecord[]>([]);
    const [customers, setCustomers] = useState<AdminRecord[]>([]);
    const [services, setServices] = useState<AdminRecord[]>([]);

    useEffect(() => {
        setAppointments(getAdminRecords("appointments"));
        setCustomers(getAdminRecords("customers"));
        setServices(getAdminRecords("services"));
    }, []);

    const today = new Date().toISOString().slice(0, 10);
    const todayBookings = appointments.filter((item) => String(item.date ?? "").slice(0, 10) === today);
    const pending = appointments.filter((item) => ["pending", "requested"].includes(String(item.status ?? "").toLowerCase()));
    const completed = appointments.filter((item) => String(item.status ?? "").toLowerCase() === "completed");
    const revenue = appointments
        .filter((item) => String(item.status ?? "").toLowerCase() === "completed")
        .reduce((sum, item) => sum + Number(item.price ?? item.amount ?? 0), 0);

    const stats = [
        { label: "Today's Appointments", value: todayBookings.length, note: "Bookings scheduled today", icon: CalendarCheck },
        { label: "Total Customers", value: customers.length, note: "Customer records", icon: Users },
        { label: "Completed Bookings", value: completed.length, note: "Across all saved bookings", icon: Scissors },
        { label: "Pending Requests", value: pending.length, note: "Need your attention", icon: Clock },
    ];

    return (
        <AdminPage
            eyebrow="Monday · Salon overview"
            title="Good afternoon, Admin."
            description="Here's what's happening at Maison Élan. Your salon at a glance."
            action={
                <div className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-xs text-[#BDAE9E]">
                    <CalendarDays size={15} className="text-[#C9A77D]" />
                    {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                </div>
            }
        >
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map(({ label, value, note, icon: Icon }, index) => (
                    <div key={label} className="admin-card relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#191816] p-5">
                        <div className="flex items-center justify-between">
                            <span className="text-xs text-[#968A7E]">{label}</span>
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C9A77D]/10 text-[#C9A77D]">
                                <Icon size={19} />
                            </div>
                        </div>
                        <p className="mt-5 font-serif text-3xl tracking-tight">{value.toLocaleString("en-IN")}</p>
                        <p className="mt-2 text-[11px] text-[#82776C]">{note}</p>
                        <div className="absolute -bottom-8 -right-5 h-24 w-24 rounded-full bg-[#C9A77D]/[0.035] blur-xl" />
                    </div>
                ))}
            </div>

            <div className="grid gap-5 xl:grid-cols-[1.55fr_1fr]">
                <section className="admin-card rounded-2xl border border-white/[0.07] bg-[#191816] p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="font-serif text-2xl">Revenue overview</h2>
                            <p className="mt-1 text-xs text-[#918579]">Revenue from completed appointments</p>
                        </div>
                        <span className="rounded-lg border border-[#C9A77D]/20 bg-[#C9A77D]/[0.07] px-3 py-2 text-[10px] text-[#D8B991]">All-time demo data</span>
                    </div>
                    <div className="mt-7 flex items-end justify-between gap-3">
                        <div>
                            <p className="font-serif text-4xl">{money(revenue)}</p>
                            <p className="mt-2 text-xs text-[#8E8276]">Recorded completed booking revenue</p>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-[#9DB99A]">
                            <TrendingUp size={15} /> Live from local data
                        </div>
                    </div>
                    <div className="mt-8 grid h-36 grid-cols-12 items-end gap-2">
                        {Array.from({ length: 12 }).map((_, index) => {
                            const heights = [30, 48, 39, 66, 53, 75, 58, 86, 67, 93, 72, 100];
                            return (
                                <div key={index} className="flex h-full items-end">
                                    <div
                                        className="w-full rounded-t-md bg-gradient-to-t from-[#8B6847] to-[#D8B991] opacity-80 transition hover:opacity-100"
                                        style={{ height: `${heights[index]}%` }}
                                        title={`Demo chart bar ${index + 1}`}
                                    />
                                </div>
                            );
                        })}
                    </div>
                    <div className="mt-3 flex justify-between text-[9px] text-[#776D63]">
                        {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month) => <span key={month}>{month}</span>)}
                    </div>
                    <p className="mt-4 text-[10px] text-[#766C62]">Illustrative chart bars. Historical monthly revenue is not yet recorded separately.</p>
                </section>

                <section className="admin-card rounded-2xl border border-white/[0.07] bg-[#191816] p-5 sm:p-6">
                    <h2 className="font-serif text-2xl">Booking insights</h2>
                    <p className="mt-1 text-xs text-[#918579]">Current saved appointment status</p>
                    <div className="mt-8 space-y-6">
                        {[
                            { label: "Completed", value: completed.length, color: "#9DB99A" },
                            { label: "Pending", value: pending.length, color: "#D8B991" },
                            { label: "Other statuses", value: Math.max(0, appointments.length - completed.length - pending.length), color: "#A49AC1" },
                        ].map((item) => (
                            <div key={item.label}>
                                <div className="mb-2 flex justify-between text-xs">
                                    <span className="text-[#B9AA9B]">{item.label}</span>
                                    <span className="text-[#E7D9C9]">{item.value}</span>
                                </div>
                                <div className="h-2 overflow-hidden rounded-full bg-white/[0.07]">
                                    <div className="h-full rounded-full" style={{ width: `${appointments.length ? item.value / appointments.length * 100 : 0}%`, background: item.color }} />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 rounded-xl border border-[#C9A77D]/15 bg-[#C9A77D]/[0.055] p-4">
                        <p className="text-xs font-medium text-[#D8B991]">Appointments in workspace</p>
                        <p className="mt-2 font-serif text-3xl">{appointments.length}</p>
                    </div>
                </section>
            </div>

            <section className="admin-card overflow-hidden rounded-2xl border border-white/[0.07] bg-[#191816]">
                <div className="flex items-center justify-between border-b border-white/[0.07] p-5">
                    <div>
                        <h2 className="font-serif text-2xl">Recent appointments</h2>
                        <p className="mt-1 text-xs text-[#918579]">Latest bookings saved in your salon</p>
                    </div>
                    <a href="/salon/admin/appointments" className="text-xs text-[#D0AD83] hover:text-[#E8CBA8]">View all →</a>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[650px] text-left">
                        <thead className="bg-white/[0.025] text-[10px] uppercase tracking-wider text-[#8F8377]">
                            <tr>
                                {["Customer", "Service", "Date", "Time", "Status"].map((item) => <th key={item} className="px-5 py-4 font-medium">{item}</th>)}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.06]">
                            {appointments.slice(0, 6).map((item) => (
                                <tr key={item.id}>
                                    <td className="px-5 py-4 text-xs font-medium text-[#E3D6C9]">{item.customerName ?? item.name ?? "Customer"}</td>
                                    <td className="px-5 py-4 text-xs text-[#B4A698]">{item.serviceName ?? item.service ?? "—"}</td>
                                    <td className="px-5 py-4 text-xs text-[#B4A698]">{item.date ?? "—"}</td>
                                    <td className="px-5 py-4 text-xs text-[#B4A698]">{item.time ?? "—"}</td>
                                    <td className="px-5 py-4">
                                        <span className="rounded-full border border-[#C9A77D]/20 bg-[#C9A77D]/[0.07] px-2.5 py-1 text-[10px] capitalize text-[#D8B991]">{item.status ?? "pending"}</span>
                                    </td>
                                </tr>
                            ))}
                            {appointments.length === 0 && (
                                <tr><td colSpan={5} className="px-5 py-12 text-center text-xs text-[#8F8377]">No appointments saved yet. New website bookings will appear here if they use the shared appointments storage key.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </AdminPage>
    );
}