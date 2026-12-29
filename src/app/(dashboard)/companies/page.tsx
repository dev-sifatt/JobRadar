"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  ChevronRight,
  Compass,
  ExternalLink,
  Globe,
  MapPin,
} from "lucide-react";
import { Badge, Card, EmptyState, PageHeader, Skeleton } from "@/components/ui/primitives";
import { Pagination } from "@/components/ui/pagination";
import { Sheet } from "@/components/ui/overlay";
import { cn } from "@/lib/utils";
import type { CompanyCategoryId, CompanyCategoryMeta } from "@/lib/companies-directory";

interface DirectoryItem {
  id: string;
  name: string;
  category: CompanyCategoryId;
  kind: "company" | "platform";
  url: string;
  domain: string;
  description: string;
  openCount: number;
  latestPostedAt: string | null;
}

interface CompaniesResponse {
  entries: DirectoryItem[];
  categories: CompanyCategoryMeta[];
  categoryCounts: Record<string, number>;
  stats: {
    totalEntries: number;
    hiringNow: number;
    totalOpenJobs: number;
    totalCategories: number;
  };
}

interface CompanyJobSummary {
  id: string;
  title: string;
  company: string;
  location: string;
  country: string;
  remoteType: string;
  seniorityLevel: string;
  sourceName: string;
  sourceUrl: string;
  postedAt: string;
}

interface CompanyDetailResponse {
  entry: DirectoryItem;
  jobs: CompanyJobSummary[];
}

function formatRelative(iso?: string | null): string {
  if (!iso) return "";
  const ms = Date.now() - new Date(iso).getTime();
  if (isNaN(ms) || ms < 0) return "";
  const hours = Math.floor(ms / 3_600_000);
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

const PAGE_SIZE = 24;
const DRAWER_PAGE_SIZE = 15;

function CompaniesDirectoryView() {
  const [activeCategory, setActiveCategory] = useState<CompanyCategoryId | "">("");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string>("");
  const [drawerPage, setDrawerPage] = useState(1);

  const selectCategory = (cat: CompanyCategoryId | "") => {
    setActiveCategory(cat);
    setPage(1);
  };

  const openCompany = (id: string) => {
    setSelectedId(id);
    setDrawerPage(1);
  };

  const { data, isLoading } = useQuery<CompaniesResponse>({
    queryKey: ["companies-all"],
    queryFn: async () => {
      const res = await fetch("/api/companies");
      if (!res.ok) throw new Error("Failed to load directory");
      return res.json();
    },
  });

  const detailQuery = useQuery<CompanyDetailResponse>({
    queryKey: ["company-detail", selectedId],
    queryFn: async () => {
      const res = await fetch(`/api/companies?company=${encodeURIComponent(selectedId)}`);
      if (!res.ok) throw new Error("Failed to load open jobs");
      return res.json();
    },
    enabled: Boolean(selectedId),
  });

  const categories = data?.categories ?? [];
  const entries = data?.entries ?? [];
  const stats = data?.stats;
  const activeEntry = detailQuery.data?.entry;
  const activeJobs = detailQuery.data?.jobs ?? [];

  const categoriesWithCounts = categories
    .map((cat) => ({
      ...cat,
      count: data?.categoryCounts?.[cat.id] ?? 0,
    }))
    .filter((c) => c.count > 0);

  const selectedCategoryMeta = categoriesWithCounts.find((c) => c.id === activeCategory);
  const categoryItems = activeCategory
    ? entries
        .filter((e) => e.category === activeCategory)
        .sort((a, b) => b.openCount - a.openCount || a.name.localeCompare(b.name))
    : [];
  const totalPages = Math.max(1, Math.ceil(categoryItems.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedItems = categoryItems.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const drawerTotalPages = Math.max(1, Math.ceil(activeJobs.length / DRAWER_PAGE_SIZE));
  const safeDrawerPage = Math.min(drawerPage, drawerTotalPages);
  const paginatedJobs = activeJobs.slice((safeDrawerPage - 1) * DRAWER_PAGE_SIZE, safeDrawerPage * DRAWER_PAGE_SIZE);

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:py-8">
      <PageHeader
        title="Companies & platforms"
        description="Pick a category to view every company and platform inside it, visit their career pages, and check active openings."
      />

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { label: "Total listed", value: stats?.totalEntries, tone: "text-fg" },
          { label: "Categories", value: categoriesWithCounts.length || stats?.totalCategories, tone: "text-fg-muted" },
          { label: "Currently hiring", value: stats?.hiringNow, tone: "text-success" },
          { label: "Active jobs tracked", value: stats?.totalOpenJobs, tone: "text-accent" },
        ].map((s) => (
          <Card key={s.label} className="p-4">
            <div className={cn("text-2xl font-semibold tabular-nums", s.tone)}>
              {s.value === undefined ? <Skeleton className="h-7 w-12" /> : s.value.toLocaleString()}
            </div>
            <div className="mt-0.5 text-xs text-fg-muted">{s.label}</div>
          </Card>
        ))}
      </div>

      {isLoading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full rounded-xl" />
          ))}
        </div>
      ) : !activeCategory ? (
        /* Default view: compact category cards only (no 1,000+ DOM dump) */
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categoriesWithCounts.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => selectCategory(cat.id)}
              className="group text-left"
            >
              <Card className="flex h-full items-center justify-between gap-3 p-4 transition-all group-hover:border-accent/45 group-hover:-translate-y-0.5">
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <h2 className="truncate text-sm font-semibold text-fg group-hover:text-accent">
                      {cat.label}
                    </h2>
                    <Badge tone="neutral" className="shrink-0 tabular-nums">
                      {cat.count}
                    </Badge>
                  </div>
                  <p className="line-clamp-2 text-xs text-fg-muted">{cat.description}</p>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
              </Card>
            </button>
          ))}
        </div>
      ) : (
        /* Category clicked: show every company/platform in that category */
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => selectCategory("")}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-xs font-medium text-fg hover:bg-surface-2"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All categories
            </button>
            <div className="flex flex-wrap gap-1.5">
              {categoriesWithCounts.map((cat) => {
                const active = cat.id === activeCategory;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => selectCategory(cat.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
                      active
                        ? "border-accent bg-accent/12 text-accent"
                        : "border-line bg-surface text-fg-muted hover:bg-surface-2 hover:text-fg"
                    )}
                  >
                    <span>{cat.label}</span>
                    <span className="tabular-nums opacity-70">{cat.count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-b border-line pb-2">
            <h2 className="text-base font-semibold text-fg">
              {selectedCategoryMeta?.label}{" "}
              <span className="ml-1 text-xs font-normal tabular-nums text-fg-subtle">
                ({categoryItems.length})
              </span>
            </h2>
            <p className="text-xs text-fg-muted">{selectedCategoryMeta?.description}</p>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {paginatedItems.map((item) => (
              <Card
                key={`${item.category}-${item.id}`}
                className="flex flex-col justify-between gap-3 p-3.5 transition-colors hover:border-line-strong"
              >
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2 text-fg-muted">
                        {item.kind === "platform" ? <Globe className="h-4 w-4" /> : <Building2 className="h-4 w-4" />}
                      </span>
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => openCompany(item.id)}
                          className="block max-w-full truncate text-left text-sm font-semibold text-fg hover:text-accent"
                          title={item.name}
                        >
                          {item.name}
                        </button>
                        <p className="truncate text-[11px] text-fg-subtle">{item.domain}</p>
                      </div>
                    </div>
                    {item.openCount > 0 && (
                      <Badge tone="success" className="shrink-0 tabular-nums">
                        {item.openCount}
                      </Badge>
                    )}
                  </div>
                  <p className="line-clamp-2 text-[11px] leading-relaxed text-fg-muted">{item.description}</p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openCompany(item.id)}
                    className="inline-flex h-7 flex-1 items-center justify-center rounded-md border border-line bg-surface-2 px-2 text-[11px] font-medium text-fg-muted transition-colors hover:text-fg"
                  >
                    {item.openCount > 0 ? `${item.openCount} opening${item.openCount === 1 ? "" : "s"}` : "Openings"}
                  </button>
                  {item.url && item.url.startsWith("http") && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-7 shrink-0 items-center gap-1 rounded-md bg-accent px-2.5 text-[11px] font-medium text-accent-fg transition-opacity hover:opacity-90"
                    >
                      Visit
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </Card>
            ))}
          </div>

          {totalPages > 1 && (
            <Pagination
              page={safePage}
              totalPages={totalPages}
              total={categoryItems.length}
              pageSize={PAGE_SIZE}
              itemLabel="entries"
              onPageChange={(next) => {
                setPage(next);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="pt-2"
            />
          )}
        </div>
      )}

      {/* Company / Platform Openings Drawer */}
      <Sheet
        open={Boolean(selectedId)}
        onClose={() => setSelectedId("")}
        title={activeEntry?.name || "Loading…"}
        description={activeEntry ? activeEntry.domain : undefined}
        widthClass="max-w-2xl"
        footer={
          activeEntry && (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Link
                href={`/discover?q=${encodeURIComponent(activeEntry.name)}`}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-xs font-medium text-fg hover:bg-surface-2"
              >
                <Compass className="h-3.5 w-3.5" />
                Search in Discover
              </Link>
              {activeEntry.url && activeEntry.url.startsWith("http") && (
                <a
                  href={activeEntry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-accent px-3.5 text-xs font-medium text-accent-fg hover:opacity-90"
                >
                  Open career page
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          )
        }
      >
        {detailQuery.isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-20 w-full rounded-xl" />
            ))}
          </div>
        ) : activeJobs.length === 0 ? (
          <EmptyState
            icon={<Building2 className="h-6 w-6" />}
            title="No openings tracked yet"
            description="Visit the career page directly to check live postings."
            action={
              activeEntry?.url && activeEntry.url.startsWith("http") ? (
                <a
                  href={activeEntry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-accent px-3.5 text-xs font-medium text-accent-fg"
                >
                  Visit {activeEntry.name}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : undefined
            }
          />
        ) : (
          <div className="space-y-2.5">
            <div className="text-xs text-fg-muted">
              Showing <span className="font-medium text-fg">{activeJobs.length}</span> tracked opening
              {activeJobs.length === 1 ? "" : "s"}
            </div>
            {paginatedJobs.map((job) => (
              <div
                key={job.id}
                className="flex flex-col gap-2 rounded-xl border border-line bg-surface-2 p-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 space-y-1">
                  <div className="text-sm font-semibold text-fg">{job.title}</div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-fg-muted">
                    <span>{job.company}</span>
                    {job.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-fg-subtle" />
                        {job.location}
                      </span>
                    )}
                    {job.postedAt && <span className="text-fg-subtle">{formatRelative(job.postedAt)}</span>}
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {job.remoteType && <Badge tone="neutral">{job.remoteType}</Badge>}
                    {job.seniorityLevel && <Badge tone="neutral">{job.seniorityLevel}</Badge>}
                    {job.sourceName && <Badge tone="info">{job.sourceName}</Badge>}
                  </div>
                </div>
                {job.sourceUrl && job.sourceUrl.startsWith("http") && (
                  <a
                    href={job.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 shrink-0 items-center justify-center gap-1 rounded-lg bg-accent px-3 text-xs font-medium text-accent-fg hover:opacity-90"
                  >
                    Apply
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            ))}
            {drawerTotalPages > 1 && (
              <Pagination
                page={safeDrawerPage}
                totalPages={drawerTotalPages}
                total={activeJobs.length}
                pageSize={DRAWER_PAGE_SIZE}
                itemLabel="openings"
                onPageChange={setDrawerPage}
                compact
                className="pt-2"
              />
            )}
          </div>
        )}
      </Sheet>
    </div>
  );
}

export default function CompaniesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl space-y-4 px-4 py-8 sm:px-6">
          <Skeleton className="h-10 w-64" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 9 }).map((_, i) => (
              <Skeleton key={i} className="h-24 w-full rounded-xl" />
            ))}
          </div>
        </div>
      }
    >
      <CompaniesDirectoryView />
    </Suspense>
  );
}
