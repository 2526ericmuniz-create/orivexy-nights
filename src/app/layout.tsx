import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Inter, Unbounded } from "next/font/google";
import { BottomNav, TopNav } from "@/components/nav";
import { Logo } from "@/components/logo";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const unbounded = Unbounded({ variable: "--font-unbounded", subsets: ["latin"], weight: ["500", "600", "700"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "ORIVEXY NIGHTS — Discotecas y eventos en Barcelona", template: "%s · ORIVEXY NIGHTS" },
  description: "Descubre discotecas y eventos en Barcelona: próximos eventos, populares, mapa y favoritos.",
  applicationName: "ORIVEXY NIGHTS",
  openGraph: { type: "website", locale: "es_ES", siteName: "ORIVEXY NIGHTS" },
};

export const viewport: Viewport = { themeColor: "#07070b", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${unbounded.variable} h-full antialiased`}>
      <body className="min-h-full">
        <div className="flex min-h-dvh flex-col">
          <div className="border-b border-line bg-surface text-center text-[11.5px] text-muted">
            <p className="mx-auto max-w-7xl px-4 py-1.5">
              Versión de demostración · las discotecas, eventos y precios marcados como <span className="font-semibold text-text">DEMO</span> son ficticios
            </p>
          </div>
          <TopNav />
          <main className="flex-1 pb-28 md:pb-16">{children}</main>
          <footer className="hidden border-t border-line md:block">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-10 text-sm text-muted">
              <div className="space-y-2">
                <Logo />
                <p className="text-xs text-faint">Discotecas y eventos en Barcelona. © 2026 ORIVEXY.</p>
              </div>
              <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Pie de página">
                <Link href="/#explorar" className="hover:text-text">Explorar</Link>
                <Link href="/#discotecas" className="hover:text-text">Discotecas</Link>
                <Link href="/#faq" className="hover:text-text">Preguntas frecuentes</Link>
                <Link href="/legal/" className="hover:text-text">Privacidad y aviso legal</Link>
              </nav>
            </div>
          </footer>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
