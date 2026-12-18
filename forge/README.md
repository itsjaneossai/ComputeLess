# ComputeLess for Jira (Forge)

ComputeLess for Codegeist is a Forge app that adds an issue-context review panel to Jira and a Rovo agent that scans a project for possible repeated work.

## What works in this first implementation

- **Jira issue panel:** checks whether an issue has a sufficiently specific title, useful description, labels, and acceptance criteria.
- **Rovo agent:** invokes a Forge action to review up to 50 recently updated issues in a Jira project.
- **Potential overlap:** compares issue-title word overlap and returns candidate pairs for human review.
- **Context gaps:** highlights issues that are missing basic delivery context.

The checks are deterministic heuristics. Similar titles are not proof of duplicate work. The app does not currently measure provider-wide AI usage, model tokens, electricity, carbon, or actual compute savings.

## Prerequisites

- Node.js 22 or later
- Atlassian account with access to a Jira Cloud site
- Atlassian developer account and Forge CLI

## Tests

Run the pure analysis helper tests without a Jira site or Forge login:

```bash
node --test
```

The repository also runs these tests in GitHub Actions when Forge files change.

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

Select Jira when prompted. Grant the requested Jira read scopes and approve the installation. Open a Jira issue to see the ComputeLess panel. Open Rovo and select the ComputeLess agent; ask it to scan a project using its project key.

## Development notes

- Source lives in `src/index.js` and `src/frontend/index.jsx`.
- The Forge manifest is `manifest.yml`.
- This Forge app is isolated in its own directory so the existing React/Vite application and its deployment remain unchanged.
- If Jira search permissions are changed, deploy and upgrade the installation so the new scopes take effect.

## Known limitations / next steps

- The overlap scan currently compares issue titles in a maximum sample of 50 recent issues. It should be extended with pagination and more robust similarity checks before production use.
- The issue panel uses transparent, rule-based quality signals; it does not call an external LLM.
- Add integration tests and verify the exact UI Kit component APIs against the installed Forge SDK before deployment.
- Complete a real Jira-site installation test and a public demo before submission.
