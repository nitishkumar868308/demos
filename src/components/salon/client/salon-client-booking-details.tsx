
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
    ArrowLeft,
    CalendarDays,
    Clock3,
    Scissors,
    UserRound,
    X,
} from "lucide-react";
import { toast } from "react-hot-toast";
import {
    cancelClientBooking,
    getClientBookings,
    getCurrentClient,
} from "@/lib/salon/client-portal";

type Props = {
    id: string;
};

export default function SalonClientBookingDetails({ id }: Props) {
    const [booking, setBooking] = useState<Record<string, any> | null>(null);
    const [loading, setLoading] = useState(true);
    const [showCancel, setShowCancel] = useState(false);

    useEffect(() => {
        const user = getCurrentClient();

        if (!user) {
            setLoading(false);
            return;
        }

        const found = getClientBookings(user).find(
            (item: any) => item.id === id
        );

        setBooking(found || null);
        setLoading(false);
    }, [id]);

    function confirmCancellation() {
        if (!booking?.id) return;

        try {
            cancelClientBooking(booking.id);
            setBooking({ ...booking, status: "cancelled" });
            setShowCancel(false);
            toast.success("Appointment cancelled.");
        } catch {
            toast.error("Unable to cancel this appointment.");
        }
    }

    if (loading) {
        return (
            <div className="flex min-h-[350px] items-center justify-center">
                <div className="text-center">
                    <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-[#C49A75]/30 border-t-[#C49A75]" />
                    <p className="mt-4 text-sm text-[#A99E93]">
                        Loading booking details...
                    </p>
                </div>
            </div>
        );
    }

    if (!booking) {
        return (
            <div className="rounded-2xl border border-white/10 bg-[#1A1816] p-10 text-center">
                <h1 className="font-serif text-3xl">Booking not found</h1>
                <p className="mt-3 text-sm text-[#A99E93]">
                    This appointment may no longer be available in your account.
                </p>
                <Link
                    href="/salon/client/bookings"
                    className="mt-6 inline-flex text-sm text-[#D8B18D] hover:underline"
                >
                    Back to bookings
                </Link>
            </div>
        );
    }

    const canCancel = ["pending", "confirmed"].includes(
        String(booking.status).toLowerCase()
    );

    return (
        <div className="mx-auto max-w-4xl space-y-7">
            <Link
                href="/salon/client/bookings"
                className="inline-flex items-center gap-2 text-xs text-[#A99E93] hover:text-[#E8C8A7]"
            >
                <ArrowLeft size={15} />
                Back to bookings
            </Link>

            <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#A68B72]">
                    Appointment information
                </p>
                <h1 className="mt-2 font-serif text-4xl">Booking Details</h1>
            </div>

            <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#1A1816]">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 p-6 sm:p-8">
                    <div>
                        <p className="text-xs text-[#9D9186]">Booking reference</p>
                        <p className="mt-1 text-sm text-[#E5D8CA]">{booking.id}</p>
                    </div>

                    <span className="rounded-full bg-[#C49A75]/15 px-4 py-2 text-xs capitalize text-[#D9B28F]">
                        {booking.status || "pending"}
                    </span>
                </div>

                <div className="grid gap-6 p-6 sm:grid-cols-2 sm:p-8">
                    {[
                        {
                            label: "Selected service",
                            value: booking.serviceName || booking.service || "Salon Appointment",
                            icon: Scissors,
                        },
                        {
                            label: "Stylist",
                            value: booking.stylistName || booking.stylist || "Assigned by salon",
                            icon: UserRound,
                        },
                        {
                            label: "Appointment date",
                            value: booking.date || "Not available",
                            icon: CalendarDays,
                        },
                        {
                            label: "Appointment time",
                            value: booking.time || "Not available",
                            icon: Clock3,
                        },
                    ].map(({ label, value, icon: Icon }) => (
                        <div
                            key={label}
                            className="rounded-xl border border-white/10 bg-[#11100F] p-5"
                        >
                            <Icon size={18} className="text-[#C49A75]" />
                            <p className="mt-4 text-xs text-[#958A80]">{label}</p>
                            <p className="mt-1 text-sm text-[#E8DED4]">{value}</p>
                        </div>
                    ))}
                </div>

                <div className="mx-6 mb-6 rounded-xl border border-white/10 p-5 sm:mx-8 sm:mb-8">
                    <div className="flex items-center justify-between gap-4">
                        <span className="text-sm text-[#A99E93]">
                            Appointment amount
                        </span>
                        <span className="font-serif text-2xl text-[#E4C3A3]">
                            {typeof booking.amount === "number"
                                ? `₹${booking.amount.toLocaleString("en-IN")}`
                                : "To be confirmed"}
                        </span>
                    </div>

                    {booking.notes && (
                        <div className="mt-5 border-t border-white/10 pt-4">
                            <p className="text-xs text-[#958A80]">Your notes</p>
                            <p className="mt-2 text-sm text-[#D5CCC2]">
                                {booking.notes}
                            </p>
                        </div>
                    )}
                </div>

                {canCancel && (
                    <div className="flex flex-wrap justify-end gap-3 border-t border-white/10 px-6 py-5 sm:px-8">
                        <button
                            type="button"
                            onClick={() => setShowCancel(true)}
                            className="rounded-full border border-red-400/30 px-5 py-2.5 text-xs text-red-300 transition hover:bg-red-400/10"
                        >
                            Cancel appointment
                        </button>
                    </div>
                )}
            </section>

            {showCancel && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4">
                    <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#211D19] p-6 shadow-2xl">
                        <div className="flex items-center justify-between">
                            <h2 className="font-serif text-2xl">
                                Cancel appointment?
                            </h2>
                            <button
                                type="button"
                                onClick={() => setShowCancel(false)}
                                className="rounded-lg p-2 text-[#A99E93] hover:bg-white/5"
                                aria-label="Close"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <p className="mt-3 text-sm leading-6 text-[#A99E93]">
                            Are you sure you want to cancel this appointment? This action
                            will update its status in your demo booking history.
                        </p>

                        <div className="mt-7 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setShowCancel(false)}
                                className="rounded-full border border-white/10 px-5 py-2.5 text-xs text-[#D5CCC2]"
                            >
                                Keep booking
                            </button>

                            <button
                                type="button"
                                onClick={confirmCancellation}
                                className="rounded-full bg-red-500 px-5 py-2.5 text-xs font-semibold text-white hover:bg-red-400"
                            >
                                Yes, cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
