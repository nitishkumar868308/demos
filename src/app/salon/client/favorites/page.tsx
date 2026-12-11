"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ArrowUpRight, Trash2 } from "lucide-react";
import { toast } from "react-hot-toast";
import { SALON_SERVICES, SALON_STYLISTS } from "@/lib/salon/data";
import {
    getClientFavorites,
    getCurrentClient,
    toggleClientFavorite,
} from "@/lib/salon/client-portal";

export default function SalonClientFavorites() {
    const [userId, setUserId] = useState("");
    const [favorites, setFavorites] = useState<string[]>([]);
    const [tab, setTab] = useState<"services" | "stylists">("services");

    useEffect(() => {
        const user = getCurrentClient();
        if (!user) return;
        setUserId(user.id);
        setFavorites(getClientFavorites(user.id));
    }, []);

    const services = SALON_SERVICES.filter((item: any) => favorites.includes(item.id));
    const stylists = SALON_STYLISTS.filter((item: any) => favorites.includes(item.id));

    function removeFavorite(id: string) {
        const updated = toggleClientFavorite(userId, id);
        setFavorites(updated);
        toast.success("Removed from favourites.");
    }

    const items = tab === "services" ? services : stylists;

    return (
        <div className="space-y-7">
            <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#A68B72]">Saved for later</p>
                <h1 className="mt-2 font-serif text-4xl">Your Favourites</h1>
                <p className="mt-2 text-sm text-[#A99E93]">The services and stylists you love, all in one place.</p>
            </div>

            <div className="flex gap-2">
                <button onClick={() => setTab("services")} className={`rounded-full px-5 py-2.5 text-xs transition ${tab === "services" ? "bg-[#C49A75] text-[#201710]" : "bg-[#1A1816] text-[#B9AEA3]"}`}>
                    Services ({services.length})
                </button>
                <button onClick={() => setTab("stylists")} className={`rounded-full px-5 py-2.5 text-xs transition ${tab === "stylists" ? "bg-[#C49A75] text-[#201710]" : "bg-[#1A1816] text-[#B9AEA3]"}`}>
                    Stylists ({stylists.length})
                </button>
            </div>

            {items.length ? (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {items.map((item: any) => (
                        <article key={item.id} className="overflow-hidden rounded-2xl border border-white/10 bg-[#1A1816]">
                            <div className="relative aspect-[4/3] bg-[#29231E]">
                                {item.image && (
                                    <Image src={item.image} alt={item.name} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                                )}
                                <button onClick={() => removeFavorite(item.id)} aria-label="Remove favourite" className="absolute right-3 top-3 rounded-full bg-black/65 p-2.5 text-white backdrop-blur hover:bg-red-500">
                                    <Trash2 size={16} />
                                </button>
                            </div>
                            <div className="p-5">
                                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A68B72]">{tab === "services" ? item.category || "Salon service" : item.role || "Salon stylist"}</p>
                                <h2 className="mt-2 font-serif text-2xl">{item.name}</h2>
                                <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#A99E93]">{item.description || item.specialties?.join(", ") || item.experience || "Discover more at Maison Élan."}</p>
                                <Link href={tab === "services" ? `/salon/services/${item.id}` : `/salon/stylists/${item.id}`} className="mt-5 inline-flex items-center gap-2 text-xs text-[#D8B18D] hover:underline">
                                    Explore details <ArrowUpRight size={14} />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            ) : (
                <div className="rounded-2xl border border-dashed border-white/10 bg-[#1A1816] px-5 py-14 text-center">
                    <Heart size={30} className="mx-auto text-[#C49A75]" />
                    <h2 className="mt-4 font-serif text-2xl">Nothing saved here yet</h2>
                    <p className="mt-2 text-sm text-[#938980]">Explore our salon and save the things you love.</p>
                    <Link href={tab === "services" ? "/salon/services" : "/salon/stylists"} className="mt-5 inline-flex rounded-full bg-[#C49A75] px-5 py-3 text-xs font-semibold text-[#201710]">
                        Explore {tab}
                    </Link>
                </div>
            )}
        </div>
    );
}