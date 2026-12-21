import test from "node:test";
import assert from "node:assert/strict";
import { assessIssue, explainWorkflowState, findPotentialOverlap, getWorkflowState, plainText, titleSimilarity } from "../src/analysis.js";

test("plainText extracts nested Jira rich-text content", () => {
  const adf = { content: [{ content: [{ text: "Expected result" }] }, { text: " and constraints" }] };
  assert.equal(plainText(adf), "Expected result and constraints");
});

test("issue review reports missing context without inventing measurements", () => {
  const review = assessIssue({
    key: "WEB-1",
    fields: { summary: "Fix", description: "", labels: [] }
  });
  assert.equal(review.total, 4);
  assert.equal(review.passed, 0);
  assert.equal(review.checks.find((item) => item.key === "acceptance").passed, false);
});

test("issue review recognizes written acceptance criteria", () => {
  const review = assessIssue({
    key: "WEB-2",
    fields: {
      summary: "Add account recovery email flow",
      description: "Acceptance criteria: users can request a recovery email and complete the process.",
      labels: ["authentication"]
    }
  });
  assert.equal(review.checks.find((item) => item.key === "acceptance").passed, true);
});

test("title similarity ignores common filler words and punctuation", () => {
  assert.equal(titleSimilarity("Build the account recovery flow", "Build account recovery flow!"), 1);
});

test("overlap results preserve each issue's status and actionability", () => {
  const issues = [
    { key: "WEB-1", fields: { summary: "Improve account recovery email flow", status: { name: "Done", statusCategory: { key: "done" } } } },
    { key: "WEB-2", fields: { summary: "Improve account recovery email flow", status: { name: "In Progress", statusCategory: { key: "indeterminate" } } } }
  ];
  const pairs = findPotentialOverlap(issues);
  assert.equal(pairs.length, 1);
  assert.equal(pairs[0].issues[0].status, "Done");
  assert.equal(pairs[0].issues[0].workflowState, "completed");
  assert.equal(pairs[0].issues[0].actionableNow, false);
  assert.equal(pairs[0].issues[1].workflowState, "active");
  assert.equal(pairs[0].bothActionable, false);
});

test("workflow state uses Jira status category and safe name fallbacks", () => {
  assert.equal(getWorkflowState({ name: "Resolved", statusCategory: { key: "done" } }), "completed");
  assert.equal(getWorkflowState({ name: "In Progress", statusCategory: { key: "indeterminate" } }), "active");
  assert.equal(getWorkflowState({ name: "Custom workflow state" }), "unknown");
});

test("overlap results are candidate pairs, capped at ten", () => {
  const issues = Array.from({ length: 7 }, (_, index) => ({
    key: `WEB-${index + 1}`,
    fields: { summary: "Improve account recovery email flow" }
  }));
  const pairs = findPotentialOverlap(issues);
  assert.equal(pairs.length, 10);
  assert.equal(pairs[0].similarity, 100);
});

test("workflow explanation distinguishes category evidence from status-name fallback", () => {
  assert.match(explainWorkflowState({ name: "In Progress" }, "unknown"), /did not provide a recognised statusCategory/);
  assert.match(explainWorkflowState({ name: "Resolved" }, "completed"), /status name/);
  assert.match(explainWorkflowState({ name: "In Progress", statusCategory: { key: "indeterminate" } }, "active"), /statusCategory is indeterminate/);
});

test("overlap classification never treats an unknown issue as a current opportunity", () => {
  const issues = [
    { key: "WEB-1", fields: { summary: "Improve account recovery email flow", status: { name: "Awaiting information" } } },
    { key: "WEB-2", fields: { summary: "Improve account recovery email flow", status: { name: "In Progress", statusCategory: { key: "indeterminate" } } } }
  ];
  const [pair] = findPotentialOverlap(issues);
  assert.equal(pair.bothActionable, false);
  assert.equal(pair.classification, "needs-verification");
  assert.equal(pair.issues[0].workflowState, "unknown");
  assert.equal(pair.issues[1].workflowState, "active");
});
