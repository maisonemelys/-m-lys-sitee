import BrandWordmark from "@/components/BrandWordmark";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { trpc } from "@/lib/trpc";
import { FormEvent, useState } from "react";

const sizes = ["XS", "S", "M", "L", "XL", "XXL"] as const;
const colorPersonas = [
  "Rose Charlotte — romantique",
  "Rouge Samantha — audacieuse",
  "Mauve Miranda — affirmée",
  "Ivoire Carrie — iconique",
] as const;

type Size = (typeof sizes)[number];
type ColorPersona = (typeof colorPersonas)[number];

export default function Home() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [size, setSize] = useState<Size>("M");
  const [colorPersona, setColorPersona] = useState<ColorPersona>("Rose Charlotte — romantique");
  const [feedback, setFeedback] = useState("");
  const [resendEmail, setResendEmail] = useState("");

  const resendConfirmation = trpc.waitlist.resendConfirmation.useMutation({
    onSuccess: (result) => {
      if (result.status === "sent") {
        setFeedback("Votre invitation a été renvoyée. Pensez à vérifier votre boîte de réception, vos promotions et vos indésirables.");
        setResendEmail("");
      } else if (result.status === "cooldown") {
        setFeedback("Cette invitation a déjà été renvoyée récemment. Vous pourrez en demander une nouvelle dans quelques jours.");
        setResendEmail("");
      } else if (result.status === "unavailable") {
        setFeedback("Le renvoi est momentanément indisponible. Réessayez dans un instant.");
      } else {
        setFeedback("Nous ne retrouvons pas encore cette adresse dans la liste privée.");
        setResendEmail("");
      }
    },
    onError: () => setFeedback("Le renvoi est momentanément indisponible. Réessayez dans un instant."),
  });

  const joinWaitlist = trpc.waitlist.join.useMutation({
    onSuccess: (result, submitted) => {
      if (result.status === "updated") {
        setFeedback("Vos informations ont été actualisées. Souhaitez-vous recevoir à nouveau votre invitation ÉMÉLYS ?");
        setResendEmail(submitted.email);
      } else {
        setFeedback(`Merci ${submitted.firstName} — tu fais maintenant partie de l'histoire ÉMÉLYS. Tu seras la première informée du lancement.`);
        setResendEmail("");
      }
      setFirstName("");
      setEmail("");
    },
    onError: (error) => setFeedback(error.message || "Une erreur est survenue. Réessayez dans un instant."),
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback("");
    setResendEmail("");
    joinWaitlist.mutate({ firstName, email, size, colorPersona });
  };

  return (
    <main className="emelys-paper min-h-screen bg-[#F7DAE7] text-[#A55166] selection:bg-[#D38C9D]">
      <SiteHeader />

      <section className="grid min-h-[calc(100svh-4rem)] overflow-hidden border-b border-[#A55166]/15 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col justify-center px-5 py-16 sm:px-8 lg:px-14 lg:py-20">
          <div>
            <h1 className="max-w-xl font-display text-[clamp(3.5rem,6.5vw,6.8rem)] leading-[0.84] tracking-[-0.06em]">Le cliché<br />nous va <em className="font-normal">si bien.</em></h1>
            <p className="mt-6 max-w-md font-display text-xl leading-snug text-[#A55166]/85 sm:text-2xl">Le loungewear féminin, en quantités limitées.</p>
          </div>
          <a href="#liste" className="mt-10 inline-flex w-fit bg-[#A55166] px-5 py-3.5 text-[0.64rem] tracking-[0.13em] text-[#F7DAE7]">REJOINDRE LA LISTE PRIVÉE</a>
        </div>

        <div className="flex min-h-[36svh] flex-col items-center justify-center border-t border-[#A55166]/15 bg-[#E2B4C1] px-5 py-12 text-center lg:min-h-0 lg:border-l lg:border-t-0 lg:px-12">
          <BrandWordmark link={false} />
          <p className="mt-8 text-[0.6rem] tracking-[0.2em] text-[#A55166]">LANCEMENT 2027 — SÉRIES LIMITÉES</p>
        </div>
      </section>

      <section id="liste" className="scroll-mt-16 bg-[#E2B4C1] px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-2xl border border-[#A55166]/35 bg-[#E2B4C1] px-5 py-8 text-center sm:px-10 sm:py-10">
            <img src="/brand/emelys-cachet-cire.png" alt="Cachet de cire ÉMÉLYS" className="mx-auto mb-4 h-20 w-20 object-contain drop-shadow-[0_6px_12px_rgba(122,42,61,0.22)] sm:h-24 sm:w-24" />
            <p className="text-[0.6rem] tracking-[0.2em] text-[#A55166]">LISTE PRIVÉE</p>
            <h2 className="mt-3 font-display text-5xl leading-[0.88] sm:text-6xl">Accès <em className="font-normal">prioritaire.</em></h2>
            <p className="mx-auto mt-4 max-w-lg font-display text-lg leading-snug">Lancement, disponibilité et premières pièces, avant tout le monde.</p>

            <form onSubmit={handleSubmit} className="mx-auto mt-8 grid max-w-xl gap-3 text-left sm:grid-cols-2">
              <label><span className="mb-1.5 block text-[0.62rem] tracking-[0.14em] text-[#A55166]">PRÉNOM</span><input type="text" value={firstName} onChange={(event) => setFirstName(event.target.value)} placeholder="Votre prénom" required autoComplete="given-name" className="min-h-12 w-full border border-[#A55166]/30 bg-white px-4 text-sm outline-none placeholder:text-[#A55166]/45 focus:border-[#A55166]" /></label>
              <label><span className="mb-1.5 block text-[0.62rem] tracking-[0.14em] text-[#A55166]">E-MAIL</span><input id="waitlist-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="votre@email.com" required autoComplete="email" className="min-h-12 w-full border border-[#A55166]/30 bg-white px-4 text-sm outline-none placeholder:text-[#A55166]/45 focus:border-[#A55166]" /></label>
              <label className="sm:col-span-2"><span className="mb-1.5 block text-[0.62rem] tracking-[0.14em] text-[#A55166]">VOTRE COULEUR / PERSONNALITÉ</span><select value={colorPersona} onChange={(event) => setColorPersona(event.target.value as ColorPersona)} className="min-h-12 w-full border border-[#A55166]/30 bg-white px-4 text-sm outline-none focus:border-[#A55166]">{colorPersonas.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
              <label className="sm:col-span-2"><span className="mb-1.5 block text-[0.62rem] tracking-[0.14em] text-[#A55166]">TAILLE HABITUELLE</span><select value={size} onChange={(event) => setSize(event.target.value as Size)} className="min-h-12 w-full border border-[#A55166]/30 bg-white px-4 text-sm outline-none focus:border-[#A55166]">{sizes.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
              <button type="submit" disabled={joinWaitlist.isPending} className="sm:col-span-2 min-h-12 bg-[#A55166] px-6 text-sm text-[#E2B4C1] disabled:opacity-70">{joinWaitlist.isPending ? "UN INSTANT…" : "REJOINDRE LA LISTE PRIVÉE"}</button>
            </form>
            <p className="mt-3 min-h-5 text-sm text-[#A55166]/75" role="status" aria-live="polite">{feedback}</p>
            {resendEmail ? <button type="button" onClick={() => resendConfirmation.mutate({ email: resendEmail })} disabled={resendConfirmation.isPending} className="mt-2 text-[0.62rem] tracking-[0.12em] text-[#A55166] underline underline-offset-4 disabled:opacity-70">{resendConfirmation.isPending ? "RENVOI EN COURS…" : "RENVOYER MON INVITATION PAR E-MAIL"}</button> : null}
            <p className="mt-5 text-[0.68rem] leading-5 text-[#A55166]/65">Vos informations servent uniquement à planifier notre première collection et à vous tenir informée.</p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
