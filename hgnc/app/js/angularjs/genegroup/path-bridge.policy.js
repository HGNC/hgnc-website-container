// Pure policy for the F11 genegroup path-bridge: the mechanical mirror
// between the genegroup app's legacy '#!' fragment form and the F11 path
// form (spec f11-genegroup-path-urls.md, D1/D3/D8 — the F6-class
// machinery applied to the group route, on the hardened bridge from day
// one). Deliberately free of Angular and of the DOM so the mapping is
// unit-testable without a boot; the $transitions/hashchange glue lives
// in path-bridge.run.js. Like the canonical policy (house pattern), URLs
// are built ONLY from the base path passed in — a path constant, never a
// hard-coded host (C7).
//
// Route vocabulary — the app's SINGLE report route (genegroup.config.js):
//   report  url '/group/:groupId'  ↔  legacy fragment '#!/group/<N>'
//                                   ↔  path subpath '<N>' (the bare id)
// Unlike symbol-report (F6), the path form DROPS the route segment (D1:
// canonical path URL = <origin>/data/genegroup/<N>, bare
// family_new.id) — the mirror is asymmetric: the legacy fragment carries
// 'group/', the path form does not. The mirror is ROUTE-shaped, not
// data-shaped: any single non-empty path segment seeds the route and the
// app's own error/notFound handling covers bad values (the router
// pattern '/group/:groupId' accepts any :groupId; the bridge must not
// second-guess the router — the F6-D3 pin). Multi-segment subpaths are
// unparseable (T6's noindex class). The id is concatenated verbatim as
// digits (D1: no encoding concern; no encodeURIComponent — the mirror
// never re-encodes what the route pattern accepts).
//
// The path form is '<mounted base><N>' (D1); the shell base is derivable
// from a path-form pathname by stripping the trailing bare-id segment.
// classifyGenegroupSubpath() additionally classifies UNparseable
// subpaths — the seam Task 6's noindex handling rides (garbage under the
// genegroup subtree must be recognisable as noindex-worthy without
// touching the router).

// D8 (shape from day one): the app's mounted genegroup base path — a
// PATH, not a host (C7); a NAMED EXPORT so the run block (and Task 4/6
// wiring) IMPORT it rather than re-declaring a module-local literal —
// no new CR-3-class carry-in is created. Mirrors the mounted subtree
// Task 1's Apache fallback serves, which is what makes the subtree root
// the right fallback base for the load decision.
export const GENEGROUP_BASE_PATH = '/data/genegroup/';

// The single report route's segment — the vocabulary the mirror
// re-attaches when building the legacy fragment from the bare-id
// subpath (and strips expectations of, in reverse). Module-local: it is
// mirror vocabulary, not a shared-path constant (the CR-3 class is
// base-path literals, not route segments).
const GROUP_ROUTE_SEGMENT = 'group';

// Route-shaped iff EXACTLY ONE non-empty segment: '594' parses (the URL
// pattern accepts any :groupId — route-shaped, not data-shaped); '',
// 'a/b', '594/' and 'group/594' do not. The '<N>/' form falls here
// (two segments, the second empty) — D4's trailing-empty-segment
// boundary class.
function parseGroupSubpath(subpath) {
  if (typeof subpath !== 'string' || subpath === '') {
    return null;
  }
  const segments = subpath.split('/');
  if (segments.length !== 1) {
    return null;
  }
  return { groupId: segments[0] };
}

// Legacy fragment → bare-id subpath, or null when the fragment carries
// no group route. The app pins hashPrefix('!') (genegroup.config.js
// family — every bundle of this site does), so only '#!/'-prefixed
// fragments are app vocabulary; '#/…' and bare text are not (null keeps
// the shipped behaviour for them: no conversion, no seeding). The
// fragment remainder must be exactly 'group/<id>' — the route url
// '/group/:groupId' shape: 'group/' (no param) and 'group/594/extra'
// (three segments) are not route-shaped; the app's own 'error' route is
// a redirect TARGET of the onError hook, never a public URL form this
// bridge mirrors.
export function legacyHashToGroupSubpath(hash) {
  if (typeof hash !== 'string' || hash === '') {
    return null;
  }
  const match = hash.match(/^#!\/(.*)$/);
  if (!match) {
    return null;
  }
  const segments = match[1].split('/');
  if (
    segments.length !== 2 ||
    segments[0] !== GROUP_ROUTE_SEGMENT ||
    segments[1] === ''
  ) {
    return null;
  }
  return segments[1];
}

// Bare-id subpath → legacy fragment — the inverse mapping (both
// directions of the mirror, D3). Re-attaches the route segment the path
// form drops: '<N>' → '#!/group/<N>'. Round-trips with
// legacyHashToGroupSubpath by construction (the spec pins the
// round-trip). The id concatenates verbatim (D1: digits, no encoding).
export function groupSubpathToLegacyHash(subpath) {
  return parseGroupSubpath(subpath)
    ? '#!/' + GROUP_ROUTE_SEGMENT + '/' + subpath
    : null;
}

// Classification of a genegroup-subtree subpath remainder — Task 6's
// seam:
//   'group'       — a single non-empty segment (route-shaped; a seeding
//                   candidate — validity of the VALUE is the app's own
//                   error/notFound business, never this classifier's)
//   'base'        — the bare shell remainder (the groups index itself)
//   'unparseable' — anything else (multi-segment subpaths, the '<N>/'
//                   trailing-empty boundary — T6's garbage-subpath
//                   noindex class)
export function classifyGenegroupSubpath(subpath) {
  if (subpath === '') {
    return 'base';
  }
  return parseGroupSubpath(subpath) ? 'group' : 'unparseable';
}

// Shell-base derivation: strip a trailing bare-id segment from a
// pathname ('/…/genegroup/594' → '/…/genegroup/'), or null when the
// pathname carries no single-segment suffix (the bare shell's trailing
// slash, multi-segment subpaths, the '<N>/' boundary). This is what
// makes a path-form load self-describing: the base is recoverable from
// the URL alone, without hard-coding anything, and a hand-crafted
// 'base/<N>#!/group/<M>' URL still derives the true base for its
// re-flip. [Derivation-scope note, carried from the F6 port of record
// (path-bridge.policy.js's gate-round-4 CR-P3-3 record-only annotation,
// 2026-11-23): this keys off the TRAILING single segment only — it does
// not verify the literal subtree-base prefix (any pathname ending in a
// single segment derives a base). On the genegroup app the two readings
// are equivalent by construction (this module only ever sees pathnames
// under its own mounted genegroup subtree, where the harness and the
// run block deliver them).]
export function groupBasePath(pathname) {
  if (typeof pathname !== 'string') {
    return null;
  }
  const match = pathname.match(/\/[^/]+$/);
  if (!match) {
    return null;
  }
  const stripped = pathname.slice(0, pathname.length - match[0].length);
  // Re-append the directory slash so the returned base is a prefix of
  // the path-form URLs built from it (groupPathUrl joins on exactly one
  // '/').
  return stripped + '/';
}

// Path-form byte builder: base + subpath with exactly one joining slash,
// origin-free (history.replaceState resolves a path against the current
// origin by construction — C7: no host is ever hard-coded here).
export function groupPathUrl(basePath, subpath) {
  return basePath.replace(/\/+$/, '') + '/' + subpath;
}

// Path-form href → the equivalent hybrid the parse seam can digest — the
// R1 guard seam (F6 live-race remediation, Task 2; spec
// f6-live-race-remediation.md as corrected 2026-11-19 — see its dated
// Corrections section; ledger row 938, runbook §8.2 beat 2; PORTED to
// the genegroup single-route vocabulary by F11 D3). AngularJS's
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
// subtree base; a clean path-URL load (direction (b), case B's load)
// boots with appBase = the loaded RECORD path — so no single
// statically-derived hybrid parses under both regimes
// (implementation-proven 2026-11-19; spec Corrections 2026-11-19). This
// function answers purely from the bytes passed in, for the armed guard
// at every $$parse call: (a) is the href in the guard's scope — a
// route-shaped pathname under the subtree base, either hashless (the
// path-form href — the degenerate's only hashless entry shape) or
// carrying a fragment WITHOUT a group route (the no-route-fragment
// carve-out, spec Corrections 2026-11-19 #2: e.g. '…/594#!/' or
// '…/594#foo', whose original parse loses the record route — '#!/'
// parses to the ROOT route and $locationChangeSuccess renders root),
// and (b) if so, the equivalent hybrid (baseHref + '#!/group/<id>',
// baseHref = the app base captured once at run-block time, which IS
// Angular's appBase by construction) the parse must be redirected to
// BEFORE the original parse runs, so the model lands route-shaped and
// the poison cannot form. Everything else is null:
//   fragment-bearing hrefs whose fragment CARRIES a group route (boot
//     seed, in-app nav — every such parse passes through untouched, by
//     pin);
//   non-route-shaped pathnames (the bare shell base, garbage subpaths,
//     multi-segment paths — not the degenerate's entry shape), fragment
//     or no fragment;
//   the empty/non-string family (either argument);
//   a baseHref that is not a hashless non-empty string (defensive — the
//     run block passes the boot-captured app base verbatim).
// A query on the href, if present, rides into the fragment's subpath
// unchanged (the route vocabulary's byte-form).
export function pathHrefToGroupHybrid(href, baseHref) {
  if (typeof href !== 'string' || href === '') {
    return null;
  }
  // Split off the fragment (after the first '#') and the query (after
  // the first '?' of the pre-fragment part), then strip the origin when
  // present: everything up to the first '/' after '://'. A scheme-carrying
  // href with no path at all is not path-shaped.
  // [Derivation-scope note, carried from the F6 port of record
  // (path-bridge.policy.js's gate-round-4 SA-P3-1 carry-in #3
  // record-only annotation, 2026-11-23): pathStart serves only the
  // no-path-after-scheme null check ('http://x' is not path-shaped);
  // every caller passes an absolute document/$browser URL, and
  // groupBasePath's trailing-segment suffix match below is
  // origin-agnostic by construction, so applying pathStart to pathname
  // would change nothing. Behavior unchanged; the check stays.]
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
  // query rides into the hybrid's fragment unchanged.
  const queryIndex = pathAndQuery.indexOf('?');
  const pathname = queryIndex === -1 ? pathAndQuery : pathAndQuery.slice(0, queryIndex);
  const query = queryIndex === -1 ? '' : pathAndQuery.slice(queryIndex);
  // Route-shaped suffix under the subtree base, derived exactly as the
  // boot decision derives it (groupBasePath strips the trailing
  // bare-id segment; null = not route-shaped).
  const basePath = groupBasePath(pathname);
  if (basePath === null) {
    return null;
  }
  const subpath = pathname.slice(basePath.length);
  // The no-route-fragment carve-out's complement: a fragment that CARRIES
  // a group route is the pin's untouched family (boot seed, in-app nav).
  if (fragment !== '' && legacyHashToGroupSubpath('#' + fragment) !== null) {
    return null;
  }
  if (typeof baseHref !== 'string' || baseHref === '' || baseHref.indexOf('#') !== -1) {
    return null;
  }
  const legacyHash = groupSubpathToLegacyHash(subpath);
  if (legacyHash === null) {
    return null;
  }
  return baseHref + legacyHash + query;
}

// The W1 write-guard predicate (F6 post-redeploy live-defects hotfix,
// Track 1; spec f6-post-redeploy-live-defects-hotfix.md, site-maps repo;
// runbook §10; ledger row 950 — the fired Corrections-2026-11-19-#3
// disposition rule; PORTED to the genegroup vocabulary by F11 D3).
// Purely from the bytes passed in: is writeUrl EXACTLY the equivalent
// hybrid of the CURRENT document URL —
// pathHrefToGroupHybrid(documentHref, baseHref), non-null? That equality
// is the standing model-vs-bar mismatch's flush shape (runbook
// §9.2/§10.3): the settled page's document URL at the byte-exact path
// form, the $location model at its hybrid, committed by $locationWatch's
// beat (urlOrStateChanged, vendored angular.js:15489) through
// $browser.url()'s setter — the ONE write (:6694–6712; the sameBase hash
// branch's location.hash = getHash(url) at :6708 is the bar flicker +
// history push + real hashchange → the GA beacon). The armed run-block
// guard (path-bridge.run.js, W1) swallows exactly that call and nothing
// else; everything else answers false and passes through untouched —
// getter calls, unarmed boot-time writes, writes to any other URL
// (different-record in-app navs, the dead defaultPrevented restore path
// alike — predicate-scoped, replace-flag-agnostic). The standing delta
// itself is NOT eliminated (truthfully: cache = bar = path form, model =
// hybrid — the incoherence class R1 keeps coherent-in-the-model, now
// unobservable; spec Pin W1).
export function isStandingMismatchWrite(writeUrl, documentHref, baseHref) {
  const equivalentHybrid = pathHrefToGroupHybrid(documentHref, baseHref);
  return equivalentHybrid !== null && writeUrl === equivalentHybrid;
}

// The load decision the run block executes once at boot,
// pathBridgeDecision(fallbackBasePath, pathname, hash). Returns:
//   basePath     — the shell base for all URL building (a group-shaped
//                  remainder pins the mounted base: the re-flip target of
//                  a shown record is ALWAYS the canonical
//                  <mounted base><id> form; else a fragment load uses
//                  the pathname verbatim — the fragment form carries the
//                  shell path, the F6 CR-P3 residual class; else the
//                  fallback base: the genegroup subtree root, i.e. Task
//                  1's fallback scope)
//   hashSubpath  — the group id in the legacy fragment, if any
//   pathSubpath  — the group-shaped subpath under the MOUNTED base, if
//                  any
//   subpathClass — classifyGenegroupSubpath() of the raw remainder
//                  (T6 seam)
//   seedHash     — direction (b): the fragment to seed when the pathname
//                  carries a group route the fragment does NOT (D3:
//                  clean path URL → the SPA route renders at that URL);
//                  null otherwise. A fragment carrying a group route
//                  already routes the app (shipped behaviour — direction
//                  (a) needs no seeding, only the address-bar re-flip the
//                  run block's transition hook performs).
//
// ANCHORED derivation — the deliberate divergence from the F6 port's
// shape, demanded by the F11 letter: the subpath is the remainder under
// the MOUNTED (fallback) base, never under a strip-anywhere-derived
// deeper base. F6's reportBasePath stripped a trailing route PAIR
// anchored by a KNOWN route segment ('hgnc_id/HGNC:5'), so a garbage
// two-segment subpath ('not/a-route') derived no base; the genegroup
// path form is a single bare id, so a strip-anywhere single-segment
// derivation would strip 'a-route' from 'not/a-route' and seed a route —
// violating D1/D4's pinned letter ("Multi-segment subpaths are
// unparseable"; D2's superseded row: two-segment subpath → unparseable →
// ROOT boot, no seeding). Anchoring at the mounted base delivers that
// letter exactly: '' seeds nothing, a single non-empty segment seeds
// (route-shaped, not data-shaped), multi-segment remainders (and
// pathnames not even under the base — degenerate) are unparseable and
// boot to root. groupBasePath above keeps the F6 strip-trailing-segment
// shape for its own consumers (pathHrefToGroupHybrid's guard scope and
// the run block's mid-flight derivations), where the trailing-segment
// reading is the correct one: the guard's question is "does this href
// END in a record id" (keep the model route-shaped, preserve the shown
// record), not "is this the canonical path form of a record".
export default function pathBridgeDecision(fallbackBasePath, pathname, hash) {
  const hashSubpath = legacyHashToGroupSubpath(hash);
  // Remainder of the pathname under the MOUNTED base; null when the
  // pathname is not even under the base (degenerate — classified
  // unparseable).
  let remainder = null;
  if (typeof pathname === 'string' && typeof fallbackBasePath === 'string' && pathname.indexOf(fallbackBasePath) === 0) {
    remainder = pathname.slice(fallbackBasePath.length);
  }
  const pathSubpath = remainder !== null && parseGroupSubpath(remainder) ? remainder : null;
  const subpathClass = remainder === null ? 'unparseable' : classifyGenegroupSubpath(remainder);
  // A group-shaped remainder pins the mounted base for every URL the
  // run block builds from it; the F6 fallback rules cover the rest (a
  // hash-carrying non-shaped pathname verbatim — the CR-P3 residual
  // class, inert because no group route can render from it — else the
  // subtree root).
  const basePath = pathSubpath !== null ? fallbackBasePath : (hash ? pathname : fallbackBasePath);
  const seedHash = hashSubpath === null && pathSubpath !== null
    ? groupSubpathToLegacyHash(pathSubpath)
    : null;
  return { basePath, hashSubpath, pathSubpath, subpathClass, seedHash };
}
