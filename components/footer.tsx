import Link from "next/link";
import { BEDRIJF as B } from "@/lib/bedrijf";
import { JURIDISCH, PADEN, type Pagina } from "@/lib/juridisch";
import type { Taal } from "@/lib/teksten";

const VOLGORDE: Pagina[] = ["privacy", "terms", "cookies"];
const link = "underline-offset-4 hover:text-foreground hover:underline";

export function Footer({ taal, rechten }: { taal: Taal; rechten: string }) {
  const nl = taal === "nl";
  return (
    <footer className="border-t border-border text-sm text-muted-foreground">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-12 sm:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="font-semibold tracking-tight text-foreground">
            tomvanreijn<span className="text-muted-foreground">.dev</span>
          </p>
          <address className="mt-3 space-y-1 not-italic text-xs leading-relaxed">
            <p>{B.naam}</p>
            <p>NIF/NIE: {B.nif}</p>
            <p>{B.adres}</p>
          </address>
        </div>
        <nav aria-label="Legal">
          <p className="font-semibold text-foreground">Legal</p>
          <ul className="mt-3 space-y-2">
            {VOLGORDE.map((p) => (
              <li key={p}>
                <Link href={PADEN[taal][p]} className={link}>
                  {JURIDISCH[taal][p].titel}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-semibold text-foreground">Contact</p>
          <ul className="mt-3 space-y-2">
            <li>
              <a href={`mailto:${B.email}`} className={link}>
                {B.email}
              </a>
            </li>
            <li>
              <Link href={nl ? "/" : "/nl"} hrefLang={nl ? "en" : "nl"} className={link}>
                {nl ? "English" : "Nederlands"}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs">
        © {new Date().getFullYear()} {B.handelsnaam}. {rechten}
      </div>
    </footer>
  );
}
