import api, { route } from "@forge/api";
import Resolver from "@forge/resolver";
import { assessIssue, findPotentialOverlap } from "./analysis.js";

const resolver = new Resolver();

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

  return assessIssue(await response.json());
});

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
  const incomplete = issues
    .map(assessIssue)
    .filter((issue) => issue.passed < issue.total)
    .sort((a, b) => a.passed - b.passed);

  return {
    projectKey,
    sampleSize: issues.length,
    hasMore: Boolean(data.nextPageToken),
    scope: "Up to 50 most recently updated issues. Similarity is based on title-word overlap only.",
    potentialOverlap: findPotentialOverlap(issues),
    issuesWithContextGaps: incomplete.slice(0, 10).map((issue) => ({
      key: issue.key,
      summary: issue.summary,
      missing: issue.checks.filter((check) => !check.passed).map((check) => check.label)
    })),
    caveat: "These are signals for human review, not confirmed duplicates. No AI token usage, energy use, or compute savings are measured by this analysis."
  };
}

export const handler = resolver.getDefinitions();
