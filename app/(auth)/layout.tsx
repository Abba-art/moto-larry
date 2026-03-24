import { Bike } from "lucide-react";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-slate-50">
      <Link href="/" className="flex items-center gap-2 text-orange-500 mb-8 hover:scale-105 transition-transform">
        <Bike size={32} strokeWidth={2.5} />
        <span className="text-3xl font-black tracking-tight">LarryMoto</span>
      </Link>
      
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 border border-slate-100">
        {children}
      </div>
    </div>
  );
}