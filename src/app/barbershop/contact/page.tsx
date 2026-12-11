
import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import BarberContactForm from "@/components/barbershop/contact/barber-contact-form";

export const metadata: Metadata = {
    title: "Contact Us | The Gentlemen's Den",
};

export default function BarberContactPage() {
    return (
        <main className="min-h-screen bg-[var(--barber-bg)] px-6 py-20">
            <div className="mx-auto max-w-7xl">
                <div className="max-w-3xl">
                    <p className="text-sm font-bold uppercase tracking-[.3em] text-[var(--barber-primary)]">Let's Connect</p>
                    <h1 className="mt-5 text-5xl font-bold text-[var(--barber-text)] md:text-7xl">Get In <span className="text-[var(--barber-primary)]">Touch.</span></h1>
                    <p className="mt-6 leading-8 text-[var(--barber-muted)]">Have a question about our services or need help with an appointment? Send us a message.</p>
                </div>

                <div className="mt-14 grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
                    <div className="space-y-5">
                        {[
                            { icon: MapPin, title: "Visit The Den", detail: "Add your actual shop address here before publishing." },
                            { icon: Phone, title: "Call Us", detail: "Add your business phone number here." },
                            { icon: Mail, title: "Email Us", detail: "Add your business email address here." },
                            { icon: Clock, title: "Opening Hours", detail: "Add your actual opening and closing hours here." },
                        ].map((item) => {
                            const Icon = item.icon;
                            return (
                                <div key={item.title} className="flex gap-5 border border-[var(--barber-border)] bg-[var(--barber-surface)] p-6">
                                    <div className="flex size-12 shrink-0 items-center justify-center bg-[var(--barber-bg)] text-[var(--barber-primary)]"><Icon size={22} /></div>
                                    <div>
                                        <h2 className="font-bold text-[var(--barber-text)]">{item.title}</h2>
                                        <p className="mt-2 text-sm leading-6 text-[var(--barber-muted)]">{item.detail}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="border border-[var(--barber-border)] bg-[var(--barber-surface)] p-6 md:p-10">
                        <h2 className="mb-8 text-2xl font-bold text-[var(--barber-text)]">Send Us A Message</h2>
                        <BarberContactForm />
                    </div>
                </div>
            </div>
        </main>
    );
}
