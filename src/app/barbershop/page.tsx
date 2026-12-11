import type { Metadata } from "next";

import { BarberHero } from "@/components/barbershop/home/barber-hero";
import { BarberServicesPreview } from "@/components/barbershop/home/barber-services-preview";
import { BarberStoryPreview } from "@/components/barbershop/home/barber-story-preview";
import { BarberTeamPreview } from "@/components/barbershop/home/barber-team-preview";
import { BarberTestimonials } from "@/components/barbershop/home/barber-testimonials";
import { BarberBookingCta } from "@/components/barbershop/home/barber-booking-cta";

export const metadata: Metadata = {
    title: "Premium Barber Shop & Men's Grooming",
    description:
        "Experience expert haircuts, beard grooming and premium men's styling at The Gentlemen's Den.",
};

export default function BarberShopHomePage() {
    return (
        <>
            <BarberHero />
            <BarberServicesPreview />
            <BarberStoryPreview />
            <BarberTeamPreview />
            <BarberTestimonials />
            <BarberBookingCta />
        </>
    );
}