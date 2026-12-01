// Pure policy for the genegroup app's per-record <title>: composes the
// D6-pinned byte-form (spec f11-genegroup-path-urls.md, Task 5) from the
// RESOLVED group —
//   groupName present + non-empty:
//     '<groupName> (group <N>) | HUGO Gene Nomenclature Committee'
//   groupName absent/empty:
//     'Group <N> | HUGO Gene Nomenclature Committee'
//
// Deliberately free of Angular and of the DOM so the composition is
// unit-testable without a boot; the binding seam lives in
// genegroup/report/report.component.js (setGroup's success branch — the
// site's only per-record title binding, live since the shipped site;
// the F6 symbol-report title.policy precedent, group-route edition). A
// title is host-free by construction, so C7's never-a-hard-coded-host
// rule binds trivially.
//
// Uniqueness rides the embedded '(group <N>)' parenthetical:
// family_new.id is an int PK ⇒ distinct ⇒ distinct titles across the
// admitted set (template ⊕ id injectivity — the spec's prescribed proof
// shape; distinct-titles == admitted-count is F12's count-reconcil-
// iation half, never this module's). groupName alone is NOT a
// uniqueness guarantee — family_new.name is a non-unique KEY — which is
// exactly why the no-name fallback drops the name rather than inventing
// one, and why the id parenthetical can never be dropped.

// The 204 reset target (D6's P2-A-analog half): the shell's static
// <title>, byte-pinned against the shipped shell (the served
// /data/genegroup/ index). ReportCtrl's 204 branch resets document.title
// to exactly this form so an in-app valid→204 transition never keeps the
// previous record's title (the known-defect class the F6 gate's P2-A
// fixed on symbol-report's setReport 204 branch) — byte-identical to
// what a fresh 204 deep-link boots with, where the shell's own static
// title never changed under it. Exported (not inlined at the seam) so
// the byte-form has one source and the unit tier pins it verbatim — the
// GENEGROUP_BASE_PATH discipline (D8's named-export shape).
export const GENEGROUP_SHELL_TITLE = 'Gene group | HUGO Gene Nomenclature Committee';

export default function groupReportTitle(group) {
  // Null-guard family (house pattern, the canonical policy of record):
  // guard the RAW id member BEFORE the String coercion — String()
  // coerces an ABSENT member to the truthy string 'UNDEFINED', which a
  // check on the coerced value could never catch (the F6-D5 'UNDEFINED'
  // trap). No group or no id ⇒ null ⇒ the caller leaves document.title
  // untouched. Unreachable at the setGroup seam by construction (the
  // success branch is the else of !group.groupID) — the guard is the
  // pure API's contract, pinned by the policy spec.
  if (!group?.groupID) {
    return null;
  }
  // The id is normalized once (String of the int PK) and that single
  // form drives the byte-form: digits verbatim, never encoded — D1's
  // no-encoding-concern ruling, title edition.
  const id = String(group.groupID);
  // groupName present AND non-empty rides along; absent/empty falls back
  // to the Group-only form — D6's one-way-door pin. Truthiness matches
  // the symbol-report title policy's symbol slot discipline exactly
  // (absent/empty/null ⇒ fallback; the name never carries uniqueness).
  return group.groupName
    ? group.groupName + ' (group ' + id + ') | HUGO Gene Nomenclature Committee'
    : 'Group ' + id + ' | HUGO Gene Nomenclature Committee';
}
