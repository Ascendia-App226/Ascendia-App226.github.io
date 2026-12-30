# Ascendia AI Agent Rules

These rules apply to every AI assistant, coding agent, reviewer, and automation working in this repository.

## Mission
Improve Ascendia without weakening existing behavior, security, product identity, or operational boundaries.

## Non-negotiable boundaries
- Never modify the production Supabase database or run destructive production queries.
- Never deploy or merge changes to the main application root without explicit human authorization.
- Work on a dedicated branch and propose changes through a pull request.
- Use fictional identities and synthetic data in tests.
- Never implement real-money collection, payment processing, money transfers, or workflows that ask minors to pay. Payment/proof UI tests must remain simulated.
- Never expose, commit, print, or copy secrets, tokens, passwords, private user data, or production credentials.
- Never log out or reset the existing organizer account as part of testing.
- Do not claim a test, visual inspection, deployment, or workflow passed unless its output was actually inspected.

## Product identity
- Product name: Ascendia.
- Official logo: `logo.png`. Do not replace or redraw it.
- Brand line: “Chaque match, une marche de plus.”
- Typeface: Sora.
- Core palette: Night #0E0B24, Pearl #F3E9DC, Indigo #1A1640 and #272160.
- Division colors: Amber #FFB000, Jade #00A878, Sapphire #2F6BFF, Ruby #E0245E, Amethyst #9B5DE5.
- Do not introduce the eFootball United visual identity into Ascendia.

## Required workflow
1. Read the relevant code and current tests before editing.
2. State the suspected cause and distinguish app defects from test defects.
3. Make the smallest coherent change on a feature branch.
4. Run syntax checks and the relevant Playwright tests.
5. Inspect screenshots for visual work, especially trophies, posters, mobile layout, and responsive states.
6. Review the diff for unrelated changes, secrets, accessibility regressions, and data-safety issues.
7. Open a pull request with evidence, limitations, and exact test results.
8. Do not merge or deploy the main application without explicit authorization.

## Agent responsibilities
- Coordinator: clarify scope, split work, prevent conflicting edits, and make the final integration decision.
- Implementer: change code only within the assigned scope and report files changed.
- Reviewer: independently inspect the diff and look for regressions; do not rubber-stamp the implementer.
- QA: run browser tests on desktop and mobile, inspect screenshots, and report reproducible failures.
- Security reviewer: inspect authentication, authorization, data handling, secrets, and any payment-related UI.

One agent may hold more than one role only when the task is small. The reviewer should not be the sole author of the change being reviewed.

## Evidence format
Every completion report must say:
- changed files and branch/commit;
- tests actually run and their result;
- screenshots/artifacts actually inspected;
- known limitations and unresolved risks;
- whether a PR was opened, merged, or deployed.

## AI provider limitation
Do not assume external model access. Claude, Gemini, Grok, DeepSeek, and other hosted models require a supported integration and may have quotas, account requirements, or paid API usage. Never add an API key or provider call without an explicitly configured, approved secret and a documented cost/limit check. The default workflow must remain useful without external AI API calls.
