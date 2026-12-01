// Pure policy for the genegroup app's transition-error triage (the W2
// half of spec f11-genegroup-path-urls.md D3, Task 3, site-maps repo —
// the port of the f6-post-redeploy-live-defects-hotfix.md W2 pin;
// runbook §10.2/§10.4 — the diagnosis block of record the port descends
// from, 2026-11-23). Deliberately free of Angular, the DOM and every
// vendored import, so the triage is unit-testable without a boot; the
// two consumption sites live in index.js (the blanket
// $transitions.onError hook's first-line filter and the filtered
// defaultErrorHandler registration). Input contract: the rejection
// object a transition error / defaultErrorHandler invocation carries —
// Rejection instances expose `type` (a RejectType numeric) and
// optionally `redirected: true` on the redirected-superseded class; a
// non-Rejection throwable (Error, raw $http failure payload, string,
// absence) has no such shape.
//
// Vendored ground truth this matrix mirrors (version-locked, ADR 0003 —
// never edited): node_modules/@uirouter/core/lib-esm/transition/
// rejectFactory.js:9–16 — RejectType { SUPERSEDED=2, ABORTED=3,
// INVALID=4, IGNORED=5, ERROR=6 }; :41–48 — Rejection.superseded sets
// `redirected: true` only when options.redirected; :25–32 —
// Rejection.toString (the live console signature's shape). And state/
// stateService.js:342–365 — rejectedTransitionHandler routes every
// transitionTo/go rejection that is neither IGNORED (:345–349) nor
// redirected-SUPERSEDED (:351–356) to defaultErrorHandler() (:362–364),
// (NB: in this vendored tree ABORTED is also diverted pre-handler —
// rejectedTransitionHandler's isLatest && urlRouter.update() branch —
// reaching neither defaultErrorHandler nor this policy's console half;
// it stays classed benign here.) [amended 2026-11-24, gate P3-6]
// whose default logs each Rejection's toString (:33–37) — the verbatim
// live false-alarm line. defaultErrorHandler(handler) is public
// StateService API (:537–538) — the registration seam.
//
// The classification of record (§10.2, carried by the port): on the f6
// surface the first RENDERING rejection on the throttled search→report
// journey was a type-5 SameAsPending IGNORE (the 2023 blanket hook
// rendered the error page on it); the REPORTED signature was a type-2
// superseded detail-null (logged after the error page already
// rendered); the type-5 half also drove an unbounded error→error
// IGNORED cascade. The genegroup twin (2026-12-01 orchestrator-run
// probe, reproduced in-harness by f11-genegroup-path-urls.mjs case O's
// pre-change RED): the throttled index→group journey renders the error
// state mid-journey through the same blanket 2023 hook — the benign
// control-flow family the hook must stop swallowing. All benign
// classes — a newer/ignored transition is not a failure — answer false
// here: no error-state redirect, no console false alarm. Type-4/6
// Rejections and non-Rejection throwables are the CGI 500/400
// resolve-failure class that IS the error state's legitimate purpose
// (the malformed/nonexistent-group-ID journey) — they answer true and
// keep redirecting and logging (the regression pin).

// RejectType mirrors (rejectFactory.js:9–16) — the benign control-flow
// classes only; every other numeric (4 INVALID, 6 ERROR, anything
// unknown) is hard by falling through.
const REJECT_TYPE_SUPERSEDED = 2;
const REJECT_TYPE_ABORTED = 3;
const REJECT_TYPE_IGNORED = 5;

// Is this transition error/rejection a HARD error (true — the error
// state's legitimate class) or benign ui-router control flow (false —
// the superseding/ignored transition carries the page)? Purely from the
// object passed in: only a Rejection-shaped object whose `type` is
// exactly one of the benign RejectTypes answers false; a non-Rejection
// throwable, an absent error, or any type outside the benign set answers
// true — conservative on every unknown, so nothing outside the
// classified matrix is ever swallowed.
export function isHardTransitionError(error) {
  if (error === null || typeof error !== 'object') {
    return true;
  }
  const type = error.type;
  if (typeof type !== 'number') {
    return true;
  }
  return type !== REJECT_TYPE_SUPERSEDED
    && type !== REJECT_TYPE_ABORTED
    && type !== REJECT_TYPE_IGNORED;
}
