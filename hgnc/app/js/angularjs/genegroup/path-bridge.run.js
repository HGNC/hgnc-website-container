// Run block wiring the genegroup app to the path-bridge policy (F11
// legacy '#!' converter + path→route seeding, spec
// f11-genegroup-path-urls.md D3/D8 — the F6-class machinery applied to
// the group route, PORTED FROM symbol-report's hardened
// path-bridge.run.js with every mechanism and vendored cite carried,
// adapted to the single-route vocabulary: the legacy fragment carries
// 'group/<N>' while the path form drops the route segment (D1)). The URL
// mapping decisions live in the pure policy (path-bridge.policy.js);
// this block only reads window.location, executes the decisions and
// owns the two UI-Router-era mechanisms — NO html5Mode is enabled
// anywhere (D3 pin / ADR 0003):
//
//  boot (run block, once)  — direction (b): a clean path URL (Task 1's
//    Apache fallback serves the shell at e.g. /data/genegroup/594)
//    carries no group fragment, so nothing would route the app to the
//    report; the block seeds the legacy fragment from the path and
//    UI-Router routes from it exactly as it always has. The seeded
//    fragment is re-flipped away below, leaving the address bar
//    byte-identical to the loaded URL.
//
//  $transitions.onSuccess + $locationChangeSuccess — the re-flip
//    (direction (a), and the settling half of (b)): whenever the fragment
//    carries a group route, rewrite the document URL to the path form via
//    history.replaceState — one history entry, instant-on-load per
//    A11/D8(ii). Registered AFTER the canonical run block in index.js:
//    same-criteria onSuccess hooks run in registration order, so the
//    shipped canonical href is computed from the pre-rewrite URL (the
//    symbol-report index.js ordering-comment precedent, carried).
//
//    ORDERING (the load-clobber fix): the rewrite is DEFERRED, COALESCED
//    and debounced through setTimeout. AngularJS's hashbang $location
//    re-observes window.location inside guard digests (initializing /
//    after any $$parse or app-side setter) via $browser.url()'s lazy
//    re-read, and a URL rewrite that lands while such a digest still
//    follows gets assimilated through LocationHashbangUrl.$$parse — which
//    maps any non-'#'-shaped remainder (the path form) to an empty url,
//    recomposes absUrl() as the bare shell base, pushes that, and leaves
//    UI-Router's sync with no route → root/error redirect. The bar and the
//    report are both destroyed by that churn. So the flip must land only
//    after the LAST load-time observation settles: every report-route
//    sighting (transition success, $locationChangeSuccess) schedules a
//    raw setTimeout flip — no $apply, see below — cancels the previous
//    pending one, and runs a short debounce (URL_SETTLE_DEBOUNCE_MS) —
//    the coalesced survivor runs after the final settling digest, as a
//    silent replaceState no later guard digest ever re-reads (the app is
//    quiet: no events fire from replaceState, and $locationWatch only
//    re-reads on initializing/app-set digests). The mechanism itself is
//    unchanged: client-side replaceState, still instant-on-load — the
//    debounce is an ordering detail (sub-second, load-settle scoped, not
//    interaction-gated), squarely inside D8(ii)/A11's "executes on load"
//    wording.
//
//  hashchange listener (capture) — in-app fragment navigation after
//    landing transiently shows the fragment form (D3: cosmetic, the
//    converter re-flips it). While such a transition is in flight, restore
//    the shell base path synchronously so anything reading
//    window.location.pathname mid-transition (the shipped fragment-form
//    canonical policy, until Task 4's pre-sanctioned supersession flips
//    it to the path form) still sees the shell base; the deferred re-flip
//    above lands the path form once the transition settles. The restore
//    keeps the current fragment, so UI-Router's in-flight routing (which
//    keys on the fragment) is unaffected. Two ordering properties matter:
//    (i) it registers with capture:true so it runs BEFORE AngularJS's own
//    bubble-phase hashchange assimilation — the sanitized fragment-form
//    URL is what $location parses, not the transient hybrid; (ii) it is
//    gated on a completed first flip — the direction-(b) boot seed below
//    deliberately leaves the loaded path URL in place (path + seeded
//    fragment is exactly the shape AngularJS's $location parses when its
//    app base IS the loaded path form), and sanitizing it away before the
//    first assimilation would fight the app's own URL recomposition.
//
// Known residual (disclosed, out of Task-2 scope — the F6-era residual
// record, superseded for the popstate half by R2 below): the browser
// back/forward buttons between converted entries fire popstate without a
// hashchange; D3 pins load + hashchange handling only.
//
// > **Post-settle re-entry hardening — R1 parse-seam guard + R2 traversal
// > re-seed (the F6 live-race remediation record of 2026-11-19, PORTED
// > verbatim-in-mechanism to the genegroup vocabulary per F11 D3; spec
// > f6-live-race-remediation.md, site-maps repo; ledger row 938 — the F6
// > live-deploy incident; every paragraph above is
// > verbatim-untouched-in-intent, including the residual disclosure this
// > addendum supersedes for the popstate half).** The shipped re-flip is
// > a raw window.history replaceState: it bypasses AngularJS's $browser
// > URL cache, so lastBrowserUrl (vendored angular.js:6628–6630) keeps
// > holding the pre-flip fragment form while location.href holds the
// > path form — a standing cache/URL delta that ANY later
// > hashchange/popstate observes (fireStateOrUrlChange, :6760–6777,
// > driven by the window listeners at :6800–6812) and pushes into
// > $location.$$parse. In non-html5 mode a hashless path-form remainder
// > parses to withoutHashUrl = '' (:14720–14726) — the model loses its
// > route, $$compose recomposes absUrl() as the bare appBase
// > (:14854–14859, :14770–14775), and the digest's write plus the
// > router's otherwise('/') land the app at the '#!/' bare-base
// > degenerate — the F6 live incident (deterministic ≤18ms post-trigger).
// > The onUrlChange callback runs $$parse BEFORE broadcasting
// > $locationChangeStart and its `absUrl() !== newUrl` early-return
// > (:15458–15466) bypasses the defaultPrevented restore, so a
// > $locationChangeStart veto is structurally too late; flipping
// > through $browser.url() would take the sameBase location.replace
// > branch (:6680–6705) — a full-document reload. The one seam that
// > closes it is the parse itself:
// >
// >   R1 — armed parse-seam guard: wrap the $location instance's $$parse
// >   ONCE (run-block time; marker property makes double-wrap
// >   structurally impossible), arming with firstFlipLanded (set
// >   synchronously with the flip's replaceState — no arming gap).
// >   Armed, any $$parse(url) whose url is a group-route path-form href
// >   — hashless, route-shaped under the subtree base, determined purely
// >   via pathHrefToGroupHybrid() — is redirected to the equivalent
// >   hybrid BEFORE the original parse runs, so the model lands
// >   route-shaped and the '' poison cannot form. Guards ONLY
// >   group-route path-form URLs; every fragment-bearing parse (boot
// >   seed, in-app nav, hashchange restore) passes through untouched.
// >   DISCLOSED: this relies on one $$-private method of the EOL-frozen,
// >   vendored AngularJS 1.8.3 (ADR 0003 pin — no upgrade path exists);
// >   the guard is version-locked to the vendored source and cites it.
// >
// >   R2 — traversal re-seed (closes TE-P3-4's popstate gap, the residual
// >   disclosed above): a popstate listener beside the existing
// >   hashchange listener; post-firstFlipLanded, when the document URL is
// >   a group-route path-form whose route differs from the app's rendered
// >   route, re-seed the fragment exactly as boot direction (b) does —
// >   the seeded hashchange assimilates a fragment URL (clean parse),
// >   UI-Router routes, and the existing re-flip lands the bar back at
// >   the byte-exact path form. No new machinery class: the shipped
// >   boot-seed + re-flip pair, reused. Ordering: Angular's own handlers
// >   (registered at $location instantiation) run first — R1 makes their
// >   beat harmless — then R2 routes.
//
// > **W1 — the armed $browser.url write guard (the F6 post-redeploy
// > live-defects hotfix record of 2026-11-23, Track 1 / Pin W1, PORTED
// > per F11 D3; spec f6-post-redeploy-live-defects-hotfix.md, site-maps
// > repo; runbook §9.4/§10.3; ledger row 950 — the fired
// > Corrections-2026-11-19-#3 disposition rule).** The transient the F6
// > live re-probe held: every re-flip leaves a standing cache/URL delta
// > (the raw replaceState bypasses $browser's cache — lastBrowserUrl,
// > vendored angular.js:6628–6630), and any later hashchange/popstate
// > beat that re-observes it (fireStateOrUrlChange → the onUrlChange
// > digest's $locationWatch) commits the model's hybrid through the ONE
// > write every Angular browser-channel URL change passes through —
// > $browser.url()'s setter (:6696–6713), whose sameBase hash branch
// > writes location.hash = getHash(url) (:6708): the bar flicker +
// > history push + real hashchange → the GA beacon. This guard sits on
// > that one choke point and swallows exactly that write. The standing
// > delta itself is NOT eliminated (truthfully: cache = bar = path form,
// > model = hybrid — the incoherence class R1 keeps
// > coherent-in-the-model, now unobservable). See the W1 comment at the
// > guard itself for the full write-family enumeration.
//
// C7 note: no host is ever hard-coded — replaceState targets are paths
// resolved against the current origin by construction, and the
// GENEGROUP_BASE_PATH import below is the app's mounted path (a path, not
// a host; identical on the dev stack and live) — D8's named-export shape
// from day one (no module-local base-path literal here; no new CR-3-class
// carry-in is created).
import pathBridgeDecision, {
  GENEGROUP_BASE_PATH,
  legacyHashToGroupSubpath,
  groupPathUrl,
  groupBasePath,
  groupSubpathToLegacyHash,
  pathHrefToGroupHybrid,
  isStandingMismatchWrite,
} from './path-bridge.policy';

// Debounce between the last group-route sighting (transition-success
// digest / $locationChangeSuccess commit) and the address-bar rewrite —
// sized well above the observed ~100ms load-churn tail (success digest →
// post-resolve updateUrl commit) and far below anything a user or crawler
// would register as a delay (the F6 port's sizing, carried).
const URL_SETTLE_DEBOUNCE_MS = 250;

function ggPathBridgeRun($transitions, $rootScope, $location, $browser) {
  'ngInject';

  // Capture the load decision ONCE, before any conversion rewrites the
  // URL: at boot the fragment form still carries the shell path verbatim
  // and the path form still carries its bare-id subpath. (Argument order
  // is the policy's: fallbackBasePath, pathname, hash — the fallback base
  // is the genegroup subtree root, i.e. Task 1's fallback scope, imported
  // per D8 rather than re-declared.)
  const decision = pathBridgeDecision(
    GENEGROUP_BASE_PATH,
    window.location.pathname,
    window.location.hash
  );
  const basePath = decision.basePath;

  // The app base AngularJS's $location booted with — stripHash of the
  // load-time href (vendored angular.js:15354; appBaseNoFile = stripFile
  // thereof, :15357). Captured ONCE here, BEFORE the boot seed below
  // rewrites the hash: at this instant window.location.href IS the
  // initialUrl $location was constructed from, so this string equals the
  // parse-seam's appBase closure by construction. The boot regime decides
  // its shape (spec f6-live-race-remediation.md, Corrections 2026-11-19):
  // a legacy '#!'-fragment load (direction (a)) → the shell subtree base;
  // a clean path-URL load (direction (b)) → the loaded RECORD path. The
  // R1 guard below builds its redirect hybrid on exactly this base — the
  // one byte-shape $$parse digests under THIS boot (angular.js:14703).
  const appBaseHref = window.location.href.split('#')[0];

  // Direction (b): seed the SPA route from the path so the report renders
  // at the clean URL. Setting the hash is the UI-Router-native way to
  // route (its own hashchange listener takes it from here — no html5Mode,
  // no $state.go hand-wiring).
  if (decision.seedHash !== null) {
    window.location.hash = decision.seedHash;
  }

  // The re-flip: group route in the fragment → document URL at the path
  // form. Covers the legacy load (first transition), the seeded path load
  // (clears the seeded fragment) and in-app fragment navigation after the
  // hashchange restore below. Idempotent by construction — when the URL
  // is already at the path form the fragment no longer parses and neither
  // trigger schedules anything. Each sighting reschedules (cancelling any
  // pending flip) with the settle debounce, so the coalesced survivor
  // lands only after the last settling digest, per the ORDERING note
  // above — after AngularJS's own url write, never racing it.
  let pendingFlip = null;
  let firstFlipLanded = false;
  const flipTo = (subpath) => {
    if (pendingFlip !== null) {
      window.clearTimeout(pendingFlip);
    }
    // Raw setTimeout — deliberately NOT $timeout: a $timeout wraps the
    // rewrite in its own $apply digest, and that digest's $locationWatch
    // pass can still carry the load churn's guard flag and re-observe the
    // just-rewritten location (the F6 probe-verified clobber class).
    pendingFlip = window.setTimeout(
      () => {
        pendingFlip = null;
        firstFlipLanded = true;
        window.history.replaceState(null, '', groupPathUrl(basePath, subpath));
      },
      URL_SETTLE_DEBOUNCE_MS
    );
  };
  const flipOnFragment = () => {
    const subpath = legacyHashToGroupSubpath(window.location.hash);
    if (subpath !== null) {
      flipTo(subpath);
    }
  };

  $transitions.onSuccess({}, flipOnFragment);
  $rootScope.$on('$locationChangeSuccess', flipOnFragment);

  // R1 — the armed parse-seam guard (2026-11-19; spec
  // f6-live-race-remediation.md as corrected 2026-11-19 — see its dated
  // Corrections section; ledger 938; the header addendum above is the
  // full mechanism record). Installed ONCE here, at run-block time; the
  // marker property makes a second wrap structurally impossible (a
  // re-executed run block finds its own guard and leaves it in place).
  // Arming is firstFlipLanded — read live at every call, and set
  // synchronously with the flip's replaceState inside flipTo — so there
  // is no window in which the settled path form is unguarded. Armed, a
  // $$parse(url) whose url is a group-route path-form href (hashless,
  // route-shaped under the subtree base — determined purely, via
  // pathHrefToGroupHybrid) is redirected to the equivalent hybrid BEFORE
  // the original parse runs. The hybrid is built on appBaseHref above —
  // the app base THIS boot constructed (angular.js:15354/:15357) —
  // because $$parse only digests URLs prefixed by appBase/appBaseNoFile
  // (:14703): under a legacy '#!'-fragment boot that is the subtree base
  // + fragment; under a path-URL boot it is the record path + fragment.
  // A statically-derived subtree-base hybrid does NOT parse under a
  // path-URL boot (it falls into the :14726–14728 appBase-mutation branch
  // — implementation-proven 2026-11-19, spec Corrections 2026-11-19; live
  // repro bar '…#!/group/594#!/'). The redirected parse lands the model
  // route-shaped (the '#!'-prefixed remainder parses; the branch at
  // :14720–14726 — the '' poison — is exactly what is being dodged), and
  // the onUrlChange early-return (`absUrl() !== newUrl`, :15466)
  // quiesces the event with no router sync and no browser write from
  // this beat, while lastBrowserUrl has already synced to the path form
  // (fireStateOrUrlChange, :6760–6777) so the event class goes quiet
  // after the first observation. Fragment-bearing parses redirect ONLY
  // under the no-route-fragment carve-out (spec Corrections 2026-11-19
  // #2, user-approved): when the parsed url's pathname is route-shaped
  // under the subtree base while its fragment carries NO group route
  // (e.g. '…/594#!/' — the write-class shape), the same appBase-hybrid
  // redirect keeps the model on the record route (the original parse of
  // '#!/' would yield the ROOT route and $locationChangeSuccess would
  // render root — no early-return rescue: absUrl === newUrl there).
  // Every OTHER fragment-bearing parse — the boot seed, in-app fragment
  // navigation, the hashchange restore's outputs (all group-route
  // fragments) — passes through untouched (pathHrefToGroupHybrid answers
  // null for them). The carve-out pairs with the restore-branch exception
  // below: this half protects the MODEL, that half lands the BAR.
  // $$-private reliance disclosed: $$parse is an instance property of the
  // vendored, version-locked AngularJS 1.8.3 (EOL-frozen, ADR 0003 — no
  // upgrade path exists); this wrap cites and is locked to that source.
  const originalParse = $location.$$parse;
  if (typeof originalParse === 'function' && !originalParse.$$ggParseGuard) {
    const guardedParse = function (url) {
      if (firstFlipLanded) {
        const hybrid = pathHrefToGroupHybrid(url, appBaseHref);
        if (hybrid !== null) {
          return originalParse.call(this, hybrid);
        }
      }
      return originalParse.apply(this, arguments);
    };
    guardedParse.$$ggParseGuard = true;
    $location.$$parse = guardedParse;
  }

  // W1 — the armed $browser.url write guard (2026-11-23; spec
  // f6-post-redeploy-live-defects-hotfix.md, Track 1 / Pin W1 as
  // corrected by Corrections 2026-11-23 #3 — see its dated Corrections
  // section; the fired Corrections-2026-11-19-#3 disposition rule of
  // f6-live-race-remediation.md, runbook §9.4; ledger row 950; runbook
  // §8.2/§10.3). The transient: every re-flip leaves a standing
  // cache/URL delta (the raw replaceState bypasses $browser's cache —
  // lastBrowserUrl, vendored angular.js:6628–6630), and any later
  // hashchange/popstate beat that re-observes it (fireStateOrUrlChange →
  // the onUrlChange digest's $locationWatch) commits the model's hybrid
  // through the ONE write every Angular browser-channel URL change
  // passes through — $browser.url()'s setter (:6696–6713), whose
  // sameBase hash branch writes location.hash = getHash(url) (:6708):
  // the bar flicker + history push + real hashchange → the GA beacon.
  // This guard sits on that one choke point and swallows exactly that
  // write. Installed ONCE here, at run-block time (marker property —
  // R1's wrap-once pattern; a re-executed run block finds its own guard
  // and leaves it in place), armed by firstFlipLanded — read live at
  // every call, set synchronously with the flip's replaceState inside
  // flipTo, so there is no window in which the settled path form is
  // unguarded. Armed and called as a SETTER whose url is exactly the
  // equivalent hybrid of the CURRENT document URL —
  // isStandingMismatchWrite, the pure policy mirror of this decision
  // (document href captured at CALL time, not install time — the
  // mismatch is defined against the bar as it stands when the write is
  // attempted; appBaseHref = the pre-boot-seed capture above, the base
  // this boot's parse seam digests under, angular.js:14703) — the guard
  // returns this and nothing else happens: no cache update, no bar
  // write, no hashchange → no beacon (0/0/0 by construction at the choke
  // point). The swallow mirrors the original's own early-return shape
  // (angular.js:6686–6688, the converged-cache branch — same `return
  // self`, same no-op), and the beat's $locationChangeStart/
  // $locationChangeSuccess broadcasts still fire around it
  // (setBrowserUrlWithFallback's caller emits them, :15495–15503) —
  // deliberately NOT suppressed; the F6 Task-1 probe confirmed them
  // instrumentally inert at the choke point (runbook §10.3). Everything
  // else passes through untouched via originalUrl.apply(this,
  // arguments): getter calls (no-argument; NB the vendored setter itself
  // decides getter-vs-setter by url truthiness — angular.js:6670 — so
  // url(undefined)/url('') take the original's getter branch while
  // arguments.length classes them setter-shaped here; behaviorally moot:
  // they can never equal a non-empty hybrid, and the predicate passes
  // them through); unarmed boot-time writes — including the initial
  // $browser.url($location.absUrl(), true) boot commit at :15440, which
  // fires during injector instantiation before run blocks and is unarmed
  // anyway — and writes to any other URL (different-record in-app navs,
  // the dead defaultPrevented restore path alike — predicate-scoped,
  // replace-flag-agnostic). The bridge's own raw writes (seed, restore,
  // re-seed, re-flip) never pass through $browser.url at all and are
  // untouched by construction; R1/R2 byte-preserved; D8 semantics
  // unchanged. Version-locked to the vendored AngularJS 1.8.3
  // (EOL-frozen, ADR 0003), citing the lines it defends against:
  // :6628–6630 (the cache the raw re-flip bypasses), :6696–6713 (the one
  // write / the setter; :6708 the sameBase hash branch), :14735/:14858
  // (the arming beats — $$parse→$$compose sets $$urlUpdatedByLocation),
  // :15489 (urlOrStateChanged — the digest commit that attempts the
  // write), :15440 (the initial boot write).
  const originalUrl = $browser.url;
  if (typeof originalUrl === 'function' && !originalUrl.$$ggUrlWriteGuard) {
    const guardedUrl = function (url) {
      if (
        firstFlipLanded &&
        arguments.length > 0 &&
        isStandingMismatchWrite(String(url), window.location.href, appBaseHref)
      ) {
        return this;
      }
      return originalUrl.apply(this, arguments);
    };
    guardedUrl.$$ggUrlWriteGuard = true;
    $browser.url = guardedUrl;
  }

  window.addEventListener(
    'hashchange',
    () => {
      // A fragment change that carries no group route (the app routing
      // to its root/error states) invalidates any pending rewrite for a
      // subpath that no longer applies — the bridge never writes a group
      // path the app is not showing.
      const hashSubpath = legacyHashToGroupSubpath(window.location.hash);
      if (hashSubpath === null) {
        if (pendingFlip !== null) {
          window.clearTimeout(pendingFlip);
          pendingFlip = null;
        }
      }
      if (firstFlipLanded && window.location.pathname !== basePath) {
        // No-route-fragment carve-out (spec Corrections 2026-11-19 #2,
        // user-approved; see the R2 comment below for the pairing): a
        // post-settle hashchange whose fragment carries NO group route
        // while the pathname IS route-shaped (e.g. location.hash = '#!/'
        // on the settled record page — the write-class trigger of ledger
        // 938) must NOT rewrite basePath + fragment — that rewrite IS
        // the degenerate bar form. Re-seed the fragment from the pathname
        // instead — the shipped boot-seed semantics: the seeded
        // hashchange assimilates a group-route fragment (a clean parse —
        // R1 passes group-route fragments through by pin), UI-Router
        // routes the record it is already showing, and the existing
        // re-flip lands the bar back at the byte-exact path form. Every
        // other restore behaviour below is unchanged.
        const routeBasePath = groupBasePath(window.location.pathname);
        if (routeBasePath !== null && hashSubpath === null) {
          window.location.hash = groupSubpathToLegacyHash(
            window.location.pathname.slice(routeBasePath.length)
          );
          return;
        }
        window.history.replaceState(null, '', basePath + window.location.hash);
      }
    },
    true
  );

  // R2 — the traversal re-seed (2026-11-19; closes TE-P3-4's popstate gap
  // — the back/forward residual disclosed in the header, which the
  // addendum there supersedes for this half; the hashchange listener's
  // restore-branch exception above is this mechanism's write-class twin
  // under spec Corrections 2026-11-19 #2). Registered beside the
  // hashchange listener above; at-target registration order runs
  // Angular's own popstate handler (bound at $location instantiation,
  // vendored angular.js:6809) FIRST — its beat observes the standing
  // cache/URL delta and parses the path form, which the R1 guard above
  // redirects harmlessly — and then this listener routes.
  // Post-firstFlipLanded, when the document URL is a group-route
  // path-form (hashless, route-shaped — the same pure determination R1
  // uses) whose route DIFFERS from the app's rendered route, re-seed the
  // fragment exactly as boot direction (b) does: the seeded hashchange
  // assimilates a fragment URL (a clean, fragment-bearing parse —
  // untouched by R1 by design), UI-Router routes from it, and the
  // existing re-flip (flipOnFragment above) lands the bar back at the
  // byte-exact path form of the traversed-to entry. No new machinery
  // class — the shipped boot-seed + re-flip pair, reused. The same-route
  // early return keeps ordinary same-record popstates inert (no redundant
  // seed → re-flip churn); the boot itself is covered by the
  // firstFlipLanded gate. The empirical caveat of the F6 Task-3 record
  // carries: at every stop the walk constructs, Angular's own earlier
  // popstate beat has already synced $location.url() to the traversed
  // route via R1's parse redirect AND synchronously rewritten the bar to
  // the hybrid form before this listener observes it — so the guard here
  // correctly evaluates a fragment-bearing-with-group-route URL and
  // passes it through (the pinned untouched family); the walk's carrier
  // is R1 + Angular's own sync + the shipped hashchange restore +
  // re-flip; R2 is the live belt for the no-cache-delta + stale-model
  // popstate class (bfcache-restore shaped), not the walk's carrier.
  window.addEventListener('popstate', () => {
    if (!firstFlipLanded) {
      return;
    }
    if (pathHrefToGroupHybrid(window.location.href, appBaseHref) === null) {
      return;
    }
    const traversedBasePath = groupBasePath(window.location.pathname);
    // Defensive belt (the F6 gate-round-4 carry-in #4 class):
    // groupBasePath answers null for a pathname with no trailing single
    // segment, and .length on null is a TypeError. Unreachable today by
    // construction (the pathHrefToGroupHybrid guard above already
    // returned for every href whose pathname is not route-shaped, and
    // the two reads are synchronous with each other), but the belt is
    // one line and removes the latent crash class for any future edit
    // that widens the guard above.
    if (traversedBasePath === null) return;
    const pathSubpath = window.location.pathname.slice(traversedBasePath.length);
    const impliedRouteHash = groupSubpathToLegacyHash(pathSubpath);
    if (impliedRouteHash === null) return;
    // Same-route early return: the app's rendered route ($location.url()
    // — '/group/<id>' at the report state; the part after the app's '#!'
    // hash prefix) against the traversed-to entry's implied route —
    // derived from the policy's own legacy-hash builder ('#!/group/<id>'),
    // so the route-segment vocabulary is never duplicated here as a
    // second literal.
    if ('#!' + $location.url() === impliedRouteHash) {
      return;
    }
    window.location.hash = impliedRouteHash;
  });
}

export default ggPathBridgeRun;
