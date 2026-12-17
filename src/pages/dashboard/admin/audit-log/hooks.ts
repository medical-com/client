import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { request } from "@/lib/api";
import { AUDIT_LOG_PAGE_SIZE } from "./constants";
import type {
  AuditLogDetail,
  AuditLogListFilters,
  AuditLogListResponse,
} from "./types";
import { toIsoRangeBoundary } from "./utils";

export function useListAuditLogsQuery(
  filters: AuditLogListFilters,
  page = 1,
  limit = AUDIT_LOG_PAGE_SIZE,
  enabled = true,
) {
  return useQuery({
    queryKey: ["dashboard", "audit-logs", "list", filters, page, limit],
    queryFn: async () => {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });

      if (filters.id) params.set("id", filters.id);
      if (filters.actorId) params.set("actorId", filters.actorId);
      if (filters.actorType) params.set("actorType", filters.actorType);
      if (filters.actorRole) params.set("actorRole", filters.actorRole);
      if (filters.action) params.set("action", filters.action);
      if (filters.category) params.set("category", filters.category);
      if (filters.outcome) params.set("outcome", filters.outcome);
      if (filters.entityType) params.set("entityType", filters.entityType);
      if (filters.entityId) params.set("entityId", filters.entityId);
      if (filters.requestId) params.set("requestId", filters.requestId);

      if (filters.from) {
        const fromIso = toIsoRangeBoundary(filters.from, "start") ?? filters.from;
        params.set("from", fromIso);
      }
      if (filters.to) {
        const toIso = toIsoRangeBoundary(filters.to, "end") ?? filters.to;
        params.set("to", toIso);
      }

      return await request<AuditLogListResponse>(
        `/dashboard/audit-logs?${params.toString()}`,
        { method: "GET" },
      );
    },
    enabled,
    placeholderData: keepPreviousData,
    staleTime: 30 * 1000,
    gcTime: 2 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
    meta: { skipGlobalError: true },
  });
}

export function useFindOneAuditLogQuery(id?: string, enabled = false) {
  return useQuery({
    queryKey: ["dashboard", "audit-logs", "detail", id],
    queryFn: () =>
      request<AuditLogDetail>(
        `/dashboard/audit-logs/${encodeURIComponent(id!)}`,
        { method: "GET" },
      ),
    enabled: Boolean(id) && enabled,
    staleTime: 60 * 1000,
    gcTime: 2 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
    meta: { skipGlobalError: true },
  });
}
