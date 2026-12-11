import type { Metadata } from "next";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { SalonPageHero } from "@/components/salon/layout/salon-page-hero";
import { SalonContactForm } from "@/components/salon/contact/salon-contact-form";

export const metadata: Metadata = {
    title: "Contact Us",
    description: "Contact MAISON ÉLAN for appointments and enquiries.",
};

export default function ContactPage() {
    return (
        <>
            <SalonPageHero
                eyebrow="Get in Touch"
                title="We would love to hear from you."
                description="Whether you are planning a visit or have a question, our team is here to help."
                image="https://images.unsplash.com/photo-1560066984-138dadb4c035"
            />

            <section className="px-5 py-20 lg:px-8 lg:py-28">
                <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
                    <div>
                        <p className="text-[10px] uppercase tracking-[0.3em] text-[#C6A477]">
                            Contact Details
                        </p>
                        <h2 className="mt-5 font-serif text-4xl">Visit the Maison.</h2>
                        <p className="mt-5 max-w-sm text-sm leading-7 text-white/50">
                            We look forward to welcoming you. Reach out to us for appointment
                            enquiries, service information or general assistance.
                        </p>

                        <div className="mt-10 space-y-8">
                            <div className="flex gap-4">
                                <MapPin className="mt-1 text-[#C6A477]" size={20} />
                                <div>
                                    <h3 className="text-sm">Our Location</h3>
                                    <p className="mt-2 text-xs leading-6 text-white/45">
                                        Luxury Beauty Destination
                                        <br />
                                        Your City, India
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <Phone className="mt-1 text-[#C6A477]" size={20} />
                                <div>
                                    <h3 className="text-sm">Call Us</h3>
                                    <p className="mt-2 text-xs text-white/45">
                                        +91 90000 00000
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <Mail className="mt-1 text-[#C6A477]" size={20} />
                                <div>
                                    <h3 className="text-sm">Email</h3>
                                    <p className="mt-2 text-xs text-white/45">
                                        hello@maisonelan.demo
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <Clock3 className="mt-1 text-[#C6A477]" size={20} />
                                <div>
                                    <h3 className="text-sm">Opening Hours</h3>
                                    <p className="mt-2 text-xs leading-6 text-white/45">
                                        Monday – Sunday
                                        <br />
                                        10:00 AM – 8:00 PM
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <SalonContactForm />
                </div>
            </section>
        </>
    );
}