import type { ReactNode } from "react";
import { SalonProvider } from "@/components/salon/providers/salon-provider";
import { SalonHeader } from "./salon-header";
import { SalonFooter } from "./salon-footer";

export function SalonShell({ children }: { children: ReactNode }) {
    return (
        <SalonProvider>
            <SalonHeader />
            <main>{children}</main>
            <SalonFooter />
        </SalonProvider>
    );
}