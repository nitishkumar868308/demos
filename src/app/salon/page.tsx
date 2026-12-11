import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SalonButton } from "@/components/salon/ui/salon-button";
import { SALON_SERVICES, SALON_STYLISTS } from "@/lib/salon/data";
import { formatSalonPrice } from "@/lib/salon/utils";

const images = [
    "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e",
    "https://images.unsplash.com/photo-1519699047748-de8e457a634e",
    "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2",
];

export default function MaisonElanHomePage() {
    return (
        <div className="bg-[#171513] text-[#F5F0E8]">
            <section className="relative flex min-h-[680px] items-center overflow-hidden lg:min-h-[760px]">
                <Image
                    src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f"
                    alt="MAISON ÉLAN luxury salon interior"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#171513] via-[#171513]/80 to-[#171513]/15" />

                <div className="relative mx-auto w-full max-w-7xl px-5 py-28 lg:px-8">
                    <p className="text-[10px] uppercase tracking-[0.4em] text-[#D0AD7F]">
                        The Art of Personal Expression
                    </p>
                    <h1 className="mt-7 font-serif text-6xl leading-[1.05] sm:text-7xl lg:text-8xl">
                        Beauty,
                        <br />
                        <span className="italic text-[#C6A477]">with intention.</span>
                    </h1>
                    <p className="mt-8 max-w-lg text-sm leading-8 text-white/65">
                        A modern beauty destination where considered craft meets effortless
                        elegance. Discover a style that feels entirely yours.
                    </p>
                    <div className="mt-10 flex flex-wrap gap-4">
                        <SalonButton href="/salon/booking">
                            Book Your Experience <ArrowUpRight size={16} />
                        </SalonButton>
                        <SalonButton href="/salon/about" variant="outline">
                            Discover Our Story
                        </SalonButton>
                    </div>
                </div>
            </section>

            <section className="px-5 py-24 lg:px-8 lg:py-32">
                <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-24">
                    <div className="relative aspect-[4/5] overflow-hidden">
                        <Image
                            src="https://images.unsplash.com/photo-1560066984-138dadb4c035"
                            alt="Contemporary salon experience"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                    <div>
                        <p className="text-[10px] uppercase tracking-[0.35em] text-[#C6A477]">
                            Welcome to MAISON ÉLAN
                        </p>
                        <h2 className="mt-6 font-serif text-5xl leading-tight sm:text-6xl">
                            A little more
                            <br />
                            <span className="italic text-[#C6A477]">you.</span>
                        </h2>
                        <p className="mt-7 text-sm leading-8 text-white/55">
                            We believe great beauty begins with understanding what makes you
                            unique. Every consultation, every detail and every finish is
                            thoughtfully considered to bring your personal style to life.
                        </p>
                        <Link
                            href="/salon/about"
                            className="mt-9 inline-flex items-center gap-3 border-b border-[#C6A477] pb-2 text-[10px] uppercase tracking-[0.2em] text-[#C6A477]"
                        >
                            Read Our Story <ArrowRight size={15} />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="bg-[#211E1A] px-5 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                        <div>
                            <p className="text-[10px] uppercase tracking-[0.35em] text-[#C6A477]">
                                The Experience
                            </p>
                            <h2 className="mt-4 font-serif text-4xl sm:text-5xl">
                                A few of our favourites.
                            </h2>
                        </div>
                        <Link
                            href="/salon/services"
                            className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#C6A477]"
                        >
                            View All Services <ArrowRight size={15} />
                        </Link>
                    </div>

                    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {SALON_SERVICES.slice(0, 3).map((service) => (
                            <Link
                                href={`/salon/services/${service.id}`}
                                key={service.id}
                                className="group border border-white/10 bg-[#171513]"
                            >
                                <div className="relative aspect-[5/4] overflow-hidden">
                                    <Image
                                        src={service.image}
                                        alt={service.name}
                                        fill
                                        sizes="(max-width: 640px) 100vw, 33vw"
                                        className="object-cover transition duration-700 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-6">
                                    <p className="text-[9px] uppercase tracking-[0.2em] text-[#C6A477]">
                                        {service.category}
                                    </p>
                                    <h3 className="mt-3 font-serif text-2xl">{service.name}</h3>
                                    <div className="mt-5 flex justify-between border-t border-white/10 pt-4 text-sm">
                                        <span className="text-[#D6B88F]">
                                            {formatSalonPrice(service.price)}
                                        </span>
                                        <ArrowUpRight size={17} className="text-[#C6A477]" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-5 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <div>
                            <p className="text-[10px] uppercase tracking-[0.35em] text-[#C6A477]">
                                The Artists
                            </p>
                            <h2 className="mt-4 font-serif text-4xl sm:text-5xl">
                                Meet your beauty experts.
                            </h2>
                        </div>
                        <Link
                            href="/salon/stylists"
                            className="text-[10px] uppercase tracking-[0.2em] text-[#C6A477]"
                        >
                            Meet the Team <ArrowRight className="ml-2 inline" size={15} />
                        </Link>
                    </div>

                    <div className="mt-12 grid gap-8 sm:grid-cols-3">
                        {SALON_STYLISTS.map((stylist) => (
                            <Link
                                key={stylist.id}
                                href={`/salon/stylists/${stylist.id}`}
                                className="group"
                            >
                                <div className="relative aspect-[4/5] overflow-hidden">
                                    <Image
                                        src={stylist.image}
                                        alt={stylist.name}
                                        fill
                                        sizes="(max-width: 640px) 100vw, 33vw"
                                        className="object-cover transition duration-700 group-hover:scale-105"
                                    />
                                </div>
                                <p className="mt-5 text-[9px] uppercase tracking-[0.2em] text-[#C6A477]">
                                    {stylist.role}
                                </p>
                                <h3 className="mt-2 font-serif text-2xl">{stylist.name}</h3>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-[#C6A477] px-5 py-20 text-center text-[#211B15]">
                <p className="text-[10px] uppercase tracking-[0.3em]">
                    Your Moment Awaits
                </p>
                <h2 className="mx-auto mt-5 max-w-2xl font-serif text-4xl sm:text-6xl">
                    Make time for yourself.
                </h2>
                <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#211B15]/70">
                    Discover a beauty experience designed around you.
                </p>
                <div className="mt-8">
                    <Link
                        href="/salon/booking"
                        className="inline-flex min-h-12 items-center gap-3 bg-[#211B15] px-8 text-xs uppercase tracking-[0.18em] text-white transition hover:bg-[#382D22]"
                    >
                        Book Appointment <ArrowUpRight size={16} />
                    </Link>
                </div>
            </section>

            <section className="px-5 py-20 lg:px-8">
                <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-3">
                    {images.map((image, index) => (
                        <div key={image} className="relative aspect-[4/3] overflow-hidden">
                            <Image
                                src={image}
                                alt={`MAISON ÉLAN beauty gallery ${index + 1}`}
                                fill
                                sizes="(max-width: 640px) 100vw, 33vw"
                                className="object-cover"
                            />
                        </div>
                    ))}
                </div>
                <div className="mt-8 text-center">
                    <Link
                        href="/salon/gallery"
                        className="text-[10px] uppercase tracking-[0.2em] text-[#C6A477]"
                    >
                        Explore Full Gallery <ArrowRight className="ml-2 inline" size={15} />
                    </Link>
                </div>
            </section>
        </div>
    );
}