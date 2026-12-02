"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Las antiguas páginas (explorar, mapa…) ahora son secciones de la página de inicio. */
export function SectionRedirect({ id }: { id: string }) {
  const router = useRouter();
  useEffect(() => {
    router.replace(`/#${id}`);
  }, [router, id]);
  return <p className="px-4 py-24 text-center text-muted">Redirigiendo…</p>;
}
