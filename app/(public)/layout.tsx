import { Bike } from "lucide-react";
import Link from "next/link";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="bg-white shadow-sm py-4 px-6 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 text-orange-500">
            <Bike size={28} strokeWidth={2.5} />
            <span className="text-2xl font-black tracking-tight">LarryMoto</span>
          </Link>
          <nav>
            <ul className="flex items-center space-x-6 font-medium text-slate-600">
              <li>
                <Link href="/login" className="hover:text-orange-500 transition-colors">
                  Se connecter
                </Link>
              </li>
              <li>
                <Link 
                  href="/register" 
                  className="bg-slate-900 text-white px-5 py-2.5 rounded-full hover:bg-orange-500 transition-colors"
                >
                  S&apos;inscrire
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        {children}
      </main>
    </>
  );
}