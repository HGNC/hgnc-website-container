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
// 'HGNC%3A…' and break that byte-match. No cohort gate remains: the R6
// waiver of record (user decision 2026-10-08, "full rollout, no watch")
// emits for every gene with a resolved truthy hgnc_id.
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
      return origin + pathname + '#!/hgnc_id/' + id;
    }
    default:
      // 'error' and any unknown state: emitting would canonicalize an error
      // page (PRD non-goal: actively harmful) — signal the caller to clear.
      return null;
  }
}
