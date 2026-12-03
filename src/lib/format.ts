/** „2026-12-03“ → „3. Dez.“ */
export const shortDate = (k: string) => {
  const [y, m, d] = k.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("de-DE", { day: "numeric", month: "short" });
};
