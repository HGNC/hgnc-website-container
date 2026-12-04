// Unit spec for the genegroup transition-error policy: the W2 triage of
// ui-router transition rejections into benign control-flow classes vs
// hard errors (spec f11-genegroup-path-urls.md, D3's W2 half, Task 3 —
// the port of the f6-post-redeploy-live-defects-hotfix.md W2 pin;
// runbook §10.2/§10.4 — the diagnosis block of record the port descends
// from). No Angular boot, no DOM — the predicate alone is under test
// here (the two consumption sites — index.js's blanket
// $transitions.onError hook first-line filter and the filtered
// defaultErrorHandler registration — are integration-covered by
// f11-genegroup-path-urls.mjs case O against :8079: the throttled
// index→group journey whose pre-change organic RED is the error state
// rendering mid-journey — pre-verified by the 2026-12-01
// orchestrator-run probe on the unfiltered bundle, and reproduced by
// the harness's own pre-change run).
//
// The RejectType vocabulary is mirrored HERE as literals, independently of
// the unit under test, pinned to the vendored source
// (node_modules/@uirouter/core/lib-esm/transition/rejectFactory.js:9–16):
//   SUPERSEDED=2  ABORTED=3  INVALID=4  IGNORED=5  ERROR=6
// so a transcription drift in the policy's own constants cannot silently
// re-point the matrix. Rejection instances carry `type` (and `message`/
// `detail`; `redirected: true` only on redirected-superseded,
// rejectFactory.js:41–48); the policy's input contract is exactly that
// object shape — never an instanceof check (the policy stays free of
// Angular/DOM/vendored imports by pin).
//
// Matrix of record (F11 D3/W2 — the f6 W2 matrix carried verbatim):
//   benign → false: type 2 SUPERSEDED (incl. redirected), type 3 ABORTED,
//                    type 5 IGNORED — the benign control-flow family the
//                    throttled index→group journey's rejections live in
//                    (the 2026-12-01 organic-repro class)
//   hard  → true:  type 4 INVALID, type 6 ERROR, non-Rejection throwables
//                  — the CGI 500/400 resolve-failure class that is the
//                  genegroup error state's legitimate purpose (the
//                  malformed/nonexistent-group-ID journey; D3: the hook's
//                  hard-error purpose stands — suppression is class-
//                  scoped, never blanket).
import { isHardTransitionError } from './transition-error.policy';

// Vendored RejectType mirror (rejectFactory.js:9–16) — spec-side literals.
const REJECT_TYPE = {
  SUPERSEDED: 2,
  ABORTED: 3,
  INVALID: 4,
  IGNORED: 5,
  ERROR: 6
};

// A Rejection-shaped fixture: the field set Rejection's constructor sets
// (rejectFactory.js:18–24) — the policy's input contract — plus
// `redirected` exactly where Rejection.superseded(detail, {redirected})
// sets it (:44–46).
function rejection(type, detail, redirected) {
  const rej = {
    $id: 1,
    type: type,
    message: 'spec fixture message',
    detail: detail
  };
  if (redirected) {
    rej.redirected = true;
  }
  return rej;
}

describe('isHardTransitionError (W2: benign-rejection triage at the genegroup blanket-hook seam)', () => {

  describe('benign control-flow classes → false (the throttled journey’s defect class)', () => {

    it('should answer false for type 2 SUPERSEDED, detail null — the superseded live signature class', () => {
      // The f6 lineage (§10.2 / ledger row 951): the reported console line
      // is T#0's `Transition Rejection(… type: 2, … detail: "null")` — a
      // newer transition won, not a failure. detail null is the non-redirect
      // superseded class; the same benign family rides the genegroup
      // journey's mid-flight transitions (the 2026-12-01 organic-repro
      // class case O gates).
      const rej = rejection(REJECT_TYPE.SUPERSEDED, null);
      // toString mirrors Rejection.prototype.toString (rejectFactory.js:
      // 25–32) — the fixture proves the class that logged on the f6
      // surface is exactly the one the policy must answer false to.
      rej.toString = function() {
        return 'Transition Rejection($id: ' + rej.$id + ' type: ' + rej.type
          + ', message: The transition has been superseded by a different transition, detail: "null")';
      };
      expect(isHardTransitionError(rej)).toBe(false);
    });

    it('should answer false for type 2 SUPERSEDED with redirected: true (the redirected transition class)', () => {
      // Rejection.redirected(detail) is superseded + redirected
      // (rejectFactory.js:49–51 → :41–48); ui-router itself already
      // diverts this class at rejectedTransitionHandler
      // (stateService.js:351–356) — the policy matrix keeps it benign on
      // both consumption sites by construction.
      expect(isHardTransitionError(rejection(REJECT_TYPE.SUPERSEDED, { to: 'report' }, true))).toBe(false);
    });

    it('should answer false for type 3 ABORTED', () => {
      // "The transition was aborted" — control flow (a newer transition
      // aborted this one), not a failure.
      expect(isHardTransitionError(rejection(REJECT_TYPE.ABORTED, null))).toBe(false);
    });

    it('should answer false for type 5 IGNORED — the SameAsPending class (a first rendering rejection)', () => {
      // The f6 §10.2 trace t=70827: T#1's IGNORE (_ignoredReason() =
      // "SameAsPending", transition.js:501–520) is the rejection the 2023
      // blanket hook rendered the error page on there — a benign dedup
      // class the genegroup port must equally refuse to treat as an
      // error.
      expect(isHardTransitionError(rejection(REJECT_TYPE.IGNORED, null))).toBe(false);
    });

    it('should answer false for type 5 IGNORED with a transition-shaped detail — the SameAsCurrent cascade class', () => {
      // The f6 §10.2 trace t=70827+: every hook-fired go('error') lands
      // as an error→error transition rejected IGNORED ("SameAsCurrent")
      // — the unbounded cascade's class. detail carries a transition-like
      // object here; the verdict is type-keyed regardless.
      expect(isHardTransitionError(rejection(REJECT_TYPE.IGNORED, { $id: 2, from: 'error', to: 'error' }))).toBe(false);
    });

    it('should be type-keyed: detail and redirected never change a benign verdict', () => {
      for (const detail of [null, undefined, { status: 500 }, 'string detail']) {
        expect(isHardTransitionError(rejection(REJECT_TYPE.SUPERSEDED, detail))).toBe(false);
        expect(isHardTransitionError(rejection(REJECT_TYPE.SUPERSEDED, detail, true))).toBe(false);
        expect(isHardTransitionError(rejection(REJECT_TYPE.IGNORED, detail))).toBe(false);
      }
    });
  });

  describe('hard classes → true (the error state’s legitimate purpose — CGI 500/400 resolve failures)', () => {

    it('should answer true for type 4 INVALID', () => {
      expect(isHardTransitionError(rejection(REJECT_TYPE.INVALID, null))).toBe(true);
    });

    it('should answer true for type 6 ERROR — the resolve-failure class the error state exists for', () => {
      expect(isHardTransitionError(rejection(REJECT_TYPE.ERROR, { status: 500 }))).toBe(true);
    });

    it('should answer true for type 6 ERROR carrying a CGI 500 failure payload', () => {
      // The nonexistent-group-ID class: a record lookup that resolves to
      // a server error must still redirect to the error state (the
      // malformed/nonexistent-ID journey D3 keeps the hook's hard-error
      // purpose for).
      expect(isHardTransitionError(rejection(REJECT_TYPE.ERROR, {
        data: 'Internal Server Error',
        status: 500,
        statusText: 'Internal Server Error'
      }))).toBe(true);
    });

    it('should answer true for type 6 ERROR carrying a CGI 400 failure payload', () => {
      // The malformed-ID class (a non-numeric group id): the error
      // state's other legitimate journey — group-canonical.mjs's
      // error-class case pins the same family on the live stack.
      expect(isHardTransitionError(rejection(REJECT_TYPE.ERROR, {
        data: 'Bad Request',
        status: 400,
        statusText: 'Bad Request'
      }))).toBe(true);
    });

    it('should answer true for a non-Rejection Error throwable (with stack)', () => {
      // The defaultErrorHandler's own first branch (stateService.js:33–37)
      // logs Error+stack — that class stays hard and keeps logging.
      const thrown = new Error('resolve factory threw');
      expect(isHardTransitionError(thrown)).toBe(true);
    });

    it('should answer true for a non-Rejection failure payload without a type field', () => {
      // A raw resolve rejection (no Rejection wrapper): an $http-style
      // failure object is never benign.
      expect(isHardTransitionError({ data: 'Service Unavailable', status: 503 })).toBe(true);
    });

    it('should answer true for a non-string-object rejection reason (string)', () => {
      expect(isHardTransitionError('Transition Rejection (type: 2, superseded, detail "null")')).toBe(true);
    });

    it('should answer true for absent rejection values (undefined/null — absence is not benign)', () => {
      // Defensive: an onError/defaultErrorHandler invocation with no
      // error object must NOT be swallowed as control flow.
      expect(isHardTransitionError(undefined)).toBe(true);
      expect(isHardTransitionError(null)).toBe(true);
    });

    it('should answer true for an object whose type is outside the RejectType vocabulary', () => {
      // A non-numeric `type` (e.g. a payload's own type field) is not
      // RejectType — not a benign class by construction.
      expect(isHardTransitionError({ type: 'error', message: 'not a RejectType' })).toBe(true);
      expect(isHardTransitionError({ type: 7, message: 'unknown numeric type' })).toBe(true);
    });
  });
});
