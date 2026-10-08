// Pure policy for the symbol-report app's canonical links: maps a ui-router
// state to the canonical href, or null when NO canonical may exist (the
// caller must then CLEAR any existing tag — absence is ensured, not merely
// left stale).
//
// Deliberately free of Angular and of the DOM so the mapping is unit-testable
// without a boot; the $transitions glue lives in canonical.run.js. URLs are
// built ONLY from the origin/pathname passed in (C7): never location.href,
// never a hard-coded host.
//
// The gene's authoritative id is taken from the RESOLVED response
// (response.data.hgnc_id), never from URL params, so the ID-form and
// symbol-form entries of the same gene produce byte-identical hrefs by
// construction. The id is concatenated verbatim (literal colon) — matching
// the site's own internal link byte-form; encodeURIComponent would emit
// 'HGNC%3A…' and break that byte-match.
import cohort from './canonical.cohort';

export default function symbolCanonicalHref(stateName, params, response, origin, pathname) {
  switch (stateName) {
    case 'root':
      // Fragment-free shell self-canonical; byte-matches the served URL
      // including any explicit trailing slash / index.html the visitor used.
      return origin + pathname;
    case 'iReport':
    case 'sReport': {
      // Null-guard family: a report state without its own route param is a
      // malformed transition — clear rather than emit.
      const routeParam = stateName === 'iReport' ? params?.hgncId : params?.symbol;
      if (!routeParam) {
        return null;
      }
      // A 204 resolves with empty data (response.data falsy) → cohort
      // lookup misses → null ⇒ the caller clears at transition time (the
      // soft-404 must never be canonicalized). The id is normalized ONCE
      // (uppercased) and that single form drives BOTH the cohort membership
      // check and the href, so a non-canonical casing can never leak into
      // the emitted byte-form (real CGI data emits exact 'HGNC:' uppercase —
      // real-data output is byte-identical).
      const id = String(response?.data?.hgnc_id).toUpperCase();
      if (!id || !cohort.has(id)) {
        return null;
      }
      return origin + pathname + '#!/hgnc_id/' + id;
    }
    default:
      // 'error' and any unknown state: emitting would canonicalize an error
      // page (PRD non-goal: actively harmful) — signal the caller to clear.
      return null;
  }
}
