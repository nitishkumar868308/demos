"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SalonPageHero } from "@/components/salon/layout/salon-page-hero";

const faqs = [
    {
        category: "Appointments",
        question: "How can I book an appointment?",
        answer:
            "You can request an appointment through our online booking page. Select your service, preferred stylist, date and time. Your request will be saved in this demo website.",
    },
    {
        category: "Appointments",
        question: "Can I choose a preferred stylist?",
        answer:
            "Yes. The booking form allows you to select from our listed salon specialists.",
    },
    {
        category: "Appointments",
        question: "Can I change my appointment?",
        answer:
            "In this demo version, appointment changes are not connected to a live salon. The client portal can be used to demonstrate appointment management.",
    },
    {
        category: "Services",
        question: "How do I know which service is right for me?",
        answer:
            "Explore the service descriptions and choose the experience that matches your needs. A consultation before your service is recommended.",
    },
    {
        category: "Services",
        question: "Are the listed prices final?",
        answer:
            "The displayed prices are sample demonstration prices. Actual service prices may vary according to consultation and requirements.",
    },
    {
        category: "Payments",
        question: "Can I pay online?",
        answer:
            "Online payments are not enabled in this demo version. No real transaction will take place.",
    },
];

export default function FAQPage() {
    const [active, setActive] = useState<number | null>(0);

    return (
        <>
            <SalonPageHero
                eyebrow="A Little Help"
                title="Questions, answered."
                description="Find useful information about appointments, services and your MAISON ÉLAN experience."
                image="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f"
            />

            <section className="px-5 py-20 lg:px-8 lg:py-28">
                <div className="mx-auto max-w-4xl">
                    {["Appointments", "Services", "Payments"].map((category) => {
                        const items = faqs
                            .map((faq, index) => ({ ...faq, index }))
                            .filter((faq) => faq.category === category);

                        return (
                            <div key={category} className="mb-12">
                                <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#C6A477]">
                                    {category}
                                </p>

                                <div className="divide-y divide-white/10 border-y border-white/10">
                                    {items.map((faq) => (
                                        <div key={faq.question}>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setActive(active === faq.index ? null : faq.index)
                                                }
                                                aria-expanded={active === faq.index}
                                                className="flex w-full items-center justify-between gap-5 py-6 text-left"
                                            >
                                                <span className="font-serif text-xl">
                                                    {faq.question}
                                                </span>
                                                <ChevronDown
                                                    size={19}
                                                    className={`shrink-0 text-[#C6A477] transition ${active === faq.index ? "rotate-180" : ""
                                                        }`}
                                                />
                                            </button>

                                            {active === faq.index && (
                                                <p className="max-w-3xl pb-7 text-sm leading-7 text-white/50">
                                                    {faq.answer}
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>
        </>
    );
}