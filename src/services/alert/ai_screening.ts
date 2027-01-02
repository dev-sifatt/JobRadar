import { generateWithGemini, isGeminiAvailable } from "../ai/gemini";
import { ALERT_CANDIDATE, describeCandidateForPrompt } from "./candidate_profile";
import { AlertCategoryId, getCategoryMeta, isBankEmployer } from "./alert_categories";
import { detectRequiredExperienceYears } from "./eligibility_rules";
import { MIN_MONTHLY_SALARY_BDT } from "../jobs/blocked_jobs";

const MAX_ALERT_REQUIRED_EXPERIENCE_YEARS = Math.min(2, ALERT_CANDIDATE.maxRequiredExperienceYears);

export interface AiScreenInput {
  key: string;
  title: string;
  company: string;
  location: string;
  category: AlertCategoryId;
  isBangladesh: boolean;
  description: string;
}

export interface AiScreenVerdict {
  roleRelevant: boolean;
  isJobVacancy: boolean;
  geoEligible: boolean;
  experienceOk: boolean;
  educationOk: boolean;
  cgpaOk: boolean;
  genderOk: boolean;
  wantedOk: boolean;
  passed: boolean;
  reason: string;
}

// Requirements and location rules often sit in the middle or at the end of a posting, so keep generous head & tail windows
const DESC_HEAD_CHARS = 5000;
const DESC_TAIL_CHARS = 2500;

function clipDescription(description: string): string {
  if (description.length <= DESC_HEAD_CHARS + DESC_TAIL_CHARS) return description;
  return `${description.slice(0, DESC_HEAD_CHARS)} [...] ${description.slice(-DESC_TAIL_CHARS)}`;
}

function isBankJob(job: AiScreenInput): boolean {
  return job.category === "banking" || isBankEmployer(job.company, job.title);
}

function buildPrompt(batch: AiScreenInput[]): string {
  const jobs = batch.map((j, i) => ({
    id: i + 1,
    title: j.title,
    company: j.company,
    // A bare "Bangladesh" (or synthetic "Bangladesh (Hybrid / Remote)") is a missing/unverified location
    location:
      j.isBangladesh && /^\s*(?:bangladesh(?:\s*\(hybrid\s*\/\s*remote\))?|বাংলাদেশ)\s*$/i.test(j.location)
        ? "Not stated"
        : j.location,
    category: getCategoryMeta(j.category).label,
    based_in_bangladesh: j.isBangladesh,
    is_bank: isBankJob(j),
    description: clipDescription(j.description || ""),
  }));

  return `You screen job postings for ONE specific candidate and decide whether each job is in the candidate's target fields and eligible to apply for.
Read the job description and judge the actual duties. A matching word in the title or skills list alone is not enough.

CANDIDATE
${describeCandidateForPrompt()}

CHECKS (answer each per job).
1. roleRelevant: TRUE only when the job's main duties are directly related to AI engineering / applied AI, LLM or RAG engineering, AI agents, backend software engineering, data engineering, data analytics / BI, data science, or machine learning. Full-stack roles qualify only when backend engineering is a substantial part of the work. Read the responsibilities and required skills in the description. FALSE for unrelated banking/finance, business operations, sales, support, teaching, security, frontend-only, mobile-only, QA-only, generic DevOps/cloud, data entry, data labeling/annotation, or AI-training/evaluator jobs. A role is not relevant just because the description mentions AI, Python, SQL, or another target skill in passing. If the description is missing or too thin to establish the work (e.g. a placeholder such as "Verified LinkedIn opening: ..."), judge from the title and listed category instead: TRUE when the title clearly names one of the target roles above, FALSE only when the title itself is unrelated or the description clearly shows unrelated duties.
2. isJobVacancy: an employer is hiring for a real position (not an article, course, guide, listing page, or ad for a product).
3. geoEligible: someone who lives in Dhaka city and CANNOT work outside it can get this job.
   For jobs in Bangladesh: TRUE if the work is in Dhaka city or from home. Also TRUE for "Anywhere in Bangladesh" / nationwide postings (the placement may be in Dhaka), and when the location is "Not stated" and the description names no work place: never fail a job just because its location is missing. FALSE if the job must be based, posted or regularly travelled for outside Dhaka city (Gazipur, Narayanganj, Savar and Tongi count as outside).
   For jobs outside Bangladesh, TRUE only when at least one of these holds:
   (a) the location names no specific country or city ("Remote", "Worldwide", "Anywhere", "Global") and the posting sets no country restriction;
   (b) the posting says it hires from anywhere / worldwide / in Asia or Bangladesh, or takes international contractors from any country;
   (c) it explicitly requires Bengali / Bangla speakers, or explicitly offers visa sponsorship to international applicants.
   Otherwise FALSE. A job listed under a specific foreign country or city (e.g. "Campinas, Brazil", "Denver, CO", "Egypt") is restricted to that place unless (b) or (c) applies, even if it is remote. A description that never says where applicants may live does NOT satisfy (b). Also FALSE for US only, EU/UK right to work, India only, pay quoted only in another country's local currency, a team limited to one country ("join our US team"), or security clearance.
   IMPORTANT: Always trust explicit country restrictions inside the job description (e.g. "India only", "Eligible locations: India", "US residents only") over the location field — if the description restricts the role to another country, geoEligible MUST be FALSE even if based_in_bangladesh is true.
4. experienceOk: compare the MINIMUM required years with ${MAX_ALERT_REQUIRED_EXPERIENCE_YEARS}, never with the candidate's own years. FALSE when the minimum is greater than ${MAX_ALERT_REQUIRED_EXPERIENCE_YEARS} or the role is explicitly senior/lead/principal/head level.
   Examples: "2 years" → TRUE, "3 years" → FALSE, "at least 3 years" → FALSE, "3-5 years" → FALSE, "3+ years" → FALSE, "4 years" → FALSE, "5+ years" → FALSE.
   Age limits are not experience. "Preferred" experience never fails.
5. educationOk: FALSE only if the posting REQUIRES a field the candidate clearly lacks and leaves no room for Physics or Computer Science (e.g. "BBA/MBA in Finance", "B.Pharm", "MBBS", "B.Sc. in Civil Engineering", "LLB", "CA/ACCA", "Diploma in Engineering only", "Hifz").
   TRUE for: any discipline; any Bachelor's/Master's; science / STEM / "Science or Mathematics" (Physics IS a science); Physics; CSE / CS / IT / ICT / Software / EEE / ETE / "Computer Science & Engineering", including "B.Sc. in CSE" or "Bachelor's in CSE/EEE" (the candidate's M.Sc. in Computer Science is accepted for these by most employers); "or related / equivalent field".
6. cgpaOk: FALSE only if a MANDATORY minimum CGPA of ${ALERT_CANDIDATE.education.bachelorCgpaBelow.toFixed(2)} or higher (4.00 scale), or First Class / First Division, is required for the Bachelor's degree specifically or for ALL academic levels / every exam.
   TRUE for: SSC/HSC GPA rules (5.00 scale); Master's-only CGPA rules; "no third class/division"; "at least one / two first divisions" (the candidate's SSC/HSC results can satisfy these); "preferred" CGPA; a CGPA below ${ALERT_CANDIDATE.education.bachelorCgpaBelow.toFixed(2)} (e.g. 2.50, 2.75).
7. genderOk: FALSE only if the posting accepts female applicants only. "Male/Female", "female candidates are encouraged / preferred" or no mention → TRUE.
8. wantedOk: the candidate refuses some jobs. FALSE if any of these apply:
   (a) the employer is in the garments / apparel, textile, poultry or power-generation industry, or a background in one is asked;
   (b) beauty parlour or salon work;
   (c) routine clerical or counter work: data entry, computer operator or typist, office assistant, receptionist / front desk, call centre or telecalling, showroom or retail counter sales, medical information officer, or a job whose ONLY stated skill is MS Word / Excel. These are NOT in (c) and stay TRUE: MIS / data / reporting, HR, admin, operations and trainee officer roles. When unsure, TRUE;
   (d) it requires 2 or more years of DevOps experience;
   (e) it is a UI/UX, graphic or other design role;
   (f) the posting says it no longer accepts applications;
   (g) it is a sales or marketing role of any kind: its title or main duties are selling, sales targets, business development, lead generation, digital or field marketing, SEO / paid ads or brand promotion. A developer or data role on a sales or marketing product is NOT in (g);
   (h) the highest monthly salary it states is below Tk ${MIN_MONTHLY_SALARY_BDT} (BDT). A salary that is unstated, negotiable, only a minimum, or in another currency is NOT in (h);
   (i) it is posted by the platform "SME Careers";
   (j) it is a customer service or customer support role of any kind: customer service / care / support / success / experience, client service, call or contact centre, helpline, live chat or support agent. This applies to bank jobs too;
   (k) it is a teaching profession role (school, college, university, coaching centre, lecturer, teacher, instructor, professor, academic coordinator, teaching assistant, classroom tutor). AI-training "AI Tutor" gigs on Outlier/Mindrift are NOT in (k);
   (l) it is a cybersecurity role (cyber security, information security, InfoSec, SOC, SIEM, VAPT, pen-testing, AppSec, DevSecOps, IAM, threat hunting, incident response, ISO 27001, vulnerability/security analyst or engineer);
   (m) it is a managerial role (Manager, Assistant Manager, Deputy Manager, Branch/Project/Product/Operations/Engineering/Relationship Manager, Supervisor, Superintendent, or a role whose primary duty is managing people, budgets, or hiring). Entry-level Management Trainee / MTO / Management Associate programs are NOT in (m);
   (n) it is a research project role (Research Project, Research Assistant / Associate / Fellow / Officer / Coordinator, Project Fellow, grant-funded or university/NGO study project role, postdoc).
   Bank jobs ("is_bank": true) are exempt from (a), (b) and (c) only.
   CRITICAL: Read the ENTIRE description carefully for required years of experience, including middle and end sections ("Qualifications", "Requirements", "What you bring"). If it requires more than ${MAX_ALERT_REQUIRED_EXPERIENCE_YEARS} years of experience (e.g. "3+ years", "4+ years", "5+ years", "at least 5 years"), experienceOk MUST be FALSE.
passed = all eight are TRUE.
reason = one short sentence naming the blocker, or "Eligible".

JOBS
${JSON.stringify(jobs, null, 1)}

Respond with a JSON array only, one object per job in the same order:
[{"id":1,"roleRelevant":true,"isJobVacancy":true,"geoEligible":true,"experienceOk":true,"educationOk":true,"cgpaOk":true,"genderOk":true,"wantedOk":true,"passed":true,"reason":"Eligible"}]`;
}

function parseVerdicts(raw: string, size: number): Array<AiScreenVerdict | null> {
  const clean = raw.replace(/```json/gi, "").replace(/```/g, "").trim();
  const start = clean.indexOf("[");
  const end = clean.lastIndexOf("]");
  if (start === -1 || end === -1) return new Array(size).fill(null);

  let parsed: unknown;
  try {
    parsed = JSON.parse(clean.slice(start, end + 1));
  } catch {
    return new Array(size).fill(null);
  }
  if (!Array.isArray(parsed)) return new Array(size).fill(null);

  const out: Array<AiScreenVerdict | null> = new Array(size).fill(null);
  parsed.forEach((item: Record<string, unknown>, i: number) => {
    const idx = typeof item?.id === "number" ? item.id - 1 : i;
    if (idx < 0 || idx >= size) return;
    const bool = (v: unknown, fallback = true) => (typeof v === "boolean" ? v : fallback);
    const isJobVacancy = bool(item.isJobVacancy);
    const geoEligible = bool(item.geoEligible, false);
    const experienceOk = bool(item.experienceOk);
    const educationOk = bool(item.educationOk);
    const cgpaOk = bool(item.cgpaOk);
    const genderOk = bool(item.genderOk);
    const wantedOk = bool(item.wantedOk);
    const roleRelevant = bool(item.roleRelevant, false);
    const passed =
      roleRelevant && isJobVacancy && geoEligible && experienceOk && educationOk && cgpaOk && genderOk && wantedOk && bool(item.passed);
    out[idx] = {
      roleRelevant,
      isJobVacancy,
      geoEligible,
      experienceOk,
      educationOk,
      cgpaOk,
      genderOk,
      wantedOk,
      passed,
      reason: typeof item.reason === "string" ? item.reason.trim().slice(0, 240) : passed ? "Eligible" : "Not eligible",
    };
  });
  return out;
}

/**
 * The model sometimes fails "3+ years" by comparing it with the candidate's own experience.
 * When the posting's stated minimum is within the limit, the number wins.
 */
export function applyExperienceLimit(verdict: AiScreenVerdict, description: string): AiScreenVerdict {
  if (verdict.experienceOk) return verdict;
  const required = detectRequiredExperienceYears(description);
  if (!required || required.years > MAX_ALERT_REQUIRED_EXPERIENCE_YEARS) return verdict;
  const { roleRelevant, isJobVacancy, geoEligible, educationOk, cgpaOk, genderOk, wantedOk } = verdict;
  const passed = roleRelevant && isJobVacancy && geoEligible && educationOk && cgpaOk && genderOk && wantedOk;
  return { ...verdict, experienceOk: true, passed, reason: passed ? "Eligible" : verdict.reason };
}

/** The bank exemption covers the industry, parlour and clerical rules only; every other refusal stands. */
export function applyBankExemption(verdict: AiScreenVerdict, job: AiScreenInput): AiScreenVerdict {
  if (
    verdict.wantedOk ||
    !isBankJob(job) ||
    /devops|design|accepting|closed|filled|sales|selling|marketing|business development|salary|sme careers|customer|client service|call cent|contact cent|helpline|support agent|teach|lectur|instructor|professor|tutor|cyber|infosec|security|soc\b|siem|vapt|pen[\s-]?test|manager|supervis|research project|research (?:assistant|associate|fellow|officer)|grant|postdoc/i.test(
      verdict.reason
    )
  ) {
    return verdict;
  }
  const { roleRelevant, isJobVacancy, geoEligible, experienceOk, educationOk, cgpaOk, genderOk } = verdict;
  const passed = roleRelevant && isJobVacancy && geoEligible && experienceOk && educationOk && cgpaOk && genderOk;
  return { ...verdict, wantedOk: true, passed, reason: passed ? "Eligible" : verdict.reason };
}

const RETRY_PAUSE_MS = 15000;

/**
 * Screens jobs in batches. Returns a verdict per key, or null when the AI could not
 * evaluate that job (unavailable, quota, parse error, or the deadline was reached).
 */
export async function screenJobsWithAI(
  inputs: AiScreenInput[],
  options: { batchSize?: number; deadlineAt?: number; delayMs?: number } = {}
): Promise<Map<string, AiScreenVerdict | null>> {
  const results = new Map<string, AiScreenVerdict | null>();
  if (inputs.length === 0) return results;
  if (!isGeminiAvailable()) {
    for (const j of inputs) results.set(j.key, null);
    return results;
  }

  // Jobs left without a verdict (all models busy, or an unreadable answer) are asked again in
  // smaller batches after a short pause
  const firstSize = Math.max(1, options.batchSize || 5);
  const outOfTime = () => !!options.deadlineAt && Date.now() > options.deadlineAt;
  let pending = inputs;

  for (const [round, batchSize] of [firstSize, Math.min(firstSize, 2), 1].entries()) {
    if (pending.length === 0 || outOfTime()) break;
    if (round > 0) {
      console.log(`[AI Screening] Retrying ${pending.length} job(s) without a verdict (attempt ${round + 1}/3)...`);
      await new Promise((r) => setTimeout(r, RETRY_PAUSE_MS));
    }

    for (let i = 0; i < pending.length && !outOfTime(); i += batchSize) {
      const batch = pending.slice(i, i + batchSize);
      let verdicts: Array<AiScreenVerdict | null> = new Array(batch.length).fill(null);
      try {
        const raw = await generateWithGemini({
          prompt: buildPrompt(batch),
          temperature: 0.1,
          maxTokens: 320 * batch.length + 300,
          timeoutMs: 40000,
          responseMimeType: "application/json",
          deadlineAt: options.deadlineAt,
        });
        if (raw) verdicts = parseVerdicts(raw, batch.length);
      } catch (err) {
        console.warn("[AI Screening] Batch failed:", err instanceof Error ? err.message : err);
      }

      batch.forEach((j, idx) => {
        const v = verdicts[idx];
        if (v) results.set(j.key, applyBankExemption(applyExperienceLimit(v, j.description), j));
      });
      if (options.delayMs) await new Promise((r) => setTimeout(r, options.delayMs));
    }
    pending = pending.filter((j) => !results.has(j.key));
  }

  for (const j of pending) results.set(j.key, null);
  return results;
}
