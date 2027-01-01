import { ChevronRight } from "lucide-react";
import type { KeyboardEvent } from "react";
import type { AuditLogSummary } from "../types";
import {
  formatActionLabel,
  formatActorRole,
  formatActorType,
  formatCategoryLabel,
  formatCompactTimestamp,
  formatEntityType,
  getActionCategory,
  shortenUuid,
} from "../utils";
import { AuditLogOutcome } from "./audit-log-outcome";

type AuditLogRowProps = {
  log: AuditLogSummary;
  isSelected: boolean;
  onSelect: (id: string) => void;
};

export const AuditLogRow = ({
  log,
  isSelected,
  onSelect,
}: AuditLogRowProps) => {
  const category = getActionCategory(log.action);
  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(log.id);
    }
  };

  const actorLabel =
    log.actorType === "account"
      ? log.actorId
        ? shortenUuid(log.actorId)
        : "Account"
      : formatActorType(log.actorType);

  const entityLabel = log.entityType
    ? log.entityId
      ? `${formatEntityType(log.entityType)} · ${shortenUuid(log.entityId)}`
      : formatEntityType(log.entityType)
    : "—";

  return (
    <tr
      tabIndex={0}
      role="button"
      aria-label={`Inspect audit event ${formatActionLabel(log.action)} at ${formatCompactTimestamp(log.createdAt)}`}
      onClick={() => onSelect(log.id)}
      onKeyDown={handleKeyDown}
      className={`cursor-pointer transition-colors focus:bg-primary/[0.05] focus:outline-none ${
        isSelected ? "bg-primary/[0.06]" : "hover:bg-primary/[0.03]"
      }`}
    >
      <td className="px-4 py-3 text-xs whitespace-nowrap text-primary/75">
        {formatCompactTimestamp(log.createdAt)}
      </td>
      <td className="px-4 py-3">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs font-semibold text-primary">
            {formatActionLabel(log.action)}
          </span>
          <span className="text-[11px] text-primary/50">
            {formatCategoryLabel(category)}
          </span>
        </div>
      </td>
      <td className="px-4 py-3 font-mono text-xs text-primary/80">
        {actorLabel}
      </td>
      <td className="px-4 py-3 text-xs text-primary/75">
        {formatActorRole(log.actorRole)}
      </td>
      <td className="px-4 py-3 text-xs text-primary/80">{entityLabel}</td>
      <td className="px-4 py-3">
        <AuditLogOutcome outcome={log.outcome} />
      </td>
      <td className="px-4 py-3 text-right">
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary/60">
          Inspect
          <ChevronRight className="size-3.5" aria-hidden="true" />
        </span>
      </td>
    </tr>
  );
};
