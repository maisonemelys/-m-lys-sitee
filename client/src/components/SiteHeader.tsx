import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "wouter";

const navItems = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/inspiration", label: "Inspiration" },
  { href: "/reseaux", label: "Réseaux sociaux" },
  { href: "/compte", label: "Mon compte" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[#7A263A]/15 bg-[#FAF7EA]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <button onClick={() => setOpen(true)} className="group flex items-center gap-2 text-[#6A4C59]" aria-label="Ouvrir le menu ÉMÉLYS" aria-expanded={open}>
            <span className="grid h-8 w-8 place-items-center rounded-full border border-[#7A263A]/25 bg-[#FFD7DB]/35 font-brand text-xl leading-none">É</span>
            <span className="font-brand text-[2rem] leading-none">ÉMÉLYS</span>
          </button>
          <Link href="/compte" className="border-b border-[#7A263A] pb-1 text-[0.62rem] tracking-[0.16em] text-[#7A263A]">MON COMPTE</Link>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 bg-[#FAF7EA] text-[#6A4C59]" role="dialog" aria-modal="true" aria-label="Menu ÉMÉLYS">
          <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-5 py-5 sm:px-8">
            <div className="flex items-center justify-between">
              <span className="font-brand text-[2.4rem] leading-none">ÉMÉLYS</span>
              <button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center border border-[#7A263A]/25 text-[#7A263A]" aria-label="Fermer le menu"><X className="h-5 w-5" strokeWidth={1.3} /></button>
            </div>
            <div className="my-auto grid gap-5 py-14 md:grid-cols-[1.2fr_0.8fr] md:items-end">
              <nav className="space-y-2" aria-label="Menu principal">
                {navItems.map((item) => (
                  <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={`block border-b border-[#7A263A]/16 py-3 font-display text-5xl leading-none transition-colors hover:text-[#7A263A] sm:text-6xl ${location === item.href ? "text-[#7A263A]" : ""}`}>
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="border-l border-[#7A263A]/20 pl-5 text-sm leading-6 text-[#6A4C59]/75 md:pl-8">
                <p className="font-brand text-4xl text-[#7A263A]">la maison</p>
                <p className="mt-3 max-w-xs">Une maison de loungewear qui choisit la douceur, le geste et le temps long.</p>
              </div>
            </div>
            <p className="text-[0.6rem] tracking-[0.18em] text-[#6A4C59]/55">PARISIAN LOUNGEWEAR — LANCEMENT 2027</p>
          </div>
        </div>
      )}
    </>
  );
}
