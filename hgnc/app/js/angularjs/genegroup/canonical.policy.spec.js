// Unit spec for the genegroup canonical policy: a PURE function
// groupCanonicalHref(stateName, params, origin, pathname) → href | null.
// No Angular boot, no DOM — the mapping alone is under test here (the
// $transitions glue lives in canonical.run.js and is covered by the R5c
// integration tier). URLs must be built ONLY from the origin/pathname
// passed in (C7: no hard-coded hosts, no location.href).
import groupCanonicalHref from './canonical.policy';

describe('groupCanonicalHref', () => {
  const origin = 'http://localhost:8079';
  const pathname = '/data/genegroup/';

  describe("state 'root'", () => {
    it('should return the fragment-free shell self-canonical (origin + pathname)', () => {
      expect(groupCanonicalHref('root', {}, origin, pathname))
        .toBe('http://localhost:8079/data/genegroup/');
    });

    it('should use exactly the origin and pathname passed in (no hard-coded host)', () => {
      expect(groupCanonicalHref('root', {}, 'https://www.genenames.org', '/data/genegroup/'))
        .toBe('https://www.genenames.org/data/genegroup/');
    });
  });

  describe("state 'report'", () => {
    it('should return the group self-canonical', () => {
      expect(groupCanonicalHref('report', { groupId: '594' }, origin, pathname))
        .toBe('http://localhost:8079/data/genegroup/#!/group/594');
    });

    it('should be identity for integer group ids', () => {
      expect(groupCanonicalHref('report', { groupId: 5 }, origin, pathname))
        .toBe('http://localhost:8079/data/genegroup/#!/group/5');
    });

    it('should encodeURIComponent the group id', () => {
      // encodeURIComponent('a b/c') === 'a%20b%2Fc' — a hostile/idiosyncratic
      // id must never smuggle extra path segments or characters into the href.
      expect(groupCanonicalHref('report', { groupId: 'a b/c' }, origin, pathname))
        .toBe('http://localhost:8079/data/genegroup/#!/group/a%20b%2Fc');
    });

    it('should build only from the passed origin/pathname (no hard-coded host)', () => {
      expect(groupCanonicalHref('report', { groupId: '594' }, 'https://www.genenames.org', '/data/genegroup/'))
        .toBe('https://www.genenames.org/data/genegroup/#!/group/594');
    });
  });

  // Null-guard family: a report state without its own route param is a
  // malformed transition — the policy must answer null (⇒ caller clears)
  // rather than throw or emit a '#!/group/undefined' href. Mirrors
  // symbol-report's policy family.
  describe("state 'report' without its route param (malformed transition)", () => {
    it('should return null when params is undefined', () => {
      expect(groupCanonicalHref('report', undefined, origin, pathname)).toBe(null);
    });

    it('should return null when params is the empty object', () => {
      expect(groupCanonicalHref('report', {}, origin, pathname)).toBe(null);
    });

    it("should return null when params has no groupId key", () => {
      expect(groupCanonicalHref('report', { something: 'else' }, origin, pathname)).toBe(null);
    });
  });

  describe("state 'error'", () => {
    it('should return null (caller must clear any existing tag)', () => {
      expect(groupCanonicalHref('error', { error: 'anything' }, origin, pathname)).toBe(null);
    });
  });

  describe('unknown states', () => {
    it('should return null for any other state name', () => {
      expect(groupCanonicalHref('somewhere', {}, origin, pathname)).toBe(null);
    });

    it('should return null even for a state carrying report-like params', () => {
      expect(groupCanonicalHref('other.report', { groupId: '594' }, origin, pathname)).toBe(null);
    });
  });
});
