
"use client";

import { Toaster } from "react-hot-toast";

export function AppProviders({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            {children}

            <Toaster
                position="top-right"
                toastOptions={{
                    duration: 3500,
                    style: {
                        background: "#252328",
                        color: "#FAF7F7",
                        border: "1px solid #40363D",
                        borderRadius: "12px",
                        padding: "14px 16px",
                    },
                    success: {
                        iconTheme: {
                            primary: "#78B88A",
                            secondary: "#171719",
                        },
                    },
                    error: {
                        iconTheme: {
                            primary: "#E87979",
                            secondary: "#171719",
                        },
                    },
                }}
            />
        </>
    );
}
