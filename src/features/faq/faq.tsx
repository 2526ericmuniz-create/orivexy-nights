import { ChevronDown } from "lucide-react";
import { Section } from "@/components/section";

const FAQ: [string, string][] = [
  ["¿Necesito crear una cuenta?", "No. Lo que guardas se queda en tu navegador y puedes borrarlo cuando quieras."],
  ["¿Puedo comprar entradas aquí?", "No. Cada evento enlaza a la web de entradas del organizador. Aquí no se gestionan pagos."],
  ["¿Los precios son definitivos?", "Solo mostramos precio cuando está confirmado. Si pone «Precio no confirmado», consúltalo en la web de entradas."],
  ["¿Qué significa +16 o +18?", "La edad mínima para entrar. El local puede pedir documentación y reservarse el derecho de admisión."],
  ["¿Los eventos y las fotos son reales?", "No. Es una demo: discotecas, eventos y precios son ficticios, y las fotos son de bancos de imágenes libres, no de esos locales."],
  ["¿Usáis mi ubicación?", "Solo si pulsas «Cerca de mí» en el mapa, y únicamente en tu dispositivo. No se guarda ni se envía."],
];

export function Faq() {
  return (
    <Section id="faq" n="07" title="Preguntas">
      <div className="divide-y divide-line rounded-2xl border border-line">
        {FAQ.map(([q, a]) => (
          <details key={q} className="group px-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
              {q}
              <ChevronDown className="h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-180" />
            </summary>
            <p className="max-w-3xl pb-5 text-[15px] leading-relaxed text-muted">{a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
