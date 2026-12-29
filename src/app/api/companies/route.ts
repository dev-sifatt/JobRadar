import { NextRequest, NextResponse } from "next/server";
import { getStoredJobs } from "@/lib/storage";
import { COMPANY_CATEGORIES, CompanyCategoryId, DIRECTORY_ENTRIES, DirectoryEntry, inferCategoryForCompany, slugifyCompany } from "@/lib/companies-directory";
import { Job } from "@/types/job";
import { sandboxed } from "@/server/sandbox";

export const dynamic = "force-dynamic";

function jobMatchesEntry(job: Job, entry: DirectoryEntry): boolean {
  const companyLower = (job.company || "").toLowerCase();
  const sourceLower = (job.sourceName || "").toLowerCase();
  const urlLower = (job.sourceUrl || "").toLowerCase();

  if (entry.kind === "platform") {
    if (entry.sourceMatch && sourceLower.includes(entry.sourceMatch)) return true;
    const bareDomain = entry.domain.replace(/^www\./, "").toLowerCase();
    if (bareDomain && (urlLower.includes(bareDomain) || sourceLower.includes(bareDomain.split(".")[0]))) {
      return true;
    }
    return false;
  }

  return entry.aliases.some((alias) => companyLower.includes(alias));
}

function toJobSummary(job: Job) {
  return {
    id: job.id,
    title: job.title,
    company: job.company,
    location: job.location,
    country: job.country,
    remoteType: job.remoteType,
    seniorityLevel: job.seniorityLevel,
    sourceName: job.sourceName,
    sourceUrl: job.sourceUrl,
    postedAt: job.postedAt,
    salaryMin: job.salaryMin,
    salaryMax: job.salaryMax,
    salaryCurrency: job.salaryCurrency,
  };
}

/**
 * GET /api/companies
 * - Without `?company=`: returns all curated companies/platforms + discovered hiring employers with live open counts.
 * - With `?company=<id>`: returns that entry plus all currently tracked open jobs matching it.
 */
async function GET_handler(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const companyId = sp.get("company")?.trim() || "";
  const categoryFilter = (sp.get("category") || "all") as CompanyCategoryId | "all";
  const q = (sp.get("q") || "").trim().toLowerCase();
  const hiringOnly = sp.get("hiringOnly") === "1";

  const jobs = await getStoredJobs();
  const activeJobs = jobs.filter((j) => j.status !== "EXPIRED" && j.status !== "CLOSED");
  const timestampOf = (j: Job) => new Date(j.postedAt || j.discoveredAt || 0).getTime() || 0;

  if (companyId) {
    const curated = DIRECTORY_ENTRIES.find((e) => e.id === companyId);
    if (curated) {
      const matched = activeJobs
        .filter((j) => jobMatchesEntry(j, curated))
        .sort((a, b) => timestampOf(b) - timestampOf(a));
      return NextResponse.json({
        entry: { ...curated, openCount: matched.length },
        jobs: matched.map(toJobSummary),
      });
    }

    // Dynamic "other" employer slug
    const matched = activeJobs
      .filter((j) => slugifyCompany(j.company || "") === companyId)
      .sort((a, b) => timestampOf(b) - timestampOf(a));
    const sample = matched[0];
    if (!sample) {
      return NextResponse.json({ error: "Company not found" }, { status: 404 });
    }
    return NextResponse.json({
      entry: {
        id: companyId,
        name: sample.company,
        category: inferCategoryForCompany(sample.company, sample.sourceName || ""),
        kind: "company" as const,
        url: sample.sourceUrl || "",
        domain: sample.sourceName || "",
        description: `Active employer discovered via ${sample.sourceName || "JobRadar"}`,
        aliases: [sample.company.toLowerCase()],
        openCount: matched.length,
      },
      jobs: matched.map(toJobSummary),
    });
  }

  // Count open jobs per curated entry
  const matchedJobIdsByCompany = new Set<string>();
  const curatedWithCounts = DIRECTORY_ENTRIES.map((entry) => {
    const matched = activeJobs.filter((j) => jobMatchesEntry(j, entry));
    if (entry.kind === "company") {
      for (const j of matched) matchedJobIdsByCompany.add(j.id);
    }
    const latestPostedAt = matched.reduce<string | null>((latest, j) => {
      if (!j.postedAt) return latest;
      if (!latest || new Date(j.postedAt).getTime() > new Date(latest).getTime()) return j.postedAt;
      return latest;
    }, null);
    return {
      ...entry,
      openCount: matched.length,
      latestPostedAt,
    };
  });

  // Also expose other companies currently hiring in the DB (not in curated list)
  const otherMap = new Map<string, { name: string; sourceName: string; url: string; count: number; latestPostedAt: string | null }>();
  for (const job of activeJobs) {
    if (matchedJobIdsByCompany.has(job.id)) continue;
    const rawName = (job.company || "").trim();
    if (!rawName) continue;
    const slug = slugifyCompany(rawName);
    if (!slug) continue;
    const existing = otherMap.get(slug);
    if (existing) {
      existing.count += 1;
      if (job.postedAt && (!existing.latestPostedAt || new Date(job.postedAt).getTime() > new Date(existing.latestPostedAt).getTime())) {
        existing.latestPostedAt = job.postedAt;
      }
    } else {
      otherMap.set(slug, {
        name: rawName,
        sourceName: job.sourceName || "Discovered",
        url: job.sourceUrl || "",
        count: 1,
        latestPostedAt: job.postedAt || null,
      });
    }
  }

  const otherEntries = Array.from(otherMap.entries())
    .map(([id, info]) => ({
      id,
      name: info.name,
      category: inferCategoryForCompany(info.name, info.sourceName),
      kind: "company" as const,
      url: info.url,
      domain: info.sourceName,
      description: `Discovered hiring via ${info.sourceName}`,
      aliases: [info.name.toLowerCase()],
      openCount: info.count,
      latestPostedAt: info.latestPostedAt,
    }))
    .sort((a, b) => b.openCount - a.openCount || a.name.localeCompare(b.name));

  const allEntries = [...curatedWithCounts, ...otherEntries];

  const baseFiltered = allEntries
    .filter((e) => !hiringOnly || e.openCount > 0)
    .filter(
      (e) =>
        !q ||
        e.name.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        e.domain.toLowerCase().includes(q)
    );

  // Category pill counts match the exact number of cards shown when clicking each pill
  const categoryCounts: Record<string, number> = { all: baseFiltered.length };
  for (const cat of COMPANY_CATEGORIES) {
    categoryCounts[cat.id] = baseFiltered.filter((e) => e.category === cat.id).length;
  }

  const filtered = baseFiltered
    .filter((e) => categoryFilter === "all" || e.category === categoryFilter)
    .sort((a, b) => b.openCount - a.openCount || a.name.localeCompare(b.name));

  return NextResponse.json({
    entries: filtered,
    categories: COMPANY_CATEGORIES,
    categoryCounts,
    stats: {
      totalEntries: allEntries.length,
      hiringNow: allEntries.filter((e) => e.openCount > 0).length,
      totalOpenJobs: activeJobs.length,
      totalCategories: COMPANY_CATEGORIES.length,
    },
  });
}

export const GET = sandboxed(GET_handler);
