import type { Metadata } from "next";
import credits from "../../../public/photos/credits.json";

export const metadata: Metadata = { title: "Privacidad, aviso legal y créditos" };

const BLOCKS: [string, string, React.ReactNode][] = [
  ["demo", "Versión de demostración", <>Todas las discotecas, eventos, artistas, direcciones, opiniones, precios y enlaces de entradas son <strong>ficticios</strong> y llevan la etiqueta DEMO. No representan locales ni eventos reales.</>],
  ["datos", "Tus datos", "Esta web no tiene cuentas ni formularios y no recoge datos personales. Tus guardados, favoritos e historial se quedan en el almacenamiento local de tu navegador; no se envían a ningún servidor y puedes borrarlos desde «Mis planes»."],
  ["ubicacion", "Ubicación", "«Cerca de mí» en el mapa pide permiso a tu navegador y usa tu ubicación solo en tu dispositivo para centrar el mapa. No se guarda ni se comparte."],
  ["terceros", "Servicios de terceros", "Los mapas usan teselas de OpenStreetMap, que recibe la petición de las imágenes del mapa. No usamos cookies de analítica ni de publicidad."],
  ["edad", "Edad", "Cada evento muestra su edad mínima. Las condiciones reales de acceso las fija cada establecimiento conforme a la normativa vigente."],
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 pt-10 sm:px-6 sm:pt-12">
      <h1 className="font-display text-5xl sm:text-6xl">Legal</h1>
      <div className="mt-10 border-t border-line-strong">
        {BLOCKS.map(([id, t, body]) => (
          <section key={id} id={id} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[200px_1fr] sm:gap-8">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.06em] text-accent">{t}</h2>
            <p className="leading-relaxed text-text/85">{body}</p>
          </section>
        ))}
        <section id="fotos" className="grid gap-2 py-6 sm:grid-cols-[200px_1fr] sm:gap-8">
          <h2 className="text-[13px] font-semibold uppercase tracking-[0.06em] text-accent">Créditos de fotos</h2>
          <div>
            <p className="leading-relaxed text-text/85">
              Las fotos son ilustrativas: no muestran los locales ni los eventos de esta web. Son imágenes con licencia CC0 (dominio público) de StockSnap, encontradas con Openverse.
            </p>
            <ul className="mt-4 grid gap-x-8 gap-y-1 font-mono text-[12px] text-muted sm:grid-cols-2">
              {credits.map((c) => (
                <li key={c.file}>
                  <a href={c.landing} target="_blank" rel="noopener noreferrer" className="hover:text-text">{c.title}</a> — {c.creator}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
