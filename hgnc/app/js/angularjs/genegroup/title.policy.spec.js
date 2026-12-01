// Unit spec for the genegroup title policy: the PURE D6 composition
// (spec f11-genegroup-path-urls.md, Task 5 — the site-maps repo's
// .ai/specs copy is the spec of record). No Angular boot, no DOM
// mutation — the composition alone is under test here (the binding seam
// lives in genegroup/report/report.component.js's setGroup success
// branch — the site's only per-record title binding — and is covered by
// the R5c integration tier, f11-genegroup-path-urls.mjs case E, against
// :8079). A title is host-free by construction, so C7's never-a-
// hard-coded-host rule binds trivially.
//
// D6 pin (one-way door), byte-exact:
//   groupName present + non-empty →
//     '<groupName> (group <N>) | HUGO Gene Nomenclature Committee'
//   groupName absent/empty →
//     'Group <N> | HUGO Gene Nomenclature Committee'
// Uniqueness rides the embedded '(group <N>)' parenthetical:
// family_new.id is an int PK ⇒ distinct ⇒ distinct titles across the
// admitted set (template ⊕ id injectivity — the spec's prescribed proof
// shape); groupName alone is NOT a uniqueness guarantee —
// family_new.name is a non-unique KEY.
//
// The 204 reset target (D6's P2-A-analog half): GENEGROUP_SHELL_TITLE —
// the shell's static <title>, byte-pinned against the shipped shell —
// the byte-form ReportCtrl's 204 branch resets document.title to when
// an in-app valid→204 transition lands on the notFound view (never keep
// the previous record's title; the F6 symbol-report setReport
// 204-branch precedent, gate round-1 P2-A).
import groupReportTitle, { GENEGROUP_SHELL_TITLE } from './title.policy';

describe('genegroup title policy (D6 composition)', () => {
  const SUFFIX = '| HUGO Gene Nomenclature Committee';

  describe('groupName present', () => {
    it('should compose the byte-exact D6 form for the harness probe group (594, "Immunoglobulin like domain containing")', () => {
      // Byte-exact: this is the string f11-genegroup-path-urls.mjs case E
      // asserts against document.title on the live page at the path URL.
      expect(groupReportTitle({ groupID: 594, groupName: 'Immunoglobulin like domain containing' }))
        .toBe('Immunoglobulin like domain containing (group 594) | HUGO Gene Nomenclature Committee');
    });

    it('should compose per-record titles (uniqueness rides the embedded id — the int-PK parenthetical)', () => {
      // The id parenthetical is the uniqueness guarantee: distinct
      // family_new.id ⇒ distinct titles across the admitted set; the
      // name merely rides along.
      expect(groupReportTitle({ groupID: 46, groupName: '1-acylglycerol-3-phosphate O-acyltransferases' }))
        .toBe(`1-acylglycerol-3-phosphate O-acyltransferases (group 46) ${SUFFIX}`);
      expect(groupReportTitle({ groupID: 3425, groupName: '1-acylglycerophosphoethanolamine O-acyltransferases' }))
        .toBe(`1-acylglycerophosphoethanolamine O-acyltransferases (group 3425) ${SUFFIX}`);
    });

    it('should keep two same-named groups distinct — the name is NOT the uniqueness guarantee', () => {
      // family_new.name is a non-unique KEY (the D6 rationale): the
      // parenthetical is what separates same-named groups, never the
      // template's name slot.
      const first = groupReportTitle({ groupID: 1, groupName: 'Shared name' });
      const second = groupReportTitle({ groupID: 2, groupName: 'Shared name' });
      expect(first).toBe(`Shared name (group 1) ${SUFFIX}`);
      expect(second).toBe(`Shared name (group 2) ${SUFFIX}`);
      expect(first).not.toBe(second);
    });

    it('should keep the id byte-form un-encoded (digits verbatim, never encodeURIComponent)', () => {
      // D1/D6: family_new.id is an int PK — digits — concatenated
      // verbatim; no percent-encoding may appear in the emitted title.
      const title = groupReportTitle({ groupID: 594, groupName: 'Immunoglobulin like domain containing' });
      expect(title).toContain('(group 594)');
      expect(title).not.toContain('%');
    });

    it('should accept integer ids (the int PK arrives as a JSON number)', () => {
      // The resolved response's groupID is a number (the CGI emits
      // JSON); the composition String()-coerces once — byte-identical to
      // the string form.
      expect(groupReportTitle({ groupID: 171, groupName: '5-hydroxytryptamine receptors' }))
        .toBe(`5-hydroxytryptamine receptors (group 171) ${SUFFIX}`);
    });
  });

  describe('groupName absent/empty — the no-name fallback (D6)', () => {
    it('should compose the Group-only form when groupName is the empty string', () => {
      // The fallback keeps uniqueness from ever depending on name data:
      // the id parenthetical alone carries it (D6's one-way-door pin).
      expect(groupReportTitle({ groupID: 594, groupName: '' }))
        .toBe(`Group 594 ${SUFFIX}`);
    });

    it('should compose the Group-only form when groupName is absent/undefined', () => {
      expect(groupReportTitle({ groupID: 594 }))
        .toBe(`Group 594 ${SUFFIX}`);
    });

    it('should compose the Group-only form when groupName is null', () => {
      expect(groupReportTitle({ groupID: 999, groupName: null }))
        .toBe(`Group 999 ${SUFFIX}`);
    });
  });

  describe('null-guard family (leave the title untouched)', () => {
    it('should return null when there is no group at all', () => {
      // House null-guard family: no data → null ⇒ the caller leaves
      // document.title untouched (the shell's static title stands).
      expect(groupReportTitle(undefined)).toBe(null);
      expect(groupReportTitle(null)).toBe(null);
    });

    it('should return null when the group carries no groupID (the UNDEFINED trap)', () => {
      // The 'UNDEFINED' trap (the F6-D5 family, pinned in the canonical
      // policy of record): String() coerces an ABSENT member to the
      // truthy string 'UNDEFINED', which a check on the coerced value
      // could never catch — the RAW member must be guarded BEFORE the
      // coercion. No id ⇒ no unique composition is possible — never emit
      // a title that pretends to be per-record.
      expect(groupReportTitle({ groupName: 'Immunoglobulin like domain containing' })).toBe(null);
      expect(groupReportTitle({ groupID: '', groupName: 'Immunoglobulin like domain containing' })).toBe(null);
      expect(groupReportTitle({})).toBe(null);
    });

    it('should be pure — it must not touch document.title itself', () => {
      // The policy is deliberately DOM-free (house style): the binding is
      // the controller seam's business. Calling it must leave the
      // document alone.
      const before = document.title;
      groupReportTitle({ groupID: 594, groupName: 'Immunoglobulin like domain containing' });
      expect(document.title).toBe(before);
    });
  });

  describe('GENEGROUP_SHELL_TITLE — the 204 reset target (D6, the P2-A analog)', () => {
    it('should be the byte-exact shipped shell static title', () => {
      // Byte-pinned against the shipped shell (the served
      // /data/genegroup/ index <title>): the 204 branch resets
      // document.title to exactly this form so an in-app valid→204
      // transition never keeps the previous record's title — byte-
      // identical to what a fresh 204 deep-link boots with.
      expect(GENEGROUP_SHELL_TITLE)
        .toBe('Gene group | HUGO Gene Nomenclature Committee');
    });
  });
});
