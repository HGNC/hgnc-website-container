// Unit spec for the symbol-report canonical policy: a PURE function
// symbolCanonicalHref(stateName, params, response, origin, pathname) → href | null.
// No Angular boot, no DOM — the mapping alone is under test here (the
// $transitions glue lives in canonical.run.js and is covered by the R5c
// integration tier). URLs must be built ONLY from the origin/pathname
// passed in (C7: no hard-coded hosts, no location.href).
//
// F6 Task 3 (spec f6-gene-report-url-migration.md, D5) — pre-sanctioned
// byte-form supersession: every expected report href flipped from the
// legacy fragment form (…/data/gene-symbol-report/#!/hgnc_id/HGNC:n) to
// the pinned path form (…/data/gene-symbol-report/hgnc_id/HGNC:n); the
// loaded/entry forms stay whatever the caller passes. Assertion structure
// and intent are verbatim (exactly-one, byte-exactness, ID-form-wins,
// dedupe, clear-on-error); only the byte form changed, plus this file's
// new D5 dedupe case. The path constant in the report href is the app's
// mounted report path — a path, not a host; C7 (no location.href, no
// hard-coded HOST) is preserved, and the origin stays the passed-in one.
import symbolCanonicalHref from './canonical.policy';

describe('symbolCanonicalHref', () => {
  const origin = 'http://localhost:8079';
  const pathname = '/data/gene-symbol-report/';

  describe("state 'root'", () => {
    it('should return the fragment-free shell self-canonical (origin + pathname)', () => {
      expect(symbolCanonicalHref('root', {}, null, origin, pathname))
        .toBe('http://localhost:8079/data/gene-symbol-report/');
    });

    it('should use exactly the origin and pathname passed in (no hard-coded host)', () => {
      expect(symbolCanonicalHref('root', {}, null, 'https://www.genenames.org', '/data/gene-symbol-report/'))
        .toBe('https://www.genenames.org/data/gene-symbol-report/');
    });
  });

  // F6 T5b (D5 amendment of 2026-11-13 — garbage-arrival clears; root
  // self-canonical applies only at the mounted base): the root branch
  // consults T2's classifyReportSubpath on the pathname's remainder under
  // the mounted report base (consumed inside the policy — never
  // re-implemented here, the noindex precedent). Only class 'base'
  // (remainder '') self-canonicalizes; EVERY other root arrival returns
  // null ⇒ the run block clears the tag: a garbage URL is not a record
  // (R9) and its view is never an indexable contentless 200 (R8). The
  // 'index.html' case below is the B2 narrowing of the T3-era root
  // comment's explicit-file blessing — deliberate, ruled by the D5
  // amendment, posture-consistent with T5's shipped noindex on the same
  // 'unparseable' class.
  describe("state 'root' garbage arrivals (F6 T5b, D5 amendment 2026-11-13)", () => {
    it('should clear (null) a garbage subpath under the mounted base (the D5 near-miss itself)', () => {
      // The ruled near-miss verbatim: the shell is served at the garbage
      // subpath, no route seeds, otherwise('/') boots to root with the
      // address bar still at the garbage pathname — the landed root branch
      // then returns origin + pathname (the garbage URL self-canonical).
      expect(symbolCanonicalHref('root', {}, null, origin, '/data/gene-symbol-report/not-a-route'))
        .toBe(null);
    });

    it('should clear (null) multi-segment garbage under the mounted base', () => {
      expect(symbolCanonicalHref('root', {}, null, origin, '/data/gene-symbol-report/a/b/c'))
        .toBe(null);
    });

    it("should clear (null) the empty-param route boundary 'hgnc_id/' under the mounted base", () => {
      // Two segments but an empty param — T2 classifies this
      // 'unparseable' (parseReportSubpath rejects the empty param), so the
      // boundary between garbage and route-shaped is consumed, not
      // re-drawn here.
      expect(symbolCanonicalHref('root', {}, null, origin, '/data/gene-symbol-report/hgnc_id/'))
        .toBe(null);
    });

    it('should clear (null) a route-shaped remainder at root (B3)', () => {
      // Theoretically unreachable (route-shaped pathnames seed report
      // states, never root), but degenerate arrivals must never
      // canonicalize a record-shaped URL onto a root view.
      expect(symbolCanonicalHref('root', {}, null, origin, '/data/gene-symbol-report/hgnc_id/HGNC:5'))
        .toBe(null);
      expect(symbolCanonicalHref('root', {}, null, origin, '/data/gene-symbol-report/symbol/A1BG'))
        .toBe(null);
    });

    it("should clear (null) an 'index.html' arrival (B2 narrowing of the T3-era blessing)", () => {
      // Remainder 'index.html' ⇒ 'unparseable': the D5 amendment's "only
      // at the mounted base" plus posture-consistency with T5's shipped
      // noindex on the identical class. This deliberately narrows the
      // T3-era root comment's "including any explicit … index.html"
      // blessing — ruled, not silently narrowed.
      expect(symbolCanonicalHref('root', {}, null, origin, '/data/gene-symbol-report/index.html'))
        .toBe(null);
    });

    it('should clear (null) a pathname outside the mounted base', () => {
      // The no-trailing-slash form is not under the mounted base (Apache
      // DirectorySlash redirects it anyway); a wholly foreign pathname
      // never was. Neither carries a root self-canonical.
      expect(symbolCanonicalHref('root', {}, null, origin, '/data/gene-symbol-report'))
        .toBe(null);
      expect(symbolCanonicalHref('root', {}, null, origin, '/some/other/path'))
        .toBe(null);
    });

    it('should re-affirm the base pathname self-canonical (byte-identical shipped form)', () => {
      // The over-narrowing guard: the mounted base itself keeps the
      // shipped origin + pathname self-canonical, byte-identical.
      expect(symbolCanonicalHref('root', {}, null, origin, '/data/gene-symbol-report/'))
        .toBe('http://localhost:8079/data/gene-symbol-report/');
    });
  });

  describe("states 'iReport' and 'sReport'", () => {
    // The canonical is built from the RESOLVED response (never from URL
    // params), so both entry forms of the same gene must produce
    // byte-identical ID-form hrefs (R3: ID form wins; symbol form dedupes
    // onto it) — by construction. Since the R6 waiver of record (user
    // decision 2026-10-08, "full rollout, no watch") retired the build-time
    // cohort gate, EVERY gene with a resolved truthy hgnc_id emits — former
    // canary and formerly-suppressed genes alike.
    const tp53Response = { data: { hgnc_id: 'HGNC:11998' } };

    it("'iReport' should return the ID-form canonical for a resolved gene", () => {
      expect(symbolCanonicalHref('iReport', { hgncId: 'HGNC:11998' }, tp53Response, origin, pathname))
        .toBe('http://localhost:8079/data/gene-symbol-report/hgnc_id/HGNC:11998');
    });

    it("'sReport' should return the byte-identical ID-form canonical for the same resolved id", () => {
      expect(symbolCanonicalHref('sReport', { symbol: 'TP53' }, tp53Response, origin, pathname))
        .toBe('http://localhost:8079/data/gene-symbol-report/hgnc_id/HGNC:11998');
    });

    it('should dedupe the symbol-form entry onto the byte-identical ID path canonical (D5 path form)', () => {
      // F6 Task 3 (D5): on the pinned path form the dedupe-by-construction
      // IS the R3 contract carried over — the href is built from the
      // RESOLVED id plus the app's mounted report path, never from the
      // entry URL, so the symbol-form entry of a gene must equal the
      // ID-form entry's href byte-for-byte. The two COMPUTED hrefs are
      // compared (not just against literals), pinning the same byte-identity
      // the f6 harness's case D pins against the live stack.
      const resolved = { data: { hgnc_id: 'HGNC:5' } };
      const idFormHref = symbolCanonicalHref('iReport', { hgncId: 'HGNC:5' }, resolved, origin, pathname);
      const symbolFormHref = symbolCanonicalHref('sReport', { symbol: 'A1BG' }, resolved, origin, pathname);
      expect(symbolFormHref).toBe(idFormHref);
      expect(symbolFormHref).toBe('http://localhost:8079/data/gene-symbol-report/hgnc_id/HGNC:5');
    });

    it('should keep the id byte-form un-encoded (literal colon, never encodeURIComponent)', () => {
      const href = symbolCanonicalHref('iReport', { hgncId: 'HGNC:11998' }, tp53Response, origin, pathname);
      expect(href).toContain('/data/gene-symbol-report/hgnc_id/HGNC:11998');
      expect(href).not.toContain('%3A');
    });

    it('should normalize a lowercase resolved id to the uppercase byte-form (both entry states)', () => {
      // Unreachable with real CGI data (which emits exact 'HGNC:' uppercase),
      // but whatever the policy is handed must come out in the canonical
      // byte-form: the raw-member guard reads the un-coerced member while
      // the href is built from the ONCE-normalized (uppercased) form of that
      // same member — so a lowercase 'hgnc:11998' still emits yet can never
      // leak raw into the href.
      const lowercaseResponse = { data: { hgnc_id: 'hgnc:11998' } };
      expect(symbolCanonicalHref('iReport', { hgncId: 'hgnc:11998' }, lowercaseResponse, origin, pathname))
        .toBe('http://localhost:8079/data/gene-symbol-report/hgnc_id/HGNC:11998');
      expect(symbolCanonicalHref('sReport', { symbol: 'TP53' }, lowercaseResponse, origin, pathname))
        .toBe('http://localhost:8079/data/gene-symbol-report/hgnc_id/HGNC:11998');
    });

    it('should build only from the passed origin/pathname (no hard-coded host)', () => {
      expect(symbolCanonicalHref('sReport', { symbol: 'TP53' }, tp53Response, 'https://www.genenames.org', '/data/gene-symbol-report/'))
        .toBe('https://www.genenames.org/data/gene-symbol-report/hgnc_id/HGNC:11998');
    });

    it('should return the ID-form canonical for a formerly-suppressed gene (R6 waiver: full rollout)', () => {
      // HGNC:5 (A1BG) sat outside the retired canary cohort — under the R6
      // waiver of record (user decision 2026-10-08, "full rollout, no
      // watch") every resolved gene emits, so the gate's former
      // suppression probe is now an emission probe on BOTH entry forms.
      const resolved = { data: { hgnc_id: 'HGNC:5' } };
      expect(symbolCanonicalHref('iReport', { hgncId: 'HGNC:5' }, resolved, origin, pathname))
        .toBe('http://localhost:8079/data/gene-symbol-report/hgnc_id/HGNC:5');
      expect(symbolCanonicalHref('sReport', { symbol: 'A1BG' }, resolved, origin, pathname))
        .toBe('http://localhost:8079/data/gene-symbol-report/hgnc_id/HGNC:5');
    });

    it('should return null when response.data is truthy but lacks hgnc_id (the UNDEFINED guard)', () => {
      // The 'UNDEFINED' trap (R7 backlog item 5, "explicit guard at next
      // policy touch" — this spec is that touch): String() coerces an
      // ABSENT member to the truthy string 'UNDEFINED', which a !id check
      // on the coerced value can never catch — the raw member must be
      // guarded BEFORE the coercion. Naive gate removal would emit
      // …/hgnc_id/UNDEFINED here; this pin is the binding test against
      // it. DEGENERATE-RED today (F0 P2-2 pin precedent): against the
      // still-gated policy this case passes only because the cohort miss
      // returns null — its red arrives with the naive removal, not before.
      const noIdData = { data: {} };
      expect(symbolCanonicalHref('iReport', { hgncId: 'HGNC:11998' }, noIdData, origin, pathname)).toBe(null);
      expect(symbolCanonicalHref('sReport', { symbol: 'TP53' }, noIdData, origin, pathname)).toBe(null);
    });

    it('should return null when response.data is falsy (204 notFound soft-404)', () => {
      expect(symbolCanonicalHref('sReport', { symbol: 'ZZZNOPE' }, { data: null }, origin, pathname)).toBe(null);
    });

    it('should return null when the response is absent', () => {
      expect(symbolCanonicalHref('iReport', { hgncId: 'HGNC:11998' }, undefined, origin, pathname)).toBe(null);
      expect(symbolCanonicalHref('sReport', { symbol: 'TP53' }, null, origin, pathname)).toBe(null);
    });

    it("should return null when the state's route param member is absent (null-guard family)", () => {
      // A report state without its own route param is a malformed transition
      // — clear rather than emit, even when the resolved id would hit.
      expect(symbolCanonicalHref('iReport', {}, tp53Response, origin, pathname)).toBe(null);
      expect(symbolCanonicalHref('sReport', {}, tp53Response, origin, pathname)).toBe(null);
      expect(symbolCanonicalHref('iReport', undefined, tp53Response, origin, pathname)).toBe(null);
    });
  });

  describe("state 'error'", () => {
    it('should return null (caller must clear any existing tag)', () => {
      expect(symbolCanonicalHref('error', { error: 'anything' }, null, origin, pathname)).toBe(null);
    });
  });

  describe('unknown states', () => {
    it('should return null for any other state name', () => {
      expect(symbolCanonicalHref('somewhere', {}, null, origin, pathname)).toBe(null);
    });

    it('should return null even for a state carrying report-like params and response', () => {
      // 'report' is the dead-letter name ui-router overwrites — the policy
      // must key ONLY on the registered 'iReport'/'sReport' names.
      const response = { data: { hgnc_id: 'HGNC:11998' } };
      expect(symbolCanonicalHref('report', { hgncId: 'HGNC:11998' }, response, origin, pathname)).toBe(null);
    });
  });
});
