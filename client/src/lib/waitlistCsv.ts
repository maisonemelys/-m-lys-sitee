export type WaitlistCsvRow = {
  firstName: string | null;
  email: string;
  size: string | null;
  colorPersona: string | null;
  createdAt: Date;
};

function csvCell(value: string) {
  return `"${value.replace(/"/g, '""')}"`;
}

export function formatWaitlistCsv(rows: WaitlistCsvRow[]) {
  const header = "prenom,email,taille,personnalite_couleur,inscrit_le";
  const lines = rows.map(({ firstName, email, size, colorPersona, createdAt }) => [
    csvCell(firstName ?? ""),
    csvCell(email),
    csvCell(size ?? ""),
    csvCell(colorPersona ?? ""),
    csvCell(new Date(createdAt).toISOString()),
  ].join(","));

  return [header, ...lines].join("\n");
}
