import { trpc } from "@/lib/trpc";
import { ArrowDownRight, ArrowUpRight, Instagram, Mail, Music2 } from "lucide-react";
import { FormEvent, useState } from "react";

const instagramUrl = "https://www.instagram.com/maison.emelys";
const tiktokUrl = "https://www.tiktok.com/@maison.emelys";

const rituals = [
  { number: "I", title: "Le réveil", detail: "Des pièces douces pour ouvrir les volets lentement et conserver la beauté du matin près de soi." },
  { number: "II", title: "Après le bain", detail: "Le moment où le confort devient un geste de soin : une peau chaude, un peignoir, une lumière poudrée." },
  { number: "III", title: "Le soir", detail: "Une silhouette qui accompagne les pages lues trop tard, les fleurs près du lit et le temps retrouvé." },
];

function SwanSeal({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 190" className={className} fill="none" aria-hidden="true">
      <ellipse cx="80" cy="95" rx="70" ry="87" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="80" cy="95" rx="63" ry="80" stroke="currentColor" strokeWidth="0.65" opacity="0.8" />
      <path d="M94 140c-27 1-43-11-43-30 0-18 12-28 27-32 8-2 13-9 12-18-1-9-8-15-8-26 0-12 8-22 18-22 9 0 15 7 15 16 0 9-5 15-12 17 9 7 15 17 15 30 0 18-11 30-23 37 14 2 24 10 29 22-10 5-19 7-30 6Z" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M97 46c-5 1-8 5-10 9M79 84c14 0 25 11 25 26 0 11-6 20-15 24M63 118c12-8 28-7 39 3M50 149c9 7 19 10 31 10" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
      <path d="M82 63c-7-3-13-2-18 2 4 2 8 3 13 2" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
      <circle cx="101" cy="29" r="1.6" fill="currentColor" />
    </svg>
  );
}

function BotanicalSprig({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 170" className={className} fill="none" aria-hidden="true">
      <path d="M22 154C72 119 113 78 185 17" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M70 121c-25-5-35-20-33-34 19 1 32 12 33 34ZM103 93c-7-24 2-38 16-46 9 17 4 33-16 46ZM137 64c17-14 33-14 47-5-10 15-27 18-47 5ZM97 99c-18 12-34 11-45 1 12-14 29-15 45-1ZM151 50c-4-18 3-29 15-35 8 13 5 26-15 35Z" stroke="currentColor" strokeWidth="0.85" strokeLinejoin="round" />
      <path d="M104 93c5 6 10 12 16 17M70 121c5 7 12 13 20 16M137 64c8 3 15 8 21 14" stroke="currentColor" strokeWidth="0.65" strokeLinecap="round" />
      <circle cx="126" cy="78" r="3.4" stroke="currentColor" strokeWidth="0.75" />
      <circle cx="126" cy="78" r="1.1" fill="currentColor" />
    </svg>
  );
}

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
    <main className="overflow-hidden bg-[#FAF7EA] text-[#6A4C59] selection:bg-[#FFD7DB]">
      <div className="fixed inset-0 -z-10 opacity-70 [background-image:radial-gradient(rgba(106,76,89,0.055)_0.55px,transparent_0.6px)] [background-size:8px_8px]" />

      <header className="sticky top-0 z-20 border-b border-[#6A4C59]/15 bg-[#FAF7EA]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#maison" className="group flex items-center gap-2" aria-label="ÉMÉLYS — Retour au début">
            <span className="relative grid h-9 w-9 place-items-center rounded-full border border-[#6A4C59]/25 bg-[#FFD7DB]/45 text-[#6A4C59]">
              <SwanSeal className="h-7 w-6" />
            </span>
            <span className="font-brand text-[1.85rem] leading-none tracking-[0.02em]">ÉMÉLYS</span>
          </a>
          <nav className="hidden items-center gap-7 text-[0.66rem] tracking-[0.16em] text-[#6A4C59]/80 md:flex" aria-label="Navigation principale">
            <a href="#maison" className="transition-colors hover:text-[#6A4C59]">LA MAISON</a>
            <a href="#cygne" className="transition-colors hover:text-[#6A4C59]">LE CYGNE</a>
            <a href="#rituels" className="transition-colors hover:text-[#6A4C59]">RITUELS</a>
            <a href="#lancement" className="transition-colors hover:text-[#6A4C59]">LANCEMENT 2027</a>
          </nav>
          <a href="#waitlist" className="inline-flex items-center gap-1.5 border-b border-[#6A4C59] pb-1 text-[0.65rem] tracking-[0.1em] transition-opacity hover:opacity-60">RÉSERVER <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={1.3} /></a>
        </div>
      </header>

      <section id="maison" className="relative border-b border-[#6A4C59]/15 bg-[#FFD7DB]/34">
        <BotanicalSprig className="pointer-events-none absolute -left-8 top-14 h-44 w-56 text-[#6A4C59]/15 md:left-[3%] md:top-20 md:h-56 md:w-72" />
        <BotanicalSprig className="pointer-events-none absolute -right-20 bottom-0 h-44 w-56 rotate-180 text-[#6A4C59]/15 md:right-[2%] md:h-64 md:w-80" />
        <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-[1440px] items-center gap-10 px-5 py-10 sm:px-8 md:grid-cols-[1.1fr_0.9fr] md:gap-12 md:px-12 lg:py-16">
          <div className="order-2 max-w-2xl md:order-1">
            <div className="mb-7 flex items-center gap-3 text-[0.66rem] tracking-[0.22em] text-[#6A4C59]/70"><span className="h-px w-8 bg-[#6A4C59]/40" /> MAISON DE LOUNGEWEAR</div>
            <h1 className="font-display text-[clamp(4.1rem,9vw,9rem)] leading-[0.79] tracking-[-0.07em]">Le cliché<br />nous va<br /><em className="font-normal">si bien.</em></h1>
            <p className="mt-8 max-w-lg font-display text-[1.4rem] leading-[1.3] text-[#6A4C59]/85 sm:text-[1.72rem]">ÉMÉLYS célèbre une féminité douce, romantique et assumée — pensée pour être portée, vécue et choisie pour soi.</p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a href="#waitlist" className="inline-flex items-center gap-3 bg-[#6A4C59] px-5 py-3.5 text-[0.67rem] tracking-[0.11em] text-[#FAF7EA] transition-colors hover:bg-[#FFD7DB] hover:text-[#6A4C59]">REJOINDRE LA MAISON <ArrowDownRight className="h-4 w-4" strokeWidth={1.4} /></a>
              <a href="#cygne" className="inline-flex items-center gap-2 border-b border-[#6A4C59]/75 pb-1 text-[0.67rem] tracking-[0.1em] transition-opacity hover:opacity-55">DÉCOUVRIR LE SCEAU <ArrowDownRight className="h-4 w-4" strokeWidth={1.4} /></a>
            </div>
          </div>

          <div className="order-1 justify-self-center md:order-2 md:justify-self-end">
            <div className="relative aspect-[4/5] w-[min(82vw,440px)] overflow-hidden border border-[#6A4C59]/25 bg-[#FFD7DB] shadow-[0_24px_58px_rgba(106,76,89,0.13)]">
              <img src="/manus-storage/emelys-brand-logo_477abab0.jpg" alt="Logo ÉMÉLYS, monogramme et signature de la maison" className="absolute inset-0 h-full w-full object-cover object-top" />
              <span className="absolute bottom-4 left-4 border border-[#6A4C59]/20 bg-[#FAF7EA]/90 px-3 py-2 text-[0.6rem] tracking-[0.18em] text-[#6A4C59] backdrop-blur-sm">ÉMÉLYS — 2027</span>
            </div>
          </div>
        </div>
      </section>

      <section className="relative border-b border-[#6A4C59]/15 px-5 py-20 sm:px-8 md:px-12 md:py-28">
        <BotanicalSprig className="pointer-events-none absolute right-0 top-8 hidden h-48 w-64 text-[#6A4C59]/10 md:block" />
        <div className="relative mx-auto grid max-w-[1280px] gap-12 md:grid-cols-[0.72fr_1.28fr] md:gap-20">
          <div><p className="text-[0.66rem] tracking-[0.22em] text-[#6A4C59]/72">LA MAISON</p><div className="mt-5 flex items-center gap-3" aria-hidden="true"><span className="h-px w-9 bg-[#6A4C59]/40" /><span className="h-1.5 w-1.5 rotate-45 border border-[#6A4C59]/70" /></div></div>
          <div>
            <p className="font-display text-[clamp(2.6rem,5vw,5.2rem)] leading-[0.92] tracking-[-0.05em]">La beauté intime d’une femme n’a rien à prouver.</p>
            <div className="mt-9 grid gap-7 border-t border-[#6A4C59]/20 pt-7 sm:grid-cols-3">
              <p className="text-sm leading-6 text-[#6A4C59]/76"><span className="mb-2 block font-display text-2xl text-[#6A4C59]">Un geste</span>De la matière sur la peau à la dernière lumière du soir, chaque détail est une attention.</p>
              <p className="text-sm leading-6 text-[#6A4C59]/76"><span className="mb-2 block font-display text-2xl text-[#6A4C59]">Une allure</span>Le glamour français, le ballet, le boudoir et les années 80–2000, avec douceur et retenue.</p>
              <p className="text-sm leading-6 text-[#6A4C59]/76"><span className="mb-2 block font-display text-2xl text-[#6A4C59]">Un choix</span>S’habiller pour se plaire. Rester tendre sans se rendre plus petite.</p>
            </div>
            <figure className="relative mt-10 overflow-hidden border border-[#6A4C59]/20 bg-[#FFD7DB]/20">
              <img src="/manus-storage/emelys-fabric-rolls_af410ca7.jpg" alt="Rouleaux de tissus rose et ivoire sélectionnés pour l’univers ÉMÉLYS" className="h-52 w-full object-cover object-center sm:h-60" />
              <figcaption className="absolute bottom-3 left-3 bg-[#FAF7EA]/92 px-3 py-2 text-[0.6rem] tracking-[0.16em] text-[#6A4C59]">ÉTUDE DE MATIÈRES — ROSE & IVOIRE</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="cygne" className="relative bg-[#FFD7DB]/45 px-5 py-20 sm:px-8 md:px-12 md:py-28">
        <BotanicalSprig className="pointer-events-none absolute -left-12 bottom-0 h-56 w-72 rotate-[-12deg] text-[#6A4C59]/13 md:left-[4%]" />
        <div className="relative mx-auto grid max-w-[1120px] items-center gap-12 md:grid-cols-[0.72fr_1.28fr] md:gap-20">
          <div className="relative mx-auto grid aspect-square w-[min(52vw,320px)] place-items-center rounded-full border border-[#6A4C59]/25 bg-[#FAF7EA]/55 text-[#6A4C59] shadow-[inset_0_0_0_8px_rgba(250,247,234,0.4)]">
            <SwanSeal className="h-[74%] w-[66%]" />
            <span className="absolute -bottom-3 bg-[#FFD7DB] px-3 font-brand text-3xl leading-none">le cygne</span>
          </div>
          <div>
            <p className="text-[0.66rem] tracking-[0.22em] text-[#6A4C59]/72">LE SCEAU DE LA MAISON</p>
            <h2 className="mt-5 font-display text-[clamp(3.1rem,6vw,6.3rem)] leading-[0.82] tracking-[-0.055em]">Grâce, lenteur,<br /><em className="font-normal">présence.</em></h2>
            <p className="mt-7 max-w-xl font-display text-2xl leading-[1.18] text-[#6A4C59]/84">Le cygne est la signature silencieuse d’ÉMÉLYS : une féminité souveraine, calme et entièrement à sa place.</p>
            <p className="mt-5 max-w-xl text-sm leading-6 text-[#6A4C59]/74">Il apparaîtra comme un cachet délicat, posé sur les confidences de la maison, les cartes de lancement et les attentions destinées à celles qui nous suivent dès le premier jour.</p>
          </div>
        </div>
      </section>

      <section id="rituels" className="px-5 py-20 sm:px-8 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1280px]">
          <div className="max-w-2xl"><p className="text-[0.66rem] tracking-[0.22em] text-[#6A4C59]/72">LES RITUELS ÉMÉLYS</p><h2 className="mt-5 font-display text-[clamp(3.1rem,6vw,6.2rem)] leading-[0.82] tracking-[-0.055em]">Porter le temps autrement.</h2></div>
          <div className="mt-14 divide-y divide-[#6A4C59]/20 border-y border-[#6A4C59]/20">
            {rituals.map((ritual) => (
              <article key={ritual.number} className="grid gap-4 py-7 sm:grid-cols-[70px_1fr_1.25fr] sm:gap-8 sm:py-9">
                <p className="font-display text-2xl text-[#6A4C59]/65">{ritual.number}</p>
                <h3 className="font-display text-4xl leading-none sm:text-5xl">{ritual.title}</h3>
                <div className="max-w-md">
                  <p className="text-sm leading-6 text-[#6A4C59]/74">{ritual.detail}</p>
                  {ritual.number === "II" && (
                    <figure className="relative mt-5 overflow-hidden border border-[#6A4C59]/20 bg-[#FFD7DB]/25">
                      <img src="/manus-storage/emelys-satin-atelier_9740d51d.jpg" alt="Satin rose en cours de confection à la machine" className="h-44 w-full object-cover object-center" />
                      <figcaption className="absolute bottom-3 left-3 bg-[#FAF7EA]/92 px-3 py-2 text-[0.6rem] tracking-[0.16em] text-[#6A4C59]">SAVOIR-FAIRE & SATIN</figcaption>
                    </figure>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="lancement" className="relative bg-[#6A4C59] px-5 py-20 text-[#FAF7EA] sm:px-8 md:px-12 md:py-28">
        <BotanicalSprig className="pointer-events-none absolute right-0 top-0 h-48 w-64 text-[#FFD7DB]/25 md:h-64 md:w-80" />
        <div className="relative mx-auto grid max-w-[1280px] gap-12 md:grid-cols-[1.06fr_0.94fr] md:items-end">
          <div><p className="text-[0.66rem] tracking-[0.22em] text-[#FFD7DB]">LANCEMENT 2027</p><h2 className="mt-5 max-w-3xl font-display text-[clamp(3.6rem,7vw,7.5rem)] leading-[0.78] tracking-[-0.06em]">La première collection se prépare en silence.</h2></div>
          <div className="border-l border-[#FFD7DB]/45 pl-6 md:pl-8"><p className="font-display text-2xl leading-tight">Des pièces élégantes, enveloppantes et pensées pour soi.</p><p className="mt-5 text-sm leading-6 text-[#FAF7EA]/75">Une étude du confort, de la fluidité et des détails qui transforment les heures ordinaires en rituels. Les premières confidences seront réservées à la liste de la maison.</p><a href="#waitlist" className="mt-8 inline-flex items-center gap-3 border-b border-[#FFD7DB] pb-1 text-[0.67rem] tracking-[0.12em] transition-opacity hover:opacity-65">ÊTRE INFORMÉE EN PREMIER <ArrowDownRight className="h-4 w-4" strokeWidth={1.4} /></a></div>
        </div>
      </section>

      <section className="relative border-b border-[#6A4C59]/15 px-5 py-20 sm:px-8 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1280px]"><p className="text-[0.66rem] tracking-[0.22em] text-[#6A4C59]/72">CARNET DE LA MAISON</p>
          <div className="mt-8 grid gap-0 border-y border-[#6A4C59]/20 md:grid-cols-3">
            <article className="border-b border-[#6A4C59]/20 py-7 md:border-b-0 md:border-r md:px-7 md:first:pl-0"><p className="text-[0.63rem] tracking-[0.18em] text-[#6A4C59]/65">NOTE 01</p><h3 className="mt-4 font-display text-4xl leading-[0.92]">Une maison, pas un simple vestiaire.</h3><p className="mt-4 text-sm leading-6 text-[#6A4C59]/73">ÉMÉLYS se construit avec lenteur, afin que chaque détail ait une raison d’être.</p></article>
            <article className="border-b border-[#6A4C59]/20 py-7 md:border-b-0 md:border-r md:px-7"><p className="text-[0.63rem] tracking-[0.18em] text-[#6A4C59]/65">NOTE 02</p><h3 className="mt-4 font-display text-4xl leading-[0.92]">Le confort peut être très habillé.</h3><p className="mt-4 text-sm leading-6 text-[#6A4C59]/73">La douceur est envisagée comme une allure : vivante, précise et complètement assumée.</p></article>
            <article className="py-7 md:pl-7"><p className="text-[0.63rem] tracking-[0.18em] text-[#6A4C59]/65">NOTE 03</p><h3 className="mt-4 font-display text-4xl leading-[0.92]">Le lancement sera une première confidence.</h3><p className="mt-4 text-sm leading-6 text-[#6A4C59]/73">La liste de la maison recevra les nouvelles, les détails et les premières invitations.</p></article>
          </div>
        </div>
      </section>

      <section id="waitlist" className="relative bg-[#FFD7DB]/28 px-5 py-20 sm:px-8 md:px-12 md:py-28">
        <BotanicalSprig className="pointer-events-none absolute left-[4%] top-8 h-36 w-44 text-[#6A4C59]/12 md:h-48 md:w-60" />
        <img src="/manus-storage/emelys-ribbons_b0f2a044.jpg" alt="Rubans rose et ivoire de l’univers ÉMÉLYS" className="pointer-events-none absolute bottom-0 right-0 h-[34%] w-[62%] object-cover opacity-25 mix-blend-multiply md:h-full md:w-[32%]" />
        <div className="relative mx-auto max-w-2xl text-center"><SwanSeal className="mx-auto h-10 w-9 text-[#6A4C59]/80" /><p className="mt-5 text-[0.66rem] tracking-[0.22em] text-[#6A4C59]/72">LA LISTE DE LA MAISON</p><h2 className="mt-5 font-display text-[clamp(3rem,7vw,6.2rem)] leading-[0.84] tracking-[-0.055em]">Réserve ta place.</h2><p className="mx-auto mt-5 max-w-md font-display text-2xl leading-tight text-[#6A4C59]/84">Sois la première informée du lancement.</p>
          <form onSubmit={handleSubmit} className="mx-auto mt-9 flex max-w-xl flex-col gap-3 sm:flex-row"><label className="sr-only" htmlFor="waitlist-email">Adresse e-mail</label><input id="waitlist-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="votre@email.com" required autoComplete="email" className="min-h-12 flex-1 border border-[#6A4C59]/35 bg-[#FAF7EA]/88 px-4 text-center text-sm text-[#6A4C59] outline-none placeholder:text-[#6A4C59]/45 focus:border-[#6A4C59] sm:text-left" /><button type="submit" disabled={joinWaitlist.isPending} className="min-h-12 bg-[#6A4C59] px-6 text-sm tracking-[0.03em] text-[#FAF7EA] transition-colors hover:bg-[#FFD7DB] hover:text-[#6A4C59] disabled:cursor-wait disabled:opacity-70"><span className={joinWaitlist.isPending ? "opacity-60" : ""}>Je réserve ma place</span></button></form>
          <p className="mt-3 min-h-5 text-sm text-[#6A4C59]/75" role="status" aria-live="polite">{feedback}</p>
        </div>
      </section>

      <footer className="border-t border-[#6A4C59]/15 px-5 py-10 sm:px-8 md:px-12"><div className="mx-auto grid max-w-[1280px] gap-8 sm:grid-cols-[1fr_auto] sm:items-end"><div><p className="font-brand text-[3rem] leading-none">ÉMÉLYS</p><p className="mt-2 max-w-sm font-display text-xl leading-tight text-[#6A4C59]/82">Une maison se construit, loin du bruit, avec patience. Lancement 2027.</p></div><div className="sm:text-right"><p className="font-display text-xl italic">En attendant, suis le voyage sur Instagram</p><a href={instagramUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 border-b border-[#6A4C59] pb-1 text-[0.67rem] tracking-[0.08em] transition-opacity hover:opacity-55">@maison.emelys <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.4} /></a><nav className="mt-5 flex gap-5 sm:justify-end" aria-label="Réseaux sociaux ÉMÉLYS"><a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram ÉMÉLYS" className="transition-opacity hover:opacity-50"><Instagram className="h-5 w-5" strokeWidth={1.3} /></a><a href={tiktokUrl} target="_blank" rel="noreferrer" aria-label="TikTok ÉMÉLYS" className="transition-opacity hover:opacity-50"><Music2 className="h-5 w-5" strokeWidth={1.3} /></a></nav></div></div></footer>
    </main>
  );
}
