// Unit spec for the symbol-report title policy: the PURE D6 composition
// (spec f6-gene-report-url-migration.md, Task 4). No Angular boot, no DOM
// mutation — the mapping alone is under test here (the controller seam in
// symbol-report.controller.js binds the result to document.title on
// successful report states and is covered by the f6-path-urls.mjs
// integration tier against :8079). The composition contains no host by
// construction (a title is host-free), so C7's never-a-hard-coded-host
// rule binds trivially.
//
// D6 pin (one-way door), byte-exact:
//   symbol present + non-empty →
//     '<symbol> (HGNC:<n>) | HUGO Gene Nomenclature Committee'
//   symbol absent/empty (withdrawn entries) →
//     'HGNC:<n> | HUGO Gene Nomenclature Committee'
// Uniqueness rides the embedded HGNC id (m6): distinct gd_hgnc_id ⇒
// distinct titles across the admitted set, never symbol data.
import symbolReportTitle from './title.policy';

describe('symbol-report title policy (D6 composition)', () => {
  const SUFFIX = '| HUGO Gene Nomenclature Committee';

  describe('symbol present', () => {
    it('should compose the byte-exact D6 form for the harness probe gene (A1BG / HGNC:5)', () => {
      // Byte-exact: this is the string f6-path-urls.mjs case E asserts
      // against document.title on the live page.
      expect(symbolReportTitle({ symbol: 'A1BG', hgnc_id: 'HGNC:5' }))
        .toBe('A1BG (HGNC:5) | HUGO Gene Nomenclature Committee');
    });

    it('should compose per-record titles (uniqueness rides the embedded id, m6)', () => {
      // The same composition, different record — the id is what makes each
      // title distinct across the ~47k admitted set (template ⊕ id
      // injectivity); the symbol merely rides along.
      expect(symbolReportTitle({ symbol: 'TP53', hgnc_id: 'HGNC:11998' }))
        .toBe(`TP53 (HGNC:11998) ${SUFFIX}`);
      expect(symbolReportTitle({ symbol: 'ACKR1', hgnc_id: 'HGNC:4035' }))
        .toBe(`ACKR1 (HGNC:4035) ${SUFFIX}`);
    });

    it('should keep the id byte-form un-encoded (literal colon, never %3A)', () => {
      // Same discipline as the canonical policy: the id is concatenated
      // verbatim so the title's id matches the site's internal-link and
      // canonical byte-forms.
      expect(symbolReportTitle({ symbol: 'A1BG', hgnc_id: 'HGNC:5' }))
        .toContain('(HGNC:5)');
      expect(symbolReportTitle({ symbol: 'A1BG', hgnc_id: 'HGNC:5' }))
        .not.toContain('%3A');
    });

    it('should normalize a lowercase id once — the single form drives the byte-form', () => {
      // Real CGI data emits exact 'HGNC:' uppercase (so real-data output
      // is byte-identical either way); the normalization guards the same
      // leak the canonical policy guards (its header of record).
      expect(symbolReportTitle({ symbol: 'A1BG', hgnc_id: 'hgnc:5' }))
        .toBe(`A1BG (HGNC:5) ${SUFFIX}`);
    });
  });

  describe('symbol absent/empty — the withdrawn-entry fallback (D6)', () => {
    it('should compose the ID-only form when symbol is the empty string', () => {
      // Withdrawn entries: the fallback keeps uniqueness from ever
      // depending on symbol data (m6).
      expect(symbolReportTitle({ symbol: '', hgnc_id: 'HGNC:5' }))
        .toBe(`HGNC:5 ${SUFFIX}`);
    });

    it('should compose the ID-only form when symbol is absent/undefined', () => {
      expect(symbolReportTitle({ hgnc_id: 'HGNC:5' }))
        .toBe(`HGNC:5 ${SUFFIX}`);
    });

    it('should compose the ID-only form when symbol is null', () => {
      expect(symbolReportTitle({ symbol: null, hgnc_id: 'HGNC:11998' }))
        .toBe(`HGNC:11998 ${SUFFIX}`);
    });
  });

  describe('null-guard family (leave the title untouched)', () => {
    it('should return null when there is no record at all', () => {
      // House null-guard family: no data → null ⇒ the caller leaves
      // document.title untouched (the shell's static title stands).
      expect(symbolReportTitle(undefined)).toBe(null);
      expect(symbolReportTitle(null)).toBe(null);
    });

    it('should return null when the record carries no hgnc_id', () => {
      // No id ⇒ no unique composition is possible (m6) — never emit a
      // title that pretends to be per-record.
      expect(symbolReportTitle({ symbol: 'A1BG' })).toBe(null);
      expect(symbolReportTitle({ symbol: 'A1BG', hgnc_id: '' })).toBe(null);
      expect(symbolReportTitle({})).toBe(null);
    });

    it('should be pure — it must not touch document.title itself', () => {
      // The policy is deliberately DOM-free (house style): the binding is
      // the controller seam's business. Calling it must leave the
      // document alone.
      const before = document.title;
      symbolReportTitle({ symbol: 'A1BG', hgnc_id: 'HGNC:5' });
      expect(document.title).toBe(before);
    });
  });
});
