export function createWaitlistCsv(rows: Array<{ email: string; createdAt: Date }>) {
  const header = "email,inscrit_le";
  const lines = rows.map(({ email, createdAt }) => {
    const escapedEmail = `"${email.replace(/"/g, '""')}"`;
    const date = `"${createdAt.toISOString()}"`;
    return `${escapedEmail},${date}`;
  });

  return [header, ...lines].join("\n");
}
