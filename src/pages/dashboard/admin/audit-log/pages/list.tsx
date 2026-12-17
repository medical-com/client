import { Lock } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { DashboardPagination } from "@/components/dashboard/dashboard-pagination";
import { AuditLogDetails } from "../components/audit-log-details";
import { AuditLogFilters } from "../components/audit-log-filters";
import { AuditLogTable } from "../components/audit-log-table";
import { AUDIT_LOG_PAGE_SIZE } from "../constants";
import { useListAuditLogsQuery } from "../hooks";
import type {
  AuditAction,
  AuditActionCategory,
  AuditActorRole,
  AuditActorType,
  AuditEntityType,
  AuditLogListFilters,
  AuditOutcome,
  AuditSearchField,
} from "../types";
import { isValidUuid } from "../utils";

function parseInitialSearch(params: URLSearchParams): {
  field: AuditSearchField;
  text: string;
} {
  for (const field of ["actorId", "entityId", "requestId", "id"] as const) {
    const val = params.get(field);
    if (val) return { field, text: val };
  }
  return { field: "actorId", text: "" };
}

const DashboardAuditLogs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = parseInitialSearch(searchParams);

  const [searchField, setSearchField] = useState<AuditSearchField>(
    initialSearch.field,
  );
  const [searchText, setSearchText] = useState<string>(initialSearch.text);
  const [debouncedSearch, setDebouncedSearch] = useState<string>(
    initialSearch.text,
  );

  const [selectedId, setSelectedId] = useState<string | undefined>(undefined);
  const [detailsOpen, setDetailsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchText);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchText]);

  const pageParam = Number(searchParams.get("page") ?? "1");
  const page =
    Number.isInteger(pageParam) && pageParam >= 1 ? pageParam : 1;

  const trimmedSearch = debouncedSearch.trim();
  const searchInvalidUuid =
    trimmedSearch.length > 0 && !isValidUuid(trimmedSearch);

  const filters: AuditLogListFilters = {
    category: (searchParams.get("category") || undefined) as
      | AuditActionCategory
      | undefined,
    outcome: (searchParams.get("outcome") || undefined) as
      | AuditOutcome
      | undefined,
    actorType: (searchParams.get("actorType") || undefined) as
      | AuditActorType
      | undefined,
    actorRole: (searchParams.get("actorRole") || undefined) as
      | AuditActorRole
      | undefined,
    entityType: (searchParams.get("entityType") || undefined) as
      | AuditEntityType
      | undefined,
    action: (searchParams.get("action") || undefined) as
      | AuditAction
      | undefined,
    from: searchParams.get("from") || undefined,
    to: searchParams.get("to") || undefined,
    ...(trimmedSearch.length > 0 && isValidUuid(trimmedSearch)
      ? { [searchField]: trimmedSearch }
      : {}),
  };

  const dateRangeInvalid = Boolean(
    filters.from && filters.to && filters.from > filters.to,
  );

  const { data, isLoading, isFetching, error, refetch } =
    useListAuditLogsQuery(
      filters,
      page,
      AUDIT_LOG_PAGE_SIZE,
      !searchInvalidUuid && !dateRangeInvalid,
    );

  const updateParams = (
    updater: (next: URLSearchParams) => void,
    resetPage = true,
  ) => {
    const next = new URLSearchParams(searchParams);
    updater(next);
    if (resetPage) next.set("page", "1");
    setSearchParams(next, { replace: true });
  };

  const handleFiltersChange = (partial: Partial<AuditLogListFilters>) => {
    updateParams((next) => {
      for (const [key, val] of Object.entries(partial)) {
        if (val) next.set(key, val);
        else next.delete(key);
      }
    });
  };

  const handleSearchFieldChange = (field: AuditSearchField) => {
    setSearchField(field);
    updateParams((next) => {
      for (const f of ["actorId", "entityId", "requestId", "id"] as const) {
        next.delete(f);
      }
      if (searchText.trim() && isValidUuid(searchText.trim())) {
        next.set(field, searchText.trim());
      }
    });
  };

  const handleSearchTextChange = (value: string) => {
    setSearchText(value);
    const trimmed = value.trim();
    updateParams((next) => {
      for (const f of ["actorId", "entityId", "requestId", "id"] as const) {
        next.delete(f);
      }
      if (trimmed && isValidUuid(trimmed)) {
        next.set(searchField, trimmed);
      }
    });
  };

  const handleClearFilters = () => {
    setSearchText("");
    setDebouncedSearch("");
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const hasActiveFilters = Boolean(
    searchText.trim() ||
      filters.category ||
      filters.outcome ||
      filters.from ||
      filters.to ||
      filters.actorType ||
      filters.actorRole ||
      filters.entityType ||
      filters.action,
  );

  const logs = data?.data ?? [];
  const pagination = data?.pagination;

  return (
    <div className="min-h-screen bg-background text-primary">
      <main className="mx-auto w-full max-w-360 px-5 py-8 sm:px-8 lg:px-10">
        {/* Header */}
        <section className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-xs font-extrabold tracking-[0.22em] text-accent">
              ADMINISTRATION / SECURITY
            </p>
            <h1 className="font-serif text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
              Audit Logs
            </h1>
            <p className="mt-3 font-serif text-lg text-primary/60">
              Monitor system activity, security events, and administrative
              actions.
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 self-start rounded-[5px] border border-primary/15 bg-primary/[0.03] px-3 py-1.5 text-xs font-semibold text-primary/70 sm:self-auto">
            <Lock className="size-3.5" aria-hidden="true" />
            <span>Read-only</span>
          </div>
        </section>

        {/* Filter toolbar */}
        <AuditLogFilters
          searchField={searchField}
          searchText={searchText}
          searchInvalidUuid={searchInvalidUuid}
          filters={filters}
          isFetching={isFetching}
          onSearchFieldChange={handleSearchFieldChange}
          onSearchTextChange={handleSearchTextChange}
          onFiltersChange={handleFiltersChange}
          onClearFilters={handleClearFilters}
          onRefresh={() => void refetch()}
        />

        {/* Audit events list + pagination */}
        <section className="overflow-hidden rounded-[5px] border border-primary/10">
          <AuditLogTable
            logs={logs}
            selectedId={selectedId}
            isLoading={isLoading}
            error={error}
            hasActiveFilters={hasActiveFilters}
            onSelect={(id) => {
              setSelectedId(id);
              setDetailsOpen(true);
            }}
            onRetry={() => void refetch()}
            onClearFilters={handleClearFilters}
          />

          {pagination && (
            <DashboardPagination
              page={pagination.page}
              totalPages={pagination.totalPages}
              hasNextPage={pagination.hasNextPage}
              onPageChange={(nextPage) =>
                updateParams((next) => {
                  next.set("page", String(nextPage));
                }, false)
              }
            />
          )}
        </section>
      </main>

      <AuditLogDetails
        auditLogId={selectedId}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
      />
    </div>
  );
};

export default DashboardAuditLogs;
