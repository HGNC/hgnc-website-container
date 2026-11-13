// Pure policy for the symbol-report app's noindex <meta name="robots">
// (spec f6-gene-report-url-migration.md, D4 — Task 5): maps a ui-router
// transition (plus the boot-time subpath classification) to a boolean —
//   true  ⇒ the caller injects (exactly-one) '<meta name="robots"
//           content="noindex">'
//   false ⇒ the caller ensures the tag is ABSENT (set/remove symmetric —
//           a leftover noindex on a valid record is the hard-negative
//           failure, D4)
// Deliberately free of Angular and of the DOM so the decision is
// unit-testable without a boot; the $transitions wiring is pinned by
// Task 5's Files list into index.js (house style would split it into a
// noindex.run.js — the Files list is the source of truth for the split).
// The meta tag carries a fixed content value and no URL is ever built, so
// C7's never-a-hard-coded-host rule binds trivially (nothing here touches
// location, and there is no host to hard-code).
//
// D4's noindex set — notFound (204), `error`, unparseable subpaths; and
// NOTHING else:
//   notFound (204)  id=HGNC:<unknown-numeric> → HTTP 204 → resolve
//                   SUCCEEDS with empty data → sReport renders its
//                   notFound UI INSIDE the report state (never the error
//                   state). Detected by the canonical policy's own
//                   null-guard family (!response?.data?.hgnc_id): the 204
//                   and any degenerate data-less resolve are
//                   indistinguishable and BOTH are nothing-to-index, so
//                   the shipped canonical-clear semantics and this
//                   decision key on the same truth.
//   error           ?symbol=<nonexistent> → CGI 500, malformed id
//                   (HGNC:abc) → CGI 400 → resolve rejects → `error`
//                   state — whichever CGI failure arrived, the view is an
//                   error view.
//   unparseable     garbage under the report subtree: Task 1's fallback
//                   serves the shell there, the T2 path-bridge classifies
//                   the remainder 'unparseable' (classifyReportSubpath —
//                   CONSUMED here, never duplicated) and seeds no route,
//                   so the app boots to its root/otherwise redirect at
//                   the garbage URL. Detected ONLY on non-report states:
//                   the boot class is captured once, but a valid record
//                   rendered after an in-app navigation from a garbage
//                   boot must shed the noindex — the report-state branch
//                   takes precedence (the removal half of D4).
// The real-404 alternative was rejected for F6 (server-side ID validation
// needs app-tier Perl + a DB round-trip per request, and fragments never
// reach the server so the legacy form could never 404 — noindex is the
// consistent mechanism for both URL forms; recorded as a future option).
export default function symbolNoindexDecision(stateName, response, subpathClass) {
  switch (stateName) {
    case 'iReport':
    case 'sReport':
      // Both report states render the same component and the same
      // notFound UI, so one guard covers both. A VALID record (resolved
      // truthy hgnc_id) ⇒ false — the hard negative: valid records never
      // carry noindex. Validity is read from the RESOLVED response, never
      // the URL, so a valid record wins over any boot subpath class.
      return !response?.data?.hgnc_id;
    case 'error':
      // The error view is never indexable content, whatever CGI failure
      // (500/400) routed here — and regardless of the boot class.
      return true;
    default:
      // root (and any other state): noindex rides ONLY the unparseable
      // boot class — the garbage-subpath load whose served view would
      // otherwise be an indexable contentless 200. The shell base
      // ('base') and report-shaped classes never noindex a non-report
      // view: the report index is a real servable page, and the report
      // states were handled above.
      return subpathClass === 'unparseable';
  }
}
