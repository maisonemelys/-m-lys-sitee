import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import { trpc } from "@/lib/trpc";
import { Download, LogOut, Mail, Sparkles } from "lucide-react";

function downloadCsv(rows: Array<{ email: string; createdAt: Date }>) {
  const header = "email,inscrit_le";
  const content = [
    header,
    ...rows.map(({ email, createdAt }) => `"${email.replace(/"/g, '""')}","${new Date(createdAt).toISOString()}"`),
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

  if (loading) {
    return <main className="grid min-h-screen place-items-center bg-[#f7f0e6] font-display text-2xl text-[#3d2420]">Ouverture de votre espace…</main>;
  }

  if (!isAuthenticated) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#f7f0e6] px-6 text-center text-[#3d2420]">
        <section className="max-w-sm border-y border-[#a9803f]/40 py-10">
          <Sparkles className="mx-auto h-5 w-5 text-[#a9803f]" strokeWidth={1.3} />
          <h1 className="mt-4 font-display text-4xl">Espace ÉMÉLYS</h1>
          <p className="mt-3 text-sm leading-6 text-[#3d2420]/75">Cet espace est réservé à la propriétaire de la maison.</p>
          <button onClick={startLogin} className="mt-7 border border-[#3d2420] bg-[#3d2420] px-5 py-3 text-sm text-[#f7f0e6] transition-colors hover:bg-[#a9803f]">Se connecter</button>
        </section>
      </main>
    );
  }

  if (user?.role !== "admin") {
    return (
      <main className="grid min-h-screen place-items-center bg-[#f7f0e6] px-6 text-center text-[#3d2420]">
        <section className="max-w-sm border-y border-[#a9803f]/40 py-10">
          <h1 className="font-display text-4xl">Accès privé</h1>
          <p className="mt-3 text-sm leading-6 text-[#3d2420]/75">Votre compte ne possède pas les droits requis pour consulter la liste d’attente.</p>
          <button onClick={() => void logout()} className="mt-7 border border-[#3d2420] px-5 py-3 text-sm transition-colors hover:border-[#a9803f] hover:text-[#a9803f]">Se déconnecter</button>
        </section>
      </main>
    );
  }

  const rows = signupsQuery.data ?? [];

  return (
    <main className="min-h-screen bg-[#f7f0e6] px-5 py-8 text-[#3d2420] sm:px-10 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="flex flex-wrap items-start justify-between gap-5 border-b border-[#a9803f]/40 pb-7">
          <div>
            <p className="text-xs tracking-[0.2em] text-[#a9803f]">MAISON ÉMÉLYS</p>
            <h1 className="mt-1 font-display text-4xl sm:text-5xl">Liste d’attente</h1>
            <p className="mt-2 text-sm text-[#3d2420]/70">Les personnes qui souhaitent être informées du lancement 2027.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => downloadCsv(rows)} disabled={!rows.length} className="inline-flex items-center gap-2 border border-[#3d2420] bg-[#3d2420] px-4 py-3 text-sm text-[#f7f0e6] transition-colors hover:bg-[#a9803f] disabled:cursor-not-allowed disabled:opacity-50">
              <Download className="h-4 w-4" /> Exporter
            </button>
            <button onClick={() => void logout()} className="inline-flex items-center gap-2 border border-[#3d2420]/40 px-4 py-3 text-sm transition-colors hover:border-[#a9803f] hover:text-[#a9803f]">
              <LogOut className="h-4 w-4" /> Quitter
            </button>
          </div>
        </header>

        <section className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-display text-2xl">{rows.length} inscription{rows.length > 1 ? "s" : ""}</p>
            <Mail className="h-5 w-5 text-[#a9803f]" strokeWidth={1.4} />
          </div>
          {signupsQuery.isLoading ? (
            <p className="border-t border-[#a9803f]/30 py-7 text-sm text-[#3d2420]/70">Chargement des inscriptions…</p>
          ) : signupsQuery.error ? (
            <p className="border-t border-[#a9803f]/30 py-7 text-sm text-[#8b3e3e]">Impossible de charger la liste. Réessayez dans un instant.</p>
          ) : rows.length === 0 ? (
            <p className="border-t border-[#a9803f]/30 py-7 text-sm text-[#3d2420]/70">Aucune inscription pour le moment.</p>
          ) : (
            <div className="overflow-x-auto border-y border-[#a9803f]/30">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="border-b border-[#a9803f]/20 text-xs tracking-[0.14em] text-[#a9803f]">
                  <tr><th className="px-4 py-4 font-medium">E-MAIL</th><th className="px-4 py-4 font-medium">INSCRIPTION</th></tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.id} className="border-b border-[#a9803f]/15 last:border-0">
                      <td className="px-4 py-4 font-medium">{row.email}</td>
                      <td className="px-4 py-4 text-[#3d2420]/70">{new Date(row.createdAt).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" })}</td>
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
