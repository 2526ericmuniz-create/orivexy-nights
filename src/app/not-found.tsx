import { ButtonLink } from "@/components/ui";
import { routes } from "@/config/site";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <p className="font-display text-7xl font-extrabold text-brand">404</p>
      <h1 className="mt-4 font-display text-2xl">Esta página no existe</h1>
      <p className="mt-3 text-muted">Puede que el evento ya haya pasado o que el enlace no sea correcto.</p>
      <ButtonLink href={routes.agenda()} className="mt-6">Ver la agenda</ButtonLink>
    </div>
  );
}
