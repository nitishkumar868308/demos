
import { Suspense } from "react";
import type { Metadata } from "next";
import BarberBookingForm from "@/components/barbershop/booking/barber-booking-form";

export const metadata: Metadata = {
    title: "Book an Appointment | The Gentlemen's Den",
    description: "Choose your grooming service, barber and preferred appointment time.",
};

export default function BarberBookingPage() {
    return (
        <main className="min-h-screen bg-[var(--barber-bg)] px-6 py-20">
            <div className="mx-auto max-w-6xl">
                <div className="mb-12 max-w-3xl">
                    <p className="text-sm font-bold uppercase tracking-[.3em] text-[var(--barber-primary)]">Reserve Your Chair</p>
                    <h1 className="mt-5 text-5xl font-bold text-[var(--barber-text)] md:text-7xl">Book Your <span className="text-[var(--barber-primary)]">Experience.</span></h1>
                    <p className="mt-6 leading-8 text-[var(--barber-muted)]">Choose your service and preferred barber. Send an appointment request in just a few steps.</p>
                </div>

                <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
                    <div className="border border-[var(--barber-border)] bg-[var(--barber-surface)] p-6 md:p-10">
                        <Suspense fallback={<div className="h-[500px] animate-pulse bg-[var(--barber-bg)]" />}>
                            <BarberBookingForm />
                        </Suspense>
                    </div>

                    <aside className="h-fit border border-[var(--barber-border)] bg-[var(--barber-surface)] p-7">
                        <h2 className="text-xl font-bold text-[var(--barber-text)]">Booking Information</h2>
                        <ul className="mt-6 space-y-5 text-sm leading-6 text-[var(--barber-muted)]">
                            <li>• Select the service you want.</li>
                            <li>• Choose your preferred barber and time.</li>
                            <li>• Submit your appointment request.</li>
                            <li>• Wait for the shop to confirm your appointment.</li>
                        </ul>
                        <p className="mt-7 border-t border-[var(--barber-border)] pt-6 text-xs leading-6 text-[var(--barber-muted)]">Demo booking only. No live calendar, payment gateway or SMS confirmation is connected.</p>
                    </aside>
                </div>
            </div>
        </main>
    );
}
