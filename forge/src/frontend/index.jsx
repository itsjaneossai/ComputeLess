import React, { useEffect, useState } from "react";
import ForgeReconciler, {
  Badge,
  Box,
  Heading,
  Inline,
  Lozenge,
  SectionMessage,
  Spinner,
  Stack,
  Text
} from "@forge/react";
import { invoke, view } from "@forge/bridge";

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

  return (
    <Stack space="space.200">
      <Box>
        <Inline alignBlock="center" space="space.100">
          <Heading size="medium">Issue context review</Heading>
          <Badge appearance={quality >= 75 ? "success" : quality >= 50 ? "warning" : "danger"}>
            {quality}% checks passed
          </Badge>
        </Inline>
        <Text>{review.key}: {review.summary}</Text>
        <Text size="small" color="color.text.subtle">
          Rule-based checks of the current Jira issue. This is not an AI usage or energy measurement.
        </Text>
      </Box>
      <Stack space="space.100">
        {review.checks.map((check) => (
          <Box key={check.key} padding="space.100" background="color.background.neutral" borderRadius="medium">
            <Inline alignBlock="center" space="space.100">
              <Lozenge appearance={check.passed ? "success" : "removed"}>
                {check.passed ? "Present" : "Needs attention"}
              </Lozenge>
              <Text weight="semibold">{check.label}</Text>
            </Inline>
            <Text size="small">{check.detail}</Text>
          </Box>
        ))}
      </Stack>
      <SectionMessage appearance="info">
        <Text>Clearer tickets can reduce clarification loops and repeated work. Use the ComputeLess Rovo agent to scan a whole project for possible overlap.</Text>
      </SectionMessage>
    </Stack>
  );
}

ForgeReconciler.render(<IssueReview />);
