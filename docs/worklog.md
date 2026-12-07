# Decision and verification worklog

## November 12, 2026 — peer issue #1
- Observation: supplied availability wording conflicted with the independent-verification disclaimer.
- Decision: implement clearer provenance and investigate employer sources. The user authorized repository changes; AI proposed and implemented the correction. Student accuracy review remains pending.
- Changes: public source ledger, dated status per role, professional-goal summary, private-reflection boundary, review workflow and submission checklist.
- Verification: Amazon employer text retrieved with title/job ID and Apply now; Palantir returned HTTP 403, which does not prove closure. Static checks recorded in the implementation commit.
- Resolution: open. Next: reviewer retries the wording/source trace and student checks Palantir manually. Link implementation commit in issue #1. Do not close before reviewer confirmation.

## Privacy limit
Current files remove personal eligibility assessments and full reflective prose. Earlier public Git commits still contain old versions. This revision does not erase Git history or copies. No history rewrite was performed.

## Browser verification
Initial site layout, checklist counter and role disclosure were browser-checked during creation. Revised production browser checks must be recorded separately after publication; no new user-test result is claimed here.

## Published verification — November 12, 2026
- Pages build [43240472324](https://github.com/aka223-ui/career-fieldnotes-is117/actions/runs/43240472324) succeeded for d929f9d.
- Browser opened https://aka223-ui.github.io/career-fieldnotes-is117/ and followed its research link to /docs/ successfully.
- Checked one checklist control: counter changed from 0/6 to 1/6, stayed checked after reload, and returned to 0/6 after unchecking.
- Opened Palantir disclosure and observed the blocked/unverified status. Documentation showed the source ledger and finding/decision/check tables.
- Static checks passed for HTML titles, internal fragment links, six checklist controls and removal of personal eligibility assertions. No new mobile viewport or human usability test is claimed.
- Student accuracy review, manual Palantir source check, reviewer retry and Canvas submission remain pending.

## November 17, 2026 — Portfolio Plan / issue #2
- Decision: recruiter reader and projects-first selected by learner; compare introduction-first with identical content/style/professional destinations.
- Change: append Plan to docs/index.md and docs/index.html; link it and supplied professional profiles from homepage; update README/submission records. Five stories cover projects, ownership, résumé/profiles, all three repositories and accessibility.
- Known destinations: GitHub, supplied LinkedIn, portfolio and T-shirt repos. Résumé/group destination/contribution are pending rather than invented.
- No portfolio Plan peer retry or attendance evidence is claimed; issue #1 stays open for its actual outstanding verification. Professional-material checks and A/B implementation remain future work.
- Preparation checks passed: local HTML links/fragment targets and titles, five story markers, exact supplied LinkedIn destination and git diff whitespace. These are static checks, not profile-ownership verification, résumé review, future A/B acceptance tests or human retest.

- Production review: Plan reached /docs/#plan and displayed required destination links. Browser inspection caught overlong rendered headings; corrected the HTML paragraph boundaries before final verification. External profile content and pending résumé/group materials are still not claimed checked.

## December 7, 2026 — Improve
- Added the direct Improve section to the same Markdown and published HTML record; linked it from README and the shared A/B portfolio footer.
- Preserved peer issue #1 and its existing provenance fix. The separate new accuracy correction replaces outdated CampusFuel build-planned wording, links the live team demo and Abhinav’s e977cc4 checklist contribution, and keeps group review labeled in progress. No unrecorded usability observation is attributed to a classmate.
- Static checks passed: JavaScript syntax, unique IDs, local links and fragment targets in portfolio.html, docs/index.html and resume.html; both case studies, contribution evidence, résumé, both profile destinations and all three source repositories present in shared A/B content. git diff --check passed.
- HTTP checks returned 200 for the CampusFuel final demo and checklist commit, Ita-Tees B demo, GitHub profile and all three repositories. LinkedIn returned HTTP 999 to the signed-out request; supplied URL retained, contents unverified. HTTP success does not prove usability or ownership.
- Earlier December 3 browser/375px results remain historical. No new keyboard, visual phone-layout, uncoached classmate walkthrough or same-person retry was completed by this task. The prior review request remains linked; instructor contact and role swap are pending. Full reflection remains private in Canvas. No private résumé file was published.
