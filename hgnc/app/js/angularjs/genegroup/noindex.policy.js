// Pure policy for the genegroup app's noindex <meta name="robots">
// (spec f11-genegroup-path-urls.md, D4 — Task 6; the F6 symbol-report
// D4 posture applied to the group route): maps a ui-router transition
// (plus the boot-time subpath classification) to a boolean —
//   true  ⇒ the caller injects (exactly-one) '<meta name="robots"
//           content="noindex">'
//   false ⇒ the caller ensures the tag is ABSENT (set/remove symmetric —
//           a leftover noindex on a valid record is the hard-negative
//           failure, D4)
// Deliberately free of Angular and of the DOM so the decision is
// unit-testable without a boot; the $transitions wiring is pinned by
// Task 6's Files list into index.js (house style would split it into a
// noindex.run.js — the Files list is the source of truth for the split,
// the symbol-report precedent carried). The meta tag carries a fixed
// content value and no URL is ever built, so C7's never-a-hard-coded-
// host rule binds trivially (nothing here touches location, and there
// is no host to hard-code).
//
// D4's noindex set — notFound (204), `error`, unparseable subpaths; and
// NOTHING else:
//   notFound (204)  id=<unknown-numeric> → HTTP 204 → the resolve
//                   SUCCEEDS with empty data → the `report` state
//                   renders its notFound UI INSIDE the report state
//                   (never the error state — ReportCtrl's own 204
//                   branch). Detected by the canonical policy's own
//                   null-guard family (!response?.data?.groupID): the
//                   204 and any degenerate data-less resolve are
//                   indistinguishable and BOTH are nothing-to-index, so
//                   the transition-time canonical-clear semantics (D5)
//                   and this decision key on the same truth.
//   error           id=<non-numeric> → CGI 400, CGI 500 → the resolve
//                   rejects → `error` state — whichever CGI failure
//                   arrived, the view is an error view. [T4 finding,
//                   user-endorsed, carried in the T5 GO row] EXPLICIT
//                   index.html arrivals land HERE too, not in the
//                   unparseable class: classifyGenegroupSubpath
//                   ('index.html') ⇒ 'group' (route-shaped — D1: a
//                   single non-empty segment seeds the route and the
//                   bridge must not second-guess the router), the seeded
//                   route asks the CGI for id=index.html, the CGI
//                   answers 400 (non-numeric) and the resolve rejects →
//                   error state — noindex via THIS branch, the
//                   error-state member of D4's enumerated set (not
//                   symbol-report's 'unparseable' boot-class mechanism;
//                   outcome identical: noindex + zero canonicals, the
//                   canonical nulls either way). D4-compliant by the
//                   letter; the wiring covers BOTH members.
//   unparseable     garbage under the genegroup subtree: Task 1's
//                   fallback serves the shell there, the T2 path-bridge
//                   classifies the remainder 'unparseable'
//                   (classifyGenegroupSubpath — CONSUMED here, never
//                   duplicated) and seeds no route, so the app boots to
//                   its root/otherwise redirect at the garbage URL
//                   (multi-segment subpaths, the '<N>/' trailing-empty-
//                   segment boundary). Detected ONLY on non-report
//                   states: the boot class is captured once, but a
//                   valid record rendered after an in-app navigation
//                   from a garbage boot must shed the noindex — the
//                   report-state branch takes precedence (the removal
//                   half of D4).
// The real-404 alternative stays rejected for F11 (D4: app-tier Perl +
// a DB round-trip per request, and fragments never reach the server so
// the legacy form could never 404 — noindex is the consistent mechanism
// for both URL forms; recorded as a future option).
export default function groupNoindexDecision(stateName, response, subpathClass) {
  switch (stateName) {
    case 'report':
      // A VALID record (resolved truthy groupID) ⇒ false — the hard
      // negative: valid records never carry noindex (family_new.id is
      // an int PK, so the resolved id is the validity truth — the same
      // member D5's canonical builder reads). Validity is read from the
      // RESOLVED response, never the URL, so a valid record wins over
      // any boot subpath class (the set/remove-symmetric removal half).
      return !response?.data?.groupID;
    case 'error':
      // The error view is never indexable content, whatever CGI failure
      // (400/500) routed here — and regardless of the boot class. This
      // is the branch that covers the index.html-arrival class above:
      // D4's enumerated set holds via the error-state member.
      return true;
    default:
      // root (and any other state): noindex rides ONLY the unparseable
      // boot class — the garbage-subpath load whose served view would
      // otherwise be an indexable contentless 200. The shell base
      // ('base', the groups index) and route-shaped ('group') classes
      // never noindex a non-report view: the groups index is a real
      // servable page, the 'group' class seeds the report state (where
      // the report branch above decides), and the error state was
      // handled above.
      return subpathClass === 'unparseable';
  }
}
