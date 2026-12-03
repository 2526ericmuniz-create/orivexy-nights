import type { Metadata } from "next";
import { PageShell, Section } from "@/components/section";
import { PlansPanel } from "@/features/plans/plans-view";

export const metadata: Metadata = { title: "Mis planes", robots: { index: false } };

export default function Page() {
  return (
    <PageShell>
      <Section page id="mis-planes" title="Mis planes" intro="Lo que guardas se queda en este navegador. Sin cuentas.">
        <PlansPanel />
      </Section>
    </PageShell>
  );
}
