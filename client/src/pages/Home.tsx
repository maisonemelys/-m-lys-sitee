import { trpc } from "@/lib/trpc";
import { ArrowDownRight, ArrowUpRight, Instagram, Mail, Music2, Sparkles } from "lucide-react";
import { FormEvent, useState } from "react";

const instagramUrl = "https://www.instagram.com/maison.emelys";
const tiktokUrl = "https://www.tiktok.com/@maison.emelys";

const rituals = [
  {
    number: "I",
    title: "Le réveil",
    detail: "Des pièces douces, pour ouvrir les volets lentement et garder la beauté du matin près de soi.",
  },
  {
    number: "II",
    title: "Après le bain",
    detail: "Le moment où le confort devient un geste de soin : une peau chaude, un peignoir, une lumière rose.",
  },
  {
    number: "III",
    title: "Le soir",
    detail: "Une silhouette qui accompagne les pages lues trop tard, les fleurs sur la table de nuit et le temps retrouvé.",
  },
];

export default function Home() {
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");
  const joinWaitlist = trpc.waitlist.join.useMutation({
    onSuccess: (result) => {
      setFeedback(
        result.status === "existing"
          ? "Cette adresse est déjà inscrite. À très bientôt."
          : "Votre place est réservée. Bienvenue dans la maison ÉMÉLYS."
      );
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
    <main className="overflow-hidden bg-[#f7f0e6] text-[#3d2420] selection:bg-[#e7b9be] selection:text-[#3d2420]">
      <div className="fixed inset-0 -z-10 opacity-70 [background-image:radial-gradient(rgba(61,36,32,0.06)_0.55px,transparent_0.6px)] [background-size:8px_8px]" />

      <header className="sticky top-0 z-20 border-b border-[#a9803f]/20 bg-[#f7f0e6]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#maison" className="group flex items-center gap-2.5" aria-label="ÉMÉLYS — Retour au début">
            <span className="relative block h-9 w-9 overflow-hidden rounded-full border border-[#a9803f]/35 bg-[#f7f0e6]">
              <img src="/manus-storage/emelys-brand-logo_477abab0.jpg" alt="" className="absolute left-0 top-0 h-auto w-full max-w-none scale-[1.6] object-cover object-top" />
            </span>
            <span className="font-display text-xl font-semibold tracking-[0.08em]">ÉMÉLYS</span>
          </a>
          <nav className="hidden items-center gap-7 text-xs tracking-[0.14em] text-[#3d2420]/75 md:flex" aria-label="Navigation principale">
            <a href="#maison" className="transition-colors hover:text-[#a9803f]">LA MAISON</a>
            <a href="#rituels" className="transition-colors hover:text-[#a9803f]">RITUELS</a>
            <a href="#lancement" className="transition-colors hover:text-[#a9803f]">LANCEMENT 2027</a>
          </nav>
          <a href="#waitlist" className="inline-flex items-center gap-1.5 border-b border-[#a9803f] pb-1 text-xs tracking-[0.08em] transition-colors hover:text-[#a9803f]">
            RÉSERVER <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={1.4} />
          </a>
        </div>
      </header>

      <section id="maison" className="relative border-b border-[#a9803f]/20">
        <div className="pointer-events-none absolute left-[-8%] top-[22%] h-72 w-72 rounded-full border border-[#a9803f]/15 md:h-[31rem] md:w-[31rem]" />
        <div className="pointer-events-none absolute right-[-10%] top-[5%] h-80 w-80 rounded-full border border-[#a9803f]/15 md:h-[36rem] md:w-[36rem]" />
        <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-[1440px] items-center gap-10 px-5 py-10 sm:px-8 md:grid-cols-[1.1fr_0.9fr] md:gap-12 md:px-12 lg:py-16">
          <div className="order-2 max-w-2xl md:order-1">
            <div className="mb-7 flex items-center gap-3 text-[0.68rem] tracking-[0.22em] text-[#a9803f]">
              <span className="h-px w-8 bg-[#a9803f]/65" />
              MAISON DE LOUNGEWEAR
            </div>
            <h1 className="font-display text-[clamp(4rem,9vw,8.7rem)] font-medium leading-[0.79] tracking-[-0.065em]">
              Le cliché<br />nous va<br /><em className="font-normal">si bien.</em>
            </h1>
            <p className="mt-8 max-w-lg font-display text-[1.35rem] leading-[1.3] text-[#3d2420]/82 sm:text-[1.65rem]">
              ÉMÉLYS célèbre une féminité douce, romantique et assumée — pensée pour être portée, vécue et choisie pour soi.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a href="#waitlist" className="inline-flex items-center gap-3 bg-[#3d2420] px-5 py-3.5 text-xs tracking-[0.1em] text-[#f7f0e6] transition-colors hover:bg-[#a9803f]">
                REJOINDRE LA MAISON <ArrowDownRight className="h-4 w-4" strokeWidth={1.4} />
              </a>
              <a href="#rituels" className="inline-flex items-center gap-2 border-b border-[#a9803f]/75 pb-1 text-xs tracking-[0.1em] transition-colors hover:text-[#a9803f]">
                DÉCOUVRIR L’UNIVERS <ArrowDownRight className="h-4 w-4" strokeWidth={1.4} />
              </a>
            </div>
          </div>

          <div className="order-1 justify-self-center md:order-2 md:justify-self-end">
            <div className="relative aspect-[4/5] w-[min(82vw,440px)] overflow-hidden border border-[#a9803f]/30 bg-[#f1dfdc] shadow-[0_24px_60px_rgba(61,36,32,0.10)]">
              <img
                src="/manus-storage/emelys-brand-logo_477abab0.jpg"
                alt="Logo ÉMÉLYS, monogramme et signature de la maison"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
              <span className="absolute bottom-4 left-4 border border-[#a9803f]/35 bg-[#f7f0e6]/85 px-3 py-2 text-[0.62rem] tracking-[0.18em] text-[#3d2420] backdrop-blur-sm">ÉMÉLYS — 2027</span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#a9803f]/20 px-5 py-20 sm:px-8 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-[1280px] gap-12 md:grid-cols-[0.72fr_1.28fr] md:gap-20">
          <div>
            <p className="text-[0.68rem] tracking-[0.22em] text-[#a9803f]">LA MAISON</p>
            <div className="mt-5 flex items-center gap-3" aria-hidden="true"><span className="h-px w-9 bg-[#a9803f]/60" /><span className="h-1.5 w-1.5 rotate-45 border border-[#a9803f]" /></div>
          </div>
          <div>
            <p className="font-display text-[clamp(2.55rem,5vw,5rem)] leading-[0.92] tracking-[-0.045em]">
              La beauté intime d’une femme n’a rien à prouver.
            </p>
            <div className="mt-9 grid gap-7 border-t border-[#a9803f]/30 pt-7 sm:grid-cols-3">
              <p className="text-sm leading-6 text-[#3d2420]/75"><span className="mb-2 block font-display text-2xl text-[#3d2420]">Un geste</span>De la matière sur la peau à la dernière lumière du soir, chaque détail est une attention.</p>
              <p className="text-sm leading-6 text-[#3d2420]/75"><span className="mb-2 block font-display text-2xl text-[#3d2420]">Une allure</span>Le glamour français, le ballet, le boudoir et les années 80–2000, avec douceur et retenue.</p>
              <p className="text-sm leading-6 text-[#3d2420]/75"><span className="mb-2 block font-display text-2xl text-[#3d2420]">Un choix</span>S’habiller pour se plaire. Rester tendre sans se rendre plus petite.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="rituels" className="px-5 py-20 sm:px-8 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1280px]">
          <div className="max-w-2xl">
            <p className="text-[0.68rem] tracking-[0.22em] text-[#a9803f]">LES RITUELS ÉMÉLYS</p>
            <h2 className="mt-5 font-display text-[clamp(3rem,6vw,6rem)] leading-[0.82] tracking-[-0.055em]">Porter le temps autrement.</h2>
          </div>
          <div className="mt-14 divide-y divide-[#a9803f]/30 border-y border-[#a9803f]/30">
            {rituals.map((ritual) => (
              <article key={ritual.number} className="grid gap-4 py-7 sm:grid-cols-[70px_1fr_1.25fr] sm:gap-8 sm:py-9">
                <p className="font-display text-2xl text-[#a9803f]">{ritual.number}</p>
                <h3 className="font-display text-4xl leading-none sm:text-5xl">{ritual.title}</h3>
                <p className="max-w-md text-sm leading-6 text-[#3d2420]/74">{ritual.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="lancement" className="bg-[#3d2420] px-5 py-20 text-[#f7f0e6] sm:px-8 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-[1280px] gap-12 md:grid-cols-[1.06fr_0.94fr] md:items-end">
          <div>
            <p className="text-[0.68rem] tracking-[0.22em] text-[#e7b9be]">LANCEMENT 2027</p>
            <h2 className="mt-5 max-w-3xl font-display text-[clamp(3.6rem,7vw,7.5rem)] leading-[0.78] tracking-[-0.06em]">La première collection se prépare en silence.</h2>
          </div>
          <div className="border-l border-[#a9803f]/60 pl-6 md:pl-8">
            <p className="font-display text-2xl leading-tight text-[#f7f0e6]">Des pièces élégantes, enveloppantes et pensées pour soi.</p>
            <p className="mt-5 text-sm leading-6 text-[#f7f0e6]/70">Une étude du confort, de la fluidité et des détails qui transforment les heures ordinaires en rituels. Les premières confidences seront réservées à la liste de la maison.</p>
            <a href="#waitlist" className="mt-8 inline-flex items-center gap-3 border-b border-[#a9803f] pb-1 text-xs tracking-[0.12em] text-[#f7f0e6] transition-colors hover:text-[#e7b9be]">ÊTRE INFORMÉE EN PREMIER <ArrowDownRight className="h-4 w-4" strokeWidth={1.4} /></a>
          </div>
        </div>
      </section>

      <section className="border-b border-[#a9803f]/20 px-5 py-20 sm:px-8 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1280px]">
          <p className="text-[0.68rem] tracking-[0.22em] text-[#a9803f]">CARNET DE LA MAISON</p>
          <div className="mt-8 grid gap-0 border-y border-[#a9803f]/30 md:grid-cols-3">
            <article className="border-b border-[#a9803f]/30 py-7 md:border-b-0 md:border-r md:px-7 md:first:pl-0">
              <p className="text-[0.68rem] tracking-[0.18em] text-[#a9803f]">NOTE 01</p>
              <h3 className="mt-4 font-display text-4xl leading-[0.92]">Une maison, pas un simple vestiaire.</h3>
              <p className="mt-4 text-sm leading-6 text-[#3d2420]/72">ÉMÉLYS se construit avec lenteur, afin que chaque détail ait une raison d’être.</p>
            </article>
            <article className="border-b border-[#a9803f]/30 py-7 md:border-b-0 md:border-r md:px-7">
              <p className="text-[0.68rem] tracking-[0.18em] text-[#a9803f]">NOTE 02</p>
              <h3 className="mt-4 font-display text-4xl leading-[0.92]">Le confort peut être très habillé.</h3>
              <p className="mt-4 text-sm leading-6 text-[#3d2420]/72">La douceur est envisagée comme une allure : vivante, précise et complètement assumée.</p>
            </article>
            <article className="py-7 md:py-7 md:pl-7">
              <p className="text-[0.68rem] tracking-[0.18em] text-[#a9803f]">NOTE 03</p>
              <h3 className="mt-4 font-display text-4xl leading-[0.92]">Le lancement sera une première confidence.</h3>
              <p className="mt-4 text-sm leading-6 text-[#3d2420]/72">La liste de la maison recevra les nouvelles, les détails et les premières invitations.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="waitlist" className="relative px-5 py-20 sm:px-8 md:px-12 md:py-28">
        <div className="pointer-events-none absolute left-[8%] top-10 h-24 w-24 rounded-full border border-[#a9803f]/20 md:h-36 md:w-36" />
        <div className="pointer-events-none absolute bottom-5 right-[8%] h-36 w-36 rounded-full border border-[#a9803f]/20 md:h-52 md:w-52" />
        <div className="relative mx-auto max-w-2xl text-center">
          <Sparkles className="mx-auto h-4 w-4 text-[#a9803f]" strokeWidth={1.25} />
          <p className="mt-5 text-[0.68rem] tracking-[0.22em] text-[#a9803f]">LA LISTE DE LA MAISON</p>
          <h2 className="mt-5 font-display text-[clamp(3rem,7vw,6.2rem)] leading-[0.84] tracking-[-0.055em]">Réserve ta place.</h2>
          <p className="mx-auto mt-5 max-w-md font-display text-2xl leading-tight text-[#3d2420]/82">Sois la première informée du lancement.</p>
          <form onSubmit={handleSubmit} className="mx-auto mt-9 flex max-w-xl flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="waitlist-email">Adresse e-mail</label>
            <input
              id="waitlist-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="votre@email.com"
              required
              autoComplete="email"
              className="min-h-12 flex-1 border border-[#3d2420]/35 bg-[#fdf9f3]/80 px-4 text-center text-sm text-[#3d2420] outline-none placeholder:text-[#3d2420]/45 focus:border-[#a9803f] sm:text-left"
            />
            <button type="submit" disabled={joinWaitlist.isPending} className="min-h-12 bg-[#3d2420] px-6 text-sm tracking-[0.03em] text-[#f7f0e6] transition-colors hover:bg-[#a9803f] disabled:cursor-wait disabled:opacity-70">
              <span className={joinWaitlist.isPending ? "opacity-60" : ""}>Je réserve ma place</span>
            </button>
          </form>
          <p className="mt-3 min-h-5 text-sm text-[#3d2420]/70" role="status" aria-live="polite">{feedback}</p>
        </div>
      </section>

      <footer className="border-t border-[#a9803f]/20 px-5 py-10 sm:px-8 md:px-12">
        <div className="mx-auto grid max-w-[1280px] gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <p className="font-display text-3xl tracking-[0.04em]">ÉMÉLYS</p>
            <p className="mt-2 max-w-sm font-display text-xl leading-tight text-[#3d2420]/80">Une maison se construit, loin du bruit, avec patience. Lancement 2027.</p>
          </div>
          <div className="sm:text-right">
            <p className="font-display text-xl italic">En attendant, suis le voyage sur Instagram</p>
            <a href={instagramUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 border-b border-[#a9803f] pb-1 text-xs tracking-[0.08em] transition-colors hover:text-[#a9803f]">@maison.emelys <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.4} /></a>
            <nav className="mt-5 flex gap-5 sm:justify-end" aria-label="Réseaux sociaux ÉMÉLYS">
              <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram ÉMÉLYS" className="transition-colors hover:text-[#a9803f]"><Instagram className="h-5 w-5" strokeWidth={1.3} /></a>
              <a href={tiktokUrl} target="_blank" rel="noreferrer" aria-label="TikTok ÉMÉLYS" className="transition-colors hover:text-[#a9803f]"><Music2 className="h-5 w-5" strokeWidth={1.3} /></a>
            </nav>
          </div>
        </div>
      </footer>
    </main>
  );
}
