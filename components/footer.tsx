import Link from "next/link";
import { BEDRIJF as B } from "@/lib/bedrijf";
import { JURIDISCH, PADEN, type Pagina } from "@/lib/juridisch";
import type { Taal } from "@/lib/teksten";

const VOLGORDE: Pagina[] = ["privacy", "terms", "cookies"];

export function Footer({ taal, rechten }: { taal: Taal; rechten: string }) {
  return (
    <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4">
        <p className="font-semibold text-foreground">Legal</p>
        <p>
          {B.naam} · NIF/NIE: {B.nif} · {B.adres}
        </p>
        <p>
          {VOLGORDE.map((p) => (
            <span key={p}>
              <Link href={PADEN[taal][p]} className="underline-offset-4 hover:text-foreground hover:underline">
                {JURIDISCH[taal][p].titel}
              </Link>
              {" · "}
            </span>
          ))}
          <a href={`mailto:${B.email}`} className="underline-offset-4 hover:text-foreground hover:underline">
            Contact
          </a>
        </p>
        <p>
          © {new Date().getFullYear()} {B.handelsnaam}. {rechten}
        </p>
      </div>
    </footer>
  );
}
