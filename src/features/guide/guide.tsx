import { IdCard, Users, Bus, ShieldAlert, HeartPulse, Phone } from "lucide-react";
import { Section } from "@/components/section";

const TIPS = [
  { icon: IdCard, t: "Lleva tu documento", d: "DNI, NIE o pasaporte original. Sin documento, la mayoría de locales no te dejarán entrar." },
  { icon: Users, t: "Respeta la edad", d: "Cada evento indica su edad mínima. En las sesiones +16 no se sirve alcohol a menores de 18." },
  { icon: Bus, t: "Planifica la vuelta", d: "Mira antes los horarios del transporte nocturno en la web oficial de TMB o reserva un taxi." },
  { icon: ShieldAlert, t: "Noche sin agresiones", d: "Si sufres o ves una agresión, avisa al personal del local o llama al 112." },
  { icon: HeartPulse, t: "Cuídate y cuida", d: "Bebe agua, haz pausas y no conduzcas si has bebido. No dejes sola a nadie de tu grupo." },
  { icon: Phone, t: "Emergencias: 112", d: "Gratuito, 24 horas, en cualquier punto de España." },
];

export function Guide() {
  return (
    <Section id="guia" n="06" title="Guía" intro="Lo básico para salir bien y volver mejor.">
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TIPS.map(({ icon: Icon, t, d }) => (
          <li key={t} className="rounded-2xl border border-line bg-bg p-5 transition-shadow hover:shadow-md hover:shadow-accent/5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-tropical-soft text-tropical-text"><Icon className="h-5 w-5" /></span>
            <h3 className="mt-4 font-display text-xl">{t}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{d}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
