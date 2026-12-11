
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { Moon, Sun, Bell, Shield, LogOut, Trash2 } from "lucide-react";
import { useBarberClient } from "./client-provider";

export default function ClientSettings() {
    const router = useRouter();
    const { theme, setTheme, logout, user } = useBarberClient();
    const [appointmentUpdates, setAppointmentUpdates] = useState(true);
    const [promotions, setPromotions] = useState(false);
    const [showLogout, setShowLogout] = useState(false);

    function handleLogout() {
        logout();
        toast.success("You have been logged out.");
        router.replace("/barbershop/client/login");
    }

    return (
        <div className="mx-auto max-w-4xl space-y-7">
            <div>
                <p className="text-xs font-bold uppercase tracking-[.25em] text-[var(--client-primary)]">Manage Preferences</p>
                <h1 className="mt-3 text-3xl font-bold text-[var(--client-text)]">Settings</h1>
                <p className="mt-2 text-sm text-[var(--client-muted)]">Customise your client portal experience.</p>
            </div>

            <section className="border border-[var(--client-border)] bg-[var(--client-surface)] p-6 md:p-8">
                <div className="flex items-center gap-3"><Sun className="text-[var(--client-primary)]" /><h2 className="text-lg font-bold text-[var(--client-text)]">Appearance</h2></div>
                <p className="mt-2 text-sm text-[var(--client-muted)]">Choose your preferred portal theme.</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {[
                        { value: "dark" as const, label: "Dark Theme", icon: Moon, description: "Charcoal background and copper accents" },
                        { value: "light" as const, label: "Light Theme", icon: Sun, description: "Clean light surfaces and warm accents" },
                    ].map((item) => {
                        const Icon = item.icon;
                        return (
                            <button key={item.value} onClick={() => { setTheme(item.value); toast.success(`${item.label} enabled.`); }} className={`flex items-center gap-4 border p-5 text-left transition ${theme === item.value ? "border-[var(--client-primary)] bg-[var(--client-bg)]" : "border-[var(--client-border)]"}`}>
                                <Icon className="text-[var(--client-primary)]" size={25} />
                                <div><p className="font-bold text-[var(--client-text)]">{item.label}</p><p className="mt-1 text-xs text-[var(--client-muted)]">{item.description}</p></div>
                                <span className={`ml-auto size-3 rounded-full ${theme === item.value ? "bg-[var(--client-primary)]" : "border border-[var(--client-muted)]"}`} />
                            </button>
                        );
                    })}
                </div>
            </section>

            <section className="border border-[var(--client-border)] bg-[var(--client-surface)] p-6 md:p-8">
                <div className="flex items-center gap-3"><Bell className="text-[var(--client-primary)]" /><h2 className="text-lg font-bold text-[var(--client-text)]">Notification Preferences</h2></div>
                <p className="mt-2 text-sm text-[var(--client-muted)]">Choose the types of updates you would like to receive.</p>
                <div className="mt-6 divide-y divide-[var(--client-border)]">
                    <label className="flex items-center justify-between gap-4 py-5">
                        <div><p className="font-semibold text-[var(--client-text)]">Appointment Updates</p><p className="mt-1 text-xs text-[var(--client-muted)]">Booking status and appointment changes.</p></div>
                        <input type="checkbox" checked={appointmentUpdates} onChange={(e) => setAppointmentUpdates(e.target.checked)} className="size-5 accent-[var(--client-primary)]" />
                    </label>
                    <label className="flex items-center justify-between gap-4 py-5">
                        <div><p className="font-semibold text-[var(--client-text)]">Offers & Promotions</p><p className="mt-1 text-xs text-[var(--client-muted)]">Special packages and grooming updates.</p></div>
                        <input type="checkbox" checked={promotions} onChange={(e) => setPromotions(e.target.checked)} className="size-5 accent-[var(--client-primary)]" />
                    </label>
                </div>
                <button onClick={() => { localStorage.setItem("tgd_client_notification_preferences", JSON.stringify({ appointmentUpdates, promotions })); toast.success("Preferences saved."); }} className="mt-5 bg-[var(--client-primary)] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white">Save Preferences</button>
            </section>

            <section className="border border-[var(--client-border)] bg-[var(--client-surface)] p-6 md:p-8">
                <div className="flex items-center gap-3"><Shield className="text-[var(--client-primary)]" /><h2 className="text-lg font-bold text-[var(--client-text)]">Account Information</h2></div>
                <p className="mt-3 text-sm text-[var(--client-muted)]">Signed in as {user?.email}. This demo account is stored locally in this browser.</p>
                <button onClick={() => setShowLogout(true)} className="mt-6 flex items-center gap-3 border border-red-500/40 px-5 py-3.5 text-xs font-bold uppercase tracking-widest text-red-400 hover:bg-red-500/10"><LogOut size={17} /> Log Out</button>
            </section>

            {showLogout && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-5">
                    <div role="dialog" aria-modal="true" className="w-full max-w-md border border-[var(--client-border)] bg-[var(--client-surface)] p-7">
                        <LogOut className="text-red-400" size={28} />
                        <h2 className="mt-5 text-xl font-bold text-[var(--client-text)]">Log Out?</h2>
                        <p className="mt-3 text-sm leading-7 text-[var(--client-muted)]">Are you sure you want to log out of your client account?</p>
                        <div className="mt-7 flex justify-end gap-3">
                            <button onClick={() => setShowLogout(false)} className="border border-[var(--client-border)] px-5 py-3 text-xs font-bold text-[var(--client-text)]">Stay Logged In</button>
                            <button onClick={handleLogout} className="bg-red-600 px-5 py-3 text-xs font-bold text-white">Log Out</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
