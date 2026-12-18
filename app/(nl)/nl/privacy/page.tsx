import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { JURIDISCH, PADEN } from "@/lib/juridisch";

export const metadata: Metadata = {
  title: `${JURIDISCH.nl.privacy.titel} | tomvanreijn.dev`,
  alternates: {
    canonical: PADEN.nl.privacy,
    languages: { en: PADEN.en.privacy, nl: PADEN.nl.privacy, "x-default": PADEN.en.privacy },
  },
};

export default function Page() {
  return <LegalPage taal="nl" pagina="privacy" />;
}
