import type {
  AuditAction,
  AuditActionCategory,
  AuditActorRole,
  AuditActorType,
  AuditEntityType,
  AuditOutcome,
  AuditSearchField,
} from "./types";

export const AUDIT_LOG_PAGE_SIZE = 25;

export const ACTION_LABELS: Record<AuditAction, string> = {
  "auth.login": "Login",
  "auth.logout": "Logout",
  "auth.password_reset_requested": "Password reset requested",
  "auth.password_reset": "Password reset",
  "auth.email_verified": "Email verified",
  "appointment.created": "Appointment created",
  "appointment.rescheduled": "Appointment rescheduled",
  "appointment.status_changed": "Appointment status changed",
  "appointment.cancelled": "Appointment cancelled",
  "appointment.viewed": "Appointment viewed",
  "patient.created": "Patient created",
  "patient.updated": "Patient updated",
  "doctor.created": "Doctor created",
  "doctor.updated": "Doctor updated",
  "doctor_schedule.updated": "Doctor schedule updated",
  "medical_record.created": "Medical record created",
  "medical_record.updated": "Medical record updated",
  "medical_record.viewed": "Medical record viewed",
  "account.created": "Account created",
  "account.role_changed": "Account role changed",
  "account.status_changed": "Account status changed",
  "service.created": "Service created",
  "service.updated": "Service updated",
  "service.deleted": "Service deleted",
  "audit_log.list_viewed": "Audit log list viewed",
  "audit_log.detail_viewed": "Audit log detail viewed",
};

export const ACTION_CATEGORIES: ReadonlyArray<{
  value: AuditActionCategory;
  label: string;
}> = [
  { value: "auth", label: "Authentication" },
  { value: "appointment", label: "Appointments" },
  { value: "patient", label: "Patients" },
  { value: "doctor", label: "Doctors" },
  { value: "medical_record", label: "Medical Records" },
  { value: "account", label: "Accounts" },
  { value: "service", label: "Services" },
  { value: "audit_log", label: "Audit Access" },
];

export const OUTCOME_OPTIONS: ReadonlyArray<{
  value: AuditOutcome;
  label: string;
}> = [
  { value: "success", label: "Success" },
  { value: "failure", label: "Failure" },
];

export const ACTOR_TYPE_OPTIONS: ReadonlyArray<{
  value: AuditActorType;
  label: string;
}> = [
  { value: "account", label: "Account" },
  { value: "anonymous", label: "Anonymous" },
  { value: "system", label: "System" },
];

export const ACTOR_ROLE_OPTIONS: ReadonlyArray<{
  value: AuditActorRole;
  label: string;
}> = [
  { value: "admin", label: "Admin" },
  { value: "receptionist", label: "Receptionist" },
  { value: "doctor", label: "Doctor" },
  { value: "patient", label: "Patient" },
];

export const ENTITY_TYPE_OPTIONS: ReadonlyArray<{
  value: AuditEntityType;
  label: string;
}> = [
  { value: "account", label: "Account" },
  { value: "appointment", label: "Appointment" },
  { value: "patient", label: "Patient" },
  { value: "doctor", label: "Doctor" },
  { value: "doctor_schedule", label: "Doctor schedule" },
  { value: "medical_record", label: "Medical record" },
  { value: "service", label: "Service" },
  { value: "audit_log", label: "Audit log" },
];

export const SEARCH_FIELD_OPTIONS: ReadonlyArray<{
  value: AuditSearchField;
  label: string;
}> = [
  { value: "actorId", label: "Actor ID" },
  { value: "entityId", label: "Entity ID" },
  { value: "requestId", label: "Request ID" },
  { value: "id", label: "Event ID" },
];
