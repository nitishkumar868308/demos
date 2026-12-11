
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { motion } from "motion/react";
import { BookingPage } from "@/components/spa/booking-page";
import {
    ArrowRight,
    ArrowUpRight,
    Check,
    ChevronDown,
    Clock3,
    MapPin,
    Menu,
    Moon,
    Phone,
    Sparkles,
    Sun,
    X,
    Heart,
    Leaf,
    Flower2,
    ShieldCheck,
    Star,
    CalendarDays,
    Mail,
    Plus,
} from "lucide-react";

import {
    spaServices,
    spaPackages,
    spaTherapists,
    spaGallery,
    spaFaqs,
} from "@/data/spa/content";

import { STORAGE_KEYS } from "@/lib/storage/keys";
import type { ThemeMode } from "@/types/business";

const GOLD = "#C7A77A";
const DEFAULT_IMAGE =
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef";

function imageUrl(url: string, width = 1000) {
    return `${url}?auto=format&fit=crop&w=${width}&q=85`;
}

const navigation = [
    { label: "Home", href: "/spa" },
    { label: "Our Story", href: "/spa/about" },
    { label: "Treatments", href: "/spa/services" },
    { label: "Experiences", href: "/spa/packages" },
    { label: "Therapists", href: "/spa/staff" },
    { label: "Gallery", href: "/spa/gallery" },
];

const fieldClass =
    "w-full rounded-xl border border-[#493C48] bg-[#211923] px-4 py-3.5 text-sm text-[#F8F3EF] outline-none transition placeholder:text-[#8F858D] focus:border-[#C7A77A]";

function SectionHeading({
    eyebrow,
    title,
    description,
    center = false,
}: {
    eyebrow: string;
    title: string;
    description?: string;
    center?: boolean;
}) {
    return (
        <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
            <p className="text-[10px] font-semibold tracking-[0.35em] text-[#C7A77A] sm:text-xs">
                {eyebrow}
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#F8F3EF] sm:text-5xl lg:text-6xl">
                {title}
            </h2>

            {description && (
                <p className="mt-5 text-sm leading-8 text-[#B8AEB5] sm:text-base">
                    {description}
                </p>
            )}
        </div>
    );
}

function SpaImage({
    src,
    alt,
    className = "",
    priority = false,
    sizes = "100vw",
}: {
    src: string;
    alt: string;
    className?: string;
    priority?: boolean;
    sizes?: string;
}) {
    return (
        <Image
            src={imageUrl(src)}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            quality={85}
            className={`object-cover ${className}`}
        />
    );
}

function GoldLink({
    href,
    children,
    outline = false,
}: {
    href: string;
    children: ReactNode;
    outline?: boolean;
}) {
    return (
        <Link
            href={href}
            className={`group inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-xs font-semibold tracking-widest transition duration-300 ${outline
                ? "border border-[#806B70] text-[#F8F3EF] hover:border-[#C7A77A] hover:bg-[#C7A77A]/10"
                : "bg-[#C7A77A] text-[#211923] hover:bg-[#E0C59D]"
                }`}
        >
            {children}
            <ArrowUpRight size={17} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>
    );
}

function Header({
    theme,
    onToggle,
}: {
    theme: ThemeMode;
    onToggle: () => void;
}) {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-[#493C48]/70 bg-[#211923]/95 backdrop-blur-xl">
            <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
                <Link href="/spa" className="group">
                    <span className="block font-serif text-2xl tracking-[0.15em] text-[#E9DCCB]">
                        AURELLE
                    </span>
                    <span className="mt-0.5 block text-[8px] tracking-[0.43em] text-[#C7A77A]">
                        SPA & WELLNESS
                    </span>
                </Link>

                <nav className="hidden items-center gap-7 xl:flex">
                    {navigation.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-xs tracking-wide text-[#C9BEC5] transition hover:text-[#C7A77A]"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="hidden items-center gap-4 xl:flex">
                    <button
                        onClick={onToggle}
                        aria-label="Toggle theme"
                        className="rounded-full border border-[#493C48] p-2.5 text-[#C7A77A] hover:bg-white/5"
                    >
                        {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
                    </button>

                    <Link
                        href="/spa/book"
                        className="bg-[#C7A77A] px-6 py-3.5 text-[10px] font-semibold tracking-[0.18em] text-[#211923] transition hover:bg-[#E0C59D]"
                    >
                        RESERVE YOUR MOMENT
                    </Link>
                </div>

                <div className="flex items-center gap-3 xl:hidden">
                    <button
                        onClick={onToggle}
                        aria-label="Toggle theme"
                        className="rounded-full border border-[#493C48] p-2.5 text-[#C7A77A]"
                    >
                        {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
                    </button>

                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle navigation"
                        className="rounded-full border border-[#493C48] p-2.5 text-[#E9DCCB]"
                    >
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {menuOpen && (
                <div className="border-t border-[#493C48] bg-[#211923] px-6 py-6 xl:hidden">
                    <nav className="flex flex-col gap-5">
                        {navigation.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                className="text-sm text-[#E9DCCB] hover:text-[#C7A77A]"
                            >
                                {item.label}
                            </Link>
                        ))}

                        <Link
                            href="/spa/contact"
                            onClick={() => setMenuOpen(false)}
                            className="text-sm text-[#E9DCCB]"
                        >
                            Contact
                        </Link>

                        <Link
                            href="/spa/book"
                            onClick={() => setMenuOpen(false)}
                            className="mt-2 bg-[#C7A77A] px-5 py-4 text-center text-xs font-semibold tracking-widest text-[#211923]"
                        >
                            BOOK AN APPOINTMENT
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}

function Footer() {
    return (
        <footer className="border-t border-[#493C48] bg-[#19131B] px-6 pb-8 pt-16">
            <div className="mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-4">
                <div className="lg:col-span-2">
                    <Link href="/spa" className="font-serif text-3xl tracking-[0.15em] text-[#E9DCCB]">
                        AURELLE
                    </Link>

                    <p className="mt-5 max-w-sm text-sm leading-8 text-[#AFA3AC]">
                        A sanctuary of stillness, thoughtful treatments and meaningful moments of relaxation.
                    </p>
                </div>

                <div>
                    <h3 className="text-xs tracking-[0.2em] text-[#C7A77A]">EXPLORE</h3>
                    <div className="mt-6 flex flex-col gap-4">
                        {navigation.slice(1).map((item) => (
                            <Link key={item.href} href={item.href} className="text-sm text-[#B8AEB5] hover:text-[#C7A77A]">
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="text-xs tracking-[0.2em] text-[#C7A77A]">GET IN TOUCH</h3>
                    <div className="mt-6 space-y-5 text-sm text-[#B8AEB5]">
                        <p className="flex items-center gap-3"><Phone size={16} /> +91 XXXXX XXXXX</p>
                        <p className="flex items-center gap-3"><Mail size={16} /> hello@example.com</p>
                        <p className="flex items-start gap-3"><MapPin size={16} /> Demo Business Address</p>
                    </div>
                    <Link href="/spa/contact" className="mt-6 inline-flex items-center gap-2 text-xs tracking-widest text-[#C7A77A]">
                        CONTACT US <ArrowRight size={15} />
                    </Link>
                </div>
            </div>

            <div className="mx-auto mt-16 flex max-w-7xl flex-col justify-between gap-4 border-t border-[#493C48] pt-7 text-[10px] tracking-wider text-[#8F858D] sm:flex-row">
                <span>© 2026 AURELLE SPA. ALL RIGHTS RESERVED.</span>
                <span>DEMO WEBSITE · SAMPLE BUSINESS CONTENT</span>
            </div>
        </footer>
    );
}

function PageHero({
    eyebrow,
    title,
    description,
    image = DEFAULT_IMAGE,
}: {
    eyebrow: string;
    title: string;
    description: string;
    image?: string;
}) {
    return (
        <section className="relative flex min-h-[420px] items-center overflow-hidden px-6 py-24 sm:min-h-[500px] lg:px-16">
            <SpaImage src={image} alt={title} priority sizes="100vw" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#211923]/95 via-[#211923]/70 to-[#211923]/25" />
            <div className="relative mx-auto w-full max-w-7xl">
                <p className="text-xs tracking-[0.35em] text-[#D2B58D]">{eyebrow}</p>
                <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-tight text-[#FFF9F2] sm:text-6xl lg:text-7xl">
                    {title}
                </h1>
                <p className="mt-6 max-w-xl text-sm leading-8 text-[#E0D5DC]">{description}</p>
            </div>
        </section>
    );
}

function ServiceCard({
    service,
}: {
    service: (typeof spaServices)[number];
}) {
    return (
        <article className="group overflow-hidden border border-[#493C48] bg-[#302631] transition duration-500 hover:-translate-y-2 hover:border-[#8B725E]">
            <Link href={`/spa/services/${service.id}`} className="block">
                <div className="relative h-64 overflow-hidden">
                    <SpaImage
                        src={service.image}
                        alt={service.name}
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#211923]/65 to-transparent" />
                    <span className="absolute bottom-5 left-5 text-[10px] tracking-[0.2em] text-[#E9DCCB]">
                        {service.category.toUpperCase()}
                    </span>
                </div>

                <div className="p-6">
                    <div className="flex items-start justify-between gap-3">
                        <h3 className="font-serif text-2xl text-[#F8F3EF]">{service.name}</h3>
                        <ArrowUpRight className="shrink-0 text-[#C7A77A] transition group-hover:translate-x-1 group-hover:-translate-y-1" size={20} />
                    </div>

                    <p className="mt-4 text-sm leading-7 text-[#B8AEB5]">{service.description}</p>

                    <div className="mt-7 flex items-center justify-between border-t border-[#493C48] pt-5">
                        <span className="text-xs text-[#B8AEB5]">{service.duration} MIN</span>
                        <span className="font-serif text-xl text-[#C7A77A]">
                            ₹{service.price.toLocaleString("en-IN")}
                        </span>
                    </div>
                </div>
            </Link>
        </article>
    );
}

function HomePage() {
    return (
        <>
            <section className="relative min-h-[680px] overflow-hidden sm:min-h-[760px]">
                <SpaImage
                    src={spaServices[0].image}
                    alt="Luxury spa and wellness sanctuary"
                    priority
                    sizes="100vw"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-[#211923]/95 via-[#211923]/65 to-[#211923]/15" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#211923] via-transparent to-[#211923]/20" />

                <div className="relative mx-auto flex min-h-[680px] max-w-7xl items-center px-6 py-24 sm:min-h-[760px] lg:px-14">
                    <motion.div
                        initial={{ opacity: 0, y: 35 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9 }}
                        className="max-w-3xl"
                    >
                        <div className="mb-9 flex items-center gap-4">
                            <span className="h-px w-12 bg-[#C7A77A]" />
                            <span className="text-[10px] tracking-[0.4em] text-[#E9DCCB] sm:text-xs">
                                A SANCTUARY OF WELLNESS
                            </span>
                        </div>

                        <h1 className="font-serif text-6xl leading-[1.05] text-[#F8F3EF] sm:text-7xl lg:text-[100px]">
                            Reconnect With
                            <br />
                            Your Inner
                            <br />
                            <span className="italic text-[#D7B991]">Calm.</span>
                        </h1>

                        <p className="mt-9 max-w-lg text-sm leading-8 text-[#D0C4CC] sm:text-base">
                            Step away from the everyday. Discover thoughtfully curated treatments and moments created for complete relaxation.
                        </p>

                        <div className="mt-10 flex flex-wrap gap-4">
                            <GoldLink href="/spa/book">RESERVE YOUR EXPERIENCE</GoldLink>
                            <GoldLink href="/spa/services" outline>EXPLORE TREATMENTS</GoldLink>
                        </div>

                        <div className="mt-16 flex flex-wrap gap-9 border-t border-white/20 pt-7">
                            <div>
                                <p className="font-serif text-2xl text-[#E9DCCB]">01</p>
                                <p className="mt-2 text-[9px] tracking-[0.2em] text-[#C7A77A]">MINDFUL CARE</p>
                            </div>
                            <div>
                                <p className="font-serif text-2xl text-[#E9DCCB]">02</p>
                                <p className="mt-2 text-[9px] tracking-[0.2em] text-[#C7A77A]">PRIVATE SUITES</p>
                            </div>
                            <div>
                                <p className="font-serif text-2xl text-[#E9DCCB]">03</p>
                                <p className="mt-2 text-[9px] tracking-[0.2em] text-[#C7A77A]">PERSONAL RITUALS</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <div className="absolute bottom-0 right-0 hidden w-[27%] border-l border-t border-[#C7A77A]/40 bg-[#211923]/65 p-8 backdrop-blur-lg lg:block">
                    <p className="font-serif text-2xl italic text-[#E9DCCB]">Pause. Breathe. Restore.</p>
                    <p className="mt-3 text-xs leading-6 text-[#B8AEB5]">A little time for yourself can change the way you experience everything.</p>
                </div>
            </section>

            <section className="px-6 py-24 lg:px-14 lg:py-32">
                <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
                    <div className="relative">
                        <div className="relative h-[430px] sm:h-[580px]">
                            <SpaImage
                                src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874"
                                alt="A relaxing wellness treatment"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                        </div>
                        <div className="absolute -bottom-8 -right-3 w-40 border border-[#C7A77A]/60 bg-[#302631] p-6 sm:-right-8 sm:w-52">
                            <Flower2 size={27} className="text-[#C7A77A]" />
                            <p className="mt-4 font-serif text-2xl text-[#E9DCCB]">A slower way of living.</p>
                        </div>
                    </div>

                    <div className="py-8 lg:pl-12">
                        <SectionHeading
                            eyebrow="THE AURELLE PHILOSOPHY"
                            title="A place where time belongs to you."
                            description="Aurelle is imagined as a peaceful retreat from the pace of everyday life. Every experience is thoughtfully arranged to create a sense of comfort, quiet and personal attention."
                        />

                        <div className="mt-10 space-y-7">
                            {[
                                ["Thoughtful Experiences", "Every detail is considered, from the welcome to the final moment."],
                                ["Personalised Attention", "Choose treatments and experiences that suit your preferences."],
                                ["An Atmosphere of Calm", "A serene environment created for taking a meaningful pause."],
                            ].map(([title, description]) => (
                                <div key={title} className="flex gap-5">
                                    <Check className="mt-1 shrink-0 text-[#C7A77A]" size={20} />
                                    <div>
                                        <h3 className="font-serif text-xl text-[#E9DCCB]">{title}</h3>
                                        <p className="mt-2 text-sm leading-7 text-[#B8AEB5]">{description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-10">
                            <GoldLink href="/spa/about" outline>DISCOVER OUR STORY</GoldLink>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[#302631] px-6 py-24 lg:px-14">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
                        <SectionHeading
                            eyebrow="THE TREATMENT COLLECTION"
                            title="Experiences to restore your balance."
                            description="Discover a collection of thoughtfully selected spa rituals and wellness experiences."
                        />
                        <GoldLink href="/spa/services" outline>VIEW ALL TREATMENTS</GoldLink>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {spaServices.slice(0, 3).map((service) => (
                            <ServiceCard key={service.id} service={service} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-6 py-24 lg:px-14">
                <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
                    <div>
                        <SectionHeading
                            eyebrow="SIGNATURE EXPERIENCES"
                            title="More than a treatment. A moment to remember."
                            description="Explore curated experiences designed to bring together thoughtful treatments and a little more time to unwind."
                        />
                        <div className="mt-10">
                            <GoldLink href="/spa/packages">EXPLORE OUR PACKAGES</GoldLink>
                        </div>
                    </div>

                    <div className="grid gap-5">
                        {spaPackages.slice(0, 2).map((item, index) => (
                            <div key={item.id} className={`border p-7 sm:p-9 ${index === 1 ? "border-[#C7A77A] bg-[#302631]" : "border-[#493C48] bg-[#252029]"}`}>
                                <div className="flex items-center justify-between gap-4">
                                    <span className="text-[10px] tracking-[0.3em] text-[#C7A77A]">{item.duration.toUpperCase()}</span>
                                    {item.featured && <span className="text-[9px] tracking-widest text-[#C7A77A]">SIGNATURE</span>}
                                </div>
                                <h3 className="mt-5 font-serif text-3xl text-[#F8F3EF]">{item.name}</h3>
                                <p className="mt-2 text-sm text-[#B8AEB5]">{item.subtitle}</p>
                                <p className="mt-7 font-serif text-3xl text-[#C7A77A]">₹{item.price.toLocaleString("en-IN")}</p>
                                <Link href="/spa/packages" className="mt-7 inline-flex items-center gap-2 text-xs tracking-widest text-[#E9DCCB] hover:text-[#C7A77A]">
                                    EXPLORE EXPERIENCE <ArrowRight size={15} />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-[#302631] px-6 py-24 lg:px-14">
                <div className="mx-auto max-w-7xl">
                    <div className="grid items-center gap-12 lg:grid-cols-2">
                        <div className="relative h-[450px] sm:h-[540px]">
                            <SpaImage src="https://images.unsplash.com/photo-1540555700478-4be289fbecef" alt="A serene spa environment" />
                        </div>
                        <div>
                            <SectionHeading
                                eyebrow="MEET THE PEOPLE BEHIND THE EXPERIENCE"
                                title="Care begins with thoughtful hands."
                                description="Our sample professional profiles introduce the people who make every spa experience feel personal."
                            />
                            <div className="mt-9 space-y-5">
                                {spaTherapists.slice(0, 2).map((person) => (
                                    <div key={person.id} className="flex items-center gap-5 border-b border-[#493C48] pb-5">
                                        <div className="relative h-16 w-16 overflow-hidden rounded-full">
                                            <SpaImage src={person.image} alt={person.name} />
                                        </div>
                                        <div>
                                            <h3 className="font-serif text-xl text-[#F8F3EF]">{person.name}</h3>
                                            <p className="mt-1 text-xs tracking-widest text-[#C7A77A]">{person.designation}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-9">
                                <GoldLink href="/spa/staff" outline>MEET OUR THERAPISTS</GoldLink>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-6 py-24 lg:px-14">
                <div className="mx-auto max-w-7xl">
                    <SectionHeading
                        eyebrow="A GLIMPSE INSIDE"
                        title="Spaces designed for stillness."
                        description="Explore the details and atmosphere of our imagined wellness sanctuary."
                        center
                    />
                    <div className="mt-14 grid h-auto grid-cols-2 gap-3 md:h-[570px] md:grid-cols-4">
                        {spaGallery.slice(0, 4).map((item, index) => (
                            <Link
                                key={item.title}
                                href="/spa/gallery"
                                className={`group relative min-h-[220px] overflow-hidden ${index === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
                            >
                                <SpaImage src={item.image} alt={item.title} className="transition duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#211923]/80 to-transparent" />
                                <span className="absolute bottom-5 left-5 font-serif text-xl text-white">{item.title}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative overflow-hidden px-6 py-28 text-center lg:px-14">
                <SpaImage src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1" alt="Peaceful wellness atmosphere" />
                <div className="absolute inset-0 bg-[#211923]/85" />
                <div className="relative mx-auto max-w-3xl">
                    <Sparkles className="mx-auto text-[#C7A77A]" size={30} />
                    <p className="mt-6 text-[10px] tracking-[0.35em] text-[#C7A77A]">YOUR MOMENT AWAITS</p>
                    <h2 className="mt-6 font-serif text-5xl leading-tight text-[#F8F3EF] sm:text-6xl">Make space for yourself.</h2>
                    <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#D0C4CC]">Choose an experience, find a suitable time and let us take care of the details.</p>
                    <div className="mt-10">
                        <GoldLink href="/spa/book">RESERVE YOUR EXPERIENCE</GoldLink>
                    </div>
                </div>
            </section>
        </>
    );
}

function AboutPage() {
    return (
        <>
            <PageHero
                eyebrow="THE STORY OF AURELLE"
                title="Created around the art of slowing down."
                description="A thoughtful wellness destination inspired by the beauty of stillness, personal care and considered experiences."
            />

            <section className="px-6 py-24 lg:px-14">
                <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
                    <div className="relative h-[480px] sm:h-[600px]">
                        <SpaImage src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874" alt="Spa treatment setting" />
                    </div>
                    <div>
                        <SectionHeading
                            eyebrow="OUR BEGINNING"
                            title="Wellness is a personal journey."
                            description="Aurelle is a demonstration spa brand built around one simple thought: the experience of care should feel unhurried, welcoming and personal."
                        />
                        <p className="mt-7 text-sm leading-8 text-[#B8AEB5]">
                            From the atmosphere of our imagined treatment suites to the way every experience is presented, our philosophy is rooted in thoughtful details. We believe that a moment of pause can be just as meaningful as the treatment itself.
                        </p>
                        <div className="mt-10">
                            <GoldLink href="/spa/services">EXPLORE OUR TREATMENTS</GoldLink>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[#302631] px-6 py-24 lg:px-14">
                <div className="mx-auto max-w-7xl">
                    <SectionHeading eyebrow="WHAT GUIDES US" title="Our wellness philosophy." center />
                    <div className="mt-14 grid gap-6 md:grid-cols-3">
                        {[
                            { icon: Heart, title: "Personal Care", text: "Every guest deserves an experience shaped around individual comfort." },
                            { icon: Leaf, title: "Thoughtful Rituals", text: "We value considered treatments and a calm, welcoming atmosphere." },
                            { icon: Sparkles, title: "Meaningful Moments", text: "A little time to pause, unwind and reconnect with yourself." },
                        ].map((item) => (
                            <div key={item.title} className="border border-[#493C48] p-8 text-center">
                                <item.icon className="mx-auto text-[#C7A77A]" size={30} />
                                <h3 className="mt-7 font-serif text-2xl text-[#F8F3EF]">{item.title}</h3>
                                <p className="mt-4 text-sm leading-7 text-[#B8AEB5]">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

function ServicesPage() {
    const categories = ["All", ...Array.from(new Set(spaServices.map((item) => item.category)))];
    const [active, setActive] = useState("All");

    const filtered = active === "All"
        ? spaServices
        : spaServices.filter((item) => item.category === active);

    return (
        <>
            <PageHero
                eyebrow="THE TREATMENT COLLECTION"
                title="Discover your own way to unwind."
                description="Explore thoughtfully curated treatments and wellness rituals. Each experience can be selected according to your preferences."
            />

            <section className="px-6 py-20 lg:px-14">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-wrap gap-3">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActive(category)}
                                className={`rounded-full border px-5 py-3 text-xs transition ${active === category ? "border-[#C7A77A] bg-[#C7A77A] text-[#211923]" : "border-[#493C48] text-[#D0C4CC] hover:border-[#C7A77A]"}`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {filtered.map((service) => (
                            <ServiceCard key={service.id} service={service} />
                        ))}
                    </div>

                    <p className="mt-10 text-center text-xs text-[#8F858D]">
                        All displayed prices and services are illustrative demo content.
                    </p>
                </div>
            </section>
        </>
    );
}

function ServiceDetailPage({ serviceId }: { serviceId: string }) {
    const service = spaServices.find((item) => item.id === serviceId);

    if (!service) return <NotFoundPage />;

    return (
        <>
            <PageHero
                eyebrow={service.category.toUpperCase()}
                title={service.name}
                description={service.description}
                image={service.image}
            />

            <section className="px-6 py-24 lg:px-14">
                <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_380px]">
                    <div>
                        <SectionHeading eyebrow="YOUR EXPERIENCE" title="A moment dedicated to you." />
                        <p className="mt-7 text-sm leading-8 text-[#B8AEB5]">
                            This demonstration treatment page presents the experience, duration, sample pricing and included features for the selected service.
                        </p>

                        <h3 className="mt-12 font-serif text-2xl text-[#E9DCCB]">Included in your treatment</h3>
                        <div className="mt-6 space-y-5">
                            {service.features.map((feature) => (
                                <div key={feature} className="flex items-center gap-4 text-sm text-[#C9BEC5]">
                                    <Check className="text-[#C7A77A]" size={19} />
                                    {feature}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="h-fit border border-[#493C48] bg-[#302631] p-8">
                        <p className="text-xs tracking-widest text-[#C7A77A]">TREATMENT SUMMARY</p>
                        <p className="mt-7 font-serif text-3xl text-[#F8F3EF]">{service.name}</p>
                        <div className="mt-8 flex justify-between border-b border-[#493C48] py-5 text-sm">
                            <span className="text-[#B8AEB5]">Duration</span>
                            <span className="text-[#E9DCCB]">{service.duration} minutes</span>
                        </div>
                        <div className="flex justify-between py-5 text-sm">
                            <span className="text-[#B8AEB5]">Demo price</span>
                            <span className="font-serif text-2xl text-[#C7A77A]">₹{service.price.toLocaleString("en-IN")}</span>
                        </div>
                        <Link href={`/spa/book?service=${service.id}`} className="mt-7 block bg-[#C7A77A] px-5 py-4 text-center text-xs font-semibold tracking-widest text-[#211923] hover:bg-[#E0C59D]">
                            REQUEST THIS TREATMENT
                        </Link>
                        <p className="mt-5 text-center text-[10px] leading-6 text-[#8F858D]">Sample price for demonstration purposes.</p>
                    </div>
                </div>
            </section>
        </>
    );
}

function PackagesPage() {
    return (
        <>
            <PageHero
                eyebrow="CURATED WELLNESS"
                title="Experiences made for more meaningful pauses."
                description="Discover thoughtfully assembled packages for personal relaxation and shared moments."
            />

            <section className="px-6 py-24 lg:px-14">
                <div className="mx-auto max-w-7xl">
                    <div className="grid gap-7 lg:grid-cols-3">
                        {spaPackages.map((item) => (
                            <article key={item.id} className={`relative border p-8 sm:p-10 ${item.featured ? "border-[#C7A77A] bg-[#302631]" : "border-[#493C48] bg-[#252029]"}`}>
                                {item.featured && (
                                    <span className="absolute right-6 top-0 -translate-y-1/2 bg-[#C7A77A] px-4 py-2 text-[9px] font-semibold tracking-widest text-[#211923]">
                                        SIGNATURE EXPERIENCE
                                    </span>
                                )}
                                <p className="text-[10px] tracking-[0.25em] text-[#C7A77A]">{item.duration.toUpperCase()}</p>
                                <h2 className="mt-7 font-serif text-3xl text-[#F8F3EF]">{item.name}</h2>
                                <p className="mt-3 text-sm text-[#B8AEB5]">{item.subtitle}</p>
                                <p className="mt-9 font-serif text-4xl text-[#C7A77A]">₹{item.price.toLocaleString("en-IN")}</p>
                                <div className="my-9 border-t border-[#493C48]" />
                                <div className="space-y-5">
                                    {item.features.map((feature) => (
                                        <p key={feature} className="flex items-start gap-3 text-sm text-[#D0C4CC]">
                                            <Check size={17} className="mt-0.5 shrink-0 text-[#C7A77A]" />
                                            {feature}
                                        </p>
                                    ))}
                                </div>
                                <Link href={`/spa/book?package=${item.id}`} className="mt-10 block border border-[#C7A77A] px-5 py-4 text-center text-xs tracking-widest text-[#E9DCCB] transition hover:bg-[#C7A77A] hover:text-[#211923]">
                                    SELECT EXPERIENCE
                                </Link>
                            </article>
                        ))}
                    </div>
                    <p className="mt-12 text-center text-xs text-[#8F858D]">Demonstration packages and sample pricing.</p>
                </div>
            </section>
        </>
    );
}

function StaffPage() {
    return (
        <>
            <PageHero
                eyebrow="THE PEOPLE BEHIND THE EXPERIENCE"
                title="Thoughtful care begins with people."
                description="Meet the sample spa professionals featured in this demonstration experience."
            />
            <section className="px-6 py-24 lg:px-14">
                <div className="mx-auto grid max-w-7xl gap-7 sm:grid-cols-2 lg:grid-cols-3">
                    {spaTherapists.map((person) => (
                        <article key={person.id} className="group border border-[#493C48] bg-[#302631] p-5">
                            <div className="relative h-[360px] overflow-hidden">
                                <SpaImage src={person.image} alt={person.name} className="transition duration-700 group-hover:scale-105" />
                            </div>
                            <div className="px-3 pb-4 pt-7">
                                <p className="text-[10px] tracking-widest text-[#C7A77A]">{person.designation.toUpperCase()}</p>
                                <h2 className="mt-3 font-serif text-3xl text-[#F8F3EF]">{person.name}</h2>
                                <p className="mt-3 text-sm text-[#B8AEB5]">{person.speciality}</p>
                                <Link href="/spa/book" className="mt-7 inline-flex items-center gap-2 text-xs tracking-widest text-[#C7A77A]">
                                    REQUEST AN APPOINTMENT <ArrowRight size={15} />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </>
    );
}

function GalleryPage() {
    const categories = ["All", "Interiors", "Treatments"];
    const [active, setActive] = useState("All");

    const items = active === "All"
        ? spaGallery
        : spaGallery.filter((item) => item.category === active);

    return (
        <>
            <PageHero
                eyebrow="A VISUAL JOURNEY"
                title="A glimpse into our imagined sanctuary."
                description="Explore the visual atmosphere, treatments and spaces that define the Aurelle demonstration brand."
            />

            <section className="px-6 py-20 lg:px-14">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-12 flex flex-wrap gap-3">
                        {categories.map((category) => (
                            <button key={category} onClick={() => setActive(category)} className={`rounded-full border px-6 py-3 text-xs ${active === category ? "border-[#C7A77A] bg-[#C7A77A] text-[#211923]" : "border-[#493C48] text-[#E9DCCB]"}`}>
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {items.map((item, index) => (
                            <motion.div
                                layout
                                key={item.title}
                                className={`group relative overflow-hidden ${index === 0 ? "sm:col-span-2 lg:col-span-2" : ""}`}
                            >
                                <div className="relative h-[320px] sm:h-[380px]">
                                    <SpaImage src={item.image} alt={item.title} className="transition duration-700 group-hover:scale-110" />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-[#211923]/85 to-transparent" />
                                <div className="absolute bottom-0 p-7">
                                    <p className="text-[9px] tracking-[0.3em] text-[#C7A77A]">{item.category.toUpperCase()}</p>
                                    <h3 className="mt-2 font-serif text-2xl text-white">{item.title}</h3>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

function FaqPage() {
    const [opened, setOpened] = useState<number | null>(0);

    return (
        <>
            <PageHero
                eyebrow="A LITTLE MORE CLARITY"
                title="Questions, thoughtfully answered."
                description="Find helpful information about appointments, treatments and the demonstration booking experience."
            />

            <section className="px-6 py-24 lg:px-14">
                <div className="mx-auto max-w-3xl">
                    {spaFaqs.map((item, index) => (
                        <div key={item.question} className="border-b border-[#493C48]">
                            <button
                                onClick={() => setOpened(opened === index ? null : index)}
                                className="flex w-full items-center justify-between gap-5 py-7 text-left"
                            >
                                <span className="font-serif text-xl text-[#F8F3EF]">{item.question}</span>
                                <Plus className={`shrink-0 text-[#C7A77A] transition ${opened === index ? "rotate-45" : ""}`} size={21} />
                            </button>
                            {opened === index && (
                                <p className="max-w-2xl pb-7 text-sm leading-8 text-[#B8AEB5]">{item.answer}</p>
                            )}
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}

function ContactPage() {
    return (
        <>
            <PageHero
                eyebrow="WE WOULD LOVE TO HEAR FROM YOU"
                title="Let's make time for a little calm."
                description="Have a question about our treatments or experiences? Send us a message using the demonstration contact form."
            />

            <section className="px-6 py-24 lg:px-14">
                <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
                    <div>
                        <SectionHeading eyebrow="GET IN TOUCH" title="We are here to help." description="Reach out with your questions, appointment preferences or general enquiries." />

                        <div className="mt-12 space-y-8">
                            {[
                                { icon: Phone, title: "Phone", value: "+91 XXXXX XXXXX" },
                                { icon: Mail, title: "Email", value: "hello@example.com" },
                                { icon: MapPin, title: "Location", value: "Demo Business Address" },
                                { icon: Clock3, title: "Opening Hours", value: "Monday - Saturday · 09 AM - 08 PM" },
                            ].map((item) => (
                                <div key={item.title} className="flex gap-5">
                                    <div className="rounded-full border border-[#493C48] p-4 text-[#C7A77A]">
                                        <item.icon size={20} />
                                    </div>
                                    <div>
                                        <h3 className="text-sm text-[#F8F3EF]">{item.title}</h3>
                                        <p className="mt-2 text-sm text-[#B8AEB5]">{item.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <ContactForm />
                </div>
            </section>
        </>
    );
}

function ContactForm() {
    return (
        <div className="border border-[#493C48] bg-[#302631] p-7 sm:p-10">
            <h2 className="font-serif text-3xl text-[#F8F3EF]">Send us a message.</h2>
            <p className="mt-3 text-sm leading-7 text-[#B8AEB5]">This is a demo form. Messages are not sent to a real business.</p>

            <Formik
                initialValues={{ name: "", email: "", phone: "", subject: "", message: "" }}
                validationSchema={Yup.object({
                    name: Yup.string().min(2, "Please enter your name").required("Name is required"),
                    email: Yup.string().email("Enter a valid email").required("Email is required"),
                    phone: Yup.string().matches(/^[0-9+\-\s]{8,16}$/, "Enter a valid phone number").required("Phone is required"),
                    subject: Yup.string().required("Please select a subject"),
                    message: Yup.string().min(10, "Message must contain at least 10 characters").required("Message is required"),
                })}
                onSubmit={(values, helpers) => {
                    const messages = JSON.parse(localStorage.getItem("spa_contact_messages") || "[]");
                    messages.push({ ...values, id: crypto.randomUUID(), createdAt: new Date().toISOString() });
                    localStorage.setItem("spa_contact_messages", JSON.stringify(messages));
                    helpers.resetForm();
                    helpers.setSubmitting(false);
                    toast.success("Demo message saved successfully");
                }}
            >
                {({ isSubmitting }) => (
                    <Form className="mt-8 space-y-5">
                        {[
                            { name: "name", label: "Full Name", placeholder: "Your full name", type: "text" },
                            { name: "email", label: "Email Address", placeholder: "you@example.com", type: "email" },
                            { name: "phone", label: "Phone Number", placeholder: "Your phone number", type: "tel" },
                        ].map((field) => (
                            <div key={field.name}>
                                <label className="mb-2 block text-xs text-[#D0C4CC]">{field.label}</label>
                                <Field name={field.name} type={field.type} placeholder={field.placeholder} className={fieldClass} />
                                <ErrorMessage name={field.name} component="p" className="mt-2 text-xs text-red-400" />
                            </div>
                        ))}

                        <div>
                            <label className="mb-2 block text-xs text-[#D0C4CC]">Subject</label>
                            <Field as="select" name="subject" className={fieldClass}>
                                <option value="">Select a subject</option>
                                <option value="Treatments">Treatments</option>
                                <option value="Appointments">Appointments</option>
                                <option value="Packages">Packages</option>
                                <option value="General Enquiry">General enquiry</option>
                            </Field>
                            <ErrorMessage name="subject" component="p" className="mt-2 text-xs text-red-400" />
                        </div>

                        <div>
                            <label className="mb-2 block text-xs text-[#D0C4CC]">Message</label>
                            <Field as="textarea" name="message" rows={4} placeholder="How can we help?" className={fieldClass} />
                            <ErrorMessage name="message" component="p" className="mt-2 text-xs text-red-400" />
                        </div>

                        <button disabled={isSubmitting} type="submit" className="w-full bg-[#C7A77A] px-6 py-4 text-xs font-semibold tracking-widest text-[#211923] transition hover:bg-[#E0C59D] disabled:opacity-50">
                            SEND DEMO MESSAGE
                        </button>
                    </Form>
                )}
            </Formik>
        </div>
    );
}



function NotFoundPage() {
    return (
        <section className="flex min-h-[65vh] flex-col items-center justify-center px-6 text-center">
            <p className="text-xs tracking-[0.3em] text-[#C7A77A]">404 · NOT FOUND</p>
            <h1 className="mt-6 font-serif text-5xl text-[#F8F3EF]">
                This experience doesn't exist.
            </h1>
            <p className="mt-5 text-sm text-[#B8AEB5]">
                The page you are looking for may have moved.
            </p>
            <Link
                href="/spa"
                className="mt-9 bg-[#C7A77A] px-7 py-4 text-xs tracking-widest text-[#211923]"
            >
                RETURN HOME
            </Link>
        </section>
    );
}

export function SpaSite({
    slug,
    serviceId,
    packageId,
}: {
    slug: string[];
    serviceId?: string;
    packageId?: string;
}) {
    const page = slug[0] || "home";
    const detailId = slug[1];

    const content = useMemo(() => {
        if (page === "home") return <HomePage />;
        if (page === "about") return <AboutPage />;
        if (page === "services" && detailId) {
            return <ServiceDetailPage serviceId={detailId} />;
        }
        if (page === "services") return <ServicesPage />;
        if (page === "packages") return <PackagesPage />;
        if (page === "staff") return <StaffPage />;
        if (page === "gallery") return <GalleryPage />;
        if (page === "faqs") return <FaqPage />;
        if (page === "contact") return <ContactPage />;
        if (page === "book") {
            return (
                <BookingPage
                    serviceId={serviceId}
                    packageId={packageId}
                />
            );
        }

        return <NotFoundPage />;
    }, [page, detailId, serviceId, packageId]);

    return (
        <div
            data-theme="dark"
            className="min-h-screen bg-[#211923] text-[#F8F3EF]"
        >
            <Header
                theme="dark"
                onToggle={() => { }}
            />

            {content}

            <Footer />

            <Link
                href="/spa/book"
                aria-label="Book spa appointment"
                className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#C7A77A] px-5 py-4 text-xs font-semibold tracking-wide text-[#211923] shadow-2xl transition hover:scale-105 sm:hidden"
            >
                <CalendarDays size={17} />
                BOOK NOW
            </Link>
        </div>
    );
}
