"use client";

import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { Bell, Mail, CalendarCheck, Save } from "lucide-react";
import {
    getClientSettings,
    getCurrentClient,
    saveClientSettings,
} from "@/lib/salon/client-portal";

type Settings = {
    bookingUpdates: boolean;
    promotionalEmails: boolean;
    reminders: boolean;
};

export default function SalonClientSettings() {
    const [userId, setUserId] = useState("");
    const [settings, setSettings] = useState<Settings>({
        bookingUpdates: true,
        promotionalEmails: false,
        reminders: true,
    });

    useEffect(() => {
        const user = getCurrentClient();
        if (!user) return;
        setUserId(user.id);
        setSettings(getClientSettings(user.id));
    }, []);

    function update(key: keyof Settings, value: boolean) {
        setSettings((current) => ({ ...current, [key]: value }));
    }

    function save() {
        try {
            saveClientSettings(userId, settings);
            toast.success("Your preferences have been saved.");
        } catch {
            toast.error("Unable to save preferences.");
        }
    }

    const options = [
        {
            key: "bookingUpdates" as const,
            title: "Booking updates",
            description: "Preferences for appointment confirmation and status updates.",
            icon: CalendarCheck,
        },
        {
            key: "reminders" as const,
            title: "Appointment reminders",
            description: "Choose whether you want appointment reminder preferences enabled.",
            icon: Bell,
        },
        {
            key: "promotionalEmails" as const,
            title: "Offers and salon news",
            description: "Receive promotional email preferences and salon announcements.",
            icon: Mail,
        },
    ];

    return (
        <div className="mx-auto max-w-3xl space-y-7">
            <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#A68B72]">Personal preferences</p>
                <h1 className="mt-2 font-serif text-4xl">Account Settings</h1>
                <p className="mt-2 text-sm text-[#A99E93]">Manage your demo notification preferences.</p>
            </div>

            <section className="rounded-2xl border border-white/10 bg-[#1A1816] p-6 sm:p-8">
                <h2 className="font-serif text-2xl">Communication preferences</h2>
                <p className="mt-2 text-sm text-[#958A80]">You can update these choices whenever you like.</p>

                <div className="mt-7 divide-y divide-white/10">
                    {options.map(({ key, title, description, icon: Icon }) => (
                        <div key={key} className="flex items-center justify-between gap-5 py-5">
                            <div className="flex items-start gap-4">
                                <span className="rounded-xl bg-[#C49A75]/10 p-3 text-[#D5AE8B]"><Icon size={19} /></span>
                                <div>
                                    <h3 className="text-sm text-[#E6DCD2]">{title}</h3>
                                    <p className="mt-1 max-w-md text-xs leading-5 text-[#958A80]">{description}</p>
                                </div>
                            </div>

                            <button
                                type="button"
                                role="switch"
                                aria-checked={settings[key]}
                                onClick={() => update(key, !settings[key])}
                                className={`relative h-6 w-11 shrink-0 rounded-full transition ${settings[key] ? "bg-[#B58A65]" : "bg-[#4A423B]"}`}
                            >
                                <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${settings[key] ? "left-6" : "left-1"}`} />
                            </button>
                        </div>
                    ))}
                </div>

                <button onClick={save} className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#C49A75] px-6 py-3 text-xs font-semibold text-[#201710] transition hover:bg-[#D4AD8C]">
                    <Save size={15} /> Save preferences
                </button>
            </section>

            <div className="rounded-2xl border border-white/10 bg-[#1A1816] p-6">
                <h2 className="font-serif text-xl">Demo account information</h2>
                <p className="mt-2 text-sm leading-6 text-[#958A80]">
                    This portal currently stores demo account information and preferences in your browser's LocalStorage. These settings do not send real emails, SMS messages or push notifications.
                </p>
            </div>
        </div>
    );
}