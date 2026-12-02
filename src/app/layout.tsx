import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Anton, Archivo, JetBrains_Mono } from "next/font/google";
import { BottomNav, TopNav } from "@/components/nav";
import { Logo } from "@/components/logo";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], display: "swap" });
const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400", display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-mono-jb", subsets: ["latin"], weight: ["400", "500"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "ORIVEXY NIGHTS — Discotecas y eventos en Barcelona", template: "%s · ORIVEXY NIGHTS" },
  description: "Agenda de discotecas y eventos en Barcelona: qué hay esta noche, por día, estilo y zona, con mapa y favoritos.",
  applicationName: "ORIVEXY NIGHTS",
  openGraph: { type: "website", locale: "es_ES", siteName: "ORIVEXY NIGHTS" },
};

export const viewport: Viewport = { themeColor: "#0b0b0b", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${archivo.variable} ${anton.variable} ${mono.variable} h-full antialiased`}>
      <body className="min-h-full">
        <div className="flex min-h-dvh flex-col">
          <p className="border-b border-line bg-accent px-4 py-1.5 text-center font-mono text-[11px] uppercase tracking-wider text-black">
            Demo · discotecas, eventos y precios ficticios · fotos ilustrativas
          </p>
          <TopNav />
          <main className="flex-1 pb-28 lg:pb-0">{children}</main>
          <footer className="border-t border-line">
            <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1fr_auto]">
              <div className="space-y-3">
                <Logo />
                <p className="max-w-sm text-sm text-muted">Agenda de la noche de Barcelona. Versión de demostración: los locales y eventos no son reales.</p>
              </div>
              <nav className="grid grid-cols-2 gap-x-10 gap-y-2 font-mono text-xs uppercase tracking-wider text-muted" aria-label="Pie de página">
                <Link href="/#agenda" className="hover:text-text">Agenda</Link>
                <Link href="/#discotecas" className="hover:text-text">Discotecas</Link>
                <Link href="/#mapa" className="hover:text-text">Mapa</Link>
                <Link href="/#faq" className="hover:text-text">Preguntas</Link>
                <Link href="/legal/" className="hover:text-text">Privacidad</Link>
                <Link href="/legal/#fotos" className="hover:text-text">Créditos de fotos</Link>
              </nav>
            </div>
            <p className="border-t border-line px-4 py-4 text-center font-mono text-[11px] uppercase tracking-wider text-faint">© 2026 ORIVEXY · Barcelona</p>
          </footer>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
