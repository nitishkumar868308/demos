
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
    {
        category: "Appointments",
        question: "How can I book an appointment?",
        answer: "Visit our Booking page, choose your service, preferred barber, date and available time slot, then submit your request.",
    },
    {
        category: "Appointments",
        question: "Can I choose my preferred barber?",
        answer: "Yes. You can select a barber while submitting your appointment request, subject to availability.",
    },
    {
        category: "Appointments",
        question: "Can I reschedule my appointment?",
        answer: "Please contact the shop directly to request a change. Rescheduling rules should be confirmed with the business.",
    },
    {
        category: "Services",
        question: "Which services do you offer?",
        answer: "Our demo service catalogue includes signature haircuts, skin fades, beard grooming, hair and beard combinations, head massage and classic shave.",
    },
    {
        category: "Services",
        question: "How long does a haircut take?",
        answer: "The listed duration for each service is shown on its detail page. Actual time may vary depending on your selected style.",
    },
    {
        category: "Payments",
        question: "How can I pay for my service?",
        answer: "Payment methods should be confirmed directly with the shop. No online payment gateway is connected in this demo.",
    },
    {
        category: "General",
        question: "Where is The Gentlemen's Den located?",
        answer: "The actual shop address needs to be added by the business owner on the Contact page.",
    },
    {
        category: "General",
        question: "Can I contact the shop before booking?",
        answer: "Yes. Use the Contact page to send an enquiry or use the business's verified phone and email details once configured.",
    },
];

const categories = ["All", "Appointments", "Services", "Payments", "General"];

export default function BarberFaqPage() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const filtered = faqs.filter((faq) =>
        activeCategory === "All" || faq.category === activeCategory
    );

    return (
        <main className="min-h-screen bg-[var(--barber-bg)] px-6 py-20">
            <div className="mx-auto max-w-5xl">
                <div className="text-center">
                    <p className="text-sm font-bold uppercase tracking-[.3em] text-[var(--barber-primary)]">Need Some Answers?</p>
                    <h1 className="mt-5 text-5xl font-bold text-[var(--barber-text)] md:text-7xl">Frequently <span className="text-[var(--barber-primary)]">Asked.</span></h1>
                    <p className="mx-auto mt-6 max-w-2xl leading-8 text-[var(--barber-muted)]">Find answers to common questions about our services and appointments.</p>
                </div>

                <div className="my-12 flex flex-wrap justify-center gap-3">
                    {categories.map((category) => (
                        <button key={category} onClick={() => { setActiveCategory(category); setOpenIndex(0); }} className={`border px-5 py-3 text-xs font-bold uppercase tracking-widest transition ${activeCategory === category ? "border-[var(--barber-primary)] bg-[var(--barber-primary)] text-white" : "border-[var(--barber-border)] text-[var(--barber-muted)] hover:border-[var(--barber-primary)]"}`}>
                            {category}
                        </button>
                    ))}
                </div>

                <div className="space-y-3">
                    {filtered.map((faq, index) => (
                        <div key={faq.question} className="border border-[var(--barber-border)] bg-[var(--barber-surface)]">
                            <button onClick={() => setOpenIndex(openIndex === index ? null : index)} aria-expanded={openIndex === index} className="flex w-full items-center justify-between gap-5 p-6 text-left">
                                <span className="font-semibold text-[var(--barber-text)]">{faq.question}</span>
                                <ChevronDown className={`shrink-0 text-[var(--barber-primary)] transition ${openIndex === index ? "rotate-180" : ""}`} />
                            </button>
                            {openIndex === index && (
                                <div className="border-t border-[var(--barber-border)] px-6 py-5">
                                    <p className="text-sm leading-7 text-[var(--barber-muted)]">{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="mt-16 border border-[var(--barber-border)] bg-[var(--barber-surface)] p-8 text-center">
                    <h2 className="text-2xl font-bold text-[var(--barber-text)]">Still Have Questions?</h2>
                    <p className="mt-3 text-sm text-[var(--barber-muted)]">Send us your question and our team can get back to you.</p>
                    <a href="/barbershop/contact" className="mt-6 inline-flex bg-[var(--barber-primary)] px-8 py-4 text-sm font-bold uppercase tracking-widest text-white">Contact Us</a>
                </div>
            </div>
        </main>
    );
}
