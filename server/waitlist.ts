export function createWaitlistCsv(rows: Array<{ firstName: string | null; email: string; size: string | null; colorPersona: string | null; createdAt: Date }>) {
  const header = "prenom,email,taille,personnalite_couleur,inscrit_le";
  const lines = rows.map(({ firstName, email, size, colorPersona, createdAt }) => {
    const escapedFirstName = `"${(firstName ?? "").replace(/"/g, '""')}"`;
    const escapedEmail = `"${email.replace(/"/g, '""')}"`;
    const escapedSize = `"${(size ?? "").replace(/"/g, '""')}"`;
    const escapedPersona = `"${(colorPersona ?? "").replace(/"/g, '""')}"`;
    const date = `"${createdAt.toISOString()}"`;
    return `${escapedFirstName},${escapedEmail},${escapedSize},${escapedPersona},${date}`;
  });

  return [header, ...lines].join("\n");
}
