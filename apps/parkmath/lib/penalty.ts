import { formatPence } from "@mathfamily/engine";
import type { DropOffRecord, PenaltyTrigger } from "@mathfamily/data";

/*
 * How a recorded drop-off penalty is worded, from what the airport issues it for (`penaltyTriggers`):
 * not paying by the deadline, staying past the maximum stay, or stopping on red routes. Every page
 * that shows the amount goes through these helpers, so none calls a red-route or overstay charge a
 * "penalty if unpaid" (Dec 2026: Bristol's £100 red-route charge was shown as an unpaid-visit
 * penalty, although its car park takes payment at the exit barrier).
 */

type PenaltyFields = Pick<DropOffRecord, "penaltyPence" | "penaltyTriggers" | "maxStayMinutes">;

const SHORT: Record<PenaltyTrigger, string> = {
  "non-payment": "if unpaid",
  overstay: "for overstaying",
  "red-route": "for stopping on red routes"
};

const CELL: Record<PenaltyTrigger, string> = {
  "non-payment": "unpaid",
  overstay: "overstay",
  "red-route": "red route"
};

function triggers(record: PenaltyFields): PenaltyTrigger[] {
  return record.penaltyPence === null ? [] : (record.penaltyTriggers ?? []);
}

/** "a", "a or b", "a, b or c". */
function orList(parts: string[]): string {
  if (parts.length <= 1) return parts[0] ?? "";
  return `${parts.slice(0, -1).join(", ")} or ${parts[parts.length - 1]}`;
}

/** True only when the airport issues the recorded penalty for not paying. */
export function penaltyIsForNonPayment(record: PenaltyFields): boolean {
  return triggers(record).includes("non-payment");
}

/** "if unpaid", "for overstaying", "for stopping on red routes", or several joined with "or". */
export function penaltyTriggerShort(record: PenaltyFields): string | null {
  const t = triggers(record);
  return t.length ? orList(t.map((x) => SHORT[x])) : null;
}

/** The trigger as the end of a sentence: "if the charge isn't paid in time", "for staying past the
 *  30-minute maximum", "for stopping on the airport's red routes". */
export function penaltyTriggerSentence(record: PenaltyFields): string | null {
  const t = triggers(record);
  if (!t.length) return null;
  const phrase = (x: PenaltyTrigger) =>
    x === "non-payment"
      ? "if the charge isn't paid in time"
      : x === "overstay"
        ? record.maxStayMinutes !== null
          ? `for staying past the ${record.maxStayMinutes}-minute maximum`
          : "for overstaying"
        : "for stopping on the airport's red routes";
  return orList(t.map(phrase));
}

/** Chip text: "£100 penalty if unpaid", "£100 penalty for stopping on red routes". Null without an amount. */
export function penaltyChip(record: PenaltyFields): string | null {
  if (record.penaltyPence === null) return null;
  const short = penaltyTriggerShort(record);
  return `${formatPence(record.penaltyPence)} penalty${short ? ` ${short}` : ""}`;
}

/** Lead-list fact: "Penalty if unpaid: £100", "Penalty for overstaying: £95". Null without an amount. */
export function penaltyFact(record: PenaltyFields): string | null {
  if (record.penaltyPence === null) return null;
  const short = penaltyTriggerShort(record);
  return `Penalty${short ? ` ${short}` : ""}: ${formatPence(record.penaltyPence)}`;
}

/** Table cell: "£100 (unpaid)", "£100 (red route)", "£100 (unpaid, overstay)", or "—". */
export function penaltyCell(record: PenaltyFields): string {
  if (record.penaltyPence === null) return "—";
  const t = triggers(record);
  return t.length ? `${formatPence(record.penaltyPence)} (${t.map((x) => CELL[x]).join(", ")})` : formatPence(record.penaltyPence);
}

/** Full sentence: "A £100 penalty applies for stopping on the airport's red routes." Null without an amount. */
export function penaltySentence(record: PenaltyFields): string | null {
  if (record.penaltyPence === null) return null;
  const when = penaltyTriggerSentence(record);
  return `A ${formatPence(record.penaltyPence)} penalty applies${when ? ` ${when}` : ""}.`;
}

/** CSV value: "non-payment; overstay", or "" without an amount. */
export function penaltyTriggerCsv(record: PenaltyFields): string {
  return triggers(record).join("; ");
}
