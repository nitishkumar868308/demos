import Link from "next/link";

const exploreLinks = [
    ["Our Story", "/salon/about"],
    ["Services", "/salon/services"],
    ["Our Stylists", "/salon/stylists"],
    ["Gallery", "/salon/gallery"],
    ["Special Offers", "/salon/offers"],
    ["FAQs", "/salon/faq"],
];

export function SalonFooter() {
    return (
        <footer className="border-t border-white/10 bg-[#11100F] text-[#F5F0E8]">
            <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
                <div className="lg:col-span-2">
                    <Link href="/salon" className="font-serif text-3xl tracking-[0.12em]">
                        MAISON <span className="text-[#C6A477]">ÉLAN</span>
                    </Link>
                    <p className="mt-5 max-w-sm text-sm leading-7 text-white/50">
                        A considered approach to hair, beauty and personal expression.
                        Discover your signature style in an atmosphere of understated luxury.
                    </p>
                    <Link
                        href="/salon/booking"
                        className="mt-7 inline-flex border-b border-[#C6A477] pb-2 text-[10px] uppercase tracking-[0.2em] text-[#C6A477]"
                    >
                        Book Your Experience
                    </Link>
                </div>

                <div>
                    <h3 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C6A477]">
                        Explore
                    </h3>
                    <div className="flex flex-col gap-3 text-sm text-white/55">
                        {exploreLinks.map(([label, href]) => (
                            <Link key={href} href={href} className="transition hover:text-[#C6A477]">
                                {label}
                            </Link>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C6A477]">
                        Visit Us
                    </h3>
                    <div className="space-y-3 text-sm leading-6 text-white/55">
                        <p>Luxury Beauty Destination</p>
                        <p>Your City, India</p>
                        <p>Monday – Sunday</p>
                        <p>10:00 AM – 8:00 PM</p>
                        <Link href="/salon/contact" className="block text-[#C6A477]">
                            Contact the Maison
                        </Link>
                    </div>
                </div>
            </div>

            <div className="border-t border-white/10 px-5 py-6 text-center text-[10px] tracking-[0.12em] text-white/35">
                © 2026 MAISON ÉLAN. ALL RIGHTS RESERVED.
            </div>
        </footer>
    );
}