import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { JURIDISCH, PADEN } from "@/lib/juridisch";

export const metadata: Metadata = {
  title: `${JURIDISCH.nl.terms.titel} | tomvanreijn.dev`,
  alternates: {
    canonical: PADEN.nl.terms,
    languages: { en: PADEN.en.terms, nl: PADEN.nl.terms, "x-default": PADEN.en.terms },
  },
};

export default function Page() {
  return <LegalPage taal="nl" pagina="terms" />;
}
