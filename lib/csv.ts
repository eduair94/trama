/** A cell that starts like a formula would run as one in a spreadsheet. */
const cell = (value: string | number) => {
  const text = String(value).replace(/^[=+@-]/, "'$&");
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
};

/** A table as a file to download. The mark at the beginning tells a spreadsheet that it is UTF-8. */
export const csvFile = (name: string, head: readonly string[], rows: (string | number)[][]) =>
  new Response(`\uFEFF${[head, ...rows].map((row) => row.map(cell).join(',')).join('\n')}\n`, {
    headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="${name}"` },
  });
