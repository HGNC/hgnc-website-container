// Run block wiring the genegroup app to the Canonical service (hgnc.components).
// A single $transitions.onSuccess hook covers both "create on first route
// resolution" and "update on every subsequent successful transition" —
// ui-router 1.0.x fires onSuccess on the initial transition too. The href
// decision itself lives in the pure policy (canonical.policy.js); this block
// only supplies router context + window.location.origin/pathname (C7: the
// URL is never built from location.href or a hard-coded host) and enforces
// null ⇒ clear (error states must end with ZERO canonical tags, not a stale
// one left over from the previous report).
import groupCanonicalHref from './canonical.policy';

function ggCanonicalRun($transitions, Canonical) {
  'ngInject';

  $transitions.onSuccess({}, (trans) => {
    const href = groupCanonicalHref(
      trans.$to().name,
      trans.params('to'),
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
