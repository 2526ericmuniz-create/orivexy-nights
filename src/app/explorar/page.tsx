import { Redirect } from "@/components/redirect";
import { routes } from "@/config/site";

export const metadata = { robots: { index: false } };

/** Ruta antigua: ahora es /agenda/. */
export default function Page() {
  return <Redirect to={routes.agenda()} />;
}
