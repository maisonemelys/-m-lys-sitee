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
    <main className="emelys-paper min-h-screen bg-[#FCE3E7] text-[#6A4C59] selection:bg-[#E8DDF0]">
      <SiteHeader />

      <section className="relative grid min-h-[calc(100svh-6.5rem)] overflow-hidden border-b border-[#7A263A]/15 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col justify-between px-5 py-12 sm:px-8 lg:px-14 lg:py-16">
          <p className="text-[0.6rem] tracking-[0.2em] text-[#7A263A]">ÉMÉLYS — LA PREMIÈRE CONFIDENCE</p>
          <div className="my-12 lg:my-auto">
            <h1 className="max-w-xl font-display text-[clamp(3.5rem,6.5vw,6.8rem)] leading-[0.84] tracking-[-0.06em]">Le cliché<br />nous va <em className="font-normal">si bien.</em></h1>
            <p className="mt-6 max-w-md font-display text-xl leading-snug text-[#6A4C59]/85 sm:text-2xl">Une maison de loungewear féminine, pensée pour les heures qui vous appartiennent.</p>
          </div>
          <a href="#liste" className="inline-flex w-fit bg-[#7A263A] px-5 py-3.5 text-[0.64rem] tracking-[0.13em] text-[#FAF7EA]">REJOINDRE LA LISTE PRIVÉE</a>
        </div>

        <div className="flex min-h-[40svh] flex-col items-center justify-center border-t border-[#7A263A]/15 bg-[#FFF6F5] px-5 py-12 text-center lg:min-h-0 lg:border-l lg:border-t-0 lg:px-12">
          <BrandWordmark link={false} />
          <div className="mt-9 border-y border-[#7A263A]/25 py-5">
            <p className="text-[0.6rem] tracking-[0.2em] text-[#7A263A]">DISPONIBILITÉ BIENTÔT</p>
            <p className="mt-3 max-w-sm font-display text-2xl leading-tight">Les premières pièces seront révélées en quantités limitées.</p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#7A263A]/15 bg-[#FFF6F5] px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[0.72fr_1.28fr] md:gap-16">
          <p className="text-[0.62rem] tracking-[0.2em] text-[#7A263A]">L’HISTOIRE DE LA MAISON</p>
          <div>
            <h2 className="font-display text-[clamp(2.8rem,6vw,5.8rem)] leading-[0.86] tracking-[-0.055em]">Féminine, romantique, <em className="font-normal">entièrement assumée.</em></h2>
            <p className="mt-6 max-w-2xl font-display text-xl leading-snug text-[#6A4C59]/84">ÉMÉLYS imagine une garde-robe intime où l’élégance, la douceur et la qualité se rencontrent. Chaque pièce est pensée avec intention, jamais produite pour produire plus.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#7A263A] px-5 py-16 text-[#FAF7EA] sm:px-8 sm:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-[0.6rem] tracking-[0.2em] text-[#FFD7DB]">ACCÈS PRIORITAIRE</p>
          <h2 className="mt-5 font-display text-[clamp(3rem,7vw,6.5rem)] leading-[0.82] tracking-[-0.06em]">Les premières confidences ne seront pas publiques.</h2>
          <p className="mx-auto mt-6 max-w-2xl font-display text-xl leading-snug text-[#FAF7EA]/82">La liste privée recevra la date de lancement et la disponibilité des premières pièces avant tout le monde.</p>
        </div>
      </section>

      <section id="liste" className="bg-[#F3CDD4] px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl border-2 border-[#7A263A]/35 bg-[#FFF6F5] p-2 shadow-[0_0_0_7px_rgba(122,38,58,0.08)]">
          <div className="border border-[#7A263A]/35 px-5 py-8 text-center sm:px-10 sm:py-10">
            <div className="mb-6 flex items-center justify-between border-y border-dotted border-[#7A263A]/45 py-3 text-[#7A263A]" aria-hidden="true"><span className="text-xs">✦</span><img src="/manus-storage/emelys-em-monogram-clean_234dd9a4.png" alt="" className="h-10 w-10 object-contain" /><span className="text-xs">✦</span></div>
            <img src="/manus-storage/emelys-em-monogram-clean_234dd9a4.png" alt="ÉM" className="mx-auto mb-5 h-16 w-16 object-contain" />
            <p className="text-[0.6rem] tracking-[0.2em] text-[#7A263A]">INVITATION PRIVÉE — LANCEMENT 2027</p>
            <h2 className="mt-4 font-display text-5xl leading-[0.88] sm:text-6xl">Restez <em className="font-normal">connectée.</em></h2>
            <p className="mx-auto mt-4 max-w-lg font-display text-xl leading-snug">Inscrivez-vous pour découvrir ÉMÉLYS avant le lancement.</p>

            <form onSubmit={handleSubmit} className="mx-auto mt-8 grid max-w-xl gap-3 text-left sm:grid-cols-2">
              <label><span className="mb-1.5 block text-[0.62rem] tracking-[0.14em] text-[#7A263A]">PRÉNOM</span><input type="text" value={firstName} onChange={(event) => setFirstName(event.target.value)} placeholder="Votre prénom" required autoComplete="given-name" className="min-h-12 w-full border border-[#7A263A]/30 bg-white px-4 text-sm outline-none placeholder:text-[#6A4C59]/45 focus:border-[#7A263A]" /></label>
              <label><span className="mb-1.5 block text-[0.62rem] tracking-[0.14em] text-[#7A263A]">E-MAIL</span><input id="waitlist-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="votre@email.com" required autoComplete="email" className="min-h-12 w-full border border-[#7A263A]/30 bg-white px-4 text-sm outline-none placeholder:text-[#6A4C59]/45 focus:border-[#7A263A]" /></label>
              <label className="sm:col-span-2"><span className="mb-1.5 block text-[0.62rem] tracking-[0.14em] text-[#7A263A]">VOTRE COULEUR / PERSONNALITÉ</span><select value={colorPersona} onChange={(event) => setColorPersona(event.target.value as ColorPersona)} className="min-h-12 w-full border border-[#7A263A]/30 bg-white px-4 text-sm outline-none focus:border-[#7A263A]">{colorPersonas.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
              <label className="sm:col-span-2"><span className="mb-1.5 block text-[0.62rem] tracking-[0.14em] text-[#7A263A]">TAILLE HABITUELLE</span><select value={size} onChange={(event) => setSize(event.target.value as Size)} className="min-h-12 w-full border border-[#7A263A]/30 bg-white px-4 text-sm outline-none focus:border-[#7A263A]">{sizes.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
              <button type="submit" disabled={joinWaitlist.isPending} className="sm:col-span-2 min-h-12 bg-[#7A263A] px-6 text-sm text-[#FFF6F5] disabled:opacity-70">{joinWaitlist.isPending ? "UN INSTANT…" : "REJOINDRE LA LISTE PRIVÉE"}</button>
            </form>
            <p className="mt-3 min-h-5 text-sm text-[#6A4C59]/75" role="status" aria-live="polite">{feedback}</p>
            {resendEmail ? <button type="button" onClick={() => resendConfirmation.mutate({ email: resendEmail })} disabled={resendConfirmation.isPending} className="mt-2 text-[0.62rem] tracking-[0.12em] text-[#7A263A] underline underline-offset-4 disabled:opacity-70">{resendConfirmation.isPending ? "RENVOI EN COURS…" : "RENVOYER MON INVITATION PAR E-MAIL"}</button> : null}
            <div className="mt-6 border-t border-dotted border-[#7A263A]/45 pt-4" aria-hidden="true"><span className="text-xs text-[#7A263A]">✦</span></div>
            <p className="mt-2 text-[0.68rem] leading-5 text-[#6A4C59]/65">Vos informations servent uniquement à planifier notre première collection et à vous tenir informée. Elles ne seront jamais partagées ni vendues.</p>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
