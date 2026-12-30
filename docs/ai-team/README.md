# Ascendia AI Team

## Goal

Coordinate multiple AI assistants around one source of truth while keeping the default operating cost at 0 FCFA. GitHub is the shared workspace; the repository, issues, pull requests, CI results, and test artifacts are the durable record.

This setup is an **AI-assisted team with automated quality gates**, not a claim that multiple hosted models can call each other autonomously for free. External model APIs are not enabled by default because free tiers change, may require billing details, and can run out of quota.

## Team roles

| Role | Responsibility | Deliverable |
|---|---|---|
| Coordinator | Own scope, sequence work, resolve conflicting proposals | Task brief and integration decision |
| Architect | Inspect current structure and propose minimal design | Technical plan with affected files |
| Implementer | Make a scoped change on a separate branch | Commit and implementation notes |
| Independent reviewer | Review the diff without relying on the implementer's claims | Findings ranked by severity |
| QA | Run desktop/mobile Playwright tests and inspect screenshots | Test report and visual evidence |
| Security reviewer | Check auth, data boundaries, secrets, and unsafe flows | Security findings and mitigations |

Suggested model assignment when free access is available:
- ChatGPT: coordination, repository context, and integration.
- Claude: independent code review and refactoring proposals.
- Gemini: long-context review, UI and screenshot analysis.
- DeepSeek: alternative technical reasoning and test ideas.
- Grok: optional adversarial critique and second opinion.

These are suggestions, not live integrations. No provider is called automatically by this repository.

## Zero-cost operating loop

1. Open a GitHub issue using the **AI team task** template.
2. Coordinator writes acceptance criteria and names the files in scope.
3. One implementer works on a dedicated branch.
4. A different model or reviewer inspects the proposed diff.
5. Open a pull request. GitHub Actions runs the existing Playwright browser suite when relevant files change.
6. QA inspects desktop and mobile results, including screenshots and traces.
7. Coordinator records the decision. A human must authorize merge/deployment of the main application.

## GitHub is the source of truth

- Issues hold the task, acceptance criteria, and review questions.
- Branches isolate changes.
- Pull requests hold diffs and review evidence.
- GitHub Actions holds repeatable test results and artifacts.
- Never paste secrets, production credentials, private user data, or real payment evidence into AI prompts or GitHub issues.

## Safe parallel work

Parallel agents must own disjoint scopes. If two agents need the same file, they must not edit it concurrently. Ask one agent for a proposal only, then let one implementer make the change. The independent reviewer checks the final diff.

## What is automated today

The repository already has a Playwright GitHub Actions workflow for desktop Chromium and Pixel 7 Chromium. It runs browser tests on relevant changes and stores reports/screenshots as artifacts. This is the free automation foundation.

## What is not automated yet

- No free, reliable hosted API orchestration among Claude, Gemini, Grok, and DeepSeek is assumed.
- Provider credentials are stored only as GitHub Actions repository secrets; they must never appear in code, prompts, artifacts, or logs.
- Gemini has an isolated, manual-only review workflow on the feature branch. It makes one text-generation request per dispatch and saves the result as a short-lived artifact; it does not comment on issues, write code, merge, or deploy.
- The Gemini workflow refuses to run unless the dispatcher explicitly confirms that AI Studio shows an eligible Free tier and no paid billing is linked. This is a human confirmation guard, not an automatic verification or a guarantee against charges.
- No agent is allowed to merge or deploy the production application.
- AI-generated code is not trusted until tests and review evidence exist.

## Upgrade path

If a provider later offers a stable free integration, add it behind a separate workflow with:
- explicit opt-in via manual dispatch;
- repository-scoped, least-privilege permissions;
- strict time and token budgets;
- no production secrets;
- output limited to issue comments or draft pull requests;
- no automatic merge or deployment;
- a fallback path that keeps all existing CI checks working without the provider.

Before enabling any provider, verify current free-tier terms and usage limits. Never make a paid API call the default. A GitHub secret does not prove free-tier eligibility or prevent charges if billing is attached. Do not dispatch the Gemini workflow until the account's AI Studio project clearly shows an eligible free tier and no paid billing is enabled. If free-tier access is unavailable, stop; do not add billing or prepay credits.
