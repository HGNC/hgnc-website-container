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

// D8's named-export shape (genegroup had it from day one; applied here
// retroactively as the F11 Task 7 CR-3 carry-in discharge): the app's
// mounted report base path — a PATH, not a host (C7). Exported so the
// carriers (canonical.policy, the noindex wiring in index.js,
// path-bridge.run) IMPORT it rather than re-declaring module-local
// literals — the single source for the report subtree base. Mirrors the
// mounted subtree F6 Task 1's Apache fallback serves, which is what
// makes the subtree root the right fallback base for the load decision.
export const REPORT_BASE_PATH = '/data/gene-symbol-report/';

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

// Path-form href → the equivalent hybrid the parse seam can digest — the
// R1 guard seam (F6 live-race remediation, Task 2; spec
// f6-live-race-remediation.md as corrected 2026-11-19 — see its dated
// Corrections section; ledger row 938, runbook §8.2 beat 2). AngularJS's
// LocationHashbangUrl.$$parse (vendored angular.js:14692–14733) only
// digests URLs prefixed by the app's closure bases — appBase =
// stripHash(initialUrl) and appBaseNoFile = stripFile(appBase)
// (angular.js:15354/15357) — and maps any other hashless remainder to
// withoutHashUrl = '' (:14720–14726; when not even the prefixes match,
// the :14726–14728 branch also mutates appBase to the parsed URL). That
// '' is the degenerate (the model loses its route; $$compose recomposes
// absUrl() as the bare appBase) — and the hashless path form is the only
// shape that enters it. The boot regime decides the bases: a legacy
// '#!'-fragment load (direction (a)) boots with appBase = the shell
// subtree base; a clean path-URL load (direction (b), case L's load)
// boots with appBase = the loaded RECORD path — so no single
// statically-derived hybrid parses under both regimes (implementation-
// proven 2026-11-19; spec Corrections 2026-11-19). This function answers
// purely from the bytes passed in, for the armed guard at every $$parse
// call: (a) is the href in the guard's scope — a route-shaped pathname
// under the subtree base, either hashless (the path-form href — the
// degenerate's only hashless entry shape) or carrying a fragment WITHOUT
// a report route (the no-route-fragment carve-out, spec Corrections
// 2026-11-19 #2: e.g. '…/hgnc_id/HGNC:5#!/' or '…/hgnc_id/HGNC:5#foo',
// whose original parse loses the record route — '#!/' parses to the ROOT
// route and $locationChangeSuccess renders root), and (b) if so, the
// equivalent hybrid (baseHref + '#!/' + subpath, baseHref = the app base
// captured once at run-block time, which IS Angular's appBase by
// construction) the parse must be redirected to BEFORE the original parse
// runs, so the model lands route-shaped and the poison cannot form.
// Everything else is null:
//   fragment-bearing hrefs whose fragment CARRIES a report route (boot
//     seed, in-app nav — every such parse passes through untouched, by
//     pin);
//   non-route-shaped pathnames (the bare shell base, garbage subpaths,
//     deeper/three-segment paths — not the degenerate's entry shape),
//     fragment or no fragment;
//   the empty/non-string family (either argument);
//   a baseHref that is not a hashless non-empty string (defensive — the
//     run block passes the boot-captured app base verbatim).
// A query on the href, if present, rides into the fragment's subpath
// unchanged (the route vocabulary's byte-form — see parseReportSubpath).
export function pathHrefToReportHybrid(href, baseHref) {
  if (typeof href !== 'string' || href === '') {
    return null;
  }
  // Split off the fragment (after the first '#') and the query (after the
  // first '?' of the pre-fragment part), then strip the origin when
  // present: everything up to the first '/' after '://'. A scheme-carrying
  // href with no path at all is not path-shaped.
  // [Record-only annotation, 2026-11-23 — gate-round-4 SA-P3-1 carry-in #3
  // (pm-ratified, ledger row 954): the comment above says "then strip
  // the origin when present", but pathStart below is never applied to
  // pathname — it serves only the no-path-after-scheme null check the
  // comment's last sentence names ('http://x' is not path-shaped). The
  // derivation is dead by design-retention: every caller passes an
  // absolute document/$browser URL, and reportBasePath's route-pair
  // suffix match below is origin-agnostic by construction, so applying
  // pathStart would change nothing. Comment corrected here in record;
  // behavior unchanged — the dead local and the null check stay
  // byte-untouched (server-repo deletions are sanctioned only for the
  // carry-in #1 dedupe this round).]
  const hashIndex = href.indexOf('#');
  const fragment = hashIndex === -1 ? '' : href.slice(hashIndex + 1);
  const pathAndQuery = hashIndex === -1 ? href : href.slice(0, hashIndex);
  let pathStart = 0;
  const schemeIndex = pathAndQuery.indexOf('://');
  if (schemeIndex !== -1) {
    pathStart = pathAndQuery.indexOf('/', schemeIndex + 3);
    if (pathStart === -1) {
      return null;
    }
  }
  // Split off a query so route-shape is judged on the path alone; the
  // query rides into the hybrid's subpath unchanged.
  const queryIndex = pathAndQuery.indexOf('?');
  const pathname = queryIndex === -1 ? pathAndQuery : pathAndQuery.slice(0, queryIndex);
  const query = queryIndex === -1 ? '' : pathAndQuery.slice(queryIndex);
  // Route-shaped suffix under the subtree base, derived exactly as the
  // boot decision derives it (reportBasePath strips the trailing route
  // pair; null = not route-shaped).
  // [Record-only annotation, 2026-11-23 — gate-round-4 CR-P3-3 carry-in
  // #3 (pm-ratified, ledger row 954): the comment above says "under the
  // subtree base", but reportBasePath keys off the TRAILING route pair
  // only — it does not verify the literal subtree-base prefix (any
  // pathname ending in a route pair derives a base: '/x/hgnc_id/HGNC:5'
  // → '/x/'). On the report app the two readings are equivalent by
  // construction (this module only ever sees pathnames under its own
  // mounted report subtree); the comment-vs-letter nuance is recorded
  // here, behavior unchanged — CR-P3's basePath-derivation change
  // remains ruled out (wider blast radius: every fragment load's
  // re-flip target, the hashchange mid-transition base-restore,
  // seeding).]
  const basePath = reportBasePath(pathname);
  if (basePath === null) {
    return null;
  }
  const subpath = pathname.slice(basePath.length);
  // The no-route-fragment carve-out's complement: a fragment that CARRIES
  // a report route is the pin's untouched family (boot seed, in-app nav).
  if (fragment !== '' && legacyHashToReportSubpath('#' + fragment) !== null) {
    return null;
  }
  if (typeof baseHref !== 'string' || baseHref === '' || baseHref.indexOf('#') !== -1) {
    return null;
  }
  const legacyHash = reportSubpathToLegacyHash(subpath);
  if (legacyHash === null) {
    return null;
  }
  return baseHref + legacyHash + query;
}

// The W1 write-guard predicate (F6 post-redeploy live-defects hotfix,
// Track 1; spec f6-post-redeploy-live-defects-hotfix.md, site-maps repo;
// runbook §10; ledger row 950 — the fired Corrections-2026-11-19-#3
// disposition rule). Purely from the bytes passed in: is writeUrl
// EXACTLY the equivalent hybrid of the CURRENT document URL —
// pathHrefToReportHybrid(documentHref, baseHref), non-null? That
// equality is the standing model-vs-bar mismatch's flush shape
// (runbook §9.2/§10.3): the settled page's document URL at the
// byte-exact path form, the $location model at its hybrid, committed by
// $locationWatch's beat (urlOrStateChanged, vendored angular.js:15489)
// through $browser.url()'s setter — the ONE write (:6694–6712; the
// sameBase hash branch's location.hash = getHash(url) at :6708 is the
// bar flicker + history push + real hashchange → the GTM beacon). The
// armed run-block guard (path-bridge.run.js, W1) swallows exactly that
// call and nothing else; everything else answers false and passes
// through untouched — getter calls, unarmed boot-time writes, writes to
// any other URL (different-record in-app navs, the dead
// defaultPrevented restore path alike — predicate-scoped,
// replace-flag-agnostic). The standing delta itself is NOT eliminated
// (truthfully: cache = bar = path form, model = hybrid — the
// incoherence class R1 keeps coherent-in-the-model, now unobservable;
// spec Pin W1).
export function isStandingMismatchWrite(writeUrl, documentHref, baseHref) {
  const equivalentHybrid = pathHrefToReportHybrid(documentHref, baseHref);
  return equivalentHybrid !== null && writeUrl === equivalentHybrid;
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
