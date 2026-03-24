import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";
import { Bike } from "lucide-react";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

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
    <html lang="fr" className={cn("font-sans", geist.variable)}>
      <body className="antialiased bg-slate-50 text-slate-900 min-h-screen flex flex-col">
        <Providers>
          {/* Navbar Globale */}
          <header className="bg-white shadow-sm py-4 px-6 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
              <div className="flex items-center gap-2 text-orange-500">
                <Bike size={28} strokeWidth={2.5} />
                <span className="text-2xl font-black tracking-tight">LarryMoto</span>
              </div>
              <nav>
                <ul className="flex items-center space-x-6 font-medium text-slate-600">
                  <li>
                    <a href="/login" className="hover:text-orange-500 transition-colors">
                      Se connecter
                    </a>
                  </li>
                  <li>
                    <a 
                      href="/register" 
                      className="bg-slate-900 text-white px-5 py-2.5 rounded-full hover:bg-orange-500 transition-colors"
                    >
                      S&apos;inscrire
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </header>

          {/* Contenu Principal */}
          <main className="flex-1 flex flex-col">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}