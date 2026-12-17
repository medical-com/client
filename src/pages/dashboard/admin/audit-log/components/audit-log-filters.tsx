import { RefreshCw, Search, SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ACTION_CATEGORIES,
  ACTION_LABELS,
  ACTOR_ROLE_OPTIONS,
  ACTOR_TYPE_OPTIONS,
  ENTITY_TYPE_OPTIONS,
  OUTCOME_OPTIONS,
  SEARCH_FIELD_OPTIONS,
} from "../constants";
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

type AuditLogFiltersProps = {
  searchField: AuditSearchField;
  searchText: string;
  searchInvalidUuid: boolean;
  filters: AuditLogListFilters;
  isFetching: boolean;
  onSearchFieldChange: (field: AuditSearchField) => void;
  onSearchTextChange: (value: string) => void;
  onFiltersChange: (next: Partial<AuditLogListFilters>) => void;
  onClearFilters: () => void;
  onRefresh: () => void;
};

const selectClassName =
  "h-9 w-full rounded-[5px] border border-primary/15 bg-background px-2.5 text-xs font-medium text-primary focus:border-primary focus:outline-none";

export const AuditLogFilters = ({
  searchField,
  searchText,
  searchInvalidUuid,
  filters,
  isFetching,
  onSearchFieldChange,
  onSearchTextChange,
  onFiltersChange,
  onClearFilters,
  onRefresh,
}: AuditLogFiltersProps) => {
  const [showAdvanced, setShowAdvanced] = useState(() =>
    Boolean(
      filters.actorType ||
        filters.actorRole ||
        filters.entityType ||
        filters.action,
    ),
  );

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

  const dateRangeInvalid = Boolean(
    filters.from && filters.to && filters.from > filters.to,
  );

  return (
    <section
      aria-label="Audit log filters"
      className="mb-6 rounded-[5px] border border-primary/10 bg-background p-4"
    >
      {/* Primary toolbar */}
      <div className="grid gap-3 md:grid-cols-12 md:items-end">
        <div className="md:col-span-5">
          <label
            htmlFor="audit-search-input"
            className="mb-1.5 block text-[11px] font-bold tracking-wider text-primary/60 uppercase"
          >
            Identifier search
          </label>
          <div className="flex gap-2">
            <select
              aria-label="Identifier type"
              value={searchField}
              onChange={(e) =>
                onSearchFieldChange(e.target.value as AuditSearchField)
              }
              className="h-9 w-32 shrink-0 rounded-[5px] border border-primary/15 bg-background px-2 text-xs font-semibold text-primary focus:border-primary focus:outline-none"
            >
              {SEARCH_FIELD_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-primary/40" />
              <Input
                id="audit-search-input"
                value={searchText}
                onChange={(e) => onSearchTextChange(e.target.value)}
                placeholder="Paste full UUID..."
                aria-invalid={searchInvalidUuid}
                className="h-9 rounded-[5px] border-primary/15 bg-background pl-8 text-xs"
              />
            </div>
          </div>
          {searchInvalidUuid && (
            <p className="mt-1 text-[11px] text-red-700">
              Enter a valid UUID to filter by identifier.
            </p>
          )}
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="audit-category-select"
            className="mb-1.5 block text-[11px] font-bold tracking-wider text-primary/60 uppercase"
          >
            Category
          </label>
          <select
            id="audit-category-select"
            value={filters.category ?? ""}
            onChange={(e) =>
              onFiltersChange({
                category: (e.target.value || undefined) as
                  | AuditActionCategory
                  | undefined,
                action: undefined,
              })
            }
            className={selectClassName}
          >
            <option value="">All categories</option>
            {ACTION_CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="audit-outcome-select"
            className="mb-1.5 block text-[11px] font-bold tracking-wider text-primary/60 uppercase"
          >
            Outcome
          </label>
          <select
            id="audit-outcome-select"
            value={filters.outcome ?? ""}
            onChange={(e) =>
              onFiltersChange({
                outcome: (e.target.value || undefined) as
                  | AuditOutcome
                  | undefined,
              })
            }
            className={selectClassName}
          >
            <option value="">All outcomes</option>
            {OUTCOME_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-2 md:col-span-3 md:justify-end">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setShowAdvanced((prev) => !prev)}
            aria-expanded={showAdvanced}
            className="h-9 rounded-[5px] border-primary/15 text-xs"
          >
            <SlidersHorizontal className="size-3.5" />
            Filters
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onRefresh}
            disabled={isFetching}
            aria-label="Refresh audit logs"
            className="h-9 rounded-[5px] border-primary/15 text-xs"
          >
            <RefreshCw
              className={`size-3.5 ${isFetching ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
          {hasActiveFilters && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              className="h-9 rounded-[5px] text-xs text-primary/70 hover:text-primary"
            >
              <X className="size-3.5" />
              Clear
            </Button>
          )}
        </div>
      </div>

      {/* Date range + Advanced filters */}
      <div className="mt-3 grid gap-3 border-t border-primary/10 pt-3 sm:grid-cols-2 lg:grid-cols-6">
        <div>
          <label
            htmlFor="audit-from-date"
            className="mb-1 block text-[11px] font-bold tracking-wider text-primary/60 uppercase"
          >
            From date
          </label>
          <Input
            id="audit-from-date"
            type="date"
            value={filters.from ?? ""}
            onChange={(e) =>
              onFiltersChange({ from: e.target.value || undefined })
            }
            className="h-9 rounded-[5px] border-primary/15 bg-background text-xs"
          />
        </div>
        <div>
          <label
            htmlFor="audit-to-date"
            className="mb-1 block text-[11px] font-bold tracking-wider text-primary/60 uppercase"
          >
            To date
          </label>
          <Input
            id="audit-to-date"
            type="date"
            value={filters.to ?? ""}
            onChange={(e) =>
              onFiltersChange({ to: e.target.value || undefined })
            }
            className="h-9 rounded-[5px] border-primary/15 bg-background text-xs"
          />
        </div>

        {showAdvanced && (
          <>
            <div>
              <label
                htmlFor="audit-actor-type-select"
                className="mb-1 block text-[11px] font-bold tracking-wider text-primary/60 uppercase"
              >
                Actor type
              </label>
              <select
                id="audit-actor-type-select"
                value={filters.actorType ?? ""}
                onChange={(e) =>
                  onFiltersChange({
                    actorType: (e.target.value || undefined) as
                      | AuditActorType
                      | undefined,
                  })
                }
                className={selectClassName}
              >
                <option value="">All actor types</option>
                {ACTOR_TYPE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="audit-actor-role-select"
                className="mb-1 block text-[11px] font-bold tracking-wider text-primary/60 uppercase"
              >
                Actor role
              </label>
              <select
                id="audit-actor-role-select"
                value={filters.actorRole ?? ""}
                onChange={(e) =>
                  onFiltersChange({
                    actorRole: (e.target.value || undefined) as
                      | AuditActorRole
                      | undefined,
                  })
                }
                className={selectClassName}
              >
                <option value="">All roles</option>
                {ACTOR_ROLE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="audit-entity-type-select"
                className="mb-1 block text-[11px] font-bold tracking-wider text-primary/60 uppercase"
              >
                Entity type
              </label>
              <select
                id="audit-entity-type-select"
                value={filters.entityType ?? ""}
                onChange={(e) =>
                  onFiltersChange({
                    entityType: (e.target.value || undefined) as
                      | AuditEntityType
                      | undefined,
                  })
                }
                className={selectClassName}
              >
                <option value="">All entities</option>
                {ENTITY_TYPE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="audit-action-select"
                className="mb-1 block text-[11px] font-bold tracking-wider text-primary/60 uppercase"
              >
                Specific action
              </label>
              <select
                id="audit-action-select"
                value={filters.action ?? ""}
                onChange={(e) =>
                  onFiltersChange({
                    action: (e.target.value || undefined) as
                      | AuditAction
                      | undefined,
                  })
                }
                className={selectClassName}
              >
                <option value="">All actions</option>
                {(Object.entries(ACTION_LABELS) as [AuditAction, string][]).map(
                  ([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ),
                )}
              </select>
            </div>
          </>
        )}
      </div>

      {dateRangeInvalid && (
        <p className="mt-2 text-xs text-red-700">
          From date must not be after To date.
        </p>
      )}
    </section>
  );
};
