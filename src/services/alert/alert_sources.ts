import { RawDiscoveredJob } from "@/types/job";
import { fetchBDJobsSweep } from "../jobs/sources/bdjobs";
import { searchLinkedInGuestJobs, LinkedInGuestQuery } from "../jobs/sources/linkedin";
import { fetchDDGJobs } from "../jobs/sources/ddg_search";
import { AlertCategoryId } from "./alert_categories";
import { ALERT_SEARCH_KEYWORDS } from "./alert_keywords";

/**
 * Personalized sweeps for the Telegram alert. They cover what the tech-track discovery
 * engine cannot: targeted Bangladesh and remote searches for AI, backend, data engineering,
 * analytics, data science and machine learning roles.
 */

export interface SweepJob {
  raw: RawDiscoveredJob;
  origin: string;
  hint?: AlertCategoryId;
}

// Bdjobs categories most likely to contain the requested engineering and data roles.
const BDJOBS_CATEGORIES: Array<{ id: number; label: string; hint?: AlertCategoryId }> = [
  { id: 8, label: "IT & Telecommunication" },
  { id: 13, label: "Research / Consultancy" },
];

// Cross-category Bdjobs searches for target roles.
const BDJOBS_KEYWORDS = [
  "AI engineer", "LLM engineer", "machine learning engineer", "data scientist", "data engineer",
  "backend engineer", "backend developer", "full stack developer", "data analyst", "analytics engineer",
  "business intelligence", "BI analyst", "Python developer",
];

const LINKEDIN_BD_KEYWORDS = [
  // AI engineering, LLM, agent, RAG and related application roles
  "AI Engineer", "Applied AI Engineer", "AI Developer", "AI Application Engineer", "AI Software Engineer",
  "Generative AI Engineer", "GenAI Engineer", "LLM Engineer", "LLM Application Engineer", "LLM Application Developer",
  "Large Language Model Engineer", "AI Agent Engineer", "AI Agent Developer", "Agentic AI Engineer",
  "Agent Developer", "Multi-Agent Systems Engineer", "RAG Engineer", "RAG Developer", "Retrieval Engineer",
  "AI Search Engineer", "MCP Developer", "MCP Engineer", "AI Integration Engineer", "AI Tooling Engineer",
  "LangChain Developer",
  // Backend engineering
  "Backend Developer", "Backend Engineer", "Python Developer", "Python Backend Engineer", "API Developer",
  "Full Stack Developer", "Full Stack Engineer", "Software Engineer", "Java Developer", "Node.js Developer",
  // Data engineering, analytics and BI
  "Data Engineer", "Analytics Engineer", "Database Engineer", "Data Analyst",
  "Business Intelligence Analyst", "BI Engineer", "Business Analyst", "Research Analyst",
  // Data science and machine learning
  "Data Scientist", "Machine Learning Engineer", "ML Engineer", "Applied Machine Learning Engineer",
  "Deep Learning Engineer", "Computer Vision Engineer", "NLP Engineer", "MLOps Engineer", "Inference Engineer",
];

const LINKEDIN_REMOTE_KEYWORDS = [
  // Global remote roles in the same target fields
  "AI Engineer", "Applied AI Engineer", "AI Developer", "AI Application Engineer", "AI Software Engineer",
  "Generative AI Engineer", "GenAI Engineer", "LLM Engineer", "LLM Application Engineer", "Large Language Model Engineer",
  "AI Agent Engineer", "AI Agent Developer", "Agentic AI Engineer", "Agent Developer", "Multi-Agent Systems Engineer",
  "RAG Engineer", "RAG Developer", "Retrieval Engineer", "AI Search Engineer", "MCP Developer", "MCP Engineer",
  "AI Integration Engineer", "LangChain Developer",
  "Backend Engineer", "Python Backend Engineer", "API Developer", "Full Stack Engineer", "Software Engineer",
  "Data Engineer", "Database Engineer", "Analytics Engineer", "Data Analyst", "Business Intelligence Analyst",
  "BI Engineer", "Data Scientist",
  "Machine Learning Engineer", "ML Engineer", "Applied Machine Learning Engineer",
  "Deep Learning Engineer", "Neural Network Engineer", "Computer Vision Engineer", "NLP Engineer",
  "MLOps Engineer", "AI Platform Engineer", "Inference Engineer",
];

// Search the focused role vocabulary in bounded OR groups to avoid command/query-length limits.
// Keep each group small (~12 terms): DuckDuckGo returns almost nothing for very long OR queries.
function buildKeywordSearchQueries(keywords: readonly string[]): string[] {
  const unique: string[] = [];
  const seen = new Set<string>();
  for (const keyword of keywords) {
    const key = keyword.toLowerCase().trim();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    unique.push(keyword);
  }

  const groups: string[][] = [];
  let current: string[] = [];
  let length = 0;
  for (const keyword of unique) {
    const term = `"${keyword.replace(/"/g, "")}"`;
    const extra = term.length + (current.length > 0 ? 4 : 0);
    if (current.length > 0 && (length + extra > 420 || current.length >= 12)) {
      groups.push(current);
      current = [];
      length = 0;
    }
    current.push(term);
    length += term.length + (current.length > 1 ? 4 : 0);
  }
  if (current.length > 0) groups.push(current);

  return groups.map(
    (group) => `("Bangladesh" OR "Dhaka" OR "remote worldwide" OR "remote anywhere") (${group.join(" OR ")}) (jobs OR hiring OR careers)`
  );
}

const BROAD_WEB_QUERIES = [
  // AI, LLM, RAG and agent engineering
  'Bangladesh hiring ("AI Engineer" OR "Applied AI Engineer" OR "Generative AI Engineer" OR "LLM Engineer")',
  'Bangladesh hiring ("AI Agent Engineer" OR "RAG Engineer" OR "MCP Engineer" OR "AI Integration Engineer")',
  // Backend engineering
  'Bangladesh hiring ("Backend Engineer" OR "Python Backend Engineer" OR "API Developer" OR "Backend Developer")',
  'Bangladesh hiring ("Full Stack Engineer" OR "Full Stack Developer" OR "Software Engineer") backend',
  // Data engineering, analytics and data science / ML
  'Bangladesh hiring ("Data Engineer" OR "Analytics Engineer" OR "Database Engineer")',
  'Bangladesh hiring ("Data Analyst" OR "BI Analyst" OR "Business Intelligence Analyst" OR "Data Analytics")',
  'Bangladesh hiring ("Data Scientist" OR "Machine Learning Engineer" OR "ML Engineer" OR "Applied Scientist")',
  'Bangladesh hiring ("Deep Learning Engineer" OR "Computer Vision Engineer" OR "NLP Engineer" OR "MLOps Engineer")',
  // Global remote roles; country and applicant eligibility are checked before alerting
  'remote worldwide ("AI Engineer" OR "LLM Engineer" OR "RAG Engineer" OR "AI Agent Engineer") jobs',
  'remote worldwide ("Backend Engineer" OR "Python Developer" OR "Data Engineer" OR "Data Scientist") jobs',
  'remote worldwide ("Data Analyst" OR "Analytics Engineer" OR "Machine Learning Engineer") jobs',
];

const KEYWORD_WEB_QUERIES = buildKeywordSearchQueries(ALERT_SEARCH_KEYWORDS);

export interface SweepOptions {
  sinceDays: number;
  searchBudgetSec: number;
}

export async function runPersonalizedSweeps(options: SweepOptions): Promise<SweepJob[]> {
  const windowSeconds = Math.max(1, options.sinceDays) * 24 * 60 * 60;

  const bdjobsTask = fetchBDJobsSweep({
    categories: BDJOBS_CATEGORIES.map((c) => c.id),
    keywords: BDJOBS_KEYWORDS,
    sinceDays: options.sinceDays,
    maxPagesPerCategory: 5,
  }).then((items) =>
    items.map(({ job, categoryId }) => {
      const cat = BDJOBS_CATEGORIES.find((c) => c.id === categoryId);
      return { raw: job, origin: `Bdjobs ${cat ? `(${cat.label})` : "(keyword)"}`, hint: cat?.hint } as SweepJob;
    })
  );

  const linkedInQueries: LinkedInGuestQuery[] = [
    ...LINKEDIN_BD_KEYWORDS.map((keywords) => ({ keywords, location: "Bangladesh" })),
    ...LINKEDIN_REMOTE_KEYWORDS.map((keywords) => ({ keywords, location: "Worldwide", remoteOnly: true })),
  ];
  const linkedInTask = (async () => {
    const general = await searchLinkedInGuestJobs(linkedInQueries, {
      pageOffsets: [0, 25],
      timeWindow: `r${windowSeconds}`,
      concurrency: 5,
    });
    return [
      ...general.map((raw) => ({ raw, origin: "LinkedIn (personalized)" }) as SweepJob),
    ];
  })();

  const webTask = fetchDDGJobs({
    queries: [...KEYWORD_WEB_QUERIES, ...BROAD_WEB_QUERIES],
    broad: true,
    countries: ["Bangladesh", "Worldwide"],
    domains: ["*"],
    limit: 150,
    track: "all",
    budgetSec: Math.max(options.searchBudgetSec, 300),
  }).then((jobs) => jobs.map((raw) => ({ raw, origin: "Web keyword search" }) as SweepJob));

  const labels = ["Bdjobs target-role sweep", "LinkedIn target-role search", "Web keyword search"];
  const settled = await Promise.allSettled([bdjobsTask, linkedInTask, webTask]);

  const out: SweepJob[] = [];
  settled.forEach((s, i) => {
    if (s.status === "fulfilled") {
      console.log(`   [Personalized] ${labels[i]}: ${s.value.length} jobs`);
      out.push(...s.value);
    } else {
      console.warn(`   [Personalized] ${labels[i]} failed:`, s.reason);
    }
  });
  return out;
}
