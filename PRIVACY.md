# ComputeLess Privacy Policy

**Effective date:** 22 December 2026

This policy explains how the ComputeLess Atlassian Forge app handles information when it is installed in Jira and used with its Rovo agent.

This policy applies to the Atlassian Forge integration only. The separate ComputeLess website may have different data practices.

## Information the app accesses

When you use ComputeLess, the app requests Jira information that the signed-in user is already permitted to access. Depending on the feature, this can include:

- Jira issue key and summary;
- issue description and labels;
- issue type and workflow status;
- issue last-updated timestamp; and
- Jira project name, key, and project type.

Descriptions and other issue fields may contain personal information if users have included it in Jira.

## How information is used

ComputeLess uses the accessed Jira information to:

- assess the clarity and completeness of an individual issue;
- identify potentially overlapping issue titles for human review;
- identify missing issue context; and
- group findings by Jira workflow status to provide recommendations.

The app does not automatically merge, close, or otherwise modify Jira issues. Similarity between issue titles is a signal for review, not proof that issues are duplicates.

## Storage and retention

The current Forge integration processes Jira information during the requested app operation. It does not intentionally save Jira issue content or personal data to a separate ComputeLess database or persistent app storage.

The app does not operate its own analytics, advertising, or tracking database. Atlassian may process information, including operational or security logs, as part of providing the Forge and Jira services. Atlassian's own privacy terms and policies apply to that platform processing.

## Sharing and third parties

ComputeLess does not sell Jira information or share it with advertising providers. The Forge integration obtains Jira information through Atlassian's platform and does not currently send issue content to an external AI provider or other third-party service.

## Permissions and access

ComputeLess uses the Jira work-reading permission declared by the app. Jira access is governed by the signed-in user's existing permissions and the site's app-installation settings. Users should avoid putting sensitive personal information into Jira issues unless their organisation's Jira policies permit it.

## Security

The app relies on Atlassian Forge and Jira authentication and permission controls. No internet-connected service can guarantee absolute security; users should keep their Atlassian accounts secure and follow their organisation's access policies.

## Your choices and questions

You can stop using ComputeLess and ask your Jira site administrator to uninstall the app. Access to Jira data through the app then stops.

For general support or privacy questions, contact the project owner through the ComputeLess GitHub repository:

https://github.com/itsjaneossai/ComputeLess/issues

Please do not post private Jira issue content, personal information, credentials, or other sensitive data in a public GitHub issue. Ask for a private contact route if your request requires sharing personal information.

## Changes to this policy

This policy may be updated when the app's functionality or data practices change. The effective date above will be updated when material changes are made.

## Contact

ComputeLess project owner: https://github.com/itsjaneossai
