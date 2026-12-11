# TASK DECOMPOSITION — Homework 1

## Project: #JusticeForHimassTanVuu Telemetry Reels Platform

**Stack:** React 19, Vite, ES2024, Express 5, Mongoose 8  
**Scope:** Telemetry Reels Feed, Recoil HUD, Evidence Filtering, Idempotent Appeal Signatures.

## 1. Work Breakdown Structure (WBS)

| WBS | Work Package | Tasks | Expected Deliverable |
|---|---|---|---|
| 1.0 | Project Setup | Initialize React 19 + Vite + ES2024; configure scripts and dependencies | Working project structure |
| 1.1 | Project Governance | Define project rules, task decomposition, AI audit process | `TASK_DECOMPOSITION.md`, `AI_AUDIT.md` |
| 1.2 | Domain Contract | Define evidence reel, telemetry, player, tournament and signature data | Typed domain contracts and mock data |
| 2.0 | Reels Feed UI | Build semantic vertical feed using 100dvh and CSS scroll-snap | Responsive Reels feed |
| 2.1 | Video Playback | Implement IntersectionObserver, guarded `video.play()` and cleanup | Automatic active-video playback |
| 2.2 | Telemetry HUD | Display FPS, vertical recoil and sync offset; derive regional variance with `useMemo` | `RecoilTelemetryHud` |
| 2.3 | Reels Marquee | Implement pure CSS `@keyframes` and reduced-motion support | Accessible scrolling ticker |
| 3.0 | Evidence Filtering | Filter by Himass/TanVuu and tournament stages without redundant effects | Derived filtering UI |
| 3.1 | Evidence Data Fetching | Fetch evidence data with `AbortController` and cleanup | Reliable evidence loading |
| 3.2 | Accessibility | Semantic HTML, stable `_id` keys, accessible buttons and controls | WCAG 2.2 AA implementation |
| 4.0 | Backend Setup | Initialize Express 5 and configure Mongoose 8 | Working backend |
| 4.1 | Data Models | Create `EvidenceReel` and `AppealSignature` schemas | Mongoose data models |
| 4.2 | Signature Integrity | Add unique compound index `{ reelId: 1, voterHash: 1 }` | Duplicate-signature protection |
| 4.3 | Endorsement API | Implement signature insertion, atomic `$inc` and HTTP 409 handling for E11000 | Idempotent endorsement endpoint |
| 5.0 | Case Verification | Prepare September 23, 2026 case timeline and telemetry metadata | Grounded case dataset |
| 5.1 | Integration | Connect frontend reels, telemetry, filtering and endorsement API | Integrated application |
| 6.0 | Quality Assurance | Run build, lint, tests and manual accessibility/concurrency checks | Verified implementation |
| 6.1 | AI Governance | Document AI-generated errors, root causes and verified corrections | `AI_AUDIT.md` |
| 6.2 | Final Delivery | Prepare demo and Slide 30 code-contract reference | Submission-ready project |

## 2. Engineering Constraints

- React 19 + Vite + ES2024.
- No legacy APIs: `class extends React.Component`, `ReactDOM.render`, `defaultProps`, `keyCode`, or `window.alert`.
- Use semantic HTML and avoid unnecessary `<div>` containers.
- Every input/select must have an associated label using React 19 `useId()`.
- State updates must be immutable.
- Derived filtering and sorting must not be synchronized through `useEffect`.
- Every effect involving timers, listeners, observers or network requests must clean up correctly.
- Use stable database `_id` values as React keys.
- Use Mongoose 8 and Express 5.
- Protect signatures with a compound unique index and atomic `$inc`.
- Handle duplicate-key error `E11000` with HTTP 409 and no duplicate counter increment.

## 3. Acceptance Criteria

- [ ] Responsive 100dvh vertical Reels feed with CSS scroll-snap.
- [ ] IntersectionObserver controls video playback; rejected playback promises are handled.
- [ ] Recoil HUD displays `fps`, `verticalRecoilDeg` and `syncOffsetMs`.
- [ ] Regional variance is derived using `useMemo`.
- [ ] Evidence filtering supports player tags and tournament stages.
- [ ] Fetch operations support `AbortController` cleanup.
- [ ] Semantic, keyboard-accessible controls and stable `_id` keys.
- [ ] AppealSignature has the required compound unique index.
- [ ] Duplicate signatures return HTTP 409 without incrementing endorsements.
- [ ] Endorsements use MongoDB atomic `$inc`.
- [ ] `AI_AUDIT.md` documents AI usage, failures and verified fixes.
- [ ] Production build, tests and final demo are verified.

## 4. Git Commit Strategy

Target: **at least 12 meaningful commits**.

1. `docs(hw1): add task decomposition`
2. `chore(hw1): initialize React 19 and Vite`
3. `docs(hw1): define project engineering rules`
4. `feat(hw1): define telemetry and evidence domain contracts`
5. `feat(hw1): implement responsive vertical reels feed`
6. `feat(hw1): add intersection observer video playback`
7. `feat(hw1): implement recoil telemetry HUD`
8. `feat(hw1): add evidence filtering and abortable fetching`
9. `feat(hw1): implement accessible reels controls and marquee`
10. `chore(hw1): initialize Express 5 and Mongoose 8`
11. `feat(hw1): add evidence and appeal signature models`
12. `feat(hw1): implement idempotent endorsement API`
13. `test(hw1): cover duplicate signatures and atomic endorsements`
14. `docs(hw1): add AI audit and verification results`

Each commit must contain a coherent, verified change. Do not create empty commits merely to reach the target.

## 5. Final Deliverables

- Complete React 19 + Express 5 application.
- `TASK_DECOMPOSITION.md`.
- `AI_AUDIT.md`.
- Working telemetry Reels demo.
- Verified idempotent endorsement API.
- Build/test evidence and Slide 30 code-contract reference.