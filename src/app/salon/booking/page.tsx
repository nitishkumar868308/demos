import type { Metadata } from "next";
import { SalonPageHero } from "@/components/salon/layout/salon-page-hero";
import { SalonBookingForm } from "@/components/salon/booking/salon-booking-form";

export const metadata: Metadata = {
    title: "Book an Appointment",
    description: "Request your next MAISON ÉLAN beauty appointment.",
};

export default function BookingPage() {
    return (
        <>
            <SalonPageHero
                eyebrow="Reservations"
                title="Make time for yourself."
                description="Choose your service, preferred stylist and a convenient appointment time."
                image="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f"
            />

            <section className="px-5 py-20 lg:px-8 lg:py-28">
                <div className="mx-auto max-w-7xl">
                    <SalonBookingForm />
                </div>
            </section>
        </>
    );
}