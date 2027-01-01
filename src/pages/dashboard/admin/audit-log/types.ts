import type { WithPagination } from "@/types/pagination.type";

export type AuditOutcome = "success" | "failure";

export type AuditActorType = "account" | "anonymous" | "system";

export type AuditActorRole = "admin" | "receptionist" | "doctor" | "patient";

export type AuditEntityType =
  | "account"
  | "appointment"
  | "patient"
  | "doctor"
  | "doctor_schedule"
  | "medical_record"
  | "service"
  | "audit_log";

export type AuditActionCategory =
  | "auth"
  | "appointment"
  | "patient"
  | "doctor"
  | "medical_record"
  | "account"
  | "service"
  | "audit_log";

export type AuditAction =
  | "auth.login"
  | "auth.logout"
  | "auth.password_reset_requested"
  | "auth.password_reset"
  | "auth.email_verified"
  | "appointment.created"
  | "appointment.rescheduled"
  | "appointment.status_changed"
  | "appointment.cancelled"
  | "appointment.viewed"
  | "patient.created"
  | "patient.updated"
  | "doctor.created"
  | "doctor.updated"
  | "doctor_schedule.updated"
  | "medical_record.created"
  | "medical_record.updated"
  | "medical_record.viewed"
  | "account.created"
  | "account.role_changed"
  | "account.status_changed"
  | "service.created"
  | "service.updated"
  | "service.deleted"
  | "audit_log.list_viewed"
  | "audit_log.detail_viewed";

export type AuditSearchField = "actorId" | "entityId" | "requestId" | "id";

export type SanitizedPrimitive = string | number | boolean | null;

export type SanitizedAuditValue =
  | SanitizedPrimitive
  | SanitizedPrimitive[]
  | Record<string, SanitizedPrimitive | SanitizedPrimitive[]>;

export type SanitizedAuditChanges = Record<
  string,
  {
    old: SanitizedAuditValue;
    new: SanitizedAuditValue;
  }
>;

export type SanitizedAuditMetadata = Record<string, SanitizedAuditValue>;

export interface AuditLogSummary {
  id: string;
  createdAt: string;
  action: AuditAction;
  outcome: AuditOutcome;
  actorId: string | null;
  actorType: AuditActorType;
  actorRole: AuditActorRole | null;
  entityType: AuditEntityType | null;
  entityId: string | null;
}

export interface AuditLogDetail extends AuditLogSummary {
  changes: SanitizedAuditChanges | null;
  metadata: SanitizedAuditMetadata | null;
  ipAddress: string | null;
  userAgent: string | null;
  requestId: string | null;
}

export interface AuditLogListFilters {
  id?: string;
  actorId?: string;
  actorType?: AuditActorType;
  actorRole?: AuditActorRole;
  action?: AuditAction;
  category?: AuditActionCategory;
  outcome?: AuditOutcome;
  entityType?: AuditEntityType;
  entityId?: string;
  requestId?: string;
  from?: string;
  to?: string;
}

export type AuditLogListResponse = WithPagination<AuditLogSummary>;
