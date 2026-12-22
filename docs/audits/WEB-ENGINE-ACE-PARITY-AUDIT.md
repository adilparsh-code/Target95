# Web Engine and Existing ACE Search Parity Audit

**Baseline:** PR #114 head 1c2b137174536de96b039b10313034aba6f16130 and PR #117 head 3f53dbffdb191786957c7504c87422d4d02b8f62.

## Existing surfaces

- ACE component: src/app/components/StudentGlobalSearch.jsx.
- After PR #117, ACE uses unified client-safe selectors for CISCE chapters/questions; CBSE-specific chapter and practice providers remain separate.
- ACE also searches Office content and study concepts; its UI has a 300 ms debounce, keyboard navigation, Escape close, result links and a 12-result cap.
- Authenticated Web Engine endpoint: POST /api/search, backed by getVerifiedSession, strict request validation, a 4 KiB streamed body cap and Firestore per-user rate limit (30 requests per 60 seconds).
- API returns allow-listed internal DTO fields and an empty external lane. It has no UI integration yet.

## Parity matrix

| Capability | Existing ACE | Phase 2 API | Required check |
|---|---|---|---|
| CISCE study chapters | Unified client-safe selector | Server adapter | Compare results and canonical URL semantics |
| CISCE concepts | Study chapter concept matching | Search adapter concept matching | Test parity; metadata differences possible |
| CISCE questions | Chapter-filtered catalog selector | Answer-free question search projection | Verify filter and identity parity |
| CBSE chapters/questions | Existing CBSE providers | Server adapter | Verify class/subject code mapping |
| Office content | Searches Office without academic filters | Searches Office only with no academic filters | Verify routes and ranking |
| Result privacy | Public display-safe client selectors | Server allow-list | Prove no answer leakage |
| Keyboard/mobile UI | Existing ACE component | No UI | Preserve existing surface |
| External web lane | None | Empty by design | Provider not selected |

## Integration decision

Do not replace local ACE search wholesale in one change. First add deterministic parity tests and confirm:
- board, class and subject filters map to API canonical IDs.
- /Java/... and /study/... navigation remain equivalent where intended.
- Computer Science (Java) and CISCE ICSE/ISC separation remain correct.
- CBSE subject codes (402/083/065/802) map only to supported class IDs.
- API errors, unauthenticated state, rate limiting and network failure fall back to existing client-safe internal search without exposing answer fields or sending student identity/query history externally.
- Results deduplicate and cap consistently.

External web search remains out of scope until a provider and credentials policy are explicitly selected.
