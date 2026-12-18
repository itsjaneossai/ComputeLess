import React, { useEffect, useState } from "react";
import ForgeReconciler, {
  Heading,
  Inline,
  Lozenge,
  SectionMessage,
  Spinner,
  Stack,
  Text
} from "@forge/react";
import { invoke } from "@forge/bridge";

function IssueReview() {
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    invoke("getIssueReview")
      .then((result) => {
        if (!active) return;
        if (result?.error) setError(result.error);
        else setReview(result);
      })
      .catch(() => {
        if (active) setError("Could not load the issue review. Refresh the Jira issue and try again.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) return <Spinner label="Reviewing issue context" />;
  if (error) return <SectionMessage appearance="warning"><Text>{error}</Text></SectionMessage>;

  const quality = review.total ? Math.round((review.passed / review.total) * 100) : 0;
  const appearance = quality >= 75 ? "success" : quality >= 50 ? "warning" : "danger";

  return (
    <Stack space="space.200">
      <Stack space="space.050">
        <Inline space="space.100" alignBlock="center">
          <Heading as="h2">Issue context review</Heading>
          <Lozenge appearance={appearance}>{quality}% checks passed</Lozenge>
        </Inline>
        <Text>{review.key}: {review.summary}</Text>
        <Text color="color.text.subtle">
          Rule-based checks of this Jira issue, not an AI usage or energy measurement.
        </Text>
      </Stack>
      <Stack space="space.100">
        {review.checks.map((check) => (
          <Stack key={check.key} space="space.050">
            <Inline space="space.100" alignBlock="center">
              <Lozenge appearance={check.passed ? "success" : "removed"}>
                {check.passed ? "Present" : "Needs attention"}
              </Lozenge>
              <Text>{check.label}</Text>
            </Inline>
            <Text color="color.text.subtle">{check.detail}</Text>
          </Stack>
        ))}
      </Stack>
      <SectionMessage appearance="information">
        <Text>Clearer tickets can reduce clarification loops and repeated work. Use the ComputeLess Rovo agent to scan a whole project for possible overlap.</Text>
      </SectionMessage>
    </Stack>
  );
}

ForgeReconciler.render(
  <React.StrictMode>
    <IssueReview />
  </React.StrictMode>
);
