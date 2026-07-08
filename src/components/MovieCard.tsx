// src/components/MovieCard.tsx
import Link from "next/link";
import Image from "next/image";

// 1. Medefinisikan Kontrak (interface) untuk props
interface MovieCardProps {
    id: number;
    title: string;
    rating: number;
    year: number;
    imageUrl: string;
}

// 2. Membuat fungsi komponen dengan menerapkan tipe data Props
export default function MovieCard({ id, title, rating, year, imageUrl }: MovieCardProps) {
    return (
        <Link href={`/anime/${id}`} className="w-full">
            <div className="bg-slate-800 rounded-xl overflow-hidden shadow-lg border border border-slate-700 max-w-sm hover:scale-105 transition-transform duration-300">
                {/* Bungkus Gambar */}
                <div className="relative h-64 w-full bg-slate-700">
                    <Image
                        src={imageUrl}
                        alt={title}
                        fill
                        sizes="(max-width:768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover"
                    />
                    {/* Badge Rating */}
                    <span className="absolute top-3 right-3 bg-yellow-500 text-slate-900 tex-xs font-bold px-2 py-1 rounded">
                        ⭐ {rating.toFixed(1)}
                    </span>
                </div>

                {/* Konten Teks */}
                <div className="p-4">
                    <h3 className="text-lg font-bold text-white line-clamp-1">{title}</h3>
                    <p className="text-sm text-slate-400 mt-1">{year}</p>
                </div>
            </div>
        </Link>
    );
}