"use client";

import MovieCard from "@/components/MovieCard";
import { useQuery } from "@tanstack/react-query";

// 1. Definisikan kontrak struktur data Anime dari API Jikan
interface AnimeAPIResponse {
  mal_id: number;
  title: string;
  score: number;
  year: number;
  images: {
    jpg: {
      image_url: string;
    };
  };
}

export default function HomePage() {
  // 2. Menggunakan senjata useQuery dari TanStack Query
  const {data: listAnime, isLoading, isError} = useQuery({
    queryKey: ["topAnime"], // Nama unik untk mengenali cache data ini
    queryFn: async () => {
      // Fungsi untuk menembak API asli menggunakan fetch bawaan JavaScript
      const response = await fetch("https://api.jikan.moe/v4/top/anime?limit=8");
      const result = await response.json();
      return result.data as AnimeAPIResponse[]; // Paksa data kembalian agar sesuai dengan interface kita
    },
  });

  // 3. Menangani kondisi Loading (Saat internet sedang mengunduh data)
  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
        <p className="text-xl font-sembold animate-pulse">Sedang mengunduh data anime dari server...</p>
      </div>
    )
  }

  // 4. Menangani kondisi Error (Jika internet putus atau API down)
  if (isError) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
        <p className="text-xl font-semibold text-red-500">Waduh, gagal mengambil data dari API!</p>
      </div>
    )
  }

  // 5. Kondisi Sukses: Render data menggunakan .map() yang sudah dipelajari
  return (
    <main className="main-h-screen bg-slate-900 text-white p-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold mb-2">Anime Explorer</h1>
        <p className="text-slate-400">Data top anime dunia saat ini, diambil langsung dari Jikan API</p>
      </header>

      {/* Grid Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
        {listAnime?.map((anime) => (
          <MovieCard
            key={anime.mal_id} // ID unik dari API
            id={anime.mal_id}
            title={anime.title}
            rating={anime.score || 0} // Jika skor kosong, beri nilai default 0
            year={anime.year || 2026} // Jika tahun kosong, berin nilai default tahun ini
            imageUrl={anime.images.jpg.image_url} // Struktur nested object dari API
          />
        ))}
      </div>
    </main>
  )
}