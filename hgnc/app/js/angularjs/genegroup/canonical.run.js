// Run block wiring the genegroup app to the Canonical service (hgnc.components).
// A single $transitions.onSuccess hook covers both "create on first route
// resolution" and "update on every subsequent successful transition" —
// ui-router 1.0.x fires onSuccess on the initial transition too. The href
// decision itself lives in the pure policy (canonical.policy.js); this block
// only supplies router context + window.location.origin/pathname (C7: the
// URL is never built from location.href or a hard-coded host) and enforces
// null ⇒ clear (error states and the 204 soft-404 must end
// with ZERO canonical tags, not a stale one left over from the previous
// report).
//
// F11 Task 4 (spec f11-genegroup-path-urls.md, D5): the report href is
// built from the group's RESOLVED id, so the hook now passes the
// transition's resolved `response` to the policy. The lookup is gated on
// the report state name: @uirouter 1.0.7's UIInjector.get is
// single-argument — for a missing resolvable it falls through to the ng1
// $injector, which throws "Unknown provider" (there is no default-value
// overload). GENEGROUP DIFFERENCE from symbol-report's run block (cited
// there): the `response` resolve key is registered on BOTH genegroup
// states that carry one — root (getGroupIndex) and report (getGroup) in
// genegroup.config.js — but the gate stays on the report state name per
// the letter: on root the response stays undefined and the policy never
// reads it there (the root branch keys only on origin/pathname). Because
// the decision happens at transition time on resolved data, a 204
// notFound (resolve succeeds with empty data) is cleared here already —
// ReportCtrl's own 204-branch clear stays as defense-in-depth (D5:
// idempotent, zero behavioral difference).
import groupCanonicalHref from './canonical.policy';

function ggCanonicalRun($transitions, Canonical) {
  'ngInject';

  $transitions.onSuccess({}, (trans) => {
    const stateName = trans.$to().name;
    const response = stateName === 'report'
      ? trans.injector().get('response')
      : undefined;
    const href = groupCanonicalHref(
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

export default ggCanonicalRun;
