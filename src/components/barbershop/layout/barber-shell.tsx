import type { ReactNode } from "react";
import { BarberThemeProvider } from "../providers/barber-theme-provider";
import { BarberHeader } from "./barber-header";
import { BarberFooter } from "./barber-footer";

export function BarberShell({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <BarberThemeProvider>
            <BarberHeader />
            <main>{children}</main>
            <BarberFooter />
        </BarberThemeProvider>
    );
}