// Pure policy for the symbol-report app's per-record <title>: composes
// the D6-pinned byte-form (spec f6-gene-report-url-migration.md, Task 4)
// from the RESOLVED record —
//   symbol present + non-empty:
//     '<symbol> (HGNC:<n>) | HUGO Gene Nomenclature Committee'
//   symbol absent/empty (withdrawn entries):
//     'HGNC:<n> | HUGO Gene Nomenclature Committee'
//
// Deliberately free of Angular and of the DOM so the composition is
// unit-testable without a boot; the binding seam lives in
// symbol-report.controller.js (the dead headTitle computation of record,
// revived as the wiring point: the controller assigns the policy's result
// to document.title on successful report states). A title is host-free
// by construction, so C7's never-a-hard-coded-host rule binds trivially.
//
// Uniqueness rides the embedded HGNC id (m6): distinct gd_hgnc_id ⇒
// distinct titles across the admitted set — the composition never
// depends on symbol data for uniqueness, which is exactly why the
// withdrawn fallback drops the symbol rather than inventing one.
export default function symbolReportTitle(record) {
  // Null-guard family (house pattern, canonical.policy.js of record):
  // guard the RAW id member BEFORE the String coercion — String() coerces
  // an ABSENT member to the truthy string 'UNDEFINED', which a check on
  // the coerced value could never catch. No record or no id ⇒ null ⇒ the
  // caller leaves document.title untouched (the shell's static title
  // stands — error/notFound/root are pinned unchanged by D6, and the
  // controller's 204 path early-returns before this seam anyway).
  if (!record?.hgnc_id) {
    return null;
  }
  // The id is normalized ONCE (uppercased) and that single form drives
  // the byte-form — same discipline as the canonical policy: real CGI
  // data emits exact 'HGNC:' uppercase (real-data output is byte-identical
  // either way), and a non-canonical casing can never leak into the
  // emitted title. The id is concatenated verbatim (literal colon),
  // matching the site's internal-link byte-form; encodeURIComponent would
  // emit 'HGNC%3A…' and break that byte-match.
  const id = String(record.hgnc_id).toUpperCase();
  // Symbol present AND non-empty rides along; absent/empty (withdrawn
  // entries) falls back to the ID-only form — D6's one-way-door pin.
  return record.symbol
    ? record.symbol + ' (' + id + ') | HUGO Gene Nomenclature Committee'
    : id + ' | HUGO Gene Nomenclature Committee';
}
