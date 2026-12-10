import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { Link } from "wouter";

export default function About() {
  return (
    <main className="min-h-screen bg-[#F7DAE7] text-[#A55166]">
      <SiteHeader />
      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="text-[0.62rem] tracking-[0.2em] text-[#A55166]">À PROPOS D’ÉMÉLYS</p>
        <div className="mt-7 max-w-4xl">
          <h1 className="font-display text-[clamp(4rem,9vw,8.5rem)] leading-[0.8] tracking-[-0.065em]">La douceur<br />n’est pas un retrait.</h1>
          <p className="mt-10 max-w-2xl font-display text-[1.55rem] leading-[1.24] sm:text-3xl">ÉMÉLYS est une maison de loungewear féminine inspirée par une féminité romantique, assumée et intemporelle.</p>
        </div>
      </section>
      <section className="border-y border-[#A55166]/15 bg-[#D38C9D]/22 px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <p className="font-brand text-5xl text-[#A55166]">la maison</p>
          <div className="space-y-6 text-base leading-7 text-[#A55166]/80">
            <p>Elle puise dans le glamour vintage, le Paris féminin, les années 80–2000, le ballet, le boudoir, les anciennes maisons françaises et l’esprit de Sex and the City. Chaque référence est retenue pour sa grâce, jamais pour l’excès.</p>
            <p>ÉMÉLYS célèbre une femme douce sans être effacée, sensuelle sans chercher à séduire, élégante sans être minimaliste. Une femme qui s’habille pour elle-même, dans le calme de ses rituels.</p>
            <p className="border-l-2 border-[#A55166] pl-5 font-display text-2xl leading-tight text-[#A55166]">Une maison se construit, loin du bruit, avec patience.</p>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-9 md:grid-cols-3">
          {["Romantique", "Assumée", "Intemporelle"].map((word, index) => (
            <article key={word} className="border-t border-[#A55166]/18 pt-5">
              <p className="text-[0.6rem] tracking-[0.18em] text-[#A55166]">0{index + 1}</p>
              <h2 className="mt-3 font-display text-4xl">{word}</h2>
              <p className="mt-3 text-sm leading-6 text-[#A55166]/72">Une idée de la féminité qui ne demande ni permission ni justification.</p>
            </article>
          ))}
        </div>
        <Link href="/inspiration" className="mt-14 inline-flex border-b border-[#A55166] pb-1 text-[0.65rem] tracking-[0.14em] text-[#A55166]">DÉCOUVRIR L’INSPIRATION</Link>
      </section>
      <SiteFooter />
    </main>
  );
}
