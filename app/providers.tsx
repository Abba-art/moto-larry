"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export default function Providers({ children }: { children: React.ReactNode }) {
  // On utilise useState pour s'assurer que le QueryClient n'est créé qu'une seule fois par session
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // Les données restent fraîches pendant 1 minute avant d'être re-fetchées
            refetchOnWindowFocus: false, // Évite de spammer l'API quand l'utilisateur change d'onglet
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}