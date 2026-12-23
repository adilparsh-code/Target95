# CISCE Mathematics academic review workflow

**Date:** 11 December 2026

## Purpose

The workflow separates four facts that must not be confused:

1. **Automated validation** — schema, answer keys, notation, duplicates and
   publication rules.
2. **Internal content review** — a BoardPrep editor read the chapter and
   recorded the scope and limits.
3. **Subject-expert approval** — an independent qualified teacher approved the
   material.
4. **Publication status** — whether the chapter is visible to students.

A chapter can be published without expert approval only if the record says so.

## Current records

| Layer | Field or evidence | Current state |
|---|---|---|
| Automated | `validate-cisce-mathematics.mjs`, `audit-cisce-mathematics.mjs`, tests | PASS on 11 December 2026 |
| Internal review | `reviewStatus: "reviewed"` and `reviewNote` in each chapter | Recorded for all 56 published chapters |
| Expert approval | No reviewer identity, qualification or sign-off record exists | **NOT RECORDED** |
| Publication | Registry `status: "published"` and readable chapter file | 56 chapters |

`reviewNote` currently says, in substance: internal BoardPrep QA checked schema,
notation, answer keys, explanations and figures; external subject-expert sign-off
has not been recorded.

## Rules

- Never write an expert name, qualification or date unless a real person supplied
  it.
- Never change `reviewStatus` to imply expert approval. The allowed values stay
  `draft`, `reviewed` and `published`; the review note carries the limit.
- A correction to one chapter must not change the status of any other chapter.
- A newly authored chapter starts as `planned` + `draft`.
- A published chapter keeps its review note when its answer or explanation is
  corrected.
- Supplementary material stays `planned` + `draft` and outside the examinable
  count. The ISC XI induction chapter is the current example.
- Draft content must not appear in navigation, search, sitemap or a direct
  route. The chapter read model filters by registry status, and the draft route
  returns 404.

## Correction procedure

1. Reproduce the defect from the chapter file or the live page.
2. Recompute the mathematics independently.
3. Edit the smallest content field that fixes the cause.
4. Run `npm run audit:math`, the mathematics validator and the focused tests.
5. Add a regression assertion for the defect.
6. Record the defect in the stabilization report.
7. Commit the content fix and the test together.
8. Deploy only after the full release gates pass.

## Access and authorization

The current product has no authenticated academic-reviewer role and no approval
screen. This workflow therefore does not grant approval rights to any user. It
is an evidence and publication convention enforced by repository checks.

A future approval feature needs all of the following before it can be trusted:

- authenticated reviewer identity;
- a reviewer role with server-side authorization;
- a signed review record with scope and date;
- separation from publication permission;
- an audit log that cannot be edited by the reviewer.

Until then, no UI may show an "expert approved" badge.
