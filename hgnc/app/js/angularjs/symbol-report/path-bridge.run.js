// Run block wiring the symbol-report app to the path-bridge policy
// (F6 legacy '#!' converter + path→route seeding, spec
// f6-gene-report-url-migration.md D3/D8). The URL mapping decisions live
// in the pure policy (path-bridge.policy.js); this block only reads
// window.location, executes the decisions and owns the two UI-Router-era
// mechanisms — NO html5Mode is enabled anywhere (D3 pin / ADR 0003):
//
//  boot (run block, once)  — direction (b): a clean path URL (Task 1's
//    Apache fallback serves the shell at e.g.
//    /data/gene-symbol-report/hgnc_id/HGNC:5) carries no report fragment,
//    so nothing would route the app to the report; the block seeds the
//    legacy fragment from the path and UI-Router routes from it exactly
//    as it always has. The seeded fragment is re-flipped away below,
//    leaving the address bar byte-identical to the loaded URL.
//
//  $transitions.onSuccess + $locationChangeSuccess — the re-flip
//    (direction (a), and the settling half of (b)): whenever the fragment
//    carries a report route, rewrite the document URL to the path form via
//    history.replaceState — one history entry, instant-on-load per
//    A11/D8(ii). Registered AFTER the canonical run block in index.js:
//    same-criteria onSuccess hooks run in registration order, so the
//    shipped canonical href is computed from the pre-rewrite URL.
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
//    report are both destroyed by that churn (probe-verified: a flip-free
//    load performs ZERO AngularJS history writes and renders the report;
//    the report-route transition's success digest and a later post-resolve
//    updateUrl commit land ~100ms apart). So the flip must land only after
//    the LAST load-time observation settles: every report-route sighting
//    (transition success, $locationChangeSuccess) schedules a raw
//    setTimeout flip — no $apply, see below — cancels the previous pending
//    one, and runs a short debounce (URL_SETTLE_DEBOUNCE_MS) — the
//    coalesced survivor runs after the final settling digest, as a silent
//    replaceState no later guard digest ever re-reads (the app is quiet:
//    no events fire from
//    replaceState, and $locationWatch only re-reads on initializing/
//    app-set digests). The mechanism itself is unchanged: client-side
//    replaceState, still instant-on-load — the debounce is an ordering
//    detail (sub-second, load-settle scoped, not interaction-gated),
//    squarely inside D8(ii)/A11's "executes on load" wording.
//
//  hashchange listener (capture) — in-app fragment navigation after
//    landing transiently shows the fragment form (D3: cosmetic, the
//    converter re-flips it). While such a transition is in flight, restore
//    the shell base path synchronously so anything reading
//    window.location.pathname mid-transition (the shipped fragment-form
//    canonical policy, until Task 3's pre-sanctioned supersession flips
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
// Known residual (disclosed, out of Task-2 scope): the browser back/forward
// buttons between converted entries fire popstate without a hashchange;
// D3 pins load + hashchange handling only. The path-urls.mjs harness does
// not exercise history traversal.
//
// C7 note: no host is ever hard-coded — replaceState targets are paths
// resolved against the current origin by construction, and the REPORT_BASE_PATH
// constant below is the app's mounted path (a path, not a host; identical
// on the dev stack and live).
import pathBridgeDecision, {
  legacyHashToReportSubpath,
  reportPathUrl,
} from './path-bridge.policy';

const REPORT_BASE_PATH = '/data/gene-symbol-report/';
// Debounce between the last report-route sighting (transition-success
// digest / $locationChangeSuccess commit) and the address-bar rewrite —
// sized well above the observed ~100ms load-churn tail (success digest →
// post-resolve updateUrl commit) and far below anything a user or crawler
// would register as a delay.
const URL_SETTLE_DEBOUNCE_MS = 250;

function srPathBridgeRun($transitions, $rootScope) {
  'ngInject';

  // Capture the load decision ONCE, before any conversion rewrites the
  // URL: at boot the fragment form still carries the shell path verbatim
  // and the path form still carries its route subpath. (Argument order is
  // the spec's: fallbackBasePath, pathname, hash — the fallback base is
  // the report subtree root, i.e. Task 1's fallback scope.)
  const decision = pathBridgeDecision(
    REPORT_BASE_PATH,
    window.location.pathname,
    window.location.hash
  );
  const basePath = decision.basePath;

  // Direction (b): seed the SPA route from the path so the report renders
  // at the clean URL. Setting the hash is the UI-Router-native way to
  // route (its own hashchange listener takes it from here — no html5Mode,
  // no $state.go hand-wiring).
  if (decision.seedHash !== null) {
    window.location.hash = decision.seedHash;
  }

  // The re-flip: report route in the fragment → document URL at the path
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
    // just-rewritten location (probe-verified clobber at flip+7ms).
    pendingFlip = window.setTimeout(
      () => {
        pendingFlip = null;
        firstFlipLanded = true;
        window.history.replaceState(null, '', reportPathUrl(basePath, subpath));
      },
      URL_SETTLE_DEBOUNCE_MS
    );
  };
  const flipOnFragment = () => {
    const subpath = legacyHashToReportSubpath(window.location.hash);
    if (subpath !== null) {
      flipTo(subpath);
    }
  };

  $transitions.onSuccess({}, flipOnFragment);
  $rootScope.$on('$locationChangeSuccess', flipOnFragment);

  window.addEventListener(
    'hashchange',
    () => {
      // A fragment change that carries no report route (the app routing
      // to its root/error states) invalidates any pending rewrite for a
      // subpath that no longer applies — the bridge never writes a report
      // path the app is not showing.
      if (legacyHashToReportSubpath(window.location.hash) === null) {
        if (pendingFlip !== null) {
          window.clearTimeout(pendingFlip);
          pendingFlip = null;
        }
      }
      if (firstFlipLanded && window.location.pathname !== basePath) {
        window.history.replaceState(null, '', basePath + window.location.hash);
      }
    },
    true
  );
}

export default srPathBridgeRun;
