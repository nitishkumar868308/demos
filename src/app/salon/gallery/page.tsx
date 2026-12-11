import Image from "next/image";
import { SalonPageHero } from "@/components/salon/layout/salon-page-hero";

export const metadata = {
    title: "Gallery",
    description: "Explore the MAISON ÉLAN beauty and styling gallery.",
};

const gallery = [
    {
        src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e",
        alt: "Professional hair styling",
        category: "Hair",
        size: "md:row-span-2",
    },
    {
        src: "https://images.unsplash.com/photo-1519699047748-de8e457a634e",
        alt: "Hair styling inspiration",
        category: "Hair",
        size: "",
    },
    {
        src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2",
        alt: "Makeup artistry",
        category: "Makeup",
        size: "",
    },
    {
        src: "https://images.unsplash.com/photo-1604654894610-df63bc536371",
        alt: "Nail care",
        category: "Nails",
        size: "",
    },
    {
        src: "https://images.unsplash.com/photo-1560066984-138dadb4c035",
        alt: "Luxury salon interior",
        category: "The Maison",
        size: "md:row-span-2",
    },
    {
        src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f",
        alt: "Beauty salon experience",
        category: "The Maison",
        size: "",
    },
    {
        src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881",
        alt: "Facial treatment",
        category: "Skin",
        size: "",
    },
    {
        src: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388",
        alt: "Beauty styling",
        category: "Beauty",
        size: "",
    },
];

export default function GalleryPage() {
    return (
        <>
            <SalonPageHero
                eyebrow="The Visual Journal"
                title="A world of beauty and detail."
                description="Explore the artistry, atmosphere and little details that make the MAISON ÉLAN experience."
                image="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e"
            />

            <section className="px-5 py-20 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
                        <div>
                            <p className="text-[10px] uppercase tracking-[0.3em] text-[#C6A477]">
                                Captured Moments
                            </p>
                            <h2 className="mt-3 font-serif text-4xl">Inside the Maison</h2>
                        </div>
                        <p className="max-w-sm text-xs leading-6 text-white/40">
                            A visual collection of our inspiration, services and salon
                            atmosphere. Images shown are illustrative demo content.
                        </p>
                    </div>

                    <div className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[230px] md:grid-cols-4">
                        {gallery.map((item, index) => (
                            <div
                                key={item.src}
                                className={`group relative overflow-hidden bg-[#211E1A] ${index === 0 || index === 4 ? "row-span-2" : ""
                                    } ${item.size}`}
                            >
                                <Image
                                    src={item.src}
                                    alt={item.alt}
                                    fill
                                    sizes="(max-width: 640px) 50vw, 25vw"
                                    className="object-cover transition duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                                <div className="absolute bottom-0 left-0 p-4 opacity-0 transition group-hover:opacity-100">
                                    <p className="text-[9px] uppercase tracking-[0.2em] text-[#E1C59F]">
                                        {item.category}
                                    </p>
                                    <p className="mt-1 text-sm text-white">{item.alt}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}