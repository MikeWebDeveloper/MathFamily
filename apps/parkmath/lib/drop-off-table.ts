// Dependency-free, so the client-side sortable table can import it without pulling in the data loaders.

/** The hub comparison table's columns, shared by the visible table and its Table JSON-LD so the two
 *  can't disagree. "Time included" is what the headline fee buys (the first band); "Max stay" is the
 *  airport's time limit; until Dec 2026 a single "Time limit" column showed the first band. */
export const DROP_OFF_TABLE_COLUMNS = ["Airport", "Fee", "£/min", "Time included", "Max stay", "Penalty", "Free alternative", "Verified"] as const;

/** A maximum stay for a table cell: "30 min", "2 hours", "24 hours", or "—" when none is recorded. */
export function formatMaxStay(minutes: number | null): string {
  if (minutes === null) return "—";
  if (minutes < 60 || minutes % 60 !== 0) return `${minutes} min`;
  const hours = minutes / 60;
  return `${hours} hour${hours === 1 ? "" : "s"}`;
}
