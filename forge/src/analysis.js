const GENERIC_TITLES = /^(update|fix|task|issue|work|test)$/i;
const ACCEPTANCE_PATTERN = /acceptance criteria|definition of done|given .+ when .+ then|success criteria/i;
const STOP_WORDS = new Set(["the", "and", "for", "with", "from", "into", "this", "that"]);

export function plainText(value) {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map(plainText).join(" ").replace(/\\s+/g, " ").trim();
  if (typeof value === "object") {
    if (value.text) return value.text;
    return plainText(value.content || []);
  }
  return "";
}

export function assessIssue(issue) {
  const fields = issue.fields || {};
  const summary = fields.summary || "";
  const description = plainText(fields.description);
  const labels = fields.labels || [];
  const hasAcceptanceCriteria = ACCEPTANCE_PATTERN.test(description);
  const checks = [
    {
      key: "specific-title",
      label: "Specific, actionable title",
      passed: summary.trim().length >= 18 && !GENERIC_TITLES.test(summary.trim()),
      detail: summary.trim().length >= 18
        ? "The title contains enough detail to identify the work."
        : "The title may be too short to communicate the work clearly."
    },
    {
      key: "description",
      label: "Useful description",
      passed: description.trim().length >= 80,
      detail: description.trim().length >= 80
        ? "A description is present with useful context."
        : "Add context about the problem, expected outcome, and constraints."
    },
    {
      key: "labels",
      label: "Discoverable labels",
      passed: labels.length > 0,
      detail: labels.length > 0
        ? `Issue has ${labels.length} label(s).`
        : "No labels are attached; consider adding the team's agreed labels."
    },
    {
      key: "acceptance",
      label: "Acceptance criteria",
      passed: hasAcceptanceCriteria,
      detail: hasAcceptanceCriteria
        ? "The description appears to include success criteria."
        : "Make the expected result testable by adding acceptance criteria."
    }
  ];

  return {
    key: issue.key,
    summary,
    issueType: fields.issuetype?.name || "Unknown",
    status: fields.status?.name || "Unknown",
    updated: fields.updated || null,
    checks,
    passed: checks.filter((check) => check.passed).length,
    total: checks.length
  };
}

export function normalizeTitle(title) {
  return (title || "")
    .toLowerCase()
    .replace(/[^a-z0-9\\s]/g, " ")
    .split(/\\s+/)
    .filter((word) => word.length > 2 && !STOP_WORDS.has(word));
}

export function titleSimilarity(left, right) {
  const a = new Set(normalizeTitle(left));
  const b = new Set(normalizeTitle(right));
  if (!a.size || !b.size) return 0;
  const intersection = [...a].filter((word) => b.has(word)).length;
  return intersection / new Set([...a, ...b]).size;
}

export function findPotentialOverlap(issues, threshold = 0.55) {
  const pairs = [];
  for (let i = 0; i < issues.length; i += 1) {
    for (let j = i + 1; j < issues.length; j += 1) {
      const score = titleSimilarity(issues[i].fields?.summary, issues[j].fields?.summary);
      if (score >= threshold) {
        pairs.push({
          similarity: Math.round(score * 100),
          issues: [
            { key: issues[i].key, summary: issues[i].fields?.summary || "" },
            { key: issues[j].key, summary: issues[j].fields?.summary || "" }
          ]
        });
      }
    }
  }
  return pairs.sort((a, b) => b.similarity - a.similarity).slice(0, 10);
}
