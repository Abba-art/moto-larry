import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "Larry Moto | Votre trajet en un clic",
  description: "L'application de mise en relation client et moto-taximan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased bg-slate-50 text-slate-900 min-h-screen flex flex-col">
        {/* On garde uniquement le Provider TanStack Query au niveau racine */}
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}