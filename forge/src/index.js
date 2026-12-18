import api, { route } from "@forge/api";
import Resolver from "@forge/resolver";

const resolver = new Resolver();

function plainText(value) {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map(plainText).join(" ");
  if (typeof value === "object") {
    if (value.text) return value.text;
    return plainText(value.content || []);
  }
  return "";
}

function assessIssue(issue) {
  const fields = issue.fields || {};
  const summary = fields.summary || "";
  const description = plainText(fields.description);
  const labels = fields.labels || [];
  const checks = [
    {
      key: "specific-title",
      label: "Specific, actionable title",
      passed: summary.trim().length >= 18 && !/^(update|fix|task|issue|work|test)$/i.test(summary.trim()),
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
      passed: /acceptance criteria|definition of done|given .+ when .+ then|success criteria/i.test(description),
      detail: /acceptance criteria|definition of done|given .+ when .+ then|success criteria/i.test(description)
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

resolver.define("getIssueReview", async ({ context }) => {
  const issueKey = context?.extension?.issue?.key;
  if (!issueKey) {
    return { error: "Open a Jira issue to see its ComputeLess review." };
  }

  const response = await api.asUser().requestJira(
    route`/rest/api/3/issue/${issueKey}?fields=summary,description,status,issuetype,labels,updated`
  );

  if (!response.ok) {
    return { error: `Jira could not load issue ${issueKey} (HTTP ${response.status}). Check app permissions and try again.` };
  }

  const issue = await response.json();
  return assessIssue(issue);
});

function normalizeTitle(title) {
  return (title || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2 && !["the", "and", "for", "with", "from", "into", "this", "that"].includes(word));
}

function similarity(left, right) {
  const a = new Set(normalizeTitle(left));
  const b = new Set(normalizeTitle(right));
  if (!a.size || !b.size) return 0;
  const intersection = [...a].filter((word) => b.has(word)).length;
  return intersection / new Set([...a, ...b]).size;
}

export async function analyzeProjectWork(payload, context) {
  const projectKey = String(payload?.projectKey || context?.jira?.projectKey || "").trim().toUpperCase();
  if (!/^[A-Z][A-Z0-9_]{1,19}$/.test(projectKey)) {
    return { error: "Provide a valid Jira project key (for example, WEB)." };
  }

  const jql = `project = "${projectKey}" ORDER BY updated DESC`;
  const response = await api.asUser().requestJira(
    route`/rest/api/3/search/jql?jql=${jql}&maxResults=50&fields=summary,description,status,issuetype,labels,updated`
  );

  if (!response.ok) {
    return { error: `Jira could not search project ${projectKey} (HTTP ${response.status}). Check project access and app permissions.` };
  }

  const data = await response.json();
  const issues = data.issues || [];
  const pairs = [];

  for (let i = 0; i < issues.length; i += 1) {
    for (let j = i + 1; j < issues.length; j += 1) {
      const score = similarity(issues[i].fields?.summary, issues[j].fields?.summary);
      if (score >= 0.55) {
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

  pairs.sort((a, b) => b.similarity - a.similarity);
  const incomplete = issues
    .map(assessIssue)
    .filter((issue) => issue.passed < issue.total)
    .sort((a, b) => a.passed - b.passed);

  return {
    projectKey,
    sampleSize: issues.length,
    totalMatchingIssues: data.total ?? issues.length,
    scope: "Up to 50 most recently updated issues. Similarity is based on title-word overlap only.",
    potentialOverlap: pairs.slice(0, 10),
    issuesWithContextGaps: incomplete.slice(0, 10).map((issue) => ({
      key: issue.key,
      summary: issue.summary,
      missing: issue.checks.filter((check) => !check.passed).map((check) => check.label)
    })),
    caveat: "These are signals for human review, not confirmed duplicates. No AI token usage, energy use, or compute savings are measured by this analysis."
  };
}

export const handler = resolver.getDefinitions();
