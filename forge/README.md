# ComputeLess for Jira (Forge)

ComputeLess for Codegeist is a Forge app that adds an issue-context review panel to Jira and a Rovo agent that scans projects for possible repeated work.

## What works in this implementation

- **Jira issue panel:** checks whether an issue has a sufficiently specific title, useful description, labels, and acceptance criteria.
- **Project discovery:** the Rovo agent can list projects the current user can access, so users do not need to know a project key in advance.
- **Rovo agent:** reviews up to 50 recently updated issues in a selected Jira project.
- **Potential overlap:** compares issue-title word overlap and returns candidate pairs for human review.
- **Context gaps:** highlights issues that are missing basic delivery context.

The checks are deterministic heuristics. Similar titles are not proof of duplicate work. The app does not currently measure provider-wide AI usage, model tokens, electricity, carbon, or actual compute savings.

## Tests

Run the pure analysis helper tests without a Jira site or Forge login:

```bash
node --test
```

The repository also runs these tests in GitHub Actions when Forge files change.

## Prerequisites

- Node.js 22 or later
- Atlassian account with access to a Jira Cloud site
- Atlassian developer account and Forge CLI

## Setup

From this directory:

```bash
npm install
npm install --global @forge/cli
forge login
```

Register the app if this is its first deployment:

```bash
forge register
```

The registration command assigns the Forge app ID in `manifest.yml`. Then validate and deploy:

```bash
forge lint
forge deploy
forge install
```

Select Jira when prompted. Grant the requested Jira read scopes and approve the installation. Open a Jira issue to see the ComputeLess panel. Open Rovo and select the ComputeLess agent; ask it to list your projects, choose one, and scan it for possible overlap and missing context.

## Development notes

- Analysis helpers live in `src/analysis.js` and have Node test coverage.
- Forge resolver and Jira API calls live in `src/index.js`.
- The UI Kit frontend lives in `src/frontend/index.jsx`.
- The Forge manifest is `manifest.yml`.
- This Forge app is isolated in its own directory so the existing React/Vite application and its deployment remain unchanged.
- If Jira search permissions are changed, deploy and upgrade the installation so the new scopes take effect.

## Known limitations / next steps

- The overlap scan currently compares issue titles in a maximum sample of 50 recent issues. It should be extended with pagination and more robust similarity checks before production use.
- The issue panel uses transparent, rule-based quality signals; it does not call an external LLM.
- Complete a real Jira-site installation test and a public demo before submission.
