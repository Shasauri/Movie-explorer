"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React, { useState } from "react";

export default function Providers({children}: {children: React.ReactNode}) {
    // Membuat instance QueryClient baru menggunakan useState agar tidak terbuat ulang saat render
    const [queryClient] = useState(() => new QueryClient());

    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    );
}