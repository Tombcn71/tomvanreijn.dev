import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { JURIDISCH, PADEN } from "@/lib/juridisch";

export const metadata: Metadata = {
  title: `${JURIDISCH.en.cookies.titel} | tomvanreijn.dev`,
  alternates: {
    canonical: PADEN.en.cookies,
    languages: { en: PADEN.en.cookies, nl: PADEN.nl.cookies, "x-default": PADEN.en.cookies },
  },
};

export default function Page() {
  return <LegalPage taal="en" pagina="cookies" />;
}
