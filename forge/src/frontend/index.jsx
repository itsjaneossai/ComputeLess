import React, { useEffect, useState } from "react";
import ForgeReconciler, {
  Box,
  Heading,
  Inline,
  Lozenge,
  SectionMessage,
  Spinner,
  Stack,
  Text,
  xcss
} from "@forge/react";
import { invoke } from "@forge/bridge";

const heroStyle = xcss({
  backgroundColor: { light: "#11152B", dark: "#11152B" },
  color: { light: "#F5F5FA", dark: "#F5F5FA" },
  borderColor: { light: "#343A80", dark: "#514DA0" },
  borderWidth: "1px",
  borderStyle: "solid",
  borderRadius: "12px",
  padding: "space.300"
});

const scoreStyle = xcss({
  backgroundColor: { light: "#343A80", dark: "#343A80" },
  color: { light: "#F5F5FA", dark: "#F5F5FA" },
  borderRadius: "radius.medium",
  padding: "space.200"
});

const scoreValueStyle = xcss({
  color: { light: "#73E6C2", dark: "#73E6C2" }
});

const checkStyle = xcss({
  backgroundColor: "elevation.surface",
  borderColor: "color.border",
  borderWidth: "border.width",
  borderStyle: "solid",
  borderRadius: "radius.small",
  padding: "space.200"
});

const footerStyle = xcss({
  backgroundColor: "color.background.accent.purple.subtlest",
  borderColor: "color.border.discovery",
  borderWidth: "1px",
  borderStyle: "solid",
  borderRadius: "radius.small",
  padding: "space.200"
});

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
        else if (!result || !Array.isArray(result.checks)) {
          setError("The issue review returned an unexpected response. Refresh the Jira issue and try again.");
        } else {
          setReview(result);
        }
      })
      .catch(() => {
        if (active) {
          setError("Could not load the issue review. Refresh the Jira issue and try again.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <Spinner label="Reviewing issue context" />;
  }

  if (error) {
    return (
      <SectionMessage appearance="warning">
        <Text>{error}</Text>
      </SectionMessage>
    );
  }

  const total = Number(review.total) || 0;
  const passed = Number(review.passed) || 0;
  const quality = total ? Math.round((passed / total) * 100) : 0;
  const appearance =
    quality >= 75 ? "success" : quality >= 50 ? "warning" : "danger";

  return (
    <Stack space="space.300">
      <Box xcss={heroStyle}>
        <Stack space="space.200">
          <Inline alignBlock="center" space="space.100">
            <Heading as="h2">ComputeLess</Heading>
            <Lozenge appearance="inprogress">ISSUE INTELLIGENCE</Lozenge>
          </Inline>

          <Stack space="space.050">
            <Heading as="h3">Make every ticket count.</Heading>
            <Text>
              Find missing context early. Reduce avoidable clarification
              loops and repeated work.
            </Text>
          </Stack>

          <Box xcss={scoreStyle}>
            <Stack space="space.100">
              <Text>ISSUE CLARITY SCORE</Text>
              <Inline alignBlock="center" space="space.100">
                <Box xcss={scoreValueStyle}>
                  <Heading as="h2">{quality}%</Heading>
                </Box>
                <Lozenge appearance={appearance}>
                  {passed} of {total} checks passed
                </Lozenge>
              </Inline>
            </Stack>
          </Box>
        </Stack>
      </Box>

      <Stack space="space.150">
        <Stack space="space.050">
          <Heading as="h3">Review breakdown</Heading>
          <Text color="color.text.subtle">
            {review.key}: {review.summary}
          </Text>
        </Stack>

        {review.checks.map((check) => (
          <Box key={check.key} xcss={checkStyle}>
            <Stack space="space.100">
              <Inline alignBlock="center" space="space.100">
                <Lozenge appearance={check.passed ? "success" : "removed"}>
                  {check.passed ? "Present" : "Needs attention"}
                </Lozenge>
                <Text weight="semibold">{check.label}</Text>
              </Inline>
              <Text color="color.text.subtle">{check.detail}</Text>
            </Stack>
          </Box>
        ))}
      </Stack>

      <Box xcss={footerStyle}>
        <Stack space="space.100">
          <Heading as="h3">Think beyond one issue</Heading>
          <Text>
            Use the ComputeLess Rovo agent to scan a Jira project for
            potentially repeated work and issues missing useful context.
          </Text>
        </Stack>
      </Box>

      <Text color="color.text.subtle">
        This is a rule-based assessment of Jira issue context. It does not
        measure AI usage, energy consumption, or actual compute savings.
      </Text>
    </Stack>
  );
}

ForgeReconciler.render(
  <React.StrictMode>
    <IssueReview />
  </React.StrictMode>
);
