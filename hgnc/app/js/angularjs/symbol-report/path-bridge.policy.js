// Pure policy for the F6 path-bridge: the mechanical mirror between the
// symbol-report app's legacy '#!' fragment forms and the F6 path forms
// (spec f6-gene-report-url-migration.md, D1/D3/D8). Deliberately free of
// Angular and of the DOM so the mapping is unit-testable without a boot;
// the $transitions/hashchange glue lives in path-bridge.run.js. Like the
// canonical policy (house pattern), URLs are built ONLY from the base path
// passed in — a path constant, never a hard-coded host (C7).
//
// Route vocabulary — an exact mirror of symbol-report.config.js, both
// report routes:
//   iReport  url '/hgnc_id/:hgncId'  ↔  subpath 'hgnc_id/<id>'
//   sReport  url '/symbol/:symbol'   ↔  subpath 'symbol/<sym>'
// The mirror is ROUTE-shaped, not data-shaped: 'hgnc_id/HGNC:abc' parses
// (the URL pattern accepts any :hgncId) and the app's own error state
// handles the bad value — the bridge must not second-guess the router.
// The colon in an id stays literal (D1: byte-matches the site's
// internal-link byte-form; encodeURIComponent would emit '%3A' and break
// the byte-match).
//
// The path form is '/data/gene-symbol-report/<route-segment>/<param>'
// (D1); the shell base is derivable from a path-form pathname by
// stripping the trailing route pair. classifyReportSubpath() additionally
// classifies UNparseable subpaths — the seam Task 5's noindex handling
// rides (garbage under the report subtree must not seed a route and must
// be recognisable as noindex-worthy without touching the router).

const REPORT_ROUTE_PREFIXES = ['hgnc_id', 'symbol'];

// Route-shaped iff exactly two segments, a known route segment plus a
// non-empty param: 'hgnc_id/HGNC:5' and 'symbol/A1BG' parse; '', 'hgnc_id/'
// and 'a/b/c' do not.
function parseReportSubpath(subpath) {
  if (typeof subpath !== 'string' || subpath === '') {
    return null;
  }
  const segments = subpath.split('/');
  if (segments.length !== 2) {
    return null;
  }
  const [routeSegment, param] = segments;
  if (REPORT_ROUTE_PREFIXES.indexOf(routeSegment) === -1 || param === '') {
    return null;
  }
  return { routeSegment, param };
}

// Legacy fragment → report subpath, or null when the fragment carries no
// report route. The app pins hashPrefix('!') (config/app.config.js), so
// only '#!/'-prefixed fragments are app vocabulary; '#/…' and bare text
// are not (null keeps the shipped behaviour for them: no conversion).
export function legacyHashToReportSubpath(hash) {
  if (typeof hash !== 'string' || hash === '') {
    return null;
  }
  const match = hash.match(/^#!\/(.*)$/);
  if (!match) {
    return null;
  }
  return parseReportSubpath(match[1]) ? match[1] : null;
}

// Report subpath → legacy fragment — the inverse mapping (both directions
// of the mirror, D3). Round-trips with legacyHashToReportSubpath by
// construction (the spec pins the round-trip).
export function reportSubpathToLegacyHash(subpath) {
  return parseReportSubpath(subpath) ? '#!/' + subpath : null;
}

// Classification of a report-subtree subpath remainder — Task 5's seam:
//   'report-hgnc-id' / 'report-symbol' — route-shaped (seeding candidate)
//   'base'      — the bare shell remainder (the report index itself)
//   'unparseable' — anything else (T5's garbage-subpath noindex class)
export function classifyReportSubpath(subpath) {
  if (subpath === '') {
    return 'base';
  }
  const parsed = parseReportSubpath(subpath);
  if (!parsed) {
    return 'unparseable';
  }
  return parsed.routeSegment === 'hgnc_id' ? 'report-hgnc-id' : 'report-symbol';
}

// Shell-base derivation: strip a trailing report-route pair from a
// pathname ('/…/gene-symbol-report/hgnc_id/HGNC:5' → '/…/gene-symbol-report/'),
// or null when the pathname carries no route-shaped suffix. This is what
// makes a path-form load self-describing: the base is recoverable from the
// URL alone, without hard-coding anything, and a hand-crafted
// 'base/routeA#!/routeB' URL still derives the true base for its re-flip.
export function reportBasePath(pathname) {
  if (typeof pathname !== 'string') {
    return null;
  }
  const match = pathname.match(/\/(hgnc_id|symbol)\/[^/]+$/);
  if (!match) {
    return null;
  }
  const stripped = pathname.slice(0, pathname.length - match[0].length);
  // Re-append the directory slash so the returned base is a prefix of the
  // path-form URLs built from it (reportPathUrl joins on exactly one '/').
  return stripped + '/';
}

// Path-form byte builder: base + subpath with exactly one joining slash,
// origin-free (history.replaceState resolves a path against the current
// origin by construction — C7: no host is ever hard-coded here).
export function reportPathUrl(basePath, subpath) {
  return basePath.replace(/\/+$/, '') + '/' + subpath;
}

// The load decision the run block executes once at boot,
// pathBridgeDecision(fallbackBasePath, pathname, hash). Returns:
//   basePath     — the shell base for all URL building (derived: a
//                  route-shaped suffix is stripped; else a fragment load
//                  uses the pathname verbatim — the fragment form carries
//                  the shell path; else the fallback base: the report
//                  subtree root, i.e. Task 1's fallback scope)
//   hashSubpath  — the report route in the legacy fragment, if any
//   pathSubpath  — the report-shaped subpath under basePath, if any
//   subpathClass — classifyReportSubpath() of the raw remainder (T5 seam)
//   seedHash     — direction (b): the fragment to seed when the pathname
//                  carries a report route the fragment does NOT (D3:
//                  clean path URL → the SPA route renders at that URL);
//                  null otherwise. A fragment carrying a report route
//                  already routes the app (shipped behaviour — direction
//                  (a) needs no seeding, only the address-bar re-flip the
//                  run block's transition hook performs).
export default function pathBridgeDecision(fallbackBasePath, pathname, hash) {
  const basePath = reportBasePath(pathname) || (hash ? pathname : fallbackBasePath);
  const hashSubpath = legacyHashToReportSubpath(hash);
  // Remainder of the pathname under the base; null when the pathname is
  // not even under the base (degenerate — classified unparseable).
  let remainder = null;
  if (typeof pathname === 'string' && typeof basePath === 'string' && pathname.indexOf(basePath) === 0) {
    remainder = pathname.slice(basePath.length);
  }
  const pathSubpath = remainder !== null && parseReportSubpath(remainder) ? remainder : null;
  const subpathClass = remainder === null ? 'unparseable' : classifyReportSubpath(remainder);
  const seedHash = hashSubpath === null && pathSubpath !== null
    ? reportSubpathToLegacyHash(pathSubpath)
    : null;
  return { basePath, hashSubpath, pathSubpath, subpathClass, seedHash };
}
