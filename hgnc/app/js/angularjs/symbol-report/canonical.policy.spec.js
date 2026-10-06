// Unit spec for the symbol-report canonical policy: a PURE function
// symbolCanonicalHref(stateName, params, response, origin, pathname) → href | null.
// No Angular boot, no DOM — the mapping alone is under test here (the
// $transitions glue lives in canonical.run.js and is covered by the R5c
// integration tier). URLs must be built ONLY from the origin/pathname
// passed in (C7: no hard-coded hosts, no location.href).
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

  describe("states 'iReport' and 'sReport'", () => {
    // The canonical is built from the RESOLVED response (never from URL
    // params), so both entry forms of the same gene must produce
    // byte-identical ID-form hrefs (R3: ID form wins; symbol form dedupes
    // onto it) — by construction.
    const tp53Response = { data: { hgnc_id: 'HGNC:11998' } };

    it("'iReport' should return the ID-form canonical for a cohort gene", () => {
      expect(symbolCanonicalHref('iReport', { hgncId: 'HGNC:11998' }, tp53Response, origin, pathname))
        .toBe('http://localhost:8079/data/gene-symbol-report/#!/hgnc_id/HGNC:11998');
    });

    it("'sReport' should return the byte-identical ID-form canonical for the same resolved id", () => {
      expect(symbolCanonicalHref('sReport', { symbol: 'TP53' }, tp53Response, origin, pathname))
        .toBe('http://localhost:8079/data/gene-symbol-report/#!/hgnc_id/HGNC:11998');
    });

    it('should keep the id byte-form un-encoded (literal colon, never encodeURIComponent)', () => {
      const href = symbolCanonicalHref('iReport', { hgncId: 'HGNC:11998' }, tp53Response, origin, pathname);
      expect(href).toContain('#!/hgnc_id/HGNC:11998');
      expect(href).not.toContain('%3A');
    });

    it('should normalize a lowercase resolved id to the uppercase byte-form (both entry states)', () => {
      // Unreachable with real CGI data (which emits exact 'HGNC:' uppercase),
      // but whatever the policy is handed must come out in the canonical
      // byte-form: a lowercase 'hgnc:11998' IS a cohort member (membership
      // check upper-cases) yet must never leak raw into the href — normalize
      // once, use that single form for BOTH membership and output.
      const lowercaseResponse = { data: { hgnc_id: 'hgnc:11998' } };
      expect(symbolCanonicalHref('iReport', { hgncId: 'hgnc:11998' }, lowercaseResponse, origin, pathname))
        .toBe('http://localhost:8079/data/gene-symbol-report/#!/hgnc_id/HGNC:11998');
      expect(symbolCanonicalHref('sReport', { symbol: 'TP53' }, lowercaseResponse, origin, pathname))
        .toBe('http://localhost:8079/data/gene-symbol-report/#!/hgnc_id/HGNC:11998');
    });

    it('should build only from the passed origin/pathname (no hard-coded host)', () => {
      expect(symbolCanonicalHref('sReport', { symbol: 'TP53' }, tp53Response, 'https://www.genenames.org', '/data/gene-symbol-report/'))
        .toBe('https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:11998');
    });

    it('should return null for a non-cohort gene (R6 suppression → caller clears)', () => {
      // HGNC:5 (A1BG) is an approved suppression probe, never a cohort member.
      const nonCohort = { data: { hgnc_id: 'HGNC:5' } };
      expect(symbolCanonicalHref('iReport', { hgncId: 'HGNC:5' }, nonCohort, origin, pathname)).toBe(null);
      expect(symbolCanonicalHref('sReport', { symbol: 'A1BG' }, nonCohort, origin, pathname)).toBe(null);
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
