import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import { trpc } from "@/lib/trpc";
import { formatWaitlistCsv, type WaitlistCsvRow } from "@/lib/waitlistCsv";
import { Download, LogOut, Mail, Sparkles } from "lucide-react";

function downloadCsv(rows: WaitlistCsvRow[]) {
  const content = formatWaitlistCsv(rows);
  const blob = new Blob([content], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "emelys-liste-attente.csv";
  link.click();
  URL.revokeObjectURL(url);
}

export default function Admin() {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const signupsQuery = trpc.waitlist.list.useQuery(undefined, {
    enabled: Boolean(isAuthenticated && user?.role === "admin"),
    retry: false,
  });
  const demandSummaryQuery = trpc.waitlist.demandSummary.useQuery(undefined, {
    enabled: Boolean(isAuthenticated && user?.role === "admin"),
    retry: false,
  });

  if (loading) {
    return <main className="grid min-h-screen place-items-center bg-[#F7DAE7] font-display text-2xl text-[#A55166]">Ouverture de votre espace…</main>;
  }

  if (!isAuthenticated) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#F7DAE7] px-6 text-center text-[#A55166]">
        <section className="max-w-sm border-y border-[#A55166]/25 py-10">
          <Sparkles className="mx-auto h-5 w-5 text-[#A55166]" strokeWidth={1.3} />
          <h1 className="mt-4 font-display text-4xl">Espace ÉMÉLYS</h1>
          <p className="mt-3 text-sm leading-6 text-[#A55166]/75">Cet espace est réservé à la propriétaire de la maison.</p>
          <button onClick={startLogin} className="mt-7 border border-[#A55166] bg-[#A55166] px-5 py-3 text-sm text-[#F7DAE7] transition-colors hover:bg-[#D38C9D] hover:text-[#A55166]">Se connecter</button>
        </section>
      </main>
    );
  }

  if (user?.role !== "admin") {
    return (
      <main className="grid min-h-screen place-items-center bg-[#F7DAE7] px-6 text-center text-[#A55166]">
        <section className="max-w-sm border-y border-[#A55166]/25 py-10">
          <h1 className="font-display text-4xl">Accès privé</h1>
          <p className="mt-3 text-sm leading-6 text-[#A55166]/75">Votre compte ne possède pas les droits requis pour consulter la liste d’attente.</p>
          <button onClick={() => void logout()} className="mt-7 border border-[#A55166] px-5 py-3 text-sm transition-colors hover:border-[#D38C9D] hover:text-[#A55166]">Se déconnecter</button>
        </section>
      </main>
    );
  }

  const rows = signupsQuery.data ?? [];
  const demandSummary = demandSummaryQuery.data;

  return (
    <main className="min-h-screen bg-[#F7DAE7] px-5 py-8 text-[#A55166] sm:px-10 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="flex flex-wrap items-start justify-between gap-5 border-b border-[#A55166]/20 pb-7">
          <div>
            <p className="text-xs tracking-[0.2em] text-[#A55166]/70">MAISON ÉMÉLYS</p>
            <h1 className="mt-1 font-display text-4xl sm:text-5xl">Liste d’attente</h1>
            <p className="mt-2 text-sm text-[#A55166]/70">Les personnes qui souhaitent être informées du lancement 2027.</p>
            <p className="mt-2 max-w-xl text-xs leading-5 text-[#A55166]/60">Consultez les adresses ci-dessous. Le bouton « Exporter » télécharge un fichier CSV que vous pouvez ouvrir dans Google Sheets ou Excel.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => downloadCsv(rows)} disabled={!rows.length} className="inline-flex items-center gap-2 border border-[#A55166] bg-[#A55166] px-4 py-3 text-sm text-[#F7DAE7] transition-colors hover:bg-[#D38C9D] hover:text-[#A55166] disabled:cursor-not-allowed disabled:opacity-50">
              <Download className="h-4 w-4" /> Exporter
            </button>
            <button onClick={() => void logout()} className="inline-flex items-center gap-2 border border-[#A55166]/40 px-4 py-3 text-sm transition-colors hover:border-[#D38C9D] hover:text-[#A55166]">
              <LogOut className="h-4 w-4" /> Quitter
            </button>
          </div>
        </header>

        <section className="mt-8">
          <div className="mb-8 grid gap-5 border-y border-[#A55166]/18 py-6 md:grid-cols-2">
            <div>
              <p className="text-[0.62rem] tracking-[0.16em] text-[#A55166]">DEMANDE PAR TAILLE</p>
              {demandSummaryQuery.isLoading ? <p className="mt-3 text-sm text-[#A55166]/65">Calcul de la demande…</p> : demandSummary?.bySize.length ? <div className="mt-3 flex flex-wrap gap-2">{demandSummary.bySize.map((entry) => <span key={entry.label ?? "unknown"} className="border border-[#A55166]/18 bg-[#F7DAE7] px-3 py-2 text-sm"><strong className="font-display text-lg text-[#A55166]">{entry.count}</strong> {entry.label ?? "Non renseignée"}</span>)}</div> : <p className="mt-3 text-sm text-[#A55166]/65">Les premiers repères apparaîtront ici.</p>}
            </div>
            <div>
              <p className="text-[0.62rem] tracking-[0.16em] text-[#A55166]">DEMANDE PAR PERSONNALITÉ / COULEUR</p>
              {demandSummaryQuery.isLoading ? <p className="mt-3 text-sm text-[#A55166]/65">Calcul de la demande…</p> : demandSummary?.byColorPersona.length ? <div className="mt-3 flex flex-wrap gap-2">{demandSummary.byColorPersona.map((entry) => <span key={entry.label ?? "unknown"} className="border border-[#A55166]/18 bg-[#D38C9D]/60 px-3 py-2 text-sm"><strong className="font-display text-lg text-[#A55166]">{entry.count}</strong> {entry.label ?? "Non renseignée"}</span>)}</div> : <p className="mt-3 text-sm text-[#A55166]/65">Les premiers repères apparaîtront ici.</p>}
            </div>
          </div>
          <div className="mb-4 flex items-center justify-between">
            <p className="font-display text-2xl">{rows.length} inscription{rows.length > 1 ? "s" : ""}</p>
            <Mail className="h-5 w-5 text-[#A55166]" strokeWidth={1.4} />
          </div>
          {signupsQuery.isLoading ? (
            <p className="border-t border-[#A55166]/20 py-7 text-sm text-[#A55166]/70">Chargement des inscriptions…</p>
          ) : signupsQuery.error ? (
            <p className="border-t border-[#A55166]/20 py-7 text-sm text-[#A55166]">Impossible de charger la liste. Réessayez dans un instant.</p>
          ) : rows.length === 0 ? (
            <p className="border-t border-[#A55166]/20 py-7 text-sm text-[#A55166]/70">Aucune inscription pour le moment.</p>
          ) : (
            <div className="overflow-x-auto border-y border-[#A55166]/20">
              <table className="w-full min-w-[860px] text-left text-sm">
                <thead className="border-b border-[#A55166]/20 text-xs tracking-[0.14em] text-[#A55166]/70">
                  <tr><th className="px-4 py-4 font-medium">PRÉNOM</th><th className="px-4 py-4 font-medium">E-MAIL</th><th className="px-4 py-4 font-medium">TAILLE</th><th className="px-4 py-4 font-medium">PERSONNALITÉ / COULEUR</th><th className="px-4 py-4 font-medium">INSCRIPTION</th></tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.id} className="border-b border-[#A55166]/15 last:border-0">
                      <td className="px-4 py-4 font-medium">{row.firstName ?? "—"}</td>
                      <td className="px-4 py-4 font-medium">{row.email}</td>
                      <td className="px-4 py-4 text-[#A55166]/70">{row.size ?? "—"}</td>
                      <td className="px-4 py-4 text-[#A55166]/70">{row.colorPersona ?? "—"}</td>
                      <td className="px-4 py-4 text-[#A55166]/70">{new Date(row.createdAt).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" })}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
