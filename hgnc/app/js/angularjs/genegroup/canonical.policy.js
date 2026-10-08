// Pure policy for the genegroup app's canonical links: maps a ui-router
// state to the canonical href, or null when NO canonical may exist (the
// caller must then CLEAR any existing tag — absence is ensured, not merely
// left stale).
//
// Deliberately free of Angular and of the DOM so the mapping is unit-testable
// without a boot; the $transitions glue lives in canonical.run.js. URLs are
// built ONLY from the origin/pathname passed in (C7): never location.href,
// never a hard-coded host.
export default function groupCanonicalHref(stateName, params, origin, pathname) {
  switch (stateName) {
    case 'root':
      // Fragment-free shell self-canonical; byte-matches the served URL
      // including any explicit trailing slash / index.html the visitor used.
      return origin + pathname;
    case 'report': {
      // Null-guard family: a report state without its own route param is a
      // malformed transition — clear rather than emit (mirrors symbol-
      // report's family; a '#!/group/undefined' href must never leak).
      if (!params?.groupId) {
        return null;
      }
      return origin + pathname + '#!/group/' + encodeURIComponent(params.groupId);
    }
    default:
      // 'error' and any unknown state: emitting would canonicalize an error
      // page (PRD non-goal: actively harmful) — signal the caller to clear.
      return null;
  }
}
