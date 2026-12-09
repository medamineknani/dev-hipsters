import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Atmosphere } from "@/components/ui/atmosphere";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden pt-24">
      <Atmosphere />
      <div className="shell relative">
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-lime">
          Erreur 404
        </span>
        <h1 className="mt-6 display text-display-lg text-bone">
          Cette page
          <br />
          <span className="text-outline">n'existe pas.</span>
        </h1>
        <p className="mt-6 max-w-md text-[0.98rem] leading-relaxed text-bone-dim/65">
          Le lien est peut-être obsolète, ou l'adresse comporte une erreur. Revenons
          à ce que vous cherchiez.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            <span>
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Retour à l'accueil
            </span>
          </Link>
          <Link href="/contact" className="btn btn-ghost">
            <span>Nous contacter</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
