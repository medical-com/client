import {
  LayoutDashboard,
  Stethoscope,
  Users,
  UserRoundSearch,
  BriefcaseMedical,
  CalendarCheck,
  ClipboardList,
  ShieldCheck,
} from "lucide-react";

export const ADMIN_NAVIGATION = [
  {
    label: "Dashboard",
    href: "/dashboard/admin",
    icon: LayoutDashboard,
  },
  {
    label: "Patients",
    href: "/dashboard/admin/patients",
    icon: Users,
  },
  {
    label: "Doctors",
    href: "/dashboard/admin/doctors",
    icon: Stethoscope,
  },
  {
    label: "Services",
    href: "/dashboard/admin/services",
    icon: BriefcaseMedical,
  },
  {
    label: "Audit Logs",
    href: "/dashboard/admin/audit-logs",
    icon: ShieldCheck,
  },
];

export const RECEPTIONIST_NAVIGATION = [
  {
    label: "Dashboard",
    href: "/dashboard/receptionist",
    icon: LayoutDashboard,
  },
  {
    label: "Create Appointment",
    href: "/dashboard/receptionist/appointments/create",
    icon: Stethoscope,
  },
  {
    label: "Appointments",
    href: "/dashboard/receptionist/appointments",
    icon: CalendarCheck,
  },
];

export const DOCTOR_NAVIGATION = [
  {
    label: "Dashboard",
    href: "/dashboard/doctor",
    icon: LayoutDashboard,
  },
  {
    label: "My appointments",
    href: "/dashboard/doctor/appointments",
    icon: ClipboardList,
  },
  {
    label: "Patient records",
    href: "/dashboard/doctor/patients",
    icon: UserRoundSearch,
  },
];
