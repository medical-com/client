import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { AuditLogSummary } from "../types";
import {
  formatActionLabel,
  formatActorRole,
  formatActorType,
  formatCompactTimestamp,
  formatEntityType,
  shortenUuid,
} from "../utils";
import { AuditLogOutcome } from "./audit-log-outcome";
import { AuditLogRow } from "./audit-log-row";

type AuditLogTableProps = {
  logs: AuditLogSummary[];
  selectedId?: string;
  isLoading: boolean;
  error: Error | null;
  hasActiveFilters: boolean;
  onSelect: (id: string) => void;
  onRetry: () => void;
  onClearFilters: () => void;
};

export const AuditLogTable = ({
  logs,
  selectedId,
  isLoading,
  error,
  hasActiveFilters,
  onSelect,
  onRetry,
  onClearFilters,
}: AuditLogTableProps) => {
  if (isLoading) {
    return (
      <div
        className="divide-y divide-primary/10 p-4"
        aria-busy="true"
        aria-label="Loading audit logs"
      >
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="flex items-center justify-between py-3">
            <div className="h-4 w-48 animate-pulse rounded bg-primary/10" />
            <div className="h-4 w-28 animate-pulse rounded bg-primary/10" />
            <div className="h-4 w-20 animate-pulse rounded bg-primary/10" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="px-5 py-12 text-center">
        <p className="text-sm font-semibold text-red-700">
          {error.message || "Failed to load audit logs."}
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onRetry}
          className="mt-4 rounded-[5px] border-primary/15"
        >
          Try again
        </Button>
      </div>
    );
  }

  if (logs.length === 0) {
    return (
      <div className="px-5 py-12 text-center">
        <p className="text-sm text-primary/65">
          {hasActiveFilters
            ? "No audit events match the selected filters."
            : "No audit events have been recorded yet."}
        </p>
        {hasActiveFilters && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClearFilters}
            className="mt-4 rounded-[5px] border-primary/15"
          >
            Clear filters
          </Button>
        )}
      </div>
    );
  }

  return (
    <>
      {/* Desktop table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left">
          <thead className="border-b border-primary/10 bg-primary/[0.02] text-[11px] font-bold tracking-wider text-primary/55 uppercase">
            <tr>
              <th className="px-4 py-3">Timestamp</th>
              <th className="px-4 py-3">Action</th>
              <th className="px-4 py-3">Actor</th>
              <th className="px-4 py-3">Actor role</th>
              <th className="px-4 py-3">Affected entity</th>
              <th className="px-4 py-3">Outcome</th>
              <th className="px-4 py-3 text-right">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-primary/10">
            {logs.map((log) => (
              <AuditLogRow
                key={log.id}
                log={log}
                isSelected={selectedId === log.id}
                onSelect={onSelect}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile card list */}
      <div className="divide-y divide-primary/10 md:hidden">
        {logs.map((log) => {
          const actorLabel =
            log.actorType === "account"
              ? log.actorId
                ? shortenUuid(log.actorId)
                : "Account"
              : formatActorType(log.actorType);

          return (
            <button
              key={log.id}
              type="button"
              onClick={() => onSelect(log.id)}
              className="flex w-full flex-col gap-2 px-4 py-3.5 text-left transition-colors hover:bg-primary/[0.03] focus:bg-primary/[0.05] focus:outline-none"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-sm font-semibold text-primary">
                  {formatActionLabel(log.action)}
                </span>
                <AuditLogOutcome outcome={log.outcome} />
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-primary/65">
                <span>{formatCompactTimestamp(log.createdAt)}</span>
                <span>·</span>
                <span className="font-mono">{actorLabel}</span>
                {log.actorRole && (
                  <>
                    <span>·</span>
                    <span>{formatActorRole(log.actorRole)}</span>
                  </>
                )}
              </div>
              <div className="flex items-center justify-between text-xs text-primary/55">
                <span>
                  {log.entityType
                    ? `${formatEntityType(log.entityType)}${log.entityId ? ` · ${shortenUuid(log.entityId)}` : ""}`
                    : "No entity"}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-primary/70">
                  Inspect
                  <ChevronRight className="size-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </>
  );
};
