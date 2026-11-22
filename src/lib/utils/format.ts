/**
 * Format SB achievement points into human readable notation (k for thousand, M for million).
 * e.g. 2450 -> "2.5k SB", 1820 -> "1.8k SB", 1000 -> "1k SB", 950 -> "950 SB", 1500000 -> "1.5M SB"
 */
export function formatSB(points: number): string {
  if (points >= 1_000_000) {
    const val = (points / 1_000_000).toFixed(1).replace(/\.0$/, "");
    return `${val}M SB`;
  }
  if (points >= 1_000) {
    const val = (points / 1_000).toFixed(1).replace(/\.0$/, "");
    return `${val}k SB`;
  }
  return `${points} SB`;
}
