"use client";

import { Toaster } from "react-hot-toast";

export function SalonToaster() {
    return (
        <Toaster
            position="top-right"
            toastOptions={{
                duration: 3500,
                style: {
                    background: "#29231E",
                    color: "#F5F0E8",
                    border: "1px solid rgba(198,164,119,0.35)",
                    borderRadius: "2px",
                    fontSize: "13px",
                },
                success: {
                    iconTheme: {
                        primary: "#C6A477",
                        secondary: "#211B15",
                    },
                },
            }}
        />
    );
}