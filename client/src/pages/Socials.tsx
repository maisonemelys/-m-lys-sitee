import SiteFooter, { contactEmail, instagramUrl, tiktokUrl } from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { ArrowUpRight, Instagram, Mail, Music2 } from "lucide-react";

export default function Socials() {
  return (
    <main className="min-h-screen bg-[#FAF7EA] text-[#6A4C59]">
      <SiteHeader />
      <section className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-5xl flex-col justify-center px-5 py-16 sm:px-8">
        <p className="text-[0.62rem] tracking-[0.2em] text-[#7A263A]">RÉSEAUX SOCIAUX</p>
        <h1 className="mt-6 max-w-3xl font-display text-[clamp(4rem,9vw,8.5rem)] leading-[0.8] tracking-[-0.065em]">Le voyage<br /><em className="font-normal">continue ici.</em></h1>
        <p className="mt-8 max-w-lg font-display text-2xl leading-tight">Suivez les confidences, les matières et les premiers gestes de la maison.</p>
        <div className="mt-12 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <a href={instagramUrl} target="_blank" rel="noreferrer" className="group border border-[#7A263A]/20 bg-[#FFD7DB]/25 p-6 transition-colors hover:bg-[#FFD7DB]/55">
            <Instagram className="h-6 w-6 text-[#7A263A]" strokeWidth={1.2} />
            <p className="mt-10 font-brand text-5xl text-[#7A263A]">Instagram</p>
            <p className="mt-2 flex items-center gap-2 text-[0.65rem] tracking-[0.1em]">@maison.emelys <ArrowUpRight className="h-3.5 w-3.5" /></p>
          </a>
          <a href={tiktokUrl} target="_blank" rel="noreferrer" className="group border border-[#7A263A]/20 p-6 transition-colors hover:bg-[#FFD7DB]/25">
            <Music2 className="h-6 w-6 text-[#7A263A]" strokeWidth={1.2} />
            <p className="mt-10 font-brand text-5xl text-[#7A263A]">TikTok</p>
            <p className="mt-2 flex items-center gap-2 text-[0.65rem] tracking-[0.1em]">@eminencemuse <ArrowUpRight className="h-3.5 w-3.5" /></p>
          </a>
          <a href={`mailto:${contactEmail}`} className="group border border-[#7A263A]/20 bg-[#E8DDF0]/35 p-6 transition-colors hover:bg-[#E8DDF0]/65">
            <Mail className="h-6 w-6 text-[#7A263A]" strokeWidth={1.2} />
            <p className="mt-10 font-brand text-5xl text-[#7A263A]">Contact</p>
            <p className="mt-2 flex items-center gap-2 text-[0.65rem] tracking-[0.08em]">{contactEmail} <ArrowUpRight className="h-3.5 w-3.5" /></p>
          </a>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
