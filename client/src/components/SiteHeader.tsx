import BrandWordmark from "@/components/BrandWordmark";
import { Heart, Instagram, Menu, Sparkles, UserRound, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "wouter";

const primaryItems = [
  { href: "/", label: "La première confidence", index: "01" },
  { href: "/a-propos", label: "La Maison", index: "02" },
  { href: "/inspiration", label: "Le carnet d’inspiration", index: "03" },
  { href: "/reseaux", label: "Le journal social", index: "04" },
];

const secondaryItems = [
  { href: "/#liste", label: "La liste privée" },
];

const manusAuthEnabled = import.meta.env.VITE_MANUS_AUTH_ENABLED !== "false";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[#A55166]/15 bg-[#F7DAE7]/95 backdrop-blur-sm">
        <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-3 items-center px-4 sm:px-8">
          <button onClick={() => setOpen(true)} className="justify-self-start inline-flex items-center gap-2 text-[0.62rem] tracking-[0.14em] text-[#A55166]" aria-label="Ouvrir le menu ÉMÉLYS" aria-expanded={open}>
            <Menu className="h-4 w-4" strokeWidth={1.25} /> <span>MENU</span>
          </button>
          <div className="justify-self-center"><BrandWordmark compact /></div>
          <Link href="/#liste" className="justify-self-end border-b border-[#A55166] pb-1 text-[0.6rem] tracking-[0.14em] text-[#A55166]">LA LISTE</Link>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#F6DDE4] text-[#A55166]" role="dialog" aria-modal="true" aria-label="Menu ÉMÉLYS">
          <div className="mx-auto flex min-h-screen max-w-[1440px] flex-col">
            <div className="flex h-20 items-center justify-between border-b border-[#A55166]/45 px-5 sm:px-8">
              <button onClick={() => setOpen(false)} className="inline-flex items-center gap-2 text-[0.65rem] font-medium tracking-[0.14em]" aria-label="Fermer le menu ÉMÉLYS">
                <X className="h-4 w-4" strokeWidth={1.35} /> FERMER
              </button>
              <div className="flex items-center gap-4 sm:gap-5">
                {manusAuthEnabled && <Link href="/compte" onClick={() => setOpen(false)} className="grid h-9 w-8 place-items-center" aria-label="Mon espace"><UserRound className="h-[18px] w-[18px]" strokeWidth={1.2} /></Link>}
                <a href="https://www.instagram.com/maison.emelys" target="_blank" rel="noreferrer" className="grid h-9 w-8 place-items-center" aria-label="Instagram ÉMÉLYS"><Instagram className="h-[18px] w-[18px]" strokeWidth={1.2} /></a>
                <Link href="/reseaux" onClick={() => setOpen(false)} className="grid h-9 w-8 place-items-center" aria-label="Journal social"><Heart className="h-[18px] w-[18px]" strokeWidth={1.2} /></Link>
              </div>
            </div>

            <div className="grid flex-1 border-b border-[#A55166]/45 lg:grid-cols-[1.22fr_0.78fr]">
              <nav className="px-5 py-10 sm:px-8 sm:py-14" aria-label="Menu principal">
                <p className="mb-8 text-[0.6rem] tracking-[0.2em] text-[#A55166]/65">ÉMÉLYS — PARISIAN LOUNGEWEAR</p>
                <div className="border-t border-[#A55166]/45">
                  {primaryItems.map((item) => (
                    <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="group flex items-baseline justify-between gap-4 border-b border-[#A55166]/45 py-4 sm:py-5">
                      <span className={`font-display text-[clamp(2.25rem,7vw,5.75rem)] leading-[0.9] tracking-[-0.04em] ${location === item.href ? "italic" : ""}`}>{item.label}</span>
                      <span className="shrink-0 text-[0.58rem] tracking-[0.16em] text-[#A55166]/65 group-hover:text-[#A55166]">{item.index}</span>
                    </Link>
                  ))}
                </div>
              </nav>

              <aside className="flex flex-col justify-between border-t border-[#A55166]/45 px-5 py-10 sm:px-8 lg:border-l lg:border-t-0 lg:py-14">
                <div>
                  <div className="flex items-center gap-3"><Sparkles className="h-4 w-4" strokeWidth={1.2} /><p className="text-[0.6rem] tracking-[0.18em]">LA MAISON À VENIR</p></div>
                  <p className="mt-7 max-w-sm font-display text-3xl leading-[0.92] sm:text-4xl">Une intimité choisie, entre la chambre rose et le Paris des premières heures.</p>
                  <div className="mt-9 space-y-4 border-t border-[#A55166]/35 pt-6">
                    {manusAuthEnabled && <Link href="/compte" onClick={() => setOpen(false)} className="mb-4 block text-[0.7rem] tracking-[0.14em] underline decoration-[#A55166]/55 underline-offset-4">MON ESPACE</Link>}
                    {secondaryItems.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="block text-[0.7rem] tracking-[0.14em] underline decoration-[#A55166]/55 underline-offset-4">{item.label.toUpperCase()}</Link>)}
                  </div>
                </div>
                <div className="pt-12">
                  <img src="/brand/emelys-logo-cygne.png" alt="ÉMÉLYS" className="h-10 w-auto object-contain sm:h-12" />
                  <p className="mt-3 text-[0.58rem] tracking-[0.17em] text-[#A55166]/70">LE CLICHÉ NOUS VA SI BIEN.</p>
                </div>
              </aside>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-5 text-[0.58rem] tracking-[0.16em] sm:px-8">
              <span>PARISIAN LOUNGEWEAR — LANCEMENT 2027</span>
              <a href="https://www.tiktok.com/@eminencemuse" target="_blank" rel="noreferrer" className="underline underline-offset-4">TIKTOK @EMINENCEMUSE</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
