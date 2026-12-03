"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Redirección en el navegador para las rutas antiguas (la web es estática, no hay servidor). */
export function Redirect({ to }: { to: string }) {
  const router = useRouter();
  useEffect(() => {
    router.replace(to);
  }, [router, to]);
  return <p className="px-4 py-24 text-center text-muted">Redirigiendo…</p>;
}
