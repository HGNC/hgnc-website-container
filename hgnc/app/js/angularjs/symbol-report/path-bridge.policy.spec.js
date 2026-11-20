// Unit spec for the symbol-report path-bridge policy: PURE mappings between
// the legacy '#!' fragment forms and the F6 path forms (spec
// f6-gene-report-url-migration.md, D1/D3/D8). No Angular boot, no DOM — the
// mapping alone is under test here (the $transitions/hashchange glue lives
// in path-bridge.run.js and is covered by the f6-path-urls.mjs integration
// tier against :8079). URLs are built ONLY from the base path passed in
// (C7: never a hard-coded host — a path constant is not a host; the policy
// never touches location).
//
// The route vocabulary mirrors symbol-report.config.js exactly:
//   iReport  url '/hgnc_id/:hgncId'  ↔  path subpath 'hgnc_id/<id>'
//   sReport  url '/symbol/:symbol'   ↔  path subpath 'symbol/<sym>'
// The colon in an id stays literal (D1: byte-matches the site's internal
// link byte-form; encodeURIComponent would emit '%3A' and break the
// byte-match — the shipped canonical policy's discipline carries over).
import pathBridgeDecision, {
  legacyHashToReportSubpath,
  reportSubpathToLegacyHash,
  classifyReportSubpath,
  reportBasePath,
  reportPathUrl,
  pathHrefToReportHybrid,
} from './path-bridge.policy';

describe('path-bridge policy (legacy #! fragment ↔ path URL)', () => {
  const BASE = '/data/gene-symbol-report/';
  const ID_HASH = '#!/hgnc_id/HGNC:5';
  const ID_SUBPATH = 'hgnc_id/HGNC:5';
  const SYM_HASH = '#!/symbol/A1BG';
  const SYM_SUBPATH = 'symbol/A1BG';

  describe('legacyHashToReportSubpath (fragment → subpath)', () => {
    it('should map the hgnc_id report fragment to its subpath', () => {
      expect(legacyHashToReportSubpath(ID_HASH)).toBe(ID_SUBPATH);
    });

    it('should map the symbol report fragment to its subpath (both routes mirror)', () => {
      expect(legacyHashToReportSubpath(SYM_HASH)).toBe(SYM_SUBPATH);
    });

    it('should keep the id byte-form un-encoded (literal colon, never %3A)', () => {
      expect(legacyHashToReportSubpath(ID_HASH)).toContain('HGNC:5');
      expect(legacyHashToReportSubpath(ID_HASH)).not.toContain('%3A');
    });

    it('should return null for the root fragment (#!/) — not a report route', () => {
      // The shell root keeps its shipped behaviour: no conversion, no
      // seeding (spec scope: the two report routes only).
      expect(legacyHashToReportSubpath('#!/')).toBe(null);
    });

    it('should return null for an empty/absent hash', () => {
      expect(legacyHashToReportSubpath('')).toBe(null);
      expect(legacyHashToReportSubpath(undefined)).toBe(null);
      expect(legacyHashToReportSubpath(null)).toBe(null);
    });

    it('should return null for a fragment outside the report route vocabulary', () => {
      expect(legacyHashToReportSubpath('#!/not-a-route')).toBe(null);
      expect(legacyHashToReportSubpath('#!/error/e')).toBe(null);
    });

    it('should return null for a report fragment missing its param segment', () => {
      // '/hgnc_id/:hgncId' needs its param: 'hgnc_id/' is not route-shaped.
      expect(legacyHashToReportSubpath('#!/hgnc_id/')).toBe(null);
      expect(legacyHashToReportSubpath('#!/symbol/')).toBe(null);
    });

    it('should return null for a three-segment fragment', () => {
      expect(legacyHashToReportSubpath('#!/hgnc_id/HGNC:5/extra')).toBe(null);
    });

    it("should return null for a non-'#!' prefix (the app pins hashPrefix('!'))", () => {
      expect(legacyHashToReportSubpath('#/hgnc_id/HGNC:5')).toBe(null);
    });
  });

  describe('reportSubpathToLegacyHash (subpath → fragment, the inverse)', () => {
    it('should map both report subpaths to their fragments', () => {
      expect(reportSubpathToLegacyHash(ID_SUBPATH)).toBe(ID_HASH);
      expect(reportSubpathToLegacyHash(SYM_SUBPATH)).toBe(SYM_HASH);
    });

    it('should return null for anything unparseable (mirror of the null family)', () => {
      expect(reportSubpathToLegacyHash('')).toBe(null);
      expect(reportSubpathToLegacyHash('not-a-route')).toBe(null);
      expect(reportSubpathToLegacyHash('hgnc_id/')).toBe(null);
      expect(reportSubpathToLegacyHash('hgnc_id/HGNC:5/extra')).toBe(null);
      expect(reportSubpathToLegacyHash(undefined)).toBe(null);
    });

    it('should round-trip both routes: hash → subpath → hash', () => {
      // D1: the path form is an exact mirror of the fragment route
      // vocabulary — the converter is mechanical, and the round-trip pins
      // that (the mechanism D3 relies on for both directions).
      for (const hash of [ID_HASH, SYM_HASH]) {
        expect(reportSubpathToLegacyHash(legacyHashToReportSubpath(hash))).toBe(hash);
      }
    });

    it('should round-trip both routes: subpath → hash → subpath', () => {
      for (const subpath of [ID_SUBPATH, SYM_SUBPATH]) {
        expect(legacyHashToReportSubpath(reportSubpathToLegacyHash(subpath))).toBe(subpath);
      }
    });
  });

  describe('classifyReportSubpath (the T5 seam)', () => {
    it('should classify both report-route shapes by their route segment', () => {
      expect(classifyReportSubpath(ID_SUBPATH)).toBe('report-hgnc-id');
      expect(classifyReportSubpath(SYM_SUBPATH)).toBe('report-symbol');
    });

    it('should classify a route-shaped id whose VALUE is invalid as a report route (validity is the app error state’s business)', () => {
      // 'hgnc_id/HGNC:abc' parses against the URL pattern '/hgnc_id/:hgncId';
      // the bad value lands the app in its error state (CGI 400) — the
      // bridge mirrors ROUTES, not data. T5's noindex rides the state, not
      // this classification.
      expect(classifyReportSubpath('hgnc_id/HGNC:abc')).toBe('report-hgnc-id');
    });

    it("should classify the bare remainder as 'base' (the shell itself)", () => {
      expect(classifyReportSubpath('')).toBe('base');
    });

    it("should classify everything else as 'unparseable'", () => {
      // T5's garbage-subpath case rides this class: e.g.
      // /data/gene-symbol-report/not-a-route must NOT seed a route.
      expect(classifyReportSubpath('not-a-route')).toBe('unparseable');
      expect(classifyReportSubpath('hgnc_id/HGNC:5/extra')).toBe('unparseable');
      expect(classifyReportSubpath('hgnc_id/')).toBe('unparseable');
      expect(classifyReportSubpath('foo/bar')).toBe('unparseable');
      expect(classifyReportSubpath(undefined)).toBe('unparseable');
    });
  });

  describe('reportBasePath (shell-base derivation)', () => {
    it('should strip a trailing hgnc_id route pair down to the shell base', () => {
      expect(reportBasePath(BASE + ID_SUBPATH)).toBe(BASE);
    });

    it('should strip a trailing symbol route pair down to the shell base', () => {
      expect(reportBasePath(BASE + SYM_SUBPATH)).toBe(BASE);
    });

    it('should return null when the pathname carries no report-route suffix', () => {
      // The bare shell, a garbage subpath, a deeper garbage path — none is
      // a route pair; the caller's fallback rules apply (fragment loads use
      // the pathname verbatim; path loads fall back to the subtree base).
      expect(reportBasePath(BASE)).toBe(null);
      expect(reportBasePath(BASE + 'not-a-route')).toBe(null);
      expect(reportBasePath(BASE + 'foo/bar')).toBe(null);
    });
  });

  describe('reportPathUrl (path-form byte builder)', () => {
    it('should join base and subpath with exactly one slash, colon literal', () => {
      expect(reportPathUrl(BASE, ID_SUBPATH)).toBe('/data/gene-symbol-report/hgnc_id/HGNC:5');
      expect(reportPathUrl(BASE, SYM_SUBPATH)).toBe('/data/gene-symbol-report/symbol/A1BG');
    });

    it('should not double a trailing base slash (idempotent join)', () => {
      expect(reportPathUrl(BASE, ID_SUBPATH)).not.toContain('//');
    });

    it('should build only a path (never a host — C7)', () => {
      expect(reportPathUrl(BASE, ID_SUBPATH).startsWith('/')).toBe(true);
    });
  });

  describe('pathBridgeDecision (the load decision)', () => {
    it('direction (a) legacy fragment load: the fragment carries the route — nothing to seed', () => {
      // UI-Router already routes from the fragment (shipped behaviour); the
      // run block's transition hook re-flips the address bar from
      // hashSubpath. The pathname is the shell base verbatim.
      const d = pathBridgeDecision(BASE, BASE, ID_HASH);
      expect(d.basePath).toBe(BASE);
      expect(d.hashSubpath).toBe(ID_SUBPATH);
      expect(d.pathSubpath).toBe(null);
      expect(d.seedHash).toBe(null);
      expect(d.subpathClass).toBe('base');
    });

    it('direction (b) clean path load, hgnc_id form: seeds the fragment route', () => {
      const d = pathBridgeDecision(BASE, BASE + ID_SUBPATH, '');
      expect(d.basePath).toBe(BASE);
      expect(d.hashSubpath).toBe(null);
      expect(d.pathSubpath).toBe(ID_SUBPATH);
      expect(d.seedHash).toBe(ID_HASH);
      expect(d.subpathClass).toBe('report-hgnc-id');
    });

    it('direction (b) clean path load, symbol form: seeds the symbol route (both routes mirror)', () => {
      const d = pathBridgeDecision(BASE, BASE + SYM_SUBPATH, '');
      expect(d.pathSubpath).toBe(SYM_SUBPATH);
      expect(d.seedHash).toBe(SYM_HASH);
      expect(d.subpathClass).toBe('report-symbol');
    });

    it('bare shell path load with no hash: nothing to seed — root boots as today', () => {
      const d = pathBridgeDecision(BASE, BASE, '');
      expect(d.seedHash).toBe(null);
      expect(d.subpathClass).toBe('base');
    });

    it('garbage-subpath path load: no seeding, classified unparseable (T5’s seam)', () => {
      const d = pathBridgeDecision(BASE, BASE + 'not-a-route', '');
      expect(d.seedHash).toBe(null);
      expect(d.pathSubpath).toBe(null);
      expect(d.subpathClass).toBe('unparseable');
    });

    it('a fragment load wins over a path remainder when both are present (hand-crafted URL)', () => {
      // e.g. /data/gene-symbol-report/hgnc_id/HGNC:5#!/symbol/A1BG — the
      // fragment is what UI-Router routes from; the base derives by
      // stripping the pathname's route suffix, so the re-flip targets the
      // fragment's route, not a doubled path.
      const d = pathBridgeDecision(BASE, BASE + ID_SUBPATH, SYM_HASH);
      expect(d.basePath).toBe(BASE);
      expect(d.hashSubpath).toBe(SYM_SUBPATH);
      expect(d.seedHash).toBe(null);
    });

    it("a root fragment ('#!/') is not a report route: a path remainder still seeds", () => {
      const d = pathBridgeDecision(BASE, BASE + ID_SUBPATH, '#!/');
      expect(d.hashSubpath).toBe(null);
      expect(d.seedHash).toBe(ID_HASH);
    });

    it('uses the fallback base for a path load under a non-route suffix', () => {
      const d = pathBridgeDecision(BASE, BASE + 'not-a-route', '');
      expect(d.basePath).toBe(BASE);
    });

    it("hash-coupled degenerate: a garbage pathname with a non-report fragment self-derives its base — class 'base'", () => {
      // GREEN-ON-ARRIVAL pin, labeled per the F1/F3 no-artificial-RED
      // precedent (the shipped behaviour is asserted as intended, not
      // fixed). F6 gate round 1 (2026-11-16), P2-B/CR-P3: this IS the
      // intended bridge semantics — a fragment load carries the shell
      // path verbatim (basePath = the pathname whenever a hash is
      // present), so the garbage pathname self-derives its base ⇒
      // remainder '' ⇒ class 'base'. The gate round-1 seam split lives
      // OUTSIDE this decision: the noindex boot capture (index.js) and
      // the canonical root branch (canonical.policy.js) consume
      // classifyReportSubpath on the mounted-base remainder directly,
      // hash-independent. CR-P3 (the garbage-prefixed address bar on
      // hash-present non-base arrivals) is the recorded residual of
      // exactly this behaviour: fixing it means a basePath-derivation
      // change INSIDE this policy (wider blast radius — every fragment
      // load's re-flip target, the hashchange mid-transition
      // base-restore, seeding), re-disclosed in the F6 runbook, ruled
      // out this round.
      const d = pathBridgeDecision(BASE, BASE + 'not-a-route', '#!/foo');
      expect(d.subpathClass).toBe('base');
    });
  });

  // F6 live-race remediation (Task 2, spec f6-live-race-remediation.md as
  // corrected 2026-11-19 — see its dated Corrections section; site-maps
  // repo; ledger row 938; runbook §8): the R1 parse-seam guard's pure
  // seam. pathHrefToReportHybrid(href, baseHref) answers, purely from the
  // bytes passed in, the two questions the armed guard asks at every
  // $$parse call: is this a report-route path-form href (hashless,
  // route-shaped suffix under the subtree base — the degenerate's only
  // hashless entry shape, runbook §8.2 beat 2), or — per Corrections
  // 2026-11-19 #2, the no-route-fragment carve-out — one whose pathname
  // is route-shaped while its fragment carries no report route
  // ('…/hgnc_id/HGNC:5#!/': leg d's write-class shape); and if so, what
  // is the equivalent hybrid (baseHref + '#!/' + subpath — baseHref = the
  // app base captured once at run-block time, which IS Angular's appBase
  // by construction, angular.js:15354) the parse must be redirected to
  // BEFORE the original parse runs? Everything else answers null:
  // fragment-bearing hrefs whose fragment CARRIES a report route (boot
  // seed, in-app nav — untouched, by pin), non-route-shaped pathnames
  // (the bare shell base, garbage subpaths, deeper paths — fragment or
  // no fragment), the non-string family (either argument), and a
  // baseHref that is not a hashless non-empty string.
  describe('pathHrefToReportHybrid (path-form href → parse hybrid; the R1 guard seam)', () => {
    const ORIGIN = 'http://localhost:8079';

    it('should map the ID path-form href to the hybrid under the (a)-regime app base (legacy-link boot)', () => {
      // The redirect target the armed guard substitutes at the parse seam,
      // built on the app base captured at run-block time. A legacy
      // '#!'-fragment boot (direction (a)) carries appBase = the shell
      // subtree base (angular.js:15354: appBase = stripHash(initialUrl)),
      // so the parseable hybrid is the subtree base + fragment.
      expect(pathHrefToReportHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}`, `${ORIGIN}${BASE}`))
        .toBe(`${ORIGIN}${BASE}#!/${ID_SUBPATH}`);
    });

    it('should map the ID path-form href to the hybrid under the (b)-regime app base (path-URL boot — the case-L load)', () => {
      // Implementation-proven 2026-11-19 (spec Corrections 2026-11-19): a
      // clean path-URL load boots with appBase = the loaded RECORD path,
      // so the parseable hybrid is the record path + fragment (the
      // CR-P3 byte-family). The subtree-base hybrid does NOT parse under
      // this regime — $$parse matches neither appBase nor appBaseNoFile
      // (angular.js:14703/15354/15357) and takes the appBase-mutation
      // branch at :14726–14728 — the live repro of the corrected-spec
      // finding (bar '…#!/hgnc_id/HGNC:5#!/').
      expect(pathHrefToReportHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}`, `${ORIGIN}${BASE}${ID_SUBPATH}`))
        .toBe(`${ORIGIN}${BASE}${ID_SUBPATH}#!/${ID_SUBPATH}`);
    });

    it('should map the symbol path form identically (both routes mirror)', () => {
      expect(pathHrefToReportHybrid(`${ORIGIN}${BASE}${SYM_SUBPATH}`, `${ORIGIN}${BASE}`))
        .toBe(`${ORIGIN}${BASE}#!/${SYM_SUBPATH}`);
    });

    it('should keep a path-only href origin-free in its hybrid (C7 family: only bytes from the href)', () => {
      expect(pathHrefToReportHybrid(`${BASE}${ID_SUBPATH}`, `${BASE}`))
        .toBe(`${BASE}#!/${ID_SUBPATH}`);
    });

    it('should keep the id byte-form un-encoded (literal colon, never %3A)', () => {
      expect(pathHrefToReportHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}`, `${ORIGIN}${BASE}`)).toContain('HGNC:5');
      expect(pathHrefToReportHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}`, `${ORIGIN}${BASE}`)).not.toContain('%3A');
    });

    it('should return null for a baseHref that is not a hashless non-empty string (defensive: the boot-captured app base is passed verbatim)', () => {
      expect(pathHrefToReportHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}`, undefined)).toBe(null);
      expect(pathHrefToReportHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}`, '')).toBe(null);
      expect(pathHrefToReportHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}`, null)).toBe(null);
      expect(pathHrefToReportHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}`, `${ORIGIN}${BASE}#!/`)).toBe(null);
    });

    it('should return null for fragment-bearing hrefs whose fragment CARRIES a report route (the untouched family)', () => {
      // The boot seed's garbage-prefixed hybrid and in-app fragment nav
      // (case I) — the fragment itself routes the app; the guard leaves
      // the parse to the shipped machinery, armed or not.
      expect(pathHrefToReportHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}#!/${ID_SUBPATH}`, `${ORIGIN}${BASE}${ID_SUBPATH}`)).toBe(null);
      expect(pathHrefToReportHybrid(`${ORIGIN}${BASE}#!/${ID_SUBPATH}`, `${ORIGIN}${BASE}`)).toBe(null);
      expect(pathHrefToReportHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}#!/symbol/A1BG`, `${ORIGIN}${BASE}${ID_SUBPATH}`)).toBe(null);
    });

    it('should redirect no-route fragments on a route-shaped pathname to the hybrid (the Corrections #2 carve-out)', () => {
      // Case-L leg d's write-class shape: location.hash = '#!/' on the
      // settled record page parses '…/hgnc_id/HGNC:5#!/', whose '#!/'
      // remainder maps to the ROOT route (absUrl === newUrl there, so
      // the onUrlChange early-return does not rescue) — the model must
      // be redirected to the record hybrid instead. The plain-hash '#foo'
      // twin is the same class (fragment carries no report route).
      // (Spec f6-live-race-remediation.md, Corrections 2026-11-19 #2.)
      expect(pathHrefToReportHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}#!/`, `${ORIGIN}${BASE}${ID_SUBPATH}`))
        .toBe(`${ORIGIN}${BASE}${ID_SUBPATH}#!/${ID_SUBPATH}`);
      expect(pathHrefToReportHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}#foo`, `${ORIGIN}${BASE}${ID_SUBPATH}`))
        .toBe(`${ORIGIN}${BASE}${ID_SUBPATH}#!/${ID_SUBPATH}`);
      // The (a)-regime base mirrors (legacy-link boot: appBase = the
      // subtree base).
      expect(pathHrefToReportHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}#!/`, `${ORIGIN}${BASE}`))
        .toBe(`${ORIGIN}${BASE}#!/${ID_SUBPATH}`);
    });

    it('should return null for no-route fragments on NON-route-shaped pathnames (the carve-out does not apply)', () => {
      // The bare shell base and garbage subpaths are not the degenerate's
      // entry shape; their parses keep the shipped behaviour.
      expect(pathHrefToReportHybrid(`${ORIGIN}${BASE}#!/`, `${ORIGIN}${BASE}`)).toBe(null);
      expect(pathHrefToReportHybrid(`${ORIGIN}${BASE}#foo`, `${ORIGIN}${BASE}`)).toBe(null);
      expect(pathHrefToReportHybrid(`${ORIGIN}${BASE}not-a-route#!/`, `${ORIGIN}${BASE}`)).toBe(null);
    });

    it('should return null when the pathname carries no report-route suffix (not route-shaped)', () => {
      // The bare shell base (class 'base') and garbage subpaths
      // (class 'unparseable') are not report-route path forms: the guard
      // must leave their parses to the shipped machinery.
      expect(pathHrefToReportHybrid(`${ORIGIN}${BASE}`)).toBe(null);
      expect(pathHrefToReportHybrid(`${ORIGIN}${BASE}not-a-route`)).toBe(null);
      expect(pathHrefToReportHybrid(`${ORIGIN}${BASE}foo/bar`)).toBe(null);
    });

    it('should return null for a three-segment path (route-shaped means exactly the route pair)', () => {
      expect(pathHrefToReportHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}/extra`)).toBe(null);
    });

    it('should return null for the empty/non-string family', () => {
      expect(pathHrefToReportHybrid('')).toBe(null);
      expect(pathHrefToReportHybrid(undefined)).toBe(null);
      expect(pathHrefToReportHybrid(null)).toBe(null);
    });

    it('should round-trip with the existing exports: hybrid fragment → subpath → path form', () => {
      // The guard's redirect target must be the mirror's own vocabulary:
      // the hybrid's fragment parses back to the same subpath, and the
      // subpath re-builds the original path form byte-exactly — under
      // BOTH boot regimes' bases.
      for (const subpath of [ID_SUBPATH, SYM_SUBPATH]) {
        for (const base of [`${ORIGIN}${BASE}`, `${ORIGIN}${BASE}${subpath}`]) {
          const hybrid = pathHrefToReportHybrid(`${ORIGIN}${BASE}${subpath}`, base);
          expect(legacyHashToReportSubpath(hybrid.slice(hybrid.indexOf('#')))).toBe(subpath);
        }
        expect(reportPathUrl(reportBasePath(`${BASE}${subpath}`), subpath)).toBe(`${BASE}${subpath}`);
      }
    });
  });
});
