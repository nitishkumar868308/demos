"use client";

import { useEffect, useState } from "react";
import { Download, TrendingUp, CalendarDays, Users, Wallet } from "lucide-react";
import AdminPage from "@/components/salon/admin/admin-page";
import { getAdminRecords } from "@/lib/salon/admin-portal";

export default function ReportsPage() {
    const [appointments, setAppointments] = useState<any[]>([]);
    const [customers, setCustomers] = useState<any[]>([]);

    useEffect(() => {
        setAppointments(getAdminRecords("appointments"));
        setCustomers(getAdminRecords("customers"));
    }, []);

    const completed = appointments.filter((a) => String(a.status ?? "").toLowerCase() === "completed");
    const revenue = completed.reduce((sum, a) => sum + Number(a.price ?? a.amount ?? 0), 0);
    const average = completed.length ? revenue / completed.length : 0;

    function exportReport() {
        const lines = [
            ["Metric", "Value"],
            ["Total appointments", appointments.length],
            ["Completed appointments", completed.length],
            ["Total customers", customers.length],
            ["Recorded revenue", revenue],
            ["Average completed booking", average.toFixed(2)],
        ];
        const csv = lines.map((line) => line.join(",")).join("\n");
        const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
        const a = document.createElement("a");
        a.href = url;
        a.download = "maison-elan-report.csv";
        a.click();
        URL.revokeObjectURL(url);
    }

    const cards = [
        { label: "Total Appointments", value: appointments.length, icon: CalendarDays },
        { label: "Completed", value: completed.length, icon: TrendingUp },
        { label: "Customers", value: customers.length, icon: Users },
        { label: "Recorded Revenue", value: `₹${revenue.toLocaleString("en-IN")}`, icon: Wallet },
    ];

    return (
        <AdminPage
            eyebrow="Business intelligence"
            title="Reports & Analytics"
            description="Review your salon's saved booking and customer data."
            action={
                <button onClick={exportReport} className="flex items-center gap-2 rounded-xl bg-[#C9A77D] px-4 py-3 text-xs font-semibold text-[#211B15]">
                    <Download size={16} /> Export report
                </button>
            }
        >
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {cards.map(({ label, value, icon: Icon }) => (
                    <div key={label} className="admin-card rounded-2xl border border-white/[0.07] bg-[#191816] p-5">
                        <Icon size={19} className="text-[#C9A77D]" />
                        <p className="mt-5 font-serif text-3xl">{value}</p>
                        <p className="mt-2 text-xs text-[#95897D]">{label}</p>
                    </div>
                ))}
            </div>

            <div className="admin-card rounded-2xl border border-white/[0.07] bg-[#191816] p-6">
                <h2 className="font-serif text-2xl">Performance summary</h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                        <p className="text-xs text-[#918579]">Average completed booking value</p>
                        <p className="mt-2 font-serif text-3xl">₹{average.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</p>
                    </div>
                    <div>
                        <p className="text-xs text-[#918579]">Completion rate</p>
                        <p className="mt-2 font-serif text-3xl">{appointments.length ? Math.round(completed.length / appointments.length * 100) : 0}%</p>
                    </div>
                </div>
                <p className="mt-7 border-t border-white/[0.07] pt-4 text-xs leading-6 text-[#857A6F]">
                    These reports are calculated from the data currently saved in LocalStorage. Monthly trends, expenses and profit calculations will need separate records before they can be reported accurately.
                </p>
            </div>
        </AdminPage>
    );
}