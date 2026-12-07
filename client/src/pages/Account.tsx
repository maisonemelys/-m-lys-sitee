import { useAuth } from "@/_core/hooks/useAuth";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { startLogin } from "@/const";
import { ArrowUpRight, LogOut } from "lucide-react";

export default function Account() {
  const { user, loading, isAuthenticated, logout } = useAuth();

  return (
    <main className="min-h-screen bg-[#F7DAE7] text-[#A55166]">
      <SiteHeader />
      <section className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-5xl items-center px-5 py-16 sm:px-8">
        {loading ? (
          <p className="font-display text-3xl">Ouverture de votre espace…</p>
        ) : !isAuthenticated ? (
          <div className="max-w-2xl">
            <p className="text-[0.62rem] tracking-[0.2em] text-[#A55166]">ESPACE ÉMÉLYS</p>
            <h1 className="mt-6 font-display text-[clamp(4rem,9vw,8.5rem)] leading-[0.8] tracking-[-0.065em]">Votre place<br /><em className="font-normal">dans la maison.</em></h1>
            <p className="mt-8 max-w-xl font-display text-2xl leading-tight text-[#A55166]/82">Créez votre compte ou connectez-vous pour retrouver les confidences de la maison à mesure du lancement.</p>
            <button onClick={startLogin} className="mt-10 inline-flex items-center gap-3 bg-[#A55166] px-6 py-4 text-[0.67rem] tracking-[0.12em] text-[#F7DAE7]">CRÉER MON COMPTE / ME CONNECTER <ArrowUpRight className="h-4 w-4" /></button>
            <p className="mt-5 max-w-md text-xs leading-5 text-[#A55166]/65">L’accès utilise une connexion sécurisée. Aucun mot de passe n’est stocké par ÉMÉLYS.</p>
          </div>
        ) : (
          <div className="max-w-2xl">
            <p className="text-[0.62rem] tracking-[0.2em] text-[#A55166]">ESPACE ÉMÉLYS</p>
            <h1 className="mt-6 font-display text-[clamp(4rem,9vw,8.5rem)] leading-[0.8] tracking-[-0.065em]">Bonjour{user?.name ? `, ${user.name}` : ""}.</h1>
            <p className="mt-8 max-w-xl font-display text-2xl leading-tight">Votre espace est prêt. Les prochaines confidences de la maison vous attendront ici.</p>
            <div className="mt-10 border-y border-[#A55166]/18 py-6 text-sm leading-7 text-[#A55166]/75">
              <p><span className="text-[#A55166]">E-mail</span> — {user?.email ?? "non communiqué"}</p>
              <p><span className="text-[#A55166]">Statut</span> — membre de la maison</p>
            </div>
            <button onClick={() => void logout()} className="mt-8 inline-flex items-center gap-2 border-b border-[#A55166] pb-1 text-[0.65rem] tracking-[0.12em] text-[#A55166]"><LogOut className="h-4 w-4" /> SE DÉCONNECTER</button>
          </div>
        )}
      </section>
      <SiteFooter />
    </main>
  );
}
