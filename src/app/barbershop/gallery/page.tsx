
"use client";

import Image from "next/image";
import { useState } from "react";
import { galleryImages } from "@/data/barbershop/public-data";

const categories = ["All", "Interior", "Haircuts", "Grooming", "Style"];

export default function BarberGalleryPage() {
    const [active, setActive] = useState("All");

    const filtered = active === "All"
        ? galleryImages
        : galleryImages.filter((image) => image.category === active);

    return (
        <main className="min-h-screen bg-[var(--barber-bg)] px-6 py-20">
            <div className="mx-auto max-w-7xl">
                <div className="max-w-3xl">
                    <p className="text-sm font-bold uppercase tracking-[.3em] text-[var(--barber-primary)]">Inside The Den</p>
                    <h1 className="mt-5 text-5xl font-bold text-[var(--barber-text)] md:text-7xl">The Art Of <span className="text-[var(--barber-primary)]">Looking Sharp.</span></h1>
                    <p className="mt-6 leading-8 text-[var(--barber-muted)]">Explore our grooming space, styles and the details that make every visit special.</p>
                </div>

                <div className="my-12 flex flex-wrap gap-3">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActive(category)}
                            className={`border px-5 py-3 text-xs font-bold uppercase tracking-widest transition ${active === category
                                    ? "border-[var(--barber-primary)] bg-[var(--barber-primary)] text-white"
                                    : "border-[var(--barber-border)] text-[var(--barber-muted)] hover:border-[var(--barber-primary)]"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="grid auto-rows-[230px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {filtered.map((item, index) => (
                        <div key={item.src} className={`group relative overflow-hidden ${index === 0 ? "sm:row-span-2 sm:h-full" : ""}`}>
                            <Image src={item.src} alt={item.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                            <div className="absolute bottom-0 p-6">
                                <span className="text-xs font-bold uppercase tracking-widest text-[var(--barber-primary)]">{item.category}</span>
                                <p className="mt-2 text-lg font-semibold text-white">{item.alt}</p>
                            </div>
                        </div>
                    ))}
                </div>
                {filtered.length === 0 && <p className="py-16 text-center text-[var(--barber-muted)]">No gallery images found.</p>}
            </div>
        </main>
    );
}
