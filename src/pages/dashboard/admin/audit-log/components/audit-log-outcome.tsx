import { CheckCircle2, XCircle } from "lucide-react";
import type { AuditOutcome } from "../types";

export const AuditLogOutcome = ({ outcome }: { outcome: AuditOutcome }) => {
  const isSuccess = outcome === "success";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[5px] border px-2 py-0.5 text-xs font-semibold ${
        isSuccess
          ? "border-emerald-600/25 bg-emerald-50 text-emerald-800"
          : "border-red-600/25 bg-red-50 text-red-800"
      }`}
    >
      {isSuccess ? (
        <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <XCircle className="size-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{isSuccess ? "Success" : "Failure"}</span>
    </span>
  );
};
