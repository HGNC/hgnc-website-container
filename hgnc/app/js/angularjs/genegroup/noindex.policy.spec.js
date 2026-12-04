// Unit spec for the genegroup noindex policy: a PURE function
// groupNoindexDecision(stateName, response, subpathClass) → boolean —
// true ⇒ the caller injects (exactly-one) '<meta name="robots"
// content="noindex">', false ⇒ the caller ensures the tag is ABSENT
// (set/remove symmetric — a leftover noindex on a valid record is the
// hard-negative failure, D4). No Angular boot, no DOM — the decision
// alone is under test here (the $transitions wiring lives in index.js's
// run block and is covered by the f11-genegroup-path-urls.mjs
// integration tier against :8079). No URL is ever built (the meta tag
// carries a fixed content value), so C7's never-a-hard-coded-host rule
// binds trivially.
//
// D4 pin (one-way door, spec f11-genegroup-path-urls.md): the notFound
// (204) view, the `error` state and unparseable genegroup-subtree
// subpaths carry noindex; every valid record carries NO noindex (hard
// negative). The unparseable class is CONSUMED from the Task-2
// path-bridge policy's classification (classifyGenegroupSubpath —
// never re-derived here; consume, don't duplicate).
//
// Real-CGI semantics of the genegroup group report (spec Constraints,
// prior-project live probes): id=<unknown-numeric> → HTTP 204 → the
// resolve SUCCEEDS with empty data → the `report` state renders its
// notFound UI INSIDE the report state (never the error state — the
// report branch below); id=<non-numeric> (e.g. 'abc') → HTTP 400 → the
// resolve rejects → `error` state (the error branch below); unparseable
// subpath → nothing seeds a route → the app boots to its root/otherwise
// redirect at the garbage URL (the subpathClass branch below, riding
// Task 2's classification).
//
// BINDING ADVISORY (T4 finding, user-endorsed, carried in the T5 GO
// row): explicit `index.html` arrivals classify 'group' (route-shaped —
// a single non-empty segment) → report seed → CGI 400 → ERROR STATE —
// noindex via the error-state member of D4's enumerated set (not
// symbol-report's 'unparseable' boot-class mechanism); outcome
// identical (noindex + zero canonicals) and D4-compliant by the letter.
// The D4 coverage pinned here therefore spans BOTH members: the boot
// classes AND the error-state path.
import groupNoindexDecision from './noindex.policy';
import { classifyGenegroupSubpath } from './path-bridge.policy';

describe('groupNoindexDecision (D4: noindex on notFound/error/unparseable; never on valid records)', () => {
  // Real-CGI 204 shape of the group report: the resolve SUCCEEDS on the
  // 204 ($http treats 2xx as success) and the body is empty —
  // response.data carries no groupID.
  const NOT_FOUND_RESPONSE = { status: 204, data: '' };
  const VALID_RESPONSE = {
    status: 200,
    data: { groupID: 594, groupName: 'Immunoglobulin like domain containing' },
  };

  describe('valid reports — the hard negative (no noindex, ever)', () => {
    it("'report' with a resolved record ⇒ false (no noindex)", () => {
      expect(groupNoindexDecision('report', VALID_RESPONSE, 'group')).toBe(false);
    });

    it('a valid record wins over an unparseable boot subpath (in-app navigation from a garbage load)', () => {
      // The removal semantics the decision must carry (set/remove
      // symmetric — D4's hard-negative half): the boot-time subpathClass
      // is captured ONCE, but the app can navigate in-page from a
      // garbage-subpath boot to a VALID report — a valid record must
      // shed the noindex regardless of how the session started. The
      // report-state branch takes precedence over the subpathClass.
      expect(groupNoindexDecision('report', VALID_RESPONSE, 'unparseable')).toBe(false);
    });

    it("the shell base ('base' class, the groups index itself) ⇒ false — a real servable page", () => {
      // D4's noindex set is notFound/error/unparseable ONLY: the bare
      // shell (/data/genegroup/, the groups index) 200s today and is
      // never noindex'd.
      expect(groupNoindexDecision('root', undefined, 'base')).toBe(false);
    });
  });

  describe('notFound (204) — resolve succeeds, empty data, inside the report state', () => {
    it("'report' on the real 204 shape (empty body) ⇒ true", () => {
      expect(groupNoindexDecision('report', NOT_FOUND_RESPONSE, 'group')).toBe(true);
    });

    it("uses the canonical policy's null-guard family: no resolved groupID ⇒ true", () => {
      // Same guard discipline as canonical.policy.js
      // (!response?.data?.groupID ⇒ null ⇒ clear): the 204's empty data
      // and any degenerate data-less resolve are indistinguishable to
      // the decision, and BOTH are nothing-to-index — the transition-
      // time canonical-clear semantics and the noindex semantics key on
      // the same truth.
      expect(groupNoindexDecision('report', { status: 200, data: {} }, 'group')).toBe(true);
      expect(groupNoindexDecision('report', { status: 200 }, 'group')).toBe(true);
      expect(groupNoindexDecision('report', undefined, 'group')).toBe(true);
      expect(groupNoindexDecision('report', null, 'group')).toBe(true);
    });
  });

  describe('error state — CGI 400/500 resolve rejections land here (the BOTH-members advisory)', () => {
    it("'error' ⇒ true, regardless of the boot subpath class", () => {
      // Whatever CGI failure routed here (400 for a malformed id, 500
      // for a CGI-side failure) and regardless of the boot class — the
      // error view is never indexable content.
      expect(groupNoindexDecision('error', undefined, 'base')).toBe(true);
      expect(groupNoindexDecision('error', undefined, 'unparseable')).toBe(true);
      expect(groupNoindexDecision('error', undefined, 'group')).toBe(true);
      expect(groupNoindexDecision('error', undefined, undefined)).toBe(true);
    });

    it("explicit index.html arrivals: classified 'group' (route-shaped) by the bridge, land the error state via CGI 400 — noindex covered by the ERROR member, not the boot-class member (the T4 advisory)", () => {
      // The advisory, pinned as a test: the single-segment classifier
      // classes 'index.html' as 'group' (route-shaped — D1: the bridge
      // must not second-guess the router), the seeded route then asks
      // the CGI for id=index.html, the CGI answers 400 (non-numeric)
      // and the resolve rejects → `error` state — where this policy's
      // error branch noindex's the view. D4's letter holds via the
      // error-state member of the enumerated set; the outcome is
      // byte-identical to symbol-report's 'unparseable' boot-class
      // mechanism (noindex + zero canonicals, canonical null either
      // way).
      expect(classifyGenegroupSubpath('index.html')).toBe('group');
      expect(groupNoindexDecision('error', undefined, 'group')).toBe(true);
    });
  });

  describe('unparseable genegroup subpaths — riding the Task-2 classification', () => {
    it("a non-report state with subpathClass 'unparseable' ⇒ true (the multi-segment garbage boot)", () => {
      // e.g. /data/genegroup/group/2 — the D2-superseded F6-runbook
      // row-7 URL (a live multi-segment garbage example): Task 1's
      // fallback serves the shell there, nothing seeds a route
      // (classifyGenegroupSubpath('group/2') ⇒ 'unparseable' — two
      // segments), and the app boots to root at the garbage URL — the
      // view must carry noindex.
      expect(classifyGenegroupSubpath('group/2')).toBe('unparseable');
      expect(groupNoindexDecision('root', undefined, 'unparseable')).toBe(true);
    });

    it("the '<N>/' trailing-empty-segment boundary ⇒ 'unparseable' ⇒ noindex (D4's boundary class)", () => {
      // '594/' is two segments (the second empty) — D4's enumerated
      // trailing-empty-segment boundary; it seeds no route, so the root
      // view booted at that URL must carry noindex.
      expect(classifyGenegroupSubpath('594/')).toBe('unparseable');
      expect(groupNoindexDecision('root', undefined, 'unparseable')).toBe(true);
    });

    it("'unparseable' keys the decision, not the state name — any non-report state boots the same way", () => {
      // The garbage boot's transition target is the router's own
      // business (otherwise('/') → root today); the noindex worthiness
      // is a property of the LOADED URL, consumed from the bridge's
      // classification — the decision must not re-derive or
      // second-guess the router.
      expect(groupNoindexDecision('root', undefined, 'unparseable')).toBe(true);
      expect(groupNoindexDecision(undefined, undefined, 'unparseable')).toBe(true);
    });

    it('a non-string remainder (pathname not under the mounted base) ⇒ the classifier itself says unparseable ⇒ noindex-eligible (defensive)', () => {
      // The wiring hands classifyGenegroupSubpath(null) when the
      // pathname is not under the mounted base; the classifier's own
      // non-string handling (consumed, never approximated here) classes
      // it 'unparseable' — conservative on an unknown, and the shell
      // serves only under the genegroup subtree (T1's fallback scope),
      // so that class cannot boot in practice.
      expect(classifyGenegroupSubpath(null)).toBe('unparseable');
      expect(groupNoindexDecision('root', undefined, 'unparseable')).toBe(true);
    });

    it("report-shaped boot classes on a non-report state ⇒ false (no garbage, no noindex)", () => {
      // e.g. the 'group' class after a valid path load, or the base
      // shell: nothing unparseable was loaded — only the report-state
      // branch and the error state decide noindex for these. A 'group'
      // remainder at root is theoretically unreachable (it seeds the
      // report state — route-shaped by D1), and the decision must not
      // invent a class the loader never made.
      expect(groupNoindexDecision('root', undefined, 'group')).toBe(false);
    });

    it('an absent subpathClass (defensive default) ⇒ false — absence is ensured, never invented', () => {
      expect(groupNoindexDecision('root', undefined, undefined)).toBe(false);
    });
  });

  describe('purity (house style)', () => {
    it('should not touch the DOM — the injection is the wiring block\'s business', () => {
      const before = document.querySelectorAll('meta[name="robots"]').length;
      groupNoindexDecision('error', undefined, 'unparseable');
      groupNoindexDecision('report', VALID_RESPONSE, 'group');
      expect(document.querySelectorAll('meta[name="robots"]').length).toBe(before);
    });
  });
});
