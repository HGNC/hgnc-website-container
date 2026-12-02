// Pure policy for the symbol-report app's canonical links: maps a ui-router
// state to the canonical href, or null when NO canonical may exist (the
// caller must then CLEAR any existing tag — absence is ensured, not merely
// left stale).
//
// Deliberately free of Angular and of the DOM so the mapping is unit-testable
// without a boot; the $transitions glue lives in canonical.run.js. URLs are
// built ONLY from the origin passed in (plus, for the root self-canonical,
// the pathname) — C7: never location.href, never a hard-coded host.
//
// F6 (spec f6-gene-report-url-migration.md, D5, Task 3): the report href
// flipped from the legacy fragment form (origin + pathname +
// '#!/hgnc_id/' + id) to the pinned PATH form (D1 shape) — origin + the
// app's mounted report path + the resolved uppercase id. The flip is
// deliberately NOT pathname-derived: the Task-2 path-bridge leaves a
// path-form load's pathname at the record URL while a fragment load still
// sits on the shell base at transition time, so only origin + a path
// constant is byte-stable across every arrival form (ID path, symbol
// path, legacy fragment). The path constant is a PATH, not a host — C7's
// host half is untouched.
//
// The gene's authoritative id is taken from the RESOLVED response
// (response.data.hgnc_id), never from URL params, so the ID-form and
// symbol-form entries of the same gene produce byte-identical hrefs by
// construction. The id is concatenated verbatim (literal colon) — matching
// the site's own internal link byte-form; encodeURIComponent would emit
// 'HGNC%3A…' and break that byte-match. No cohort gate remains: the R6
// waiver of record (user decision 2026-10-08, "full rollout, no watch")
// emits for every gene with a resolved truthy hgnc_id.

import { classifyReportSubpath, REPORT_BASE_PATH } from './path-bridge.policy';

// The app's mounted report base — imported from the path-bridge policy,
// never re-declared (the D8 named-export shape; the F11 Task 7 CR-3
// carry-in discharge: no module-local base-path literal remains here). A
// PATH, not a host (C7: a path, never a host — the origin always stays
// the passed-in one). Single source for both the report href builder
// below and the T5b root branch's remainder derivation; byte-form
// identical to the literal the report builder has used since T3.

export default function symbolCanonicalHref(stateName, params, response, origin, pathname) {
  switch (stateName) {
    case 'root': {
      // F6 T5b (D5 amendment of 2026-11-13): garbage-arrival CLEARS; the
      // root self-canonical applies ONLY at the mounted base. The
      // remainder of the passed pathname under the mounted report base is
      // classified by T2's classifyReportSubpath (CONSUMED here, never
      // re-implemented — the noindex landing-admission precedent), and
      // only class 'base' (remainder '') keeps the shipped origin +
      // pathname self-canonical, byte-identical form. Every other class
      // returns null ⇒ the caller clears the tag: a garbage URL is not a
      // record (R9) and must never be self-canonicalized alongside T5's
      // noindex (R8 — the contradictory pair the amendment rejects).
      //   - 'unparseable' covers garbage subpaths, multi-segment garbage,
      //     and the 'hgnc_id/' empty-param boundary, PLUS the B2
      //     narrowing: explicit 'index.html' arrivals now clear too —
      //     the T3-era root comment once blessed "any explicit …
      //     index.html", but "only at the mounted base" (the amendment's
      //     own words) and posture-consistency with T5's shipped noindex
      //     on the same 'unparseable' class narrow that blessing here,
      //     deliberately and on the record.
      //   - 'report-hgnc-id' / 'report-symbol' (B3): route-shaped
      //     remainders at root (theoretically unreachable — they seed
      //     report states) never canonicalize a record-shaped URL onto a
      //     root view.
      //   - a pathname not under the mounted base (e.g. the no-trailing-
      //     slash form Apache DirectorySlash redirects anyway) yields a
      //     null remainder, which classifyReportSubpath itself classifies
      //     'unparseable' (non-string input) — consumed, not approximated.
      // Why NOT the full pathBridgeDecision: its basePath derivation
      // takes the pathname verbatim whenever a hash is present, so a
      // fragment-carrying garbage pathname would derive remainder '' ⇒
      // class 'base' and re-enter the near-miss one level deeper.
      // Classification of the remainder under the MOUNTED base is
      // hash-independent and keys on exactly the pathname the ruling
      // names.
      const mountedRemainder = typeof pathname === 'string' && pathname.indexOf(REPORT_BASE_PATH) === 0
        ? pathname.slice(REPORT_BASE_PATH.length)
        : null;
      return classifyReportSubpath(mountedRemainder) === 'base' ? origin + pathname : null;
    }
    case 'iReport':
    case 'sReport': {
      // Null-guard family: a report state without its own route param is a
      // malformed transition — clear rather than emit.
      const routeParam = stateName === 'iReport' ? params?.hgncId : params?.symbol;
      if (!routeParam) {
        return null;
      }
      // Guard the RAW id member BEFORE the String coercion: String() coerces
      // an ABSENT member to the truthy string 'UNDEFINED', which a !id check
      // on the coerced value could never catch (the 'UNDEFINED' trap — the
      // explicit guard pinned as R7 backlog item 5). A 204 also lands here
      // (response.data falsy) → null ⇒ the caller clears at transition time
      // (the soft-404 must never be canonicalized). The id is normalized
      // ONCE (uppercased) and that single form drives the href, so a
      // non-canonical casing can never leak into the emitted byte-form
      // (real CGI data emits exact 'HGNC:' uppercase — real-data output is
      // byte-identical).
      if (!response?.data?.hgnc_id) {
        return null;
      }
      const id = String(response.data.hgnc_id).toUpperCase();
      // F6 D5: the pinned path form (see file header). Pathname is
      // deliberately unused here — arrival-form-independent by
      // construction, so the ID-form and symbol-form entries dedupe
      // byte-identically whichever way the visitor landed.
      return origin + REPORT_BASE_PATH + 'hgnc_id/' + id;
    }
    default:
      // 'error' and any unknown state: emitting would canonicalize an error
      // page (PRD non-goal: actively harmful) — signal the caller to clear.
      return null;
  }
}
