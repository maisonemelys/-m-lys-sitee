import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

const images = [
  { src: "/manus-storage/emelys-fabric-rolls_af410ca7.jpg", alt: "Rouleaux de tissus rose et ivoire", title: "La palette", text: "Rose tendre, ivoire et transparence : des matières qui gardent la lumière sans jamais la durcir." },
  { src: "/manus-storage/emelys-satin-atelier_9740d51d.jpg", alt: "Satin rose en cours de confection à la machine", title: "Le geste", text: "Le satin et la confection racontent le temps, la précision et l’attention portée aux détails." },
  { src: "/manus-storage/emelys-ribbons_b0f2a044.jpg", alt: "Rubans rose et ivoire", title: "La confidence", text: "Rubans, dentelle et petits liens : les détails d’une invitation intime, jamais d’un déguisement." },
];

export default function Inspiration() {
  return (
    <main className="min-h-screen bg-[#FAF7EA] text-[#6A4C59]">
      <SiteHeader />
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="text-[0.62rem] tracking-[0.2em] text-[#7A263A]">INSPIRATION</p>
        <h1 className="mt-6 max-w-4xl font-display text-[clamp(4rem,9vw,8.5rem)] leading-[0.8] tracking-[-0.065em]">La matière<br />avant le bruit.</h1>
        <p className="mt-8 max-w-xl font-display text-2xl leading-tight text-[#6A4C59]/82">Une étude de textures, de gestes et de couleurs avant une première collection.</p>
      </section>
      <section className="border-t border-[#7A263A]/15">
        {images.map((image, index) => (
          <article key={image.title} className={`mx-auto grid max-w-6xl gap-7 px-5 py-10 sm:px-8 sm:py-16 md:grid-cols-2 md:items-center ${index < images.length - 1 ? "border-b border-[#7A263A]/15" : ""}`}>
            <figure className={index % 2 === 1 ? "md:order-2" : ""}>
              <img src={image.src} alt={image.alt} className="aspect-[4/3] w-full object-cover" />
            </figure>
            <div className={index % 2 === 1 ? "md:order-1" : ""}>
              <p className="text-[0.62rem] tracking-[0.18em] text-[#7A263A]">0{index + 1}</p>
              <h2 className="mt-3 font-display text-5xl leading-none">{image.title}</h2>
              <p className="mt-5 max-w-md text-sm leading-6 text-[#6A4C59]/74">{image.text}</p>
            </div>
          </article>
        ))}
      </section>
      <SiteFooter />
    </main>
  );
}
