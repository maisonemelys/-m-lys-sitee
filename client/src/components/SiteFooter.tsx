import { ArrowUpRight, Instagram, Music2 } from "lucide-react";
import { Link } from "wouter";

export const instagramUrl = "https://www.instagram.com/maison.emelys?igsh=MW5ndjRrOHN2YWhrdw==&igsi=MW5ndjRrOHN2YWhrdw==";
export const tiktokUrl = "https://www.tiktok.com/@eminencemuse?_r=1&_t=ZS-98yoAEUlbUI";

export default function SiteFooter() {
  return (
    <footer className="border-t border-[#7A263A]/15 px-5 py-10 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-7 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <Link href="/" className="font-brand text-[3rem] leading-none text-[#7A263A]">ÉMÉLYS</Link>
          <p className="mt-2 max-w-sm font-display text-lg leading-tight">Une maison se construit, loin du bruit, avec patience.</p>
        </div>
        <div className="sm:text-right">
          <Link href="/reseaux" className="inline-flex items-center gap-2 border-b border-[#7A263A] pb-1 text-[0.65rem] tracking-[0.12em] text-[#7A263A]">NOUS SUIVRE <ArrowUpRight className="h-3.5 w-3.5" /></Link>
          <div className="mt-4 flex gap-5 sm:justify-end">
            <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram ÉMÉLYS"><Instagram className="h-5 w-5" strokeWidth={1.25} /></a>
            <a href={tiktokUrl} target="_blank" rel="noreferrer" aria-label="TikTok ÉMÉLYS"><Music2 className="h-5 w-5" strokeWidth={1.25} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
