"use client";

import React from "react";

interface FormattedJobContentProps {
  content?: string | null;
  className?: string;
  accentColor?: "teal" | "emerald" | "blue" | "purple";
}

// Common headings patterns in job postings (English & Bengali)
const HEADING_REGEX = /^(?:#+\s*|\*\*)?(?:About the (?:Role|Job|Position|Company)|Job (?:Overview|Description|Summary)|Role (?:Overview|Summary)|Key Responsibilities|Core Responsibilities|Responsibilities|Requirements|Minimum Qualifications|Qualifications|Preferred Qualifications|What (?:We're Looking For|You'll Do|You Bring)|Key Skills|Skills Required|Eligibility Criteria|Educational Qualifications?|Experience Required|Benefits & Perks|Perks & Benefits|What We Offer|How to Apply|Application Process|Important Instructions|বিশেষ দ্রষ্টব্য|শিক্ষাগত যোগ্যতা|দায়িত্বসমূহ|অভিজ্ঞতা|আবেদন পদ্ধতি|সুবিধাসমূহ)(?:\*\*|:)?$/i;

const BULLET_REGEX = /^[\s\t]*(?:[-*•✔✓►▪▫]|\d+[.)])\s+(.+)$/;

function renderInlineStyledText(text: string, _accent: string) {
  // Decode common HTML entities
  const cleaned = text
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

  // Parse **bold** and `code`
  const parts: React.ReactNode[] = [];
  let remaining = cleaned;
  let keyIdx = 0;

  while (remaining.length > 0) {
    const boldMatch = remaining.match(/\*\*(.+?)\*\*/);
    const codeMatch = remaining.match(/`([^`]+)`/);

    let first: { type: "bold" | "code"; index: number; length: number; text: string } | null = null;

    if (boldMatch && boldMatch.index !== undefined) {
      first = { type: "bold", index: boldMatch.index, length: boldMatch[0].length, text: boldMatch[1] };
    }

    if (codeMatch && codeMatch.index !== undefined) {
      if (!first || codeMatch.index < first.index) {
        first = { type: "code", index: codeMatch.index, length: codeMatch[0].length, text: codeMatch[1] };
      }
    }

    if (!first) {
      parts.push(remaining);
      break;
    }

    if (first.index > 0) {
      parts.push(remaining.slice(0, first.index));
    }

    if (first.type === "bold") {
      parts.push(
        <strong key={`b-${keyIdx++}`} className="font-semibold text-white">
          {first.text}
        </strong>
      );
    } else if (first.type === "code") {
      parts.push(
        <code key={`c-${keyIdx++}`} className="px-1.5 py-0.5 rounded bg-slate-800 text-teal-300 font-mono text-xs">
          {first.text}
        </code>
      );
    }

    remaining = remaining.slice(first.index + first.length);
  }

  return parts;
}

function decodeEntities(input: string): string {
  return input
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&#x27;|&apos;/gi, "'")
    .replace(/&mdash;/gi, "—")
    .replace(/&ndash;/gi, "–")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
}

function normalizeJobHtml(content: string): string {
  // Decode entities first (handles double-escaped HTML like &lt;h2&gt; and &amp;)
  let s = decodeEntities(content).replace(/\r\n/g, "\n");

  // Drop scripts/styles entirely
  s = s.replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ");

  // Preserve headings h1-h6 (even with class / data-* attributes) as markdown headings
  s = s.replace(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi, (_, inner: string) => {
    const clean = inner.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    return clean ? `\n\n## ${clean}\n\n` : "\n";
  });

  // Preserve list items (even with attributes like <li data-section-id="...">)
  s = s.replace(/<li[^>]*>/gi, "\n- ");
  s = s.replace(/<\/li>/gi, "");

  // Convert block / break tags to clean line breaks
  s = s
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(?:p|div|section|article|header|footer|ul|ol|blockquote|tr|table)>/gi, "\n\n")
    .replace(/<hr[^>]*\/?>/gi, "\n\n");

  // Preserve inline bold markers cleanly when closed
  s = s.replace(/<(?:strong|b)(?:\s[^>]*)?>([^<]+)<\/(?:strong|b)>/gi, (_, inner: string) => {
    const text = inner.trim();
    return text ? `**${text}**` : "";
  });

  // Strip ALL remaining HTML tags (including attributes)
  s = s.replace(/<\/?[a-z][a-z0-9-]*(?:\s[^>]*)?\/?>/gi, "");

  // Strip any truncated mid-tag fragment at the very end (e.g. '<strong data-start="32')
  s = s.replace(/<\/?[a-z][a-z0-9-]*(?:\s[^>]*)?$/i, "");

  // Clean up redundant whitespace
  s = s.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n");
  return s.trim();
}

export function FormattedJobContent({
  content,
  className = "",
  accentColor = "teal"
}: FormattedJobContentProps) {
  if (!content || !content.trim()) {
    return <p className="text-xs text-slate-400 italic">No description details provided.</p>;
  }

  const normalized = normalizeJobHtml(content);

  const rawLines = normalized.split("\n");

  type Section =
    | { type: "heading"; text: string }
    | { type: "paragraph"; text: string }
    | { type: "bullets"; items: string[] };

  const sections: Section[] = [];
  let currentBullets: string[] = [];

  const flushBullets = () => {
    if (currentBullets.length > 0) {
      sections.push({ type: "bullets", items: [...currentBullets] });
      currentBullets = [];
    }
  };

  for (let i = 0; i < rawLines.length; i++) {
    const rawLine = rawLines[i].trim();
    if (!rawLine) {
      flushBullets();
      continue;
    }

    // 1. Check for heading (Markdown # or matches known section headers or ends with colon on short line)
    const isMarkdownHeading = rawLine.startsWith("#");
    const isExplicitHeading = HEADING_REGEX.test(rawLine);
    const isShortColonedHeader =
      rawLine.endsWith(":") &&
      rawLine.length < 50 &&
      !rawLine.includes("http") &&
      !rawLine.toLowerCase().startsWith("note:") &&
      !rawLine.toLowerCase().startsWith("deadline:") &&
      !rawLine.toLowerCase().startsWith("salary:");

    if (isMarkdownHeading || isExplicitHeading || isShortColonedHeader) {
      flushBullets();
      const cleanHeading = rawLine
        .replace(/^#+\s*/, "")
        .replace(/^\*\*/, "")
        .replace(/\*\*$/, "")
        .replace(/:$/, "")
        .trim();

      sections.push({ type: "heading", text: cleanHeading });
      continue;
    }

    // 2. Check for bullet line
    const bulletMatch = rawLine.match(BULLET_REGEX);
    if (bulletMatch) {
      currentBullets.push(bulletMatch[1].trim());
      continue;
    }

    // 3. Fallback: Paragraph
    flushBullets();

    // If paragraph is very long with multiple sentences ending in period followed by capital letter,
    // we can split into logical chunks or keep as comfortable paragraph
    sections.push({ type: "paragraph", text: rawLine });
  }

  flushBullets();

  const accentClasses = {
    teal: {
      heading: "text-teal-300 border-teal-500/20",
      bulletDot: "bg-teal-400 shadow-[0_0_8px_rgba(20,184,166,0.6)]",
      badge: "bg-teal-500/10 text-teal-300 border-teal-500/30",
    },
    emerald: {
      heading: "text-emerald-300 border-emerald-500/20",
      bulletDot: "bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.6)]",
      badge: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
    },
    blue: {
      heading: "text-blue-300 border-blue-500/20",
      bulletDot: "bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.6)]",
      badge: "bg-blue-500/10 text-blue-300 border-blue-500/30",
    },
    purple: {
      heading: "text-purple-300 border-purple-500/20",
      bulletDot: "bg-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.6)]",
      badge: "bg-purple-500/10 text-purple-300 border-purple-500/30",
    },
  }[accentColor];

  return (
    <div className={`space-y-4 text-sm leading-relaxed text-slate-200 ${className}`}>
      {sections.map((sec, idx) => {
        if (sec.type === "heading") {
          return (
            <div key={idx} className={`pt-3 pb-1 border-b ${accentClasses.heading} flex items-center gap-2`}>
              <span className={`h-2 w-2 rounded-full ${accentClasses.bulletDot}`} />
              <h4 className="font-bold text-sm tracking-wide uppercase">
                {sec.text}
              </h4>
            </div>
          );
        }

        if (sec.type === "bullets") {
          return (
            <ul key={idx} className="space-y-2.5 my-2 pl-1 sm:pl-2">
              {sec.items.map((bullet, bIdx) => (
                <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed group">
                  <span className={`h-1.5 w-1.5 rounded-full ${accentClasses.bulletDot} shrink-0 mt-2 transition-transform group-hover:scale-125`} />
                  <div className="flex-1">
                    {renderInlineStyledText(bullet, accentColor)}
                  </div>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p
            key={idx}
            className="text-xs sm:text-sm text-slate-300 leading-relaxed my-2"
          >
            {renderInlineStyledText(sec.text, accentColor)}
          </p>
        );
      })}
    </div>
  );
}
