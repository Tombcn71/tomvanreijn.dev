import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/footer";
import { BEDRIJF as B } from "@/lib/bedrijf";
import { JURIDISCH, type Pagina } from "@/lib/juridisch";
import { TEKSTEN, type Taal } from "@/lib/teksten";

export function LegalPage({ taal, pagina }: { taal: Taal; pagina: Pagina }) {
  const inhoud = JURIDISCH[taal][pagina];
  return (
    <div className="min-h-screen">
      <header className="border-b border-border">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4">
          <Link href={taal === "nl" ? "/nl" : "/"} className="font-semibold tracking-tight">
            tomvanreijn<span className="text-muted-foreground">.dev</span>
          </Link>
          <Link href={taal === "nl" ? "/nl" : "/"} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft size={14} /> {taal === "nl" ? "Terug" : "Back"}
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-14">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{inhoud.titel}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {taal === "nl" ? "Laatst bijgewerkt" : "Last updated"}: {B.bijgewerkt[taal]}
        </p>
        <div className="mt-10 space-y-8">
          {inhoud.secties.map((s) => (
            <section key={s.kop}>
              <h2 className="text-lg font-semibold">{s.kop}</h2>
              <div className="mt-2 space-y-3 text-muted-foreground">
                {s.tekst.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer taal={taal} rechten={TEKSTEN[taal].rechten} />
    </div>
  );
}
