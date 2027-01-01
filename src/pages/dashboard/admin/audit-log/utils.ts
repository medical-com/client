import { ACTION_CATEGORIES, ACTION_LABELS } from "./constants";
import type {
  AuditAction,
  AuditActionCategory,
  AuditActorRole,
  AuditActorType,
  AuditEntityType,
  SanitizedAuditValue,
} from "./types";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export const REDACTED_TOKEN = "[REDACTED]";

export function isValidUuid(value: string): boolean {
  return UUID_REGEX.test(value.trim());
}

export function shortenUuid(value: string): string {
  if (value.length <= 14) return value;
  return `${value.slice(0, 8)}...${value.slice(-4)}`;
}

export function formatActionLabel(action: AuditAction): string {
  return ACTION_LABELS[action] ?? action;
}

export function getActionCategory(action: AuditAction): AuditActionCategory {
  if (action.startsWith("auth.")) return "auth";
  if (action.startsWith("appointment.")) return "appointment";
  if (action.startsWith("patient.")) return "patient";
  if (action.startsWith("doctor.") || action.startsWith("doctor_schedule."))
    return "doctor";
  if (action.startsWith("medical_record.")) return "medical_record";
  if (action.startsWith("account.")) return "account";
  if (action.startsWith("service.")) return "service";
  return "audit_log";
}

export function formatCategoryLabel(category: AuditActionCategory): string {
  return (
    ACTION_CATEGORIES.find((item) => item.value === category)?.label ?? category
  );
}

export function formatActorType(actorType: AuditActorType): string {
  switch (actorType) {
    case "account":
      return "Account";
    case "anonymous":
      return "Anonymous";
    case "system":
      return "System";
  }
}

export function formatActorRole(role: AuditActorRole | null): string {
  if (!role) return "—";
  return role.charAt(0).toUpperCase() + role.slice(1);
}

export function formatEntityType(entityType: AuditEntityType | null): string {
  if (!entityType) return "—";
  return entityType
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function formatFieldLabel(field: string): string {
  return field
    .replaceAll("_", " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/^./, (c) => c.toUpperCase());
}

export function formatCompactTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

export function formatExactTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return `${date.toLocaleString("en-GB", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZoneName: "short",
  })} (${date.toISOString()})`;
}

export function toIsoRangeBoundary(
  dateInput: string,
  boundary: "start" | "end",
): string | undefined {
  const trimmed = dateInput.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return undefined;
  const [year, month, day] = trimmed.split("-").map(Number);
  const date =
    boundary === "start"
      ? new Date(year, month - 1, day, 0, 0, 0, 0)
      : new Date(year, month - 1, day, 23, 59, 59, 999);
  if (Number.isNaN(date.getTime())) return undefined;
  return date.toISOString();
}

export function formatSanitizedValue(value: SanitizedAuditValue): string {
  if (value === null) return "None";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "number") return String(value);
  if (typeof value === "string") return value;
  if (Array.isArray(value)) {
    return value.length === 0 ? "None" : value.map(String).join(", ");
  }
  return Object.entries(value)
    .map(([k, v]) => `${formatFieldLabel(k)}: ${Array.isArray(v) ? v.join(", ") : String(v)}`)
    .join(" · ");
}
