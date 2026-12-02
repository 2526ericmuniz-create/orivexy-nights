import type { Metadata } from "next";
import { PageTitle } from "@/components/ui";

export const metadata: Metadata = { title: "Privacidad y aviso legal" };

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-6 sm:px-6 sm:pt-10">
      <PageTitle title="Privacidad y aviso legal" />
      <div className="space-y-6 leading-relaxed text-text/85">
        <section>
          <h2 className="mb-2 font-display text-lg font-semibold">Versión de demostración</h2>
          <p>
            ORIVEXY NIGHTS se muestra aquí como demostración. Todas las discotecas, eventos, artistas, direcciones, opiniones, precios y
            enlaces de entradas son <strong>ficticios</strong> y están marcados con la etiqueta DEMO. No representan locales ni eventos reales.
          </p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-lg font-semibold">Tus datos</h2>
          <p>
            Esta web no tiene cuentas ni formularios y no recoge datos personales. Tus favoritos, eventos guardados e historial de eventos vistos
            se guardan únicamente en el almacenamiento local de tu navegador. No se envían a ningún servidor y puedes borrarlos en cualquier
            momento desde la sección Favoritos.
          </p>
          <p className="mt-3">
            La función «Cerca de mí» del mapa pide permiso a tu navegador para conocer tu ubicación. Se usa solo en tu dispositivo para centrar el
            mapa: no se guarda ni se comparte.
          </p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-lg font-semibold">Servicios de terceros</h2>
          <p>
            Los mapas usan teselas de OpenStreetMap, que recibe la petición de las imágenes del mapa como cualquier web. Las tipografías se
            sirven desde esta misma web. No usamos cookies de analítica ni de publicidad.
          </p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-lg font-semibold">Edad</h2>
          <p>
            Cada evento muestra su edad mínima de acceso. Las condiciones reales de acceso las fija cada establecimiento conforme a la normativa
            vigente.
          </p>
        </section>
      </div>
    </div>
  );
}
