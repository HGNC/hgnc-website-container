// Run block wiring the symbol-report app to the Canonical service
// (hgnc.components). A single $transitions.onSuccess hook covers both
// "create on first route resolution" and "update/clear on every subsequent
// successful transition" — ui-router 1.0.x fires onSuccess on the initial
// transition too. The href decision itself lives in the pure policy
// (canonical.policy.js) behind the build-time cohort gate (R6); this block
// only supplies router context + window.location.origin/pathname (C7: the
// URL is never built from location.href or a hard-coded host) and enforces
// null ⇒ clear (error states, non-cohort genes and the 204 soft-404 must end
// with ZERO canonical tags, not a stale one left over from a previous
// report).
//
// The one difference from genegroup's canonical.run.js: the report href is
// built from the gene's RESOLVED id, so the hook passes the transition's
// resolved `response` to the policy. The `response` resolve is registered on
// exactly the two report states (iReport / sReport), so the lookup is gated
// on those state names: @uirouter 1.0.7's UIInjector.get is single-argument —
// for a missing resolvable it falls through to the ng1 $injector, which
// throws "Unknown provider" (there is no default-value overload). On every
// other state (root, error) the response stays undefined and the policy
// returns null ⇒ clear. Because the decision happens at transition time on
// resolved data, a 204 notFound (resolve succeeds with empty data) is
// cleared here already — no controller edit is needed, unlike genegroup's
// F2.4. (Spec amendment 2026-10-01, supervisor-approved Option A.)
import symbolCanonicalHref from './canonical.policy';

function srCanonicalRun($transitions, Canonical) {
  'ngInject';

  $transitions.onSuccess({}, (trans) => {
    const stateName = trans.$to().name;
    const response = (stateName === 'iReport' || stateName === 'sReport')
      ? trans.injector().get('response')
      : undefined;
    const href = symbolCanonicalHref(
      stateName,
      trans.params('to'),
      response,
      window.location.origin,
      window.location.pathname
    );
    if (href === null) {
      Canonical.clear();
    } else {
      Canonical.set(href);
    }
  });
}

export default srCanonicalRun;
