// Unit spec for the genegroup path-bridge policy: PURE mappings between
// the legacy '#!' fragment form and the F11 path form (spec
// f11-genegroup-path-urls.md, D1/D3/D8). No Angular boot, no DOM — the
// mapping alone is under test here (the $transitions/hashchange glue
// lives in path-bridge.run.js and is covered by the
// f11-genegroup-path-urls.mjs integration tier against :8079). URLs are
// built ONLY from the base path passed in (C7: never a hard-coded host —
// a path constant is not a host; the policy never touches location).
//
// The route vocabulary mirrors genegroup.config.js's SINGLE report route:
//   report  url '/group/:groupId'  ↔  legacy '#!/group/<N>'  ↔  path '<N>'
// Unlike symbol-report (F6), the path form DROPS the route segment (D1:
// canonical path URL = <base><N>, bare id) — the mirror is asymmetric by
// design, and both directions must round-trip through the id alone. The
// mirror is ROUTE-shaped, not data-shaped: 'abc' parses (the URL pattern
// accepts any :groupId) and the app's own error/notFound handling covers
// bad values — the bridge must not second-guess the router (D1, the
// F6-D3 pin). The id concatenates verbatim as digits (D1: no encoding
// concern; the shipped canonical policy's encodeURIComponent behaviour is
// superseded by the resolved-id builder, never by this mirror).
import pathBridgeDecision, {
  GENEGROUP_BASE_PATH,
  legacyHashToGroupSubpath,
  groupSubpathToLegacyHash,
  classifyGenegroupSubpath,
  groupBasePath,
  groupPathUrl,
  pathHrefToGroupHybrid,
  isStandingMismatchWrite,
} from './path-bridge.policy';

describe('path-bridge policy (legacy #! fragment ↔ path URL)', () => {
  const BASE = '/data/genegroup/';
  // Two real probe records (spec D7's A21 set, dev-fixture-verified): the
  // single route mirrors for every record — 594 and 46 pin that the
  // mapping is record-generic, not 594-specific.
  const ID_HASH = '#!/group/594';
  const ID_SUBPATH = '594';
  const ALT_HASH = '#!/group/46';
  const ALT_SUBPATH = '46';

  describe('GENEGROUP_BASE_PATH (the D8 named export)', () => {
    it('should export the mounted genegroup base path (D8 shape from day one — the run block imports it, never re-declares it)', () => {
      // D8: the base-path literal lives HERE as a named export so no
      // CR-3-class carry-in (a module-local const repeated across
      // run/canonical/index) is created. It is a PATH, not a host (C7).
      expect(GENEGROUP_BASE_PATH).toBe('/data/genegroup/');
    });
  });

  describe('legacyHashToGroupSubpath (fragment → subpath)', () => {
    it('should map the group report fragment to its bare-id subpath', () => {
      expect(legacyHashToGroupSubpath(ID_HASH)).toBe(ID_SUBPATH);
    });

    it('should map a second record identically (the single route mirrors for every record)', () => {
      expect(legacyHashToGroupSubpath(ALT_HASH)).toBe(ALT_SUBPATH);
    });

    it('should keep the id byte-form verbatim (digits, concatenated un-encoded)', () => {
      // D1: the id concatenates verbatim as digits — no encoding concern
      // (unlike symbol-report's literal-colon discipline, there is no
      // reserved character in play, but the byte-form pin is the same
      // class: the mirror never re-encodes what the route pattern accepts).
      expect(legacyHashToGroupSubpath(ID_HASH)).toContain('594');
    });

    it('should treat a route-shaped id whose VALUE is invalid as parseable (route-shaped, not data-shaped)', () => {
      // '/group/:groupId' accepts any :groupId; 'abc' lands the app in its
      // error state (CGI 400) — the bridge mirrors ROUTES, not data (D1).
      expect(legacyHashToGroupSubpath('#!/group/abc')).toBe('abc');
    });

    it('should return null for the root fragment (#!/) — not a group route', () => {
      // The shell root keeps its shipped behaviour: no conversion, no
      // seeding (spec scope: the single report route only).
      expect(legacyHashToGroupSubpath('#!/')).toBe(null);
    });

    it('should return null for an empty/absent hash', () => {
      expect(legacyHashToGroupSubpath('')).toBe(null);
      expect(legacyHashToGroupSubpath(undefined)).toBe(null);
      expect(legacyHashToGroupSubpath(null)).toBe(null);
    });

    it('should return null for a fragment outside the group route vocabulary', () => {
      // The error route is a redirect TARGET (the onError hook's
      // stateService.go), never a public URL form the bridge mirrors.
      expect(legacyHashToGroupSubpath('#!/not-a-route')).toBe(null);
      expect(legacyHashToGroupSubpath('#!/error/e')).toBe(null);
    });

    it('should return null for a group fragment missing its param segment', () => {
      // '/group/:groupId' needs its param: 'group/' is not route-shaped.
      expect(legacyHashToGroupSubpath('#!/group/')).toBe(null);
    });

    it('should return null for a three-segment fragment', () => {
      expect(legacyHashToGroupSubpath('#!/group/594/extra')).toBe(null);
    });

    it("should return null for a non-'#!' prefix (the app pins hashPrefix('!'))", () => {
      expect(legacyHashToGroupSubpath('#/group/594')).toBe(null);
    });
  });

  describe('groupSubpathToLegacyHash (subpath → fragment, the inverse)', () => {
    it('should map the bare-id subpath to its group fragment', () => {
      expect(groupSubpathToLegacyHash(ID_SUBPATH)).toBe(ID_HASH);
      expect(groupSubpathToLegacyHash(ALT_SUBPATH)).toBe(ALT_HASH);
    });

    it('should re-attach the route segment the path form drops (the asymmetric mirror, D1)', () => {
      // The path form is '<base><N>' (route segment DROPPED); the legacy
      // fragment is '#!/group/<N>' (route segment carried). The inverse
      // mapping re-attaches it — the one place the asymmetry lives.
      expect(groupSubpathToLegacyHash('594')).toBe('#!/group/594');
    });

    it('should return null for anything unparseable (mirror of the null family)', () => {
      expect(groupSubpathToLegacyHash('')).toBe(null);
      expect(groupSubpathToLegacyHash('a/b')).toBe(null);
      expect(groupSubpathToLegacyHash('594/')).toBe(null);
      expect(groupSubpathToLegacyHash('group/594')).toBe(null);
      expect(groupSubpathToLegacyHash(undefined)).toBe(null);
    });

    it('should round-trip: hash → subpath → hash', () => {
      // D1: the mirror is mechanical, and the round-trip pins that (the
      // mechanism D3 relies on for both directions).
      for (const hash of [ID_HASH, ALT_HASH]) {
        expect(groupSubpathToLegacyHash(legacyHashToGroupSubpath(hash))).toBe(hash);
      }
    });

    it('should round-trip: subpath → hash → subpath', () => {
      for (const subpath of [ID_SUBPATH, ALT_SUBPATH]) {
        expect(legacyHashToGroupSubpath(groupSubpathToLegacyHash(subpath))).toBe(subpath);
      }
    });
  });

  describe('classifyGenegroupSubpath (the T6 seam)', () => {
    it("should classify a single non-empty segment as 'group'", () => {
      expect(classifyGenegroupSubpath(ID_SUBPATH)).toBe('group');
      expect(classifyGenegroupSubpath(ALT_SUBPATH)).toBe('group');
    });

    it('should classify a route-shaped id whose VALUE is invalid as a group route (validity is the app error state’s business)', () => {
      // 'abc' parses against the URL pattern '/group/:groupId'; the bad
      // value lands the app in its error state (CGI 400) — the bridge
      // mirrors ROUTES, not data. T6's noindex rides the state, not this
      // classification.
      expect(classifyGenegroupSubpath('abc')).toBe('group');
    });

    it("should classify the bare remainder as 'base' (the shell itself)", () => {
      expect(classifyGenegroupSubpath('')).toBe('base');
    });

    it("should classify everything else as 'unparseable'", () => {
      // T6's garbage-subpath class rides this: multi-segment subpaths
      // (D1: 'multi-segment subpaths are unparseable'), the '<N>/'
      // trailing-empty-segment boundary (D4), and non-strings.
      expect(classifyGenegroupSubpath('a/b')).toBe('unparseable');
      expect(classifyGenegroupSubpath('594/')).toBe('unparseable');
      expect(classifyGenegroupSubpath('group/594')).toBe('unparseable');
      expect(classifyGenegroupSubpath('/')).toBe('unparseable');
      expect(classifyGenegroupSubpath(undefined)).toBe('unparseable');
    });
  });

  describe('groupBasePath (shell-base derivation)', () => {
    it('should strip a trailing bare-id segment down to the shell base', () => {
      expect(groupBasePath(BASE + ID_SUBPATH)).toBe(BASE);
      expect(groupBasePath(BASE + ALT_SUBPATH)).toBe(BASE);
    });

    it('should return null when the pathname ends in the empty segment (no single-segment suffix)', () => {
      // The bare shell (trailing slash) and the '<N>/' trailing-empty
      // boundary are not route-shaped; the caller's fallback rules apply.
      expect(groupBasePath(BASE)).toBe(null);
      expect(groupBasePath(BASE + '594/')).toBe(null);
      expect(groupBasePath('/')).toBe(null);
    });

    it('should strip the TRAILING segment wherever it sits (the F6-shape derivation this export keeps)', () => {
      // [Derivation-scope pin — the F6 port of record's CR-P3-3
      // record-only annotation class, carried deliberately:] this
      // export keys off the trailing single segment ONLY — it does not
      // verify the literal subtree-base prefix, so a multi-segment
      // pathname ('…/genegroup/a/b') derives the base of its LAST
      // segment ('…/genegroup/a/'). That reading is correct for this
      // export's own consumers — pathHrefToGroupHybrid's guard scope
      // ("does this href END in a record id": keep the model
      // route-shaped, preserve the shown record) and the run block's
      // mid-flight derivations. The BOOT decision does NOT use it: it
      // anchors the subpath at the mounted base, which is what keeps
      // multi-segment subpaths unparseable (D1/D4: root boot, no
      // seeding) — pinned in the pathBridgeDecision block below.
      expect(groupBasePath(BASE + 'a/b')).toBe(BASE + 'a/');
    });
  });

  describe('groupPathUrl (path-form byte builder)', () => {
    it('should join base and subpath with exactly one slash, id verbatim', () => {
      expect(groupPathUrl(BASE, ID_SUBPATH)).toBe('/data/genegroup/594');
      expect(groupPathUrl(BASE, ALT_SUBPATH)).toBe('/data/genegroup/46');
    });

    it('should not double a trailing base slash (idempotent join)', () => {
      expect(groupPathUrl(BASE, ID_SUBPATH)).not.toContain('//');
    });

    it('should build only a path (never a host — C7)', () => {
      expect(groupPathUrl(BASE, ID_SUBPATH).startsWith('/')).toBe(true);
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

    it('direction (b) clean path load: seeds the fragment route (the path form drops the route segment; the seed re-attaches it)', () => {
      const d = pathBridgeDecision(BASE, BASE + ID_SUBPATH, '');
      expect(d.basePath).toBe(BASE);
      expect(d.hashSubpath).toBe(null);
      expect(d.pathSubpath).toBe(ID_SUBPATH);
      expect(d.seedHash).toBe(ID_HASH);
      expect(d.subpathClass).toBe('group');
    });

    it('direction (b) for a second record: the same seeding (the single route mirrors for every record)', () => {
      const d = pathBridgeDecision(BASE, BASE + ALT_SUBPATH, '');
      expect(d.pathSubpath).toBe(ALT_SUBPATH);
      expect(d.seedHash).toBe(ALT_HASH);
      expect(d.subpathClass).toBe('group');
    });

    it('bare shell path load with no hash: nothing to seed — root boots as today', () => {
      const d = pathBridgeDecision(BASE, BASE, '');
      expect(d.seedHash).toBe(null);
      expect(d.subpathClass).toBe('base');
    });

    it('multi-segment garbage-subpath path load: no seeding, classified unparseable (T6’s seam)', () => {
      // D1: multi-segment subpaths are unparseable — nothing seeds a
      // route; the app boots to its otherwise('/') root.
      const d = pathBridgeDecision(BASE, BASE + 'not/a-route', '');
      expect(d.seedHash).toBe(null);
      expect(d.pathSubpath).toBe(null);
      expect(d.subpathClass).toBe('unparseable');
    });

    it("the '<N>/' trailing-empty-segment boundary is unparseable (D4)", () => {
      const d = pathBridgeDecision(BASE, BASE + '594/', '');
      expect(d.seedHash).toBe(null);
      expect(d.pathSubpath).toBe(null);
      expect(d.subpathClass).toBe('unparseable');
    });

    it('a fragment load wins over a path remainder when both are present (hand-crafted URL)', () => {
      // e.g. /data/genegroup/594#!/group/46 — the fragment is what
      // UI-Router routes from; the base derives by stripping the
      // pathname's route suffix, so the re-flip targets the fragment's
      // record, not a doubled path.
      const d = pathBridgeDecision(BASE, BASE + ID_SUBPATH, ALT_HASH);
      expect(d.basePath).toBe(BASE);
      expect(d.hashSubpath).toBe(ALT_SUBPATH);
      expect(d.seedHash).toBe(null);
    });

    it("a root fragment ('#!/') is not a group route: a path remainder still seeds", () => {
      const d = pathBridgeDecision(BASE, BASE + ID_SUBPATH, '#!/');
      expect(d.hashSubpath).toBe(null);
      expect(d.seedHash).toBe(ID_HASH);
    });

    it('a single-segment garbage remainder under a non-group fragment still seeds (route-shaped, not data-shaped)', () => {
      // '/data/genegroup/abc#!/foo': 'abc' is a single non-empty segment,
      // so D1's route-shaped rule seeds #!/group/abc — the app's own error
      // state covers the bad value. The bridge must not second-guess.
      const d = pathBridgeDecision(BASE, BASE + 'abc', '#!/foo');
      expect(d.seedHash).toBe('#!/group/abc');
      expect(d.subpathClass).toBe('group');
    });

    it('uses the fallback base for a path load under a non-route suffix', () => {
      const d = pathBridgeDecision(BASE, BASE + 'not/a-route', '');
      expect(d.basePath).toBe(BASE);
    });

    it("hash-coupled garbage arrival: the anchored decision classifies the multi-segment remainder unparseable (the F6 'base' degenerate does not arise)", () => {
      // GREEN-ON-ARRIVAL pin, labeled per the F1/F3 no-artificial-RED
      // precedent (the shipped behaviour is asserted as intended, not
      // fixed). Divergence from the F6 spec's degenerate, deliberate and
      // spec-letter-driven: F6's decision self-derived a garbage
      // pathname's base whenever a hash was present (remainder '' ⇒
      // class 'base' — the P2-B seam-split class); the F11 decision
      // anchors the remainder at the MOUNTED base, so the multi-segment
      // garbage pathname classifies 'unparseable' directly — agreeing
      // with Task 6's noindex seam (the boot capture reads the same
      // mounted-base remainder) instead of splitting from it. basePath
      // still takes the pathname verbatim (the F6 hash rule, the CR-P3
      // residual class) — inert here: no group route can render from a
      // non-group fragment, so no re-flip ever targets it.
      const d = pathBridgeDecision(BASE, BASE + 'not/a-route', '#!/foo');
      expect(d.basePath).toBe(BASE + 'not/a-route');
      expect(d.subpathClass).toBe('unparseable');
      expect(d.seedHash).toBe(null);
    });
  });

  // F6 live-race remediation (Task 2, spec f6-live-race-remediation.md as
  // corrected 2026-11-19 — see its dated Corrections section; site-maps
  // repo; ledger row 938; runbook §8) — the R1 parse-seam guard's pure
  // seam, PORTED to the genegroup single-route vocabulary (F11 D3).
  // pathHrefToGroupHybrid(href, baseHref) answers, purely from the bytes
  // passed in, the two questions the armed guard asks at every $$parse
  // call: is this a group-route path-form href (hashless, route-shaped
  // suffix under the subtree base — the degenerate's only hashless entry
  // shape, runbook §8.2 beat 2), or — per Corrections 2026-11-19 #2, the
  // no-route-fragment carve-out — one whose pathname is route-shaped
  // while its fragment carries no group route ('…/594#!/': leg d's
  // write-class shape); and if so, what is the equivalent hybrid
  // (baseHref + '#!/group/<id>' — baseHref = the app base captured once
  // at run-block time, which IS Angular's appBase by construction,
  // angular.js:15354) the parse must be redirected to BEFORE the
  // original parse runs? Everything else answers null:
  // fragment-bearing hrefs whose fragment CARRIES a group route (boot
  // seed, in-app nav — untouched, by pin), pathnames with no trailing
  // single segment (the bare shell base, the '<N>/' trailing-empty
  // boundary — fragment or no fragment), the non-string family (either
  // argument), and a baseHref that is not a hashless non-empty string.
  describe('pathHrefToGroupHybrid (path-form href → parse hybrid; the R1 guard seam)', () => {
    const ORIGIN = 'http://localhost:8079';

    it('should map the group path-form href to the hybrid under the (a)-regime app base (legacy-link boot)', () => {
      // The redirect target the armed guard substitutes at the parse seam,
      // built on the app base captured at run-block time. A legacy
      // '#!'-fragment boot (direction (a)) carries appBase = the shell
      // subtree base (angular.js:15354: appBase = stripHash(initialUrl)),
      // so the parseable hybrid is the subtree base + fragment.
      expect(pathHrefToGroupHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}`, `${ORIGIN}${BASE}`))
        .toBe(`${ORIGIN}${BASE}#!/group/594`);
    });

    it('should map the group path-form href to the hybrid under the (b)-regime app base (path-URL boot — the case-B load)', () => {
      // Implementation-proven class (spec f6-live-race-remediation.md,
      // Corrections 2026-11-19): a clean path-URL load boots with appBase
      // = the loaded RECORD path, so the parseable hybrid is the record
      // path + fragment. The subtree-base hybrid does NOT parse under
      // this regime — $$parse matches neither appBase nor appBaseNoFile
      // (angular.js:14703/15354/15357) and takes the appBase-mutation
      // branch at :14726–14728 (the live repro class of the corrected
      // spec).
      expect(pathHrefToGroupHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}`, `${ORIGIN}${BASE}${ID_SUBPATH}`))
        .toBe(`${ORIGIN}${BASE}594#!/group/594`);
    });

    it('should map a second record identically (the single route mirrors for every record)', () => {
      expect(pathHrefToGroupHybrid(`${ORIGIN}${BASE}${ALT_SUBPATH}`, `${ORIGIN}${BASE}`))
        .toBe(`${ORIGIN}${BASE}#!/group/46`);
    });

    it('should keep a path-only href origin-free in its hybrid (C7 family: only bytes from the href)', () => {
      expect(pathHrefToGroupHybrid(`${BASE}${ID_SUBPATH}`, `${BASE}`))
        .toBe(`${BASE}#!/group/594`);
    });

    it('should keep the id byte-form verbatim (digits, concatenated un-encoded)', () => {
      expect(pathHrefToGroupHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}`, `${ORIGIN}${BASE}`)).toContain('594');
    });

    it('should ride a query on the href into the hybrid’s fragment unchanged', () => {
      // The route vocabulary's byte-form: the query is part of the
      // fragment's subpath, appended after the legacy hash exactly as
      // the F6 port does.
      expect(pathHrefToGroupHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}?x=1`, `${ORIGIN}${BASE}`))
        .toBe(`${ORIGIN}${BASE}#!/group/594?x=1`);
    });

    it('should return null for a baseHref that is not a hashless non-empty string (defensive: the boot-captured app base is passed verbatim)', () => {
      expect(pathHrefToGroupHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}`, undefined)).toBe(null);
      expect(pathHrefToGroupHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}`, '')).toBe(null);
      expect(pathHrefToGroupHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}`, null)).toBe(null);
      expect(pathHrefToGroupHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}`, `${ORIGIN}${BASE}#!/`)).toBe(null);
    });

    it('should return null for fragment-bearing hrefs whose fragment CARRIES a group route (the untouched family)', () => {
      // The boot seed's hybrid and in-app fragment nav — the fragment
      // itself routes the app; the guard leaves the parse to the shipped
      // machinery, armed or not.
      expect(pathHrefToGroupHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}#!/group/594`, `${ORIGIN}${BASE}${ID_SUBPATH}`)).toBe(null);
      expect(pathHrefToGroupHybrid(`${ORIGIN}${BASE}#!/group/594`, `${ORIGIN}${BASE}`)).toBe(null);
      expect(pathHrefToGroupHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}#!/group/46`, `${ORIGIN}${BASE}${ID_SUBPATH}`)).toBe(null);
    });

    it('should redirect no-route fragments on a route-shaped pathname to the hybrid (the Corrections #2 carve-out)', () => {
      // Leg d's write-class shape, genegroup form: location.hash = '#!/'
      // on the settled record page parses '…/594#!/', whose '#!/'
      // remainder maps to the ROOT route (absUrl === newUrl there, so
      // the onUrlChange early-return does not rescue) — the model must
      // be redirected to the record hybrid instead. The plain-hash
      // '#foo' twin is the same class (fragment carries no group route).
      // (Spec f6-live-race-remediation.md, Corrections 2026-11-19 #2.)
      expect(pathHrefToGroupHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}#!/`, `${ORIGIN}${BASE}${ID_SUBPATH}`))
        .toBe(`${ORIGIN}${BASE}594#!/group/594`);
      expect(pathHrefToGroupHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}#foo`, `${ORIGIN}${BASE}${ID_SUBPATH}`))
        .toBe(`${ORIGIN}${BASE}594#!/group/594`);
      // The (a)-regime base mirrors (legacy-link boot: appBase = the
      // subtree base).
      expect(pathHrefToGroupHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}#!/`, `${ORIGIN}${BASE}`))
        .toBe(`${ORIGIN}${BASE}#!/group/594`);
    });

    it('should return null for no-route fragments on NON-route-shaped pathnames (the carve-out does not apply)', () => {
      // The pathnames with NO trailing single segment are not the
      // degenerate's entry shape: the bare shell base (trailing slash)
      // and the '<N>/' trailing-empty boundary; their parses keep the
      // shipped behaviour. (A multi-segment pathname DOES carry a
      // trailing segment, so the carve-out applies to it — pinned in its
      // own row below, the derivation-scope class.)
      expect(pathHrefToGroupHybrid(`${ORIGIN}${BASE}#!/`, `${ORIGIN}${BASE}`)).toBe(null);
      expect(pathHrefToGroupHybrid(`${ORIGIN}${BASE}#foo`, `${ORIGIN}${BASE}`)).toBe(null);
      expect(pathHrefToGroupHybrid(`${ORIGIN}${BASE}594/#!/`, `${ORIGIN}${BASE}`)).toBe(null);
    });

    it('should return null when the pathname carries no route-shaped suffix (not route-shaped)', () => {
      // The bare shell base (class 'base') and the '<N>/' trailing-empty
      // boundary (class 'unparseable') carry no trailing single segment:
      // not group-route path forms, and the guard must leave their parses
      // to the shipped machinery.
      expect(pathHrefToGroupHybrid(`${ORIGIN}${BASE}`)).toBe(null);
      expect(pathHrefToGroupHybrid(`${ORIGIN}${BASE}594/`)).toBe(null);
    });

    it('should treat a multi-segment pathname by its TRAILING segment (the strip-anywhere guard scope, pinned)', () => {
      // [Derivation-scope pin — the F6 port of record's CR-P3-3 class,
      // carried deliberately:] the guard's scope question is "does this
      // href END in a record id" (keep the model route-shaped, preserve
      // the shown record), NOT "is this the canonical path form of a
      // record" — that question is the BOOT decision's, which anchors at
      // the mounted base and answers 'unparseable' for '594/extra' (no
      // seeding, root boot). The trailing-segment reading here only ever
      // fires for the CR-P3-class garbage-prefixed bar, where
      // redirecting to the TRAILING id's hybrid is exactly what keeps
      // the model on a route.
      expect(pathHrefToGroupHybrid(`${ORIGIN}${BASE}${ID_SUBPATH}/extra`, `${ORIGIN}${BASE}`))
        .toBe(`${ORIGIN}${BASE}#!/group/extra`);
      expect(pathHrefToGroupHybrid(`${ORIGIN}${BASE}not/a-route#!/`, `${ORIGIN}${BASE}`))
        .toBe(`${ORIGIN}${BASE}#!/group/a-route`);
    });

    it('should return null for the empty/non-string family', () => {
      expect(pathHrefToGroupHybrid('')).toBe(null);
      expect(pathHrefToGroupHybrid(undefined)).toBe(null);
      expect(pathHrefToGroupHybrid(null)).toBe(null);
    });

    it('should round-trip with the existing exports: hybrid fragment → subpath → path form', () => {
      // The guard's redirect target must be the mirror's own vocabulary:
      // the hybrid's fragment parses back to the same subpath, and the
      // subpath re-builds the original path form byte-exactly — under
      // BOTH boot regimes' bases.
      for (const subpath of [ID_SUBPATH, ALT_SUBPATH]) {
        for (const base of [`${ORIGIN}${BASE}`, `${ORIGIN}${BASE}${subpath}`]) {
          const hybrid = pathHrefToGroupHybrid(`${ORIGIN}${BASE}${subpath}`, base);
          expect(legacyHashToGroupSubpath(hybrid.slice(hybrid.indexOf('#')))).toBe(subpath);
        }
        expect(groupPathUrl(groupBasePath(`${BASE}${subpath}`), subpath)).toBe(`${BASE}${subpath}`);
      }
    });
  });

  // F6 post-redeploy live-defects hotfix (Task 2, W1; spec
  // f6-post-redeploy-live-defects-hotfix.md, site-maps repo; runbook §10;
  // ledger row 950 — the fired Corrections-2026-11-19-#3 disposition rule)
  // — the armed $browser.url write-guard's pure seam, PORTED to the
  // genegroup vocabulary (F11 D3). isStandingMismatchWrite(writeUrl,
  // documentHref, baseHref) answers, purely from the bytes passed in, the
  // ONE question the armed guard asks at every $browser.url setter call
  // (the W1 pin): is this write EXACTLY the equivalent hybrid of the
  // CURRENT document URL — writeUrl === pathHrefToGroupHybrid(documentHref,
  // baseHref), non-null? That equality is the standing model-vs-bar
  // mismatch's flush shape (runbook §9.2/§10.3): the settled page's
  // document URL at the byte-exact path form, the $location model at its
  // hybrid, committed by $locationWatch's beat (vendored angular.js:15489)
  // through $browser.url()'s setter — the one write (:6694–6712). The
  // armed glue (path-bridge.run.js) swallows exactly that call (no cache
  // update, no bar write → no flicker, no history push, no hashchange →
  // no GA beacon). Everything else answers false and passes through
  // untouched: getter calls, unarmed boot-time writes, writes to any
  // other URL (different-record in-app navs, the dead defaultPrevented
  // restore path alike — predicate-scoped, replace-flag-agnostic). This
  // spec is the COMMITTED RED for the W1 machinery in F11 Task 2 (the
  // harness channel leg is green-on-arrival pre-bridge — no bridge, no
  // standing mismatch — disclosed in the case's NOTE).
  describe('isStandingMismatchWrite (write url ↔ current document URL; the W1 guard seam)', () => {
    const ORIGIN = 'http://localhost:8079';

    it('should answer true for the (b)-regime flush: the write is the equivalent hybrid of the path-form document URL (path-URL boot)', () => {
      // Direction (b) — case B's settled shape: the document URL at the
      // byte-exact path form, appBase = the loaded RECORD path, so the
      // standing mismatch's flush writes the record-path hybrid (the
      // sameBase hash branch writes location.hash = getHash(url),
      // angular.js:6708 — the transient's one write).
      const documentHref = `${ORIGIN}${BASE}${ID_SUBPATH}`;
      const appBase = `${ORIGIN}${BASE}${ID_SUBPATH}`;
      const flushUrl = `${ORIGIN}${BASE}594#!/group/594`;
      expect(isStandingMismatchWrite(flushUrl, documentHref, appBase)).toBe(true);
    });

    it('should answer true for the (a)-regime flush (legacy-fragment boot: appBase = the shell subtree base)', () => {
      const documentHref = `${ORIGIN}${BASE}${ID_SUBPATH}`;
      const appBase = `${ORIGIN}${BASE}`;
      const flushUrl = `${ORIGIN}${BASE}#!/group/594`;
      expect(isStandingMismatchWrite(flushUrl, documentHref, appBase)).toBe(true);
    });

    it('should answer true for a second record under both boot regimes (the single route mirrors for every record)', () => {
      for (const appBase of [`${ORIGIN}${BASE}`, `${ORIGIN}${BASE}${ALT_SUBPATH}`]) {
        const documentHref = `${ORIGIN}${BASE}${ALT_SUBPATH}`;
        const flushUrl = pathHrefToGroupHybrid(documentHref, appBase);
        expect(flushUrl).not.toBe(null);
        expect(isStandingMismatchWrite(flushUrl, documentHref, appBase)).toBe(true);
      }
    });

    it('should treat the no-route-fragment document shapes as in-scope (the Corrections-2026-11-19-#2 carve-out family)', () => {
      // Leg d's write-class shape and its plain-hash twin: the document
      // URL '…594#!/' has an equivalent hybrid (the R1 carve-out
      // redirects its parse there), so a standing-mismatch write of that
      // hybrid is the flush — swallowed, armed.
      const appBase = `${ORIGIN}${BASE}${ID_SUBPATH}`;
      const flushUrl = `${appBase}#!/group/594`;
      expect(isStandingMismatchWrite(flushUrl, `${appBase}#!/`, appBase)).toBe(true);
      expect(isStandingMismatchWrite(flushUrl, `${appBase}#foo`, appBase)).toBe(true);
    });

    it('should answer false for any other write url (byte-exact equality only)', () => {
      // Different-record in-app navs, the subtree-base hybrid under a
      // record-path appBase, the path form itself, the bare-base
      // degenerate, a near-miss query — none is the standing mismatch's
      // flush; all pass through untouched (predicate-scoped).
      const documentHref = `${ORIGIN}${BASE}${ID_SUBPATH}`;
      const appBase = `${ORIGIN}${BASE}${ID_SUBPATH}`;
      expect(isStandingMismatchWrite(`${ORIGIN}${BASE}#!/group/594`, documentHref, appBase)).toBe(false);
      expect(isStandingMismatchWrite(`${appBase}#!/group/46`, documentHref, appBase)).toBe(false);
      expect(isStandingMismatchWrite(documentHref, documentHref, appBase)).toBe(false);
      expect(isStandingMismatchWrite(`${appBase}#!/`, documentHref, appBase)).toBe(false);
      expect(isStandingMismatchWrite(`${appBase}#!/group/594?x=1`, documentHref, appBase)).toBe(false);
    });

    it('should answer false when the document URL has no equivalent hybrid (pathHrefToGroupHybrid null)', () => {
      // A document URL whose fragment CARRIES a group route (in-app
      // nav — the pre-bridge settled form), the bare shell base, the
      // '<N>/' trailing-empty boundary, the non-string family, an
      // invalid baseHref — no hybrid exists, so no write can equal it;
      // the guard passes everything through. This is the green-on-arrival basis of the
      // harness channel leg (case C): no bridge ⇒ the settled document
      // URL carries the group fragment ⇒ no hybrid ⇒ 0 flush-shaped
      // writes, trivially.
      const appBase = `${ORIGIN}${BASE}${ID_SUBPATH}`;
      const flushUrl = `${appBase}#!/group/594`;
      const documentHref = `${ORIGIN}${BASE}${ID_SUBPATH}`;
      expect(isStandingMismatchWrite(flushUrl, `${appBase}#!/group/594`, appBase)).toBe(false);
      expect(isStandingMismatchWrite(flushUrl, `${ORIGIN}${BASE}`, appBase)).toBe(false);
      expect(isStandingMismatchWrite(flushUrl, `${ORIGIN}${BASE}594/`, appBase)).toBe(false);
      expect(isStandingMismatchWrite(flushUrl, undefined, appBase)).toBe(false);
      expect(isStandingMismatchWrite(flushUrl, null, appBase)).toBe(false);
      expect(isStandingMismatchWrite(flushUrl, '', appBase)).toBe(false);
      expect(isStandingMismatchWrite(flushUrl, documentHref, undefined)).toBe(false);
      expect(isStandingMismatchWrite(flushUrl, documentHref, `${appBase}#!/`)).toBe(false);
    });

    it('should answer false for getter-shaped and empty writes (read paths and unarmed boot shapes)', () => {
      // The guard must never swallow a getter call ($browser.url() with
      // no url, angular.js:15485's oldUrl read) nor an absent/empty
      // write — the predicate's strict equality handles them; pinned
      // here so the pass-through is a tested property, not an accident.
      const documentHref = `${ORIGIN}${BASE}${ID_SUBPATH}`;
      const appBase = `${ORIGIN}${BASE}${ID_SUBPATH}`;
      expect(isStandingMismatchWrite(undefined, documentHref, appBase)).toBe(false);
      expect(isStandingMismatchWrite(null, documentHref, appBase)).toBe(false);
      expect(isStandingMismatchWrite('', documentHref, appBase)).toBe(false);
    });

    it('should round-trip with the existing exports over both boot-regime shapes', () => {
      // The predicate is exactly writeUrl === pathHrefToGroupHybrid(...):
      // for every scope-shaped document URL, the mirror's own hybrid
      // answers true, and the path form the re-flip restores the bar to
      // answers false — the swallow's vocabulary is never a new URL
      // form, under either boot regime's app base.
      for (const subpath of [ID_SUBPATH, ALT_SUBPATH]) {
        for (const base of [`${ORIGIN}${BASE}`, `${ORIGIN}${BASE}${subpath}`]) {
          const documentHref = `${ORIGIN}${BASE}${subpath}`;
          const hybrid = pathHrefToGroupHybrid(documentHref, base);
          expect(isStandingMismatchWrite(hybrid, documentHref, base)).toBe(true);
          const pathForm = groupPathUrl(groupBasePath(`${BASE}${subpath}`), subpath);
          expect(isStandingMismatchWrite(pathForm, documentHref, base)).toBe(false);
        }
      }
    });
  });
});
