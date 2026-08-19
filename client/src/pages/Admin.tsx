import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import { trpc } from "@/lib/trpc";
import { Download, LogOut, Mail, Sparkles } from "lucide-react";

function downloadCsv(rows: Array<{ firstName: string | null; email: string; size: string | null; colorPersona: string | null; createdAt: Date }>) {
  const header = "prenom,email,taille,personnalite_couleur,inscrit_le";
  const content = [
    header,
    ...rows.map(({ firstName, email, size, colorPersona, createdAt }) => `"${(firstName ?? "").replace(/"/g, '""')}","${email.replace(/"/g, '""')}","${(size ?? "").replace(/"/g, '""')}","${(colorPersona ?? "").replace(/"/g, '""')}","${new Date(createdAt).toISOString()}"`),
  ].join("\n");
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
    return <main className="grid min-h-screen place-items-center bg-[#FAF7EA] font-display text-2xl text-[#6A4C59]">Ouverture de votre espace…</main>;
  }

  if (!isAuthenticated) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#FAF7EA] px-6 text-center text-[#6A4C59]">
        <section className="max-w-sm border-y border-[#6A4C59]/25 py-10">
          <Sparkles className="mx-auto h-5 w-5 text-[#6A4C59]" strokeWidth={1.3} />
          <h1 className="mt-4 font-display text-4xl">Espace ÉMÉLYS</h1>
          <p className="mt-3 text-sm leading-6 text-[#6A4C59]/75">Cet espace est réservé à la propriétaire de la maison.</p>
          <button onClick={startLogin} className="mt-7 border border-[#6A4C59] bg-[#6A4C59] px-5 py-3 text-sm text-[#FAF7EA] transition-colors hover:bg-[#FFD7DB] hover:text-[#6A4C59]">Se connecter</button>
        </section>
      </main>
    );
  }

  if (user?.role !== "admin") {
    return (
      <main className="grid min-h-screen place-items-center bg-[#FAF7EA] px-6 text-center text-[#6A4C59]">
        <section className="max-w-sm border-y border-[#6A4C59]/25 py-10">
          <h1 className="font-display text-4xl">Accès privé</h1>
          <p className="mt-3 text-sm leading-6 text-[#6A4C59]/75">Votre compte ne possède pas les droits requis pour consulter la liste d’attente.</p>
          <button onClick={() => void logout()} className="mt-7 border border-[#6A4C59] px-5 py-3 text-sm transition-colors hover:border-[#FFD7DB] hover:text-[#6A4C59]">Se déconnecter</button>
        </section>
      </main>
    );
  }

  const rows = signupsQuery.data ?? [];
  const demandSummary = demandSummaryQuery.data;

  return (
    <main className="min-h-screen bg-[#FAF7EA] px-5 py-8 text-[#6A4C59] sm:px-10 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="flex flex-wrap items-start justify-between gap-5 border-b border-[#6A4C59]/20 pb-7">
          <div>
            <p className="text-xs tracking-[0.2em] text-[#6A4C59]/70">MAISON ÉMÉLYS</p>
            <h1 className="mt-1 font-display text-4xl sm:text-5xl">Liste d’attente</h1>
            <p className="mt-2 text-sm text-[#6A4C59]/70">Les personnes qui souhaitent être informées du lancement 2027.</p>
            <p className="mt-2 max-w-xl text-xs leading-5 text-[#6A4C59]/60">Consultez les adresses ci-dessous. Le bouton « Exporter » télécharge un fichier CSV que vous pouvez ouvrir dans Google Sheets ou Excel.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => downloadCsv(rows)} disabled={!rows.length} className="inline-flex items-center gap-2 border border-[#6A4C59] bg-[#6A4C59] px-4 py-3 text-sm text-[#FAF7EA] transition-colors hover:bg-[#FFD7DB] hover:text-[#6A4C59] disabled:cursor-not-allowed disabled:opacity-50">
              <Download className="h-4 w-4" /> Exporter
            </button>
            <button onClick={() => void logout()} className="inline-flex items-center gap-2 border border-[#6A4C59]/40 px-4 py-3 text-sm transition-colors hover:border-[#FFD7DB] hover:text-[#6A4C59]">
              <LogOut className="h-4 w-4" /> Quitter
            </button>
          </div>
        </header>

        <section className="mt-8">
          <div className="mb-8 grid gap-5 border-y border-[#6A4C59]/18 py-6 md:grid-cols-2">
            <div>
              <p className="text-[0.62rem] tracking-[0.16em] text-[#7A263A]">DEMANDE PAR TAILLE</p>
              {demandSummaryQuery.isLoading ? <p className="mt-3 text-sm text-[#6A4C59]/65">Calcul de la demande…</p> : demandSummary?.bySize.length ? <div className="mt-3 flex flex-wrap gap-2">{demandSummary.bySize.map((entry) => <span key={entry.label ?? "unknown"} className="border border-[#7A263A]/18 bg-[#FCE3E7] px-3 py-2 text-sm"><strong className="font-display text-lg text-[#7A263A]">{entry.count}</strong> {entry.label ?? "Non renseignée"}</span>)}</div> : <p className="mt-3 text-sm text-[#6A4C59]/65">Les premiers repères apparaîtront ici.</p>}
            </div>
            <div>
              <p className="text-[0.62rem] tracking-[0.16em] text-[#7A263A]">DEMANDE PAR PERSONNALITÉ / COULEUR</p>
              {demandSummaryQuery.isLoading ? <p className="mt-3 text-sm text-[#6A4C59]/65">Calcul de la demande…</p> : demandSummary?.byColorPersona.length ? <div className="mt-3 flex flex-wrap gap-2">{demandSummary.byColorPersona.map((entry) => <span key={entry.label ?? "unknown"} className="border border-[#7A263A]/18 bg-[#E8DDF0]/60 px-3 py-2 text-sm"><strong className="font-display text-lg text-[#7A263A]">{entry.count}</strong> {entry.label ?? "Non renseignée"}</span>)}</div> : <p className="mt-3 text-sm text-[#6A4C59]/65">Les premiers repères apparaîtront ici.</p>}
            </div>
          </div>
          <div className="mb-4 flex items-center justify-between">
            <p className="font-display text-2xl">{rows.length} inscription{rows.length > 1 ? "s" : ""}</p>
            <Mail className="h-5 w-5 text-[#7A263A]" strokeWidth={1.4} />
          </div>
          {signupsQuery.isLoading ? (
            <p className="border-t border-[#6A4C59]/20 py-7 text-sm text-[#6A4C59]/70">Chargement des inscriptions…</p>
          ) : signupsQuery.error ? (
            <p className="border-t border-[#6A4C59]/20 py-7 text-sm text-[#6A4C59]">Impossible de charger la liste. Réessayez dans un instant.</p>
          ) : rows.length === 0 ? (
            <p className="border-t border-[#6A4C59]/20 py-7 text-sm text-[#6A4C59]/70">Aucune inscription pour le moment.</p>
          ) : (
            <div className="overflow-x-auto border-y border-[#6A4C59]/20">
              <table className="w-full min-w-[860px] text-left text-sm">
                <thead className="border-b border-[#6A4C59]/20 text-xs tracking-[0.14em] text-[#6A4C59]/70">
                  <tr><th className="px-4 py-4 font-medium">PRÉNOM</th><th className="px-4 py-4 font-medium">E-MAIL</th><th className="px-4 py-4 font-medium">TAILLE</th><th className="px-4 py-4 font-medium">PERSONNALITÉ / COULEUR</th><th className="px-4 py-4 font-medium">INSCRIPTION</th></tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.id} className="border-b border-[#6A4C59]/15 last:border-0">
                      <td className="px-4 py-4 font-medium">{row.firstName ?? "—"}</td>
                      <td className="px-4 py-4 font-medium">{row.email}</td>
                      <td className="px-4 py-4 text-[#6A4C59]/70">{row.size ?? "—"}</td>
                      <td className="px-4 py-4 text-[#6A4C59]/70">{row.colorPersona ?? "—"}</td>
                      <td className="px-4 py-4 text-[#6A4C59]/70">{new Date(row.createdAt).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" })}</td>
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
