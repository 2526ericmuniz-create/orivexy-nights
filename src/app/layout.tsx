import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Inter, JetBrains_Mono, Outfit } from "next/font/google";
import { BottomNav, TopNav } from "@/components/nav";
import { Logo } from "@/components/logo";
import { SITE, routes } from "@/config/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"], weight: ["500", "600", "700", "800"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-mono-jb", subsets: ["latin"], weight: ["400", "500"], display: "swap" });

export const metadata: Metadata = {
  title: { default: `${SITE.name} — Discotecas y eventos en ${SITE.city}`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: { type: "website", locale: "es_ES", siteName: SITE.name },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1, viewportFit: "cover" };

const FOOTER_LINKS: [string, string][] = [
  [routes.agenda(), "Agenda"],
  [routes.clubs(), "Discotecas"],
  [routes.map(), "Mapa"],
  [routes.plans(), "Mis planes"],
  [`${routes.home()}#faq`, "Preguntas"],
  [routes.legal(), "Privacidad"],
  [routes.legal("fotos"), "Créditos de fotos"],
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${outfit.variable} ${mono.variable} h-full antialiased`}>
      <body className="min-h-full">
        <div className="flex min-h-dvh flex-col">
          <p className="bg-accent px-4 py-1.5 text-center text-[12px] font-medium text-on-accent">
            Demo · discotecas, eventos y precios ficticios · fotos ilustrativas
          </p>
          <TopNav />
          <main className="flex-1 pb-28 lg:pb-0">{children}</main>
          <footer className="border-t border-line bg-surface">
            <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1fr_auto]">
              <div className="space-y-3">
                <Logo />
                <p className="max-w-sm text-sm text-muted">La agenda de la noche de {SITE.city}. Versión de demostración: los locales y eventos no son reales.</p>
              </div>
              <nav className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm text-muted" aria-label="Pie de página">
                {FOOTER_LINKS.map(([href, label]) => (
                  <Link key={href} href={href} className="hover:text-accent">{label}</Link>
                ))}
              </nav>
            </div>
            <p className="border-t border-line px-4 py-4 text-center text-xs text-faint">© 2026 ORIVEXY NIGHTS · {SITE.city}</p>
          </footer>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
