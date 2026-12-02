import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <p className="font-display text-6xl font-bold text-accent">404</p>
      <h1 className="mt-4 font-display text-2xl font-semibold">Esta página no existe</h1>
      <p className="mt-3 text-muted">Puede que el evento ya haya pasado o que el enlace no sea correcto.</p>
      <ButtonLink href="/explorar/" className="mt-6">Explorar eventos</ButtonLink>
    </div>
  );
}
