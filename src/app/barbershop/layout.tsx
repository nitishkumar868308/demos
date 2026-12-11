import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BarberLayoutSwitcher } from "@/components/barbershop/layout/barber-layout-switcher";

export const metadata: Metadata = {
    title: {
        default: "The Gentlemen's Den | Premium Barber Shop",
        template: "%s | The Gentlemen's Den",
    },
    description:
        "Discover precision haircuts, premium beard grooming and a refined barbering experience at The Gentlemen's Den.",
};

export default function BarberShopLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <BarberLayoutSwitcher>
            {children}
        </BarberLayoutSwitcher>
    );
}