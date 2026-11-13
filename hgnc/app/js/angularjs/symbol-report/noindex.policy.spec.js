// Unit spec for the symbol-report noindex policy: a PURE function
// symbolNoindexDecision(stateName, response, subpathClass) → boolean —
// true ⇒ the caller injects (exactly-one) '<meta name="robots"
// content="noindex">', false ⇒ the caller ensures the tag is ABSENT
// (set/remove symmetric — a leftover noindex on a valid record is the
// hard-negative failure, D4). No Angular boot, no DOM — the decision alone
// is under test here (the $transitions wiring lives in index.js's run
// block and is covered by the f6-path-urls.mjs integration tier against
// :8079). No URL is ever built (the meta tag carries a fixed content
// value), so C7's never-a-hard-coded-host rule binds trivially.
//
// D4 pin (one-way door, spec f6-gene-report-url-migration.md): the 204
// notFound view, the `error` state and unparseable report-subtree subpaths
// carry noindex; every valid record carries NO noindex. The unparseable
// class is CONSUMED from the Task-2 path-bridge policy's classification
// (classifyReportSubpath / pathBridgeDecision().subpathClass) — never
// re-derived here (consume, don't duplicate).
//
// Real-CGI semantics of record (spec Constraints, prior-project live
// probes): id=HGNC:<unknown-numeric> → HTTP 204 → resolve SUCCEEDS with
// empty data → sReport renders notFound INSIDE the report state (the
// iReport/sReport branch below); ?symbol=<nonexistent> → 500 and malformed
// id (HGNC:abc) → 400 → resolve rejects → `error` state (the error branch
// below); unparseable subpath → nothing seeds a route → the app boots to
// its root/otherwise redirect at the garbage URL (the subpathClass
// branch below, riding Task 2's classification).
import symbolNoindexDecision from './noindex.policy';

describe('symbolNoindexDecision (D4: noindex on notFound/error/unparseable; never on valid records)', () => {
  // Real-CGI 204 shape of record: the resolve SUCCEEDS on the 204 ($http
  // treats 2xx as success) and the body is empty — response.data carries
  // no hgnc_id.
  const NOT_FOUND_RESPONSE = { status: 204, data: '' };
  const VALID_RESPONSE = { status: 200, data: { hgnc_id: 'HGNC:5', symbol: 'A1BG' } };

  describe('valid reports — the hard negative (no noindex, ever)', () => {
    it("'iReport' with a resolved record ⇒ false (no noindex)", () => {
      expect(symbolNoindexDecision('iReport', VALID_RESPONSE, 'report-hgnc-id')).toBe(false);
    });

    it("'sReport' with a resolved record ⇒ false (no noindex)", () => {
      expect(symbolNoindexDecision('sReport', VALID_RESPONSE, 'report-symbol')).toBe(false);
    });

    it('a valid record wins over an unparseable boot subpath (in-app navigation from a garbage load)', () => {
      // The removal semantics the decision must carry: the boot-time
      // subpathClass is captured ONCE, but the app can navigate in-page
      // from a garbage-subpath boot to a VALID report — a valid record
      // must shed the noindex regardless of how the session started. The
      // report-state branch takes precedence over the subpathClass.
      expect(symbolNoindexDecision('iReport', VALID_RESPONSE, 'unparseable')).toBe(false);
      expect(symbolNoindexDecision('sReport', VALID_RESPONSE, 'unparseable')).toBe(false);
    });

    it("the shell base ('base' class, the report index itself) ⇒ false — a real servable page", () => {
      // D4's noindex set is notFound/error/unparseable ONLY: the bare
      // shell (/data/gene-symbol-report/, the report index) 200s live
      // today and is never noindex'd.
      expect(symbolNoindexDecision('root', undefined, 'base')).toBe(false);
    });
  });

  describe('notFound (204) — resolve succeeds, empty data, inside the report state', () => {
    it("'iReport' on the real 204 shape (empty body) ⇒ true", () => {
      expect(symbolNoindexDecision('iReport', NOT_FOUND_RESPONSE, 'report-hgnc-id')).toBe(true);
    });

    it("'sReport' on the 204 shape ⇒ true (both report states render the same notFound UI)", () => {
      expect(symbolNoindexDecision('sReport', NOT_FOUND_RESPONSE, 'report-symbol')).toBe(true);
    });

    it('uses the canonical policy\'s null-guard family: no resolved hgnc_id ⇒ true', () => {
      // Same guard discipline as canonical.policy.js of record
      // (!response?.data?.hgnc_id ⇒ null ⇒ clear): the 204's empty data
      // and any degenerate data-less resolve are indistinguishable to the
      // decision, and BOTH are nothing-to-index — the shipped canonical
      // clear semantics and the noindex semantics key on the same truth.
      expect(symbolNoindexDecision('iReport', { status: 200, data: {} }, 'report-hgnc-id')).toBe(true);
      expect(symbolNoindexDecision('iReport', { status: 200 }, 'report-hgnc-id')).toBe(true);
      expect(symbolNoindexDecision('sReport', undefined, 'report-symbol')).toBe(true);
      expect(symbolNoindexDecision('iReport', null, 'report-hgnc-id')).toBe(true);
    });
  });

  describe('error state — CGI 500 (nonexistent symbol) / 400 (malformed id) land here', () => {
    it("'error' ⇒ true, regardless of the boot subpath class", () => {
      expect(symbolNoindexDecision('error', undefined, 'base')).toBe(true);
      expect(symbolNoindexDecision('error', undefined, 'unparseable')).toBe(true);
      expect(symbolNoindexDecision('error', undefined, 'report-hgnc-id')).toBe(true);
      expect(symbolNoindexDecision('error', undefined, undefined)).toBe(true);
    });
  });

  describe('unparseable report subpaths — riding the Task-2 classification', () => {
    it("a non-report state with subpathClass 'unparseable' ⇒ true (the garbage-subpath boot)", () => {
      // e.g. /data/gene-symbol-report/not-a-route: Task 1's fallback serves
      // the shell, nothing seeds a route (classifyReportSubpath ⇒
      // 'unparseable'), the app boots to its root/otherwise redirect at
      // the garbage URL — the view must carry noindex.
      expect(symbolNoindexDecision('root', undefined, 'unparseable')).toBe(true);
    });

    it("'unparseable' keys the decision, not the state name — any non-report state boots the same way", () => {
      // The garbage boot's transition target is the router's own business
      // (otherwise('/') → root today); the noindex worthiness is a
      // property of the LOADED URL, consumed from the bridge's
      // classification — the decision must not re-derive or second-guess
      // the router.
      expect(symbolNoindexDecision('root', undefined, 'unparseable')).toBe(true);
      expect(symbolNoindexDecision(undefined, undefined, 'unparseable')).toBe(true);
    });

    it("report-shaped boot classes on a non-report state ⇒ false (no garbage, no noindex)", () => {
      // e.g. the boot class after a valid path load, or the base shell:
      // nothing unparseable was loaded — only the report-state branch and
      // the error state decide noindex for these.
      expect(symbolNoindexDecision('root', undefined, 'report-hgnc-id')).toBe(false);
      expect(symbolNoindexDecision('root', undefined, 'report-symbol')).toBe(false);
    });

    it('an absent subpathClass (defensive default) ⇒ false — absence is ensured, never invented', () => {
      expect(symbolNoindexDecision('root', undefined, undefined)).toBe(false);
    });
  });

  describe('purity (house style)', () => {
    it('should not touch the DOM — the injection is the wiring block\'s business', () => {
      const before = document.querySelectorAll('meta[name="robots"]').length;
      symbolNoindexDecision('error', undefined, 'unparseable');
      symbolNoindexDecision('iReport', VALID_RESPONSE, 'report-hgnc-id');
      expect(document.querySelectorAll('meta[name="robots"]').length).toBe(before);
    });
  });
});
