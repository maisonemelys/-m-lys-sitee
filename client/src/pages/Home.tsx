import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { trpc } from "@/lib/trpc";
import { ArrowDownRight } from "lucide-react";
import { FormEvent, useState } from "react";
import { Link } from "wouter";

export default function Home() {
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");
  const joinWaitlist = trpc.waitlist.join.useMutation({
    onSuccess: (result) => {
      setFeedback(result.status === "existing" ? "Cette adresse est déjà inscrite. À très bientôt." : "Votre place est réservée. Bienvenue dans la maison ÉMÉLYS.");
      setEmail("");
    },
    onError: (error) => setFeedback(error.message || "Une erreur est survenue. Réessayez dans un instant."),
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback("");
    joinWaitlist.mutate({ email });
  };

  return (
    <main className="min-h-screen bg-[#FAF7EA] text-[#6A4C59] selection:bg-[#FFD7DB]">
      <SiteHeader />
      <section className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_0.85fr] lg:py-20">
        <div className="order-2 max-w-2xl lg:order-1">
          <p className="text-[0.62rem] tracking-[0.2em] text-[#7A263A]">MAISON DE LOUNGEWEAR</p>
          <h1 className="mt-6 font-display text-[clamp(4.6rem,11vw,9.5rem)] leading-[0.78] tracking-[-0.075em]">Le cliché<br />nous va<br /><em className="font-normal">si bien.</em></h1>
          <p className="mt-7 max-w-md font-display text-xl leading-snug text-[#6A4C59]/82 sm:text-2xl">Une féminité romantique, assumée et intemporelle, pensée pour les heures qui vous appartiennent.</p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link href="/a-propos" className="inline-flex items-center gap-2 bg-[#7A263A] px-5 py-3.5 text-[0.64rem] tracking-[0.12em] text-[#FAF7EA]">ENTRER DANS LA MAISON <ArrowDownRight className="h-4 w-4" /></Link>
            <Link href="/inspiration" className="border-b border-[#7A263A]/60 pb-1 text-[0.64rem] tracking-[0.12em] text-[#7A263A]">VOIR L’INSPIRATION</Link>
          </div>
        </div>
        <div className="order-1 justify-self-center lg:order-2 lg:justify-self-end">
          <div className="relative aspect-[4/5] w-[min(78vw,380px)] bg-[#FFD7DB]/42 p-4 sm:p-6">
            <img src="/manus-storage/emelys-brand-logo_477abab0.jpg" alt="Logo ÉMÉLYS, monogramme et signature de la maison" className="h-full w-full object-contain" />
            <span className="absolute bottom-4 left-4 bg-[#FAF7EA] px-2.5 py-1.5 text-[0.55rem] tracking-[0.16em] text-[#7A263A]">LANCEMENT 2027</span>
          </div>
        </div>
      </section>

      <section className="border-y border-[#7A263A]/15 bg-[#FFD7DB]/28 px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-brand text-4xl text-[#7A263A]">une première confidence</p>
          <h2 className="mt-3 font-display text-5xl leading-[0.9] sm:text-6xl">Réserve ta place.</h2>
          <p className="mt-4 font-display text-xl">Sois la première informée du lancement.</p>
          <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="waitlist-email">Adresse e-mail</label>
            <input id="waitlist-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="votre@email.com" required autoComplete="email" className="min-h-12 flex-1 border border-[#7A263A]/30 bg-[#FAF7EA] px-4 text-center text-sm outline-none placeholder:text-[#6A4C59]/45 focus:border-[#7A263A] sm:text-left" />
            <button type="submit" disabled={joinWaitlist.isPending} className="min-h-12 bg-[#7A263A] px-6 text-sm text-[#FAF7EA] disabled:opacity-70"><span className={joinWaitlist.isPending ? "opacity-60" : ""}>Je réserve ma place</span></button>
          </form>
          <p className="mt-3 min-h-5 text-sm text-[#6A4C59]/75" role="status" aria-live="polite">{feedback}</p>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
