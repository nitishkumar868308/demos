import Image from "next/image";
import { SalonPageHero } from "@/components/salon/layout/salon-page-hero";
import { SalonButton } from "@/components/salon/ui/salon-button";

export const metadata = {
    title: "Our Story",
    description: "Discover the philosophy and story behind MAISON ÉLAN.",
};

export default function AboutPage() {
    return (
        <>
            <SalonPageHero
                eyebrow="Our Story"
                title="Beauty is personal. So are we."
                description="A modern salon built around thoughtful artistry, genuine care and the freedom to express your own style."
                image="https://images.unsplash.com/photo-1560066984-138dadb4c035"
            />

            <section className="px-5 py-24 lg:px-8">
                <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
                    <div>
                        <p className="text-[10px] uppercase tracking-[0.3em] text-[#C6A477]">
                            The Maison Philosophy
                        </p>
                        <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
                            Not a transformation.
                            <br />
                            <span className="italic text-[#C6A477]">An expression.</span>
                        </h2>
                        <p className="mt-7 text-sm leading-8 text-white/55">
                            MAISON ÉLAN was imagined as a space where beauty is approached
                            with intention. We listen before we create, understand before we
                            recommend, and give every guest an experience that feels personal.
                        </p>
                        <p className="mt-5 text-sm leading-8 text-white/55">
                            Our approach brings together contemporary techniques, creative
                            expertise and thoughtful hospitality. The result is not simply a
                            new look, but a style that feels naturally yours.
                        </p>
                    </div>

                    <div className="relative aspect-[4/5] overflow-hidden">
                        <Image
                            src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f"
                            alt="MAISON ÉLAN salon environment"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                </div>
            </section>

            <section className="bg-[#211E1A] px-5 py-24 lg:px-8">
                <div className="mx-auto grid max-w-7xl gap-12 sm:grid-cols-3">
                    {[
                        ["01", "Personal Attention", "Every experience begins with listening and understanding your preferences."],
                        ["02", "Thoughtful Craft", "Our specialists combine creativity with attention to every detail."],
                        ["03", "Your Individuality", "We celebrate personal style rather than following one definition of beauty."],
                    ].map(([number, title, description]) => (
                        <div key={number} className="border-t border-[#C6A477]/40 pt-7">
                            <span className="font-serif text-3xl text-[#C6A477]">{number}</span>
                            <h3 className="mt-5 font-serif text-2xl">{title}</h3>
                            <p className="mt-4 text-sm leading-7 text-white/50">{description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="px-5 py-20 text-center">
                <h2 className="font-serif text-4xl">Your experience starts here.</h2>
                <div className="mt-8">
                    <SalonButton href="/salon/booking">Book an Appointment</SalonButton>
                </div>
            </section>
        </>
    );
}