import { Check, Copy, ShieldAlert } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useFindOneAuditLogQuery } from "../hooks";
import {
  formatActionLabel,
  formatActorRole,
  formatActorType,
  formatEntityType,
  formatExactTimestamp,
  formatFieldLabel,
  formatSanitizedValue,
} from "../utils";
import { AuditLogChanges } from "./audit-log-changes";
import { AuditLogOutcome } from "./audit-log-outcome";

type AuditLogDetailsProps = {
  auditLogId?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const CopyButton = ({ value, label }: { value: string; label: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      aria-label={`Copy ${label}`}
      title={`Copy ${label}`}
      className="inline-flex size-6 shrink-0 items-center justify-center rounded-[5px] text-primary/50 transition-colors hover:bg-primary/5 hover:text-primary"
    >
      {copied ? (
        <Check className="size-3.5 text-emerald-700" />
      ) : (
        <Copy className="size-3.5" />
      )}
    </button>
  );
};

const DetailRow = ({
  label,
  value,
  mono = false,
  copyLabel,
}: {
  label: string;
  value: string | null;
  mono?: boolean;
  copyLabel?: string;
}) => (
  <div className="flex items-start justify-between gap-4 py-2 text-xs">
    <span className="shrink-0 font-semibold text-primary/60">{label}</span>
    <div className="flex items-center gap-1.5 text-right">
      <span
        className={`break-all text-primary ${mono ? "font-mono text-[11px]" : ""}`}
      >
        {value ?? "—"}
      </span>
      {value && copyLabel && <CopyButton value={value} label={copyLabel} />}
    </div>
  </div>
);

export const AuditLogDetails = ({
  auditLogId,
  open,
  onOpenChange,
}: AuditLogDetailsProps) => {
  const { data, isLoading, error, refetch } = useFindOneAuditLogQuery(
    auditLogId,
    open,
  );

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full overflow-y-auto border-l border-primary/10 bg-background p-0 sm:max-w-xl"
      >
        <SheetHeader className="border-b border-primary/10 px-6 py-5">
          <p className="text-[11px] font-extrabold tracking-[0.2em] text-accent uppercase">
            Audit Event Details
          </p>
          <SheetTitle className="font-serif text-2xl font-bold tracking-[-0.02em] text-primary">
            {data ? formatActionLabel(data.action) : "Inspecting Event"}
          </SheetTitle>
          <SheetDescription className="text-xs text-primary/60">
            Sanitized, read-only record from the system audit trail.
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-6 px-6 py-5">
          {isLoading && (
            <div className="space-y-3" aria-busy="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-8 animate-pulse rounded bg-primary/10"
                />
              ))}
            </div>
          )}

          {!isLoading && error && (
            <div className="rounded-[5px] border border-red-600/20 bg-red-50/60 p-4 text-xs text-red-800">
              <p className="font-semibold">
                {error.message || "Unable to load audit event details."}
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => void refetch()}
                className="mt-3 rounded-[5px] border-red-600/25 bg-background text-xs"
              >
                Retry
              </Button>
            </div>
          )}

          {!isLoading && !error && data && (
            <>
              {/* Event Overview */}
              <section>
                <h3 className="mb-2 text-[11px] font-extrabold tracking-[0.18em] text-primary/55 uppercase">
                  Event overview
                </h3>
                <div className="divide-y divide-primary/10 rounded-[5px] border border-primary/10 px-3">
                  <div className="flex items-center justify-between py-2 text-xs">
                    <span className="font-semibold text-primary/60">
                      Outcome
                    </span>
                    <AuditLogOutcome outcome={data.outcome} />
                  </div>
                  <DetailRow label="Action key" value={data.action} mono />
                  <DetailRow
                    label="Timestamp"
                    value={formatExactTimestamp(data.createdAt)}
                  />
                  <DetailRow
                    label="Event ID"
                    value={data.id}
                    mono
                    copyLabel="Event ID"
                  />
                </div>
              </section>

              {/* Actor Information */}
              <section>
                <h3 className="mb-2 text-[11px] font-extrabold tracking-[0.18em] text-primary/55 uppercase">
                  Actor information
                </h3>
                <div className="divide-y divide-primary/10 rounded-[5px] border border-primary/10 px-3">
                  <DetailRow
                    label="Actor type"
                    value={formatActorType(data.actorType)}
                  />
                  <DetailRow
                    label="Actor ID"
                    value={data.actorId}
                    mono
                    copyLabel="Actor ID"
                  />
                  <DetailRow
                    label="Role at event time"
                    value={formatActorRole(data.actorRole)}
                  />
                </div>
              </section>

              {/* Affected Entity */}
              <section>
                <h3 className="mb-2 text-[11px] font-extrabold tracking-[0.18em] text-primary/55 uppercase">
                  Affected entity
                </h3>
                <div className="divide-y divide-primary/10 rounded-[5px] border border-primary/10 px-3">
                  <DetailRow
                    label="Entity type"
                    value={formatEntityType(data.entityType)}
                  />
                  <DetailRow
                    label="Entity ID"
                    value={data.entityId}
                    mono
                    copyLabel="Entity ID"
                  />
                </div>
              </section>

              {/* Changes */}
              <section>
                <h3 className="mb-2 text-[11px] font-extrabold tracking-[0.18em] text-primary/55 uppercase">
                  Changes
                </h3>
                <AuditLogChanges changes={data.changes} />
              </section>

              {/* Sanitized Metadata */}
              <section>
                <h3 className="mb-2 text-[11px] font-extrabold tracking-[0.18em] text-primary/55 uppercase">
                  Metadata
                </h3>
                {data.metadata && Object.keys(data.metadata).length > 0 ? (
                  <div className="divide-y divide-primary/10 rounded-[5px] border border-primary/10 px-3">
                    {Object.entries(data.metadata).map(([key, value]) => (
                      <DetailRow
                        key={key}
                        label={formatFieldLabel(key)}
                        value={formatSanitizedValue(value)}
                      />
                    ))}
                  </div>
                ) : (
                  <p className="rounded-[5px] border border-primary/10 bg-primary/[0.02] px-3 py-2.5 text-xs text-primary/55">
                    No additional sanitized metadata available.
                  </p>
                )}
              </section>

              {/* Technical Information */}
              <section>
                <h3 className="mb-2 text-[11px] font-extrabold tracking-[0.18em] text-primary/55 uppercase">
                  Technical information
                </h3>
                <div className="divide-y divide-primary/10 rounded-[5px] border border-primary/10 px-3">
                  <DetailRow
                    label="Request ID"
                    value={data.requestId}
                    mono
                    copyLabel="Request ID"
                  />
                  <DetailRow
                    label="IP address"
                    value={data.ipAddress}
                    mono
                    copyLabel="IP address"
                  />
                  <DetailRow label="User agent" value={data.userAgent} />
                </div>
              </section>

              {/* Read-only notice */}
              <div className="flex items-start gap-2.5 rounded-[5px] border border-primary/10 bg-primary/[0.03] px-3.5 py-3 text-xs text-primary/65">
                <ShieldAlert
                  className="mt-0.5 size-4 shrink-0 text-primary/55"
                  aria-hidden="true"
                />
                <p>
                  Audit log records are immutable and read-only. They cannot be
                  edited, suppressed, or deleted from the dashboard.
                </p>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};
