import BrandWordmark from "@/components/BrandWordmark";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { trpc } from "@/lib/trpc";
import { ArrowDownRight } from "lucide-react";
import { FormEvent, useState } from "react";
import { Link } from "wouter";

const rituals = [
  { number: "I", title: "Le réveil", text: "Des pièces douces pour ouvrir les volets lentement et conserver la beauté du matin près de soi." },
  { number: "II", title: "Après le bain", text: "Le moment où le confort devient un geste de soin : une peau chaude, un peignoir, une lumière poudrée." },
  { number: "III", title: "Le soir", text: "Une silhouette qui accompagne les pages lues trop tard, les fleurs près du lit et le temps retrouvé." },
];

const sizes = ["XS", "S", "M", "L", "XL", "XXL"] as const;
const colorPersonas = ["Rose Charlotte — romantique", "Rouge Samantha — audacieuse", "Mauve Miranda — affirmée", "Ivoire Carrie — iconique"] as const;
type Size = (typeof sizes)[number];
type ColorPersona = (typeof colorPersonas)[number];

function SwanSeal() {
  return (
    <svg viewBox="0 0 160 190" className="h-44 w-36 text-[#7A263A] sm:h-56 sm:w-44" fill="none" aria-hidden="true">
      <ellipse cx="80" cy="95" rx="70" ry="87" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="80" cy="95" rx="63" ry="80" stroke="currentColor" strokeWidth="0.65" opacity="0.8" />
      <path d="M94 140c-27 1-43-11-43-30 0-18 12-28 27-32 8-2 13-9 12-18-1-9-8-15-8-26 0-12 8-22 18-22 9 0 15 7 15 16 0 9-5 15-12 17 9 7 15 17 15 30 0 18-11 30-23 37 14 2 24 10 29 22-10 5-19 7-30 6Z" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M97 46c-5 1-8 5-10 9M79 84c14 0 25 11 25 26 0 11-6 20-15 24M63 118c12-8 28-7 39 3M50 149c9 7 19 10 31 10" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
      <circle cx="101" cy="29" r="1.6" fill="currentColor" />
    </svg>
  );
}

export default function Home() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [size, setSize] = useState<Size>("M");
  const [colorPersona, setColorPersona] = useState<ColorPersona>("Rose Charlotte — romantique");
  const [feedback, setFeedback] = useState("");
  const joinWaitlist = trpc.waitlist.join.useMutation({
    onSuccess: () => {
      setFeedback(`Merci ${firstName} — tu fais maintenant partie de l'histoire ÉMÉLYS. Tu seras la première informée du lancement.`);
      setFirstName("");
      setEmail("");
    },
    onError: (error) => setFeedback(error.message || "Une erreur est survenue. Réessayez dans un instant."),
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback("");
    joinWaitlist.mutate({ firstName, email, size, colorPersona });
  };

  return (
    <main className="emelys-paper min-h-screen text-[#6A4C59] selection:bg-[#E8DDF0]">
      <SiteHeader />

      <section className="relative grid min-h-[calc(100svh-6.5rem)] overflow-hidden border-b border-[#7A263A]/15 bg-[#FCE3E7] lg:grid-cols-[0.92fr_1.08fr]">
        <div className="order-2 flex flex-col justify-between px-5 py-12 sm:px-8 lg:order-1 lg:px-14 lg:py-16">
          <p className="text-[0.6rem] tracking-[0.2em] text-[#7A263A]">LA PREMIÈRE CONFIDENCE — LANCEMENT 2027</p>
          <div className="my-12 lg:my-auto">
            <h1 className="max-w-xl font-display text-[clamp(3.4rem,6.2vw,6.5rem)] leading-[0.84] tracking-[-0.06em]">Le cliché<br />nous va <em className="font-normal">si bien.</em></h1>
            <p className="mt-6 max-w-md font-display text-xl leading-snug text-[#6A4C59]/82 sm:text-2xl">Une garde-robe intime, romantique et assurée, pensée pour les heures qui vous appartiennent.</p>
          </div>
          <div className="flex flex-wrap items-center gap-5"><Link href="/a-propos" className="inline-flex items-center gap-2 bg-[#7A263A] px-5 py-3.5 text-[0.64rem] tracking-[0.12em] text-[#FAF7EA]">ENTRER DANS LA MAISON <ArrowDownRight className="h-4 w-4" /></Link><Link href="/inspiration" className="border-b border-[#7A263A] pb-1 text-[0.64rem] tracking-[0.12em] text-[#7A263A]">DÉCOUVRIR LE LANGAGE DE LA MAISON</Link></div>
        </div>
        <div className="order-1 flex min-h-[42svh] flex-col items-center justify-center px-5 py-12 text-center lg:order-2 lg:min-h-0 lg:px-12">
          <BrandWordmark link={false} />
          <div className="mt-9 flex flex-col items-center gap-3">
            <img src="/manus-storage/emelys-em-monogram-clean_aa14e733.png" alt="Monogramme ÉM ÉMÉLYS" className="h-24 w-24 object-contain sm:h-28 sm:w-28" />
            <span className="text-[0.58rem] tracking-[0.17em] text-[#7A263A]/75">LE MONOGRAMME DE LA MAISON</span>
          </div>
        </div>
      </section>

      <section className="border-t border-[#7A263A]/15 bg-[#FCE3E7] px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.78fr_1.22fr] md:gap-20">
          <div><p className="text-[0.62rem] tracking-[0.2em] text-[#7A263A]">LA MAISON</p><p className="mt-4 font-brand text-5xl text-[#7A263A]">ÉMÉLYS</p></div>
          <div>
            <h2 className="font-display text-[clamp(2.8rem,6vw,5.6rem)] leading-[0.88] tracking-[-0.05em]">La beauté intime d’une femme n’a rien à prouver.</h2>
            <div className="mt-8 grid gap-6 border-t border-[#7A263A]/18 pt-6 sm:grid-cols-3">
              <p className="text-sm leading-6 text-[#6A4C59]/76"><span className="mb-2 block font-display text-2xl text-[#7A263A]">Un geste</span>De la matière sur la peau à la dernière lumière du soir, chaque détail est une attention.</p>
              <p className="text-sm leading-6 text-[#6A4C59]/76"><span className="mb-2 block font-display text-2xl text-[#7A263A]">Une allure</span>Le glamour français, le ballet, le boudoir et les années 80–2000, avec douceur et retenue.</p>
              <p className="text-sm leading-6 text-[#6A4C59]/76"><span className="mb-2 block font-display text-2xl text-[#7A263A]">Un choix</span>S’habiller pour se plaire. Rester tendre sans se rendre plus petite.</p>
            </div>
            <Link href="/a-propos" className="mt-8 inline-flex border-b border-[#7A263A] pb-1 text-[0.64rem] tracking-[0.12em] text-[#7A263A]">LIRE À PROPOS D’ÉMÉLYS</Link>
          </div>
        </div>
      </section>

      <section className="border-y border-[#7A263A]/15 bg-[#E8DDF0] px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[0.65fr_1.35fr] md:gap-20">
          <div className="justify-self-center text-center"><SwanSeal /><p className="-mt-3 font-brand text-4xl text-[#7A263A]">le cygne</p></div>
          <div>
            <p className="text-[0.62rem] tracking-[0.2em] text-[#7A263A]">LE SCEAU DE LA MAISON</p>
            <h2 className="mt-5 font-display text-[clamp(3rem,6vw,6rem)] leading-[0.82] tracking-[-0.055em]">Grâce, lenteur,<br /><em className="font-normal">présence.</em></h2>
            <p className="mt-6 max-w-xl font-display text-2xl leading-tight">Le cygne est la signature silencieuse d’ÉMÉLYS : une féminité souveraine, calme et entièrement à sa place.</p>
            <p className="mt-5 max-w-xl text-sm leading-6 text-[#6A4C59]/75">Il apparaît comme un cachet délicat, posé sur les confidences de la maison et les attentions destinées à celles qui nous suivent dès le premier jour.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#FCE3E7] px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-[0.62rem] tracking-[0.2em] text-[#7A263A]">LES RITUELS ÉMÉLYS</p>
          <h2 className="mt-5 max-w-2xl font-display text-[clamp(3rem,6vw,5.8rem)] leading-[0.84] tracking-[-0.055em]">Porter le temps autrement.</h2>
          <div className="mt-12 divide-y divide-[#7A263A]/18 border-y border-[#7A263A]/18">
            {rituals.map((ritual) => (
              <article key={ritual.number} className="grid gap-4 py-7 sm:grid-cols-[60px_1fr_1.1fr] sm:items-baseline sm:gap-8">
                <p className="font-display text-2xl text-[#7A263A]">{ritual.number}</p><h3 className="font-display text-4xl leading-none sm:text-5xl">{ritual.title}</h3><p className="max-w-md text-sm leading-6 text-[#6A4C59]/74">{ritual.text}</p>
              </article>
            ))}
          </div>
          <Link href="/inspiration" className="mt-8 inline-flex border-b border-[#7A263A] pb-1 text-[0.64rem] tracking-[0.12em] text-[#7A263A]">VOIR LES MATIÈRES</Link>
        </div>
      </section>

      <section className="bg-[#7A263A] px-5 py-16 text-[#FAF7EA] sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.12fr_0.88fr] md:items-end">
          <div><p className="text-[0.62rem] tracking-[0.2em] text-[#FFD7DB]">LANCEMENT 2027</p><h2 className="mt-5 font-display text-[clamp(3.4rem,7vw,7rem)] leading-[0.78] tracking-[-0.06em]">La première collection se prépare en silence.</h2></div>
          <div className="border-l border-[#FFD7DB]/50 pl-5 sm:pl-7"><p className="font-display text-2xl leading-tight">Des pièces élégantes, enveloppantes et pensées pour soi.</p><p className="mt-5 text-sm leading-6 text-[#FAF7EA]/75">Une étude du confort, de la fluidité et des détails qui transforment les heures ordinaires en rituels. Les premières confidences seront réservées à la liste de la maison.</p></div>
        </div>
      </section>

      <section className="border-b border-[#7A263A]/15 bg-[#FCE3E7] px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl"><p className="text-[0.62rem] tracking-[0.2em] text-[#7A263A]">CARNET DE LA MAISON</p>
          <div className="mt-8 grid border-y border-[#7A263A]/18 md:grid-cols-3">
            {["Une maison, pas un simple vestiaire.", "Le confort peut être très habillé.", "Le lancement sera une première confidence."].map((title, index) => <article key={title} className="border-b border-[#7A263A]/18 py-7 last:border-b-0 md:border-b-0 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0"><p className="text-[0.6rem] tracking-[0.16em] text-[#7A263A]">NOTE 0{index + 1}</p><h3 className="mt-4 font-display text-3xl leading-[0.92]">{title}</h3><p className="mt-4 text-sm leading-6 text-[#6A4C59]/72">{index === 0 ? "ÉMÉLYS se construit avec lenteur, afin que chaque détail ait une raison d’être." : index === 1 ? "La douceur est envisagée comme une allure : vivante, précise et complètement assumée." : "La liste de la maison recevra les nouvelles, les détails et les premières invitations."}</p></article>)}
          </div>
        </div>
      </section>

      <section id="liste" className="relative overflow-hidden border-y border-[#7A263A]/15 bg-[#F3CDD4] px-5 py-16 sm:px-8 lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-9 h-52 w-52 rotate-45 border border-[#7A263A]/15 bg-[#FCE3E7]/55" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 bottom-8 h-48 w-48 rotate-45 border border-[#7A263A]/15 bg-[#FAF7EA]/55" />
        <div className="emelys-invitation relative mx-auto max-w-3xl px-4 py-9 text-center sm:px-9 sm:py-12">
          <div className="mx-auto inline-flex bg-[#7A263A] px-5 py-2.5 text-[0.6rem] tracking-[0.2em] text-[#FAF7EA]">COMING SOON</div>
          <p className="mt-7 text-[0.6rem] tracking-[0.22em] text-[#7A263A]">MAISON ÉMÉLYS — INVITATION PRIVÉE</p>
          <div className="mx-auto mt-5 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#7A263A] bg-[#7A263A] p-3">
            <img src="/manus-storage/emelys-em-monogram-clean_aa14e733.png" alt="" className="h-full w-full object-contain brightness-0 invert" />
          </div>
          <div className="mx-auto mt-6 h-px max-w-sm bg-[#7A263A]/65" />
          <p className="mt-7 font-brand text-4xl text-[#7A263A] sm:text-5xl">une première confidence</p>
          <h2 className="mt-3 font-display text-5xl leading-[0.9] sm:text-6xl">Rejoins la liste.</h2>
          <p className="mt-4 font-display text-xl">C’est gratuit. Aucun paiement, aucune obligation.</p>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#6A4C59]/75">Tes réponses aideront la maison à imaginer la première collection et à préparer les bonnes quantités pour le lancement.</p>
          <div className="mt-8 border border-[#7A263A]/30 bg-[#FCE3E7]/85 p-4 text-left sm:p-6">
            <form onSubmit={handleSubmit} className="mx-auto grid max-w-xl gap-3 sm:grid-cols-2">
              <label><span className="mb-1.5 block text-[0.62rem] tracking-[0.14em] text-[#7A263A]">PRÉNOM</span><input type="text" value={firstName} onChange={(event) => setFirstName(event.target.value)} placeholder="Votre prénom" required autoComplete="given-name" className="min-h-12 w-full border border-[#7A263A]/30 bg-[#FFF6F5] px-4 text-sm outline-none placeholder:text-[#6A4C59]/45 focus:border-[#7A263A]" /></label>
              <label><span className="mb-1.5 block text-[0.62rem] tracking-[0.14em] text-[#7A263A]">E-MAIL</span><input id="waitlist-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="votre@email.com" required autoComplete="email" className="min-h-12 w-full border border-[#7A263A]/30 bg-[#FFF6F5] px-4 text-sm outline-none placeholder:text-[#6A4C59]/45 focus:border-[#7A263A]" /></label>
              <label className="sm:col-span-2"><span className="mb-1.5 block text-[0.62rem] tracking-[0.14em] text-[#7A263A]">QUELLE COULEUR / PERSONNALITÉ TE REPRÉSENTE LE PLUS ?</span><select value={colorPersona} onChange={(event) => setColorPersona(event.target.value as ColorPersona)} className="min-h-12 w-full border border-[#7A263A]/30 bg-[#FFF6F5] px-4 text-sm outline-none focus:border-[#7A263A]">{colorPersonas.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
              <label><span className="mb-1.5 block text-[0.62rem] tracking-[0.14em] text-[#7A263A]">TAILLE HABITUELLE</span><select value={size} onChange={(event) => setSize(event.target.value as Size)} className="min-h-12 w-full border border-[#7A263A]/30 bg-[#FFF6F5] px-4 text-sm outline-none focus:border-[#7A263A]">{sizes.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
              <div className="hidden sm:block" aria-hidden="true" />
              <button type="submit" disabled={joinWaitlist.isPending} className="sm:col-span-2 min-h-12 bg-[#7A263A] px-6 text-sm text-[#FFF6F5] transition-colors hover:bg-[#972A46] disabled:opacity-70"><span className={joinWaitlist.isPending ? "opacity-60" : ""}>Rejoindre la liste</span></button>
            </form>
          </div>
          <p className="mt-3 min-h-5 text-sm text-[#6A4C59]/75" role="status" aria-live="polite">{feedback}</p>
          <p className="mx-auto mt-2 max-w-xl text-[0.68rem] leading-5 text-[#6A4C59]/65">Vos informations servent uniquement à planifier notre première collection et à vous tenir informée. Elles ne seront jamais partagées ni vendues.</p>
          <p className="mt-6 text-[0.56rem] tracking-[0.19em] text-[#7A263A]/75">À OUVRIR AVEC PATIENCE</p>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
