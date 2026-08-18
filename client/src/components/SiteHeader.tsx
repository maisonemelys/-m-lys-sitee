import BrandWordmark from "@/components/BrandWordmark";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "wouter";

const navItems = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "La Maison" },
  { href: "/inspiration", label: "Inspiration" },
  { href: "/reseaux", label: "Journal social" },
  { href: "/compte", label: "Mon compte" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  return (
    <>
      <div className="bg-[#7A263A] px-4 py-2 text-center text-[0.58rem] tracking-[0.17em] text-[#FAF7EA]">ÉMÉLYS — LA MAISON PRÉPARE SON LANCEMENT 2027</div>
      <header className="sticky top-0 z-30 border-b border-[#7A263A]/15 bg-[#FAF7EA]/95 backdrop-blur-sm">
        <div className="mx-auto grid h-20 max-w-[1440px] grid-cols-3 items-center px-4 sm:px-8">
          <button onClick={() => setOpen(true)} className="justify-self-start inline-flex items-center gap-2 text-[0.62rem] tracking-[0.14em] text-[#6A4C59]" aria-label="Ouvrir le menu ÉMÉLYS" aria-expanded={open}><Menu className="h-4 w-4" strokeWidth={1.25} /> <span className="hidden sm:inline">MENU</span></button>
          <div className="justify-self-center"><BrandWordmark compact /></div>
          <div className="justify-self-end"><Link href="/compte" className="border-b border-[#7A263A] pb-1 text-[0.6rem] tracking-[0.14em] text-[#7A263A]">COMPTE</Link></div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 bg-[#FAF7EA] text-[#6A4C59]" role="dialog" aria-modal="true" aria-label="Menu ÉMÉLYS">
          <div className="mx-auto flex min-h-screen max-w-[1440px] flex-col px-5 py-5 sm:px-8">
            <div className="grid grid-cols-3 items-center"><span /><div className="justify-self-center"><BrandWordmark compact /></div><button onClick={() => setOpen(false)} className="justify-self-end grid h-9 w-9 place-items-center border border-[#7A263A]/25 text-[#7A263A]" aria-label="Fermer le menu"><X className="h-4 w-4" /></button></div>
            <div className="my-auto grid gap-8 py-16 md:grid-cols-[1.2fr_0.8fr] md:items-end">
              <nav className="border-t border-[#7A263A]/18" aria-label="Menu principal">
                {navItems.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={`block border-b border-[#7A263A]/18 py-3 font-display text-5xl leading-none sm:text-6xl ${location === item.href ? "text-[#7A263A]" : ""}`}>{item.label}</Link>)}
              </nav>
              <div className="border-l border-[#7A263A]/20 pl-6 text-sm leading-6 text-[#6A4C59]/75"><p className="font-brand text-4xl text-[#7A263A]">la maison</p><p className="mt-3 max-w-xs">Une garde-robe intime, un langage de matières et une féminité entièrement choisie.</p></div>
            </div>
            <p className="text-[0.58rem] tracking-[0.18em] text-[#6A4C59]/55">PARISIAN LOUNGEWEAR — LANCEMENT 2027</p>
          </div>
        </div>
      )}
    </>
  );
}
