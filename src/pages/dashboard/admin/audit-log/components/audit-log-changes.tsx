import { Lock } from "lucide-react";
import type { SanitizedAuditChanges, SanitizedAuditValue } from "../types";
import { formatFieldLabel, formatSanitizedValue, REDACTED_TOKEN } from "../utils";

const ValueCell = ({
  value,
  tone,
}: {
  value: SanitizedAuditValue;
  tone: "previous" | "next";
}) => {
  if (value === REDACTED_TOKEN) {
    return (
      <span className="inline-flex items-center gap-1 rounded-[5px] border border-primary/15 bg-primary/5 px-2 py-0.5 text-xs font-medium text-primary/65">
        <Lock className="size-3 shrink-0" aria-hidden="true" />
        <span>Redacted</span>
      </span>
    );
  }

  const text = formatSanitizedValue(value);

  return (
    <span
      className={`inline-block rounded-[5px] px-2 py-0.5 text-xs font-medium break-words ${
        tone === "previous"
          ? "bg-primary/5 text-primary/70 line-through decoration-primary/30"
          : "bg-emerald-50 text-emerald-900"
      }`}
    >
      {text}
    </span>
  );
};

export const AuditLogChanges = ({
  changes,
}: {
  changes: SanitizedAuditChanges | null;
}) => {
  if (!changes || Object.keys(changes).length === 0) {
    return (
      <p className="rounded-[5px] border border-primary/10 bg-primary/[0.02] px-3 py-2.5 text-xs text-primary/55">
        No field-level changes recorded or details are restricted for this event.
      </p>
    );
  }

  const entries = Object.entries(changes);

  return (
    <div className="overflow-x-auto rounded-[5px] border border-primary/10">
      <table className="w-full border-collapse text-left text-xs">
        <thead className="border-b border-primary/10 bg-primary/[0.03] text-[11px] font-bold tracking-wider text-primary/60 uppercase">
          <tr>
            <th className="px-3 py-2">Field</th>
            <th className="px-3 py-2">Previous value</th>
            <th className="px-3 py-2">New value</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-primary/10">
          {entries.map(([field, diff]) => (
            <tr key={field}>
              <td className="px-3 py-2.5 font-semibold text-primary">
                {formatFieldLabel(field)}
              </td>
              <td className="px-3 py-2.5">
                <ValueCell value={diff.old} tone="previous" />
              </td>
              <td className="px-3 py-2.5">
                <ValueCell value={diff.new} tone="next" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
