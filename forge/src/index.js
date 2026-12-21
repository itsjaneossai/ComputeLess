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

export async function listAccessibleProjects(payload = {}) {
  const requestedLimit = Number(payload?.maxResults);
  const maxResults = Number.isFinite(requestedLimit) && requestedLimit > 0
    ? Math.min(Math.floor(requestedLimit), 50)
    : 50;
  const response = await api.asUser().requestJira(
    route`/rest/api/3/project/search?maxResults=${maxResults}`
  );

  if (!response.ok) {
    return { error: `Jira could not list accessible projects (HTTP ${response.status}). Check project access and app permissions.` };
  }

  const data = await response.json();
  const projects = (data.values || []).map((project) => ({
    key: project.key,
    name: project.name,
    projectType: project.projectTypeKey || "Unknown"
  }));

  return {
    totalReturned: projects.length,
    hasMore: Boolean(data.isLast === false),
    projects,
    instruction: "Ask the user which project key they want reviewed. Do not guess."
  };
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
  const reviewed = issues.map(assessIssue);
  const incomplete = reviewed
    .filter((issue) => issue.passed < issue.total)
    .sort((a, b) => a.passed - b.passed);
  const activeContextGaps = incomplete.filter((issue) => issue.workflowState === "active");
  const retrospectiveContextGaps = incomplete.filter((issue) => issue.workflowState === "completed");
  const unknownStatusContextGaps = incomplete.filter((issue) => issue.workflowState === "unknown");
  const overlapCandidates = findPotentialOverlap(issues);
  const overlapGroups = {
    currentOpportunities: overlapCandidates.filter((pair) => pair.classification === "current-opportunity"),
    retrospectiveLessons: overlapCandidates.filter((pair) => pair.classification === "retrospective"),
    needsVerification: overlapCandidates.filter((pair) => pair.classification === "needs-verification")
  };

  return {
    projectKey,
    sampleSize: issues.length,
    hasMore: Boolean(data.nextPageToken),
    scope: "Up to 50 most recently updated issues. Similarity is based on title-word overlap only.",
    statusSummary: {
      active: reviewed.filter((issue) => issue.workflowState === "active").length,
      completed: reviewed.filter((issue) => issue.workflowState === "completed").length,
      unknown: reviewed.filter((issue) => issue.workflowState === "unknown").length
    },
    potentialOverlap: overlapCandidates,
    overlapGroups,
    issuesWithContextGaps: incomplete.slice(0, 10).map((issue) => ({
      key: issue.key,
      summary: issue.summary,
      status: issue.status,
      statusCategory: issue.statusCategory,
      workflowState: issue.workflowState,
      actionableNow: issue.actionableNow,
      workflowReason: issue.workflowReason,
      missing: issue.checks.filter((check) => !check.passed).map((check) => check.label)
    })),
    priorityGroups: {
      activeOpportunities: activeContextGaps.slice(0, 10).map((issue) => ({
        key: issue.key,
        summary: issue.summary,
        status: issue.status,
        statusCategory: issue.statusCategory,
        workflowState: issue.workflowState,
        actionableNow: true,
        workflowReason: issue.workflowReason,
        missing: issue.checks.filter((check) => !check.passed).map((check) => check.label)
      })),
      retrospectiveLessons: retrospectiveContextGaps.slice(0, 10).map((issue) => ({
        key: issue.key,
        summary: issue.summary,
        status: issue.status,
        statusCategory: issue.statusCategory,
        workflowState: issue.workflowState,
        actionableNow: false,
        workflowReason: issue.workflowReason,
        missing: issue.checks.filter((check) => !check.passed).map((check) => check.label)
      })),
      statusNeedsVerification: unknownStatusContextGaps.slice(0, 10).map((issue) => ({
        key: issue.key,
        summary: issue.summary,
        status: issue.status,
        statusCategory: issue.statusCategory,
        workflowState: issue.workflowState,
        actionableNow: false,
        missing: issue.checks.filter((check) => !check.passed).map((check) => check.label)
      }))
    },
    interpretationRules: {
      workflowStateIsAuthoritative: true,
      contextGapIsIndependentOfWorkflowState: true,
      currentOverlapRequiresBothActive: true,
      unknownNeverActionable: true,
      instruction: "Use overlapGroups as the authoritative grouping. Do not reclassify issues from status names or recency. A pair is a current opportunity only when both issues have workflowState active and bothActionable true. If either issue is unknown, classify the pair as needsVerification. Context gaps do not determine workflow state."
    },
    caveat: "These are signals for human review, not confirmed duplicates. Workflow classifications are computed by the action; unknown statuses are never treated as active. No AI token usage, energy use, or compute savings are measured by this analysis."
  };
}

export const handler = resolver.getDefinitions();
