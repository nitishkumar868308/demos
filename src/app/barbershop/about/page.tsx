import type { Metadata } from "next";

import BarberAboutHero from "@/components/barbershop/about/barber-about-hero";
import BarberOurStory from "@/components/barbershop/about/barber-our-story";
import BarberPhilosophy from "@/components/barbershop/about/barber-philosophy";
import BarberWhyChooseUs from "@/components/barbershop/about/barber-why-choose-us";
import BarberCraftsmanship from "@/components/barbershop/about/barber-craftsmanship";
import BarberAboutCta from "@/components/barbershop/about/barber-about-cta";

export const metadata: Metadata = {
    title: "About Us | The Gentlemen's Den",
    description:
        "Discover The Gentlemen's Den, where classic barbering craftsmanship meets modern men's grooming.",
};

export default function BarberAboutPage() {
    return (
        <>
            <BarberAboutHero />
            <BarberOurStory />
            <BarberPhilosophy />
            <BarberWhyChooseUs />
            <BarberCraftsmanship />
            <BarberAboutCta />
        </>
    );
}