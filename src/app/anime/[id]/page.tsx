"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function DetailAnimePage() {
    const params = useParams();
    const id = params.id; //mengambil 'id' dari folder [id]

    const {data: anime, isLoading} = useQuery({
        queryKey: ["animeDetail", id],
        queryFn: async () => {
            const response = await fetch (`https://api.jikan.moe/v4/anime/${id}`);
            const result = await response.json();
            return result.data;
        },
    });

    if (isLoading) return <div className="p-10 text-white text-center">Loading detail...</div>

    if (!anime) {
        return <div className="p-10 text-white text-center">Data anime tidak ditemukan</div>
    }

    return (
        <main className="min-h-screen bg-slate-900 text-white p-6 md:p-12">
            <div className="mb-8">
                <Link
                    href="/"
                    className={cn(
                        buttonVariants({ variant: "ghost", size: "sm" }),
                        "inline-flex rounded-full border border-white/10 px-4 py-2 text-slate-100 shadow-sm transition-colors hover:bg-white/10"
                    )}
                >
                    Kembali ke Beranda
                </Link>
            </div>

            <div className="flex flex-col md:flex-row gap-10">
                {/* Sisi Kiri: Gambar */}
                <div className="relative w-full md:w-80 h-[450px] shrink-0">
                    <Image
                        src={anime.images.jpg.large_image_url}
                        alt={anime.title}
                        fill
                        className="rounded-2xl object-cover shadow-2xl"
                    />
                </div>
            </div>

            {/* Sisi Kanan: Informasi */}
            <div className="flex flex-col gap-4">
                <h1 className="text-4xl md:text-6xl font-bold">{anime.title}</h1>
                <div className="flex gap-4 text-sm">
                    <span className="bg-yellow-500 text-black px-3 py-1 rounded-full font-bold">⭐ {anime.score}</span>
                    <span className="bg-slate-700 px-3 py-1 rounded-full">📅 {anime.year || "N/A"}</span>
                    <span className="bg-slate-700 px-3 py-1 rounded-full">🎬 {anime.status}</span>
                </div>

                <div className="mt-4">
                    <h2 className="text-xl font-bold mb-2 text-yellow-500">Sinopsis</h2>
                    <p className="text-slate-300 leading-relaxed text-lg">{anime.synopsis || "Tidak ada sinopsis untuk anime ini."}</p>
                </div>
            </div>
        </main>
    );
}