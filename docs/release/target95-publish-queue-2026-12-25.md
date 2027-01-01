# Target95 — Release Pipeline & Publish Queue

**Refreshed:** 25 December 2026 (IST)  
**Repository:** `adilparsh-code/Target95`  
**Release branch baseline:** `main` at `4aa8ce29dc7751d0ca8c002226716afd6a6f44d4`  
**Production policy:** No merge, promotion, or deployment is authorized by this document.

> This is an evidence-based work queue. A file existing, a validator passing, or a PR being mergeable does not establish academic correctness or publication approval.

## Current release decision

**NOT READY for a broad curriculum release.** The current `main` baseline is deployed to Production, but the open curriculum work below has separate review and release gates. Keep the existing live site unchanged while this queue is processed.

## P0 — Biology completion and verification

Tracking issue: [#235](https://github.com/adilparsh-code/Target95/issues/235)  
Content PR: [#234](https://github.com/adilparsh-code/Target95/pull/234)  
PR head reviewed in the prior audit: `d1556fa81141e66cfcf908ac71cde2879301077a`.

The PR file inventory contains Biology chapter JSON files in all four target classes:

| Class | Files in PR inventory | Required gate |
|---|---:|---|
| ICSE IX | 13 | Chapter-by-chapter science and syllabus review |
| ICSE X | 17 | Chapter-by-chapter science and syllabus review |
| ISC XI | 20 | Chapter-by-chapter science and syllabus review |
| ISC XII | 14 | Chapter-by-chapter science and syllabus review |
| **Total** | **64** | Independent Biology teacher sign-off on exact reviewed SHA |

### Required sequence
- [ ] Isolate Biology changes from the broad multi-subject PR #234; do not merge the 366-file PR as one release.
- [ ] Verify each class registry against its chapter files: IDs, titles, ordering, file paths, publication status and no orphan/missing chapter.
- [ ] Run structural/content validators and duplicate/reference checks.
- [ ] Review scientific accuracy, terminology, diagrams/data claims, examples and question-answer-explanation alignment against the applicable official CISCE syllabus.
- [ ] Record reviewer name/qualification, date, class, chapter coverage, findings and exact commit SHA.
- [ ] Resolve every review finding and rerun checks on the final reviewed SHA.
- [ ] Only then mark Biology publish-ready. No reviewer approval may be inferred or fabricated.

## P0 — Mathematics independent teacher approval

Tracking issue: [#155](https://github.com/adilparsh-code/Target95/issues/155)  
Audit ledger PR: [#202](https://github.com/adilparsh-code/Target95/pull/202)

| Board / class | Chapters | Questions |
|---|---:|---:|
| ICSE IX | 14 | 372 |
| ICSE X | 18 | 396 |
| ISC XI | 17 | 238 |
| ISC XII | 7 | 154 |
| **Total** | **56** | **1,160** |

- [x] Mathematics correction work recorded as merged in the prior release audit.
- [ ] Reconcile question-level audit ledger against the corrected content on current main.
- [ ] Obtain independent Mathematics teacher review; automated checks and AI recomputation are not teacher approval.
- [ ] Record exact reviewed SHA and chapter/question coverage.
- [ ] Complete desktop and 390×844 mobile QA for the affected learning flows.
- [ ] Publish-ready only after all evidence is attached to the same release SHA.

## Other curriculum queue

| Workstream | Current evidence | Decision |
|---|---|---|
| ISC XII Physics | Previously reported as 10 published chapters; verify current main inventory before expanding claims | Existing live content only; new claims pending audit |
| English 2028 — PR #218 | Prior audit found CI passing but stale base/conflict and syllabus mapping review outstanding | BLOCKED |
| Accountancy — PR #201 | Prior audit found mixed Accountancy + Biology files and stale base | SPLIT Biology overlap, sync and review; BLOCKED |
| Biology — PR #234 | Broad 366-file multi-subject PR; 64 Biology chapter files identified | DO NOT MERGE AS-IS |

## Product and release gates

| Gate | Evidence required | Status from prior audit |
|---|---|---|
| Admin activity / student privacy — PR #225 | Resolve conflicts, review access/retention, Firestore rules/index, exact-head CI and Preview QA | BLOCKED |
| Student activity throttling — PR #232 | Security/privacy review and exact-head checks; draft remains draft | REVIEW |
| Student Bot — PR #227 | Sync with main, resolve conflicts, exact-head CI and manual QA | BLOCKED |
| Desktop/mobile/accessibility — issue #171 | Signed route-family QA, desktop + 390×844, keyboard and error-state evidence | OPEN |
| Operations/readiness — issue #172 | Alert delivery, budgets, isolation, load/resilience and rollback exercise | OPEN |
| Legal/privacy | Verified real data practices, child-data and grievance process, qualified legal review | OPEN |

## Publish decision rules

A workstream can be marked **READY TO PUBLISH** only when all applicable items below are evidenced on one exact commit:
1. Correct source inventory and official syllabus mapping.
2. Structural validators and focused regression tests pass.
3. Qualified independent subject-teacher review is recorded where academic content is involved.
4. Review findings are resolved and the final SHA is the one reviewed.
5. Desktop/mobile and relevant accessibility checks pass.
6. Security/privacy/legal/operations gates applicable to the change are satisfied.
7. Production deployment is separately authorized and the deployed SHA is verified.

Allowed states: **IN PROGRESS**, **BLOCKED**, **PENDING INDEPENDENT REVIEW**, **READY TO PUBLISH**, **PUBLISHED**. Do not use “complete” to mean merely that files or code exist.

## Immediate execution order

1. Biology: isolate the Biology-only subset from PR #234 and build a per-class inventory/review manifest.
2. Mathematics: reconcile the 1,160-question ledger with current main, then prepare the external teacher review packet.
3. Reconcile Accountancy PR #201's Biology overlap with #234.
4. Refresh exact-head checks and base synchronization for PRs #218, #225, #227 and #232.
5. Update this queue only with evidence links and exact SHAs.

---
*Documentation-only release tracking. This commit must not be interpreted as an application release, academic sign-off, or production deployment.*
