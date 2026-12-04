// Entry module of the symbol-report AngularJS app: wires the app's
// services, components and routes (ui-router) onto 'hgnc.symbolReport'.
// Cross-app dependencies: hgnc.pubmedalizer (live EBI lookups) and
// hgnc.hcop.

import angular from 'angular';
import '@uirouter/angularjs';

import 'file-saver';
import 'angular-file-saver';
import 'angular-sanitize';
import 'ng-showdown';
import './../pubmedalizer';
import 'angular-spinner';
import './../hcop';

const srModule = angular.module('hgnc.symbolReport', [
  'ui.router',
  'angularSpinner',
  'ngFileSaver',
  'ngSanitize',
  'ng-showdown',
  'hgnc.pubmedalizer',
  'hgnc.hcop'
]);

import SymbolReport from './symbol-report.service';
angular.module('hgnc.symbolReport').service('SymbolReport', SymbolReport);

import SRIndex from './index/index.component';
angular.module('hgnc.symbolReport').component('srIndex', SRIndex);

import SRError from './error/error.component';
angular.module('hgnc.symbolReport').component('srError', SRError);

import SReport from './symbol-report/symbol-report.component';
angular.module('hgnc.symbolReport').component('sReport', SReport);
// from symbol report
import HGNCDataPanel from './symbol-report/report/hgnc-data-panel/hgnc-data-panel.component';
angular.module('hgnc.symbolReport').component('hgncDataPanel', HGNCDataPanel);

import ExtResPanel from './symbol-report/report/external-resources/external-resources-panel.component';
angular.module('hgnc.symbolReport').component('extResPanelBody', ExtResPanel);

import GenePanel from './symbol-report/report/external-resources/gene-panel/gene-panel.component';
angular.module('hgnc.symbolReport').component('genePanel', GenePanel);

import NucleotidePanel from './symbol-report/report/external-resources/nucleotide-panel/nucleotide-panel.component';
angular
  .module('hgnc.symbolReport')
  .component('nucleotidePanel', NucleotidePanel);

import OtherResPanel from './symbol-report/report/external-resources/other-res-panel/other-res-panel.component';
angular.module('hgnc.symbolReport').component('otherResPanel', OtherResPanel);

import ProteinPanel from './symbol-report/report/external-resources/protein-panel/protein-panel.component';
angular.module('hgnc.symbolReport').component('proteinPanel', ProteinPanel);

import ReferencePanel from './symbol-report/report/external-resources/reference-panel/reference-panel.component';
angular.module('hgnc.symbolReport').component('referencePanel', ReferencePanel);

import SpecialistPanel from './symbol-report/report/external-resources/specialist-panel/specialist-panel.component';
angular
  .module('hgnc.symbolReport')
  .component('specialistPanel', SpecialistPanel);

import HomologPanel from './symbol-report/report/external-resources/homolog-panel/homolog-panel.component';
angular.module('hgnc.symbolReport').component('homologPanel', HomologPanel);

import ClinicalPanel from './symbol-report/report/external-resources/clinical-panel/clinical-panel.component';
angular.module('hgnc.symbolReport').component('clinicalPanel', ClinicalPanel);

import HGNCCurated from './symbol-report/report/hgnc-curated/hgnc-curated.component';
angular.module('hgnc.symbolReport').component('curated', HGNCCurated);

import HGNCTag from './symbol-report/report/hgnc-tag/hgnc-tag.component';
angular.module('hgnc.symbolReport').component('tag', HGNCTag);

// end from symbol report

import srConfig from './symbol-report.config';
angular.module('hgnc.symbolReport').config(srConfig);

import srCanonicalRun from './canonical.run';
angular.module('hgnc.symbolReport').run(srCanonicalRun);

// Registered AFTER the canonical run block on purpose: same-criteria
// $transitions.onSuccess hooks run in registration order, so the canonical
// href is computed from the pre-conversion URL before the path bridge
// rewrites the address bar to the F6 path form — the shipped fragment-form
// canonical byte-form stays intact until Task 3's pre-sanctioned
// supersession flips it.
import srPathBridgeRun from './path-bridge.run';
angular.module('hgnc.symbolReport').run(srPathBridgeRun);

// F6 D4 (Task 5): unknown-ID noindex wiring. The decision lives in the
// pure policy (noindex.policy.js); this run block is the glue the Task-5
// Files list pins into index.js (house style would put it in a
// noindex.run.js — the Files list is the source of truth for the split).
// Same $transitions.onSuccess family as the canonical run block: ui-router
// 1.0.x fires onSuccess on the initial transition too, so one hook covers
// create-on-first-route-resolution and update/clear-on-every-subsequent-
// transition. Independent DOM concern from the canonical hook (different
// tags), so its registration order relative to the two blocks above is
// immaterial.
import symbolNoindexDecision from './noindex.policy';
import { classifyReportSubpath, REPORT_BASE_PATH } from './path-bridge.policy';
// W2 consumption-site import (F6 post-redeploy live-defects hotfix, Task 3;
// spec f6-post-redeploy-live-defects-hotfix.md, Pin W2; runbook §10.2/§10.4):
// the benign-vs-hard transition-rejection triage the onError hook's
// first-line filter and the defaultErrorHandler registration below both
// consume. Pure policy — no Angular, no DOM (house pattern).
import { isHardTransitionError } from './transition-error.policy';

// The app's mounted report path — a PATH, not a host (C7); imported from
// the path-bridge policy, never re-declared (the D8 named-export shape,
// the F11 Task 7 CR-3 carry-in discharge — the same single source
// path-bridge.run.js and the canonical policy import). Task 1's Apache
// fallback serves the shell anywhere under it, which is what makes the
// subtree root the right fallback base for the load decision.

angular.module('hgnc.symbolReport').run(function srNoindexRun($transitions) {
  'ngInject';

  // Boot-time capture, ONCE: the loaded URL's subpath classification,
  // CONSUMED from the T2 path-bridge policy (classifyReportSubpath —
  // the unparseable-subpath classification was built there for this
  // seam, never duplicated here). [2026-11-16, F6 gate round-1
  // remediation P2-B] The capture is hash-independent by design: it
  // reads window.location.pathname ONLY — the remainder of the
  // pathname under the module's mounted REPORT_BASE_PATH, then
  // classifyReportSubpath — the same derivation shape as T5b's
  // canonical root branch (canonical.policy.js). The FULL
  // pathBridgeDecision is the wrong seam here: its basePath derivation
  // takes the pathname verbatim whenever a hash is present, so a
  // hash-carrying garbage arrival (/data/gene-symbol-report/
  // not-a-route#!/foo) self-derives its base ⇒ remainder '' ⇒ class
  // 'base' ⇒ no noindex — the D4-forbidden indexable contentless 200
  // the gate round-1 probe caught. The degenerate itself is intended
  // BRIDGE semantics (fragment loads carry the shell path verbatim —
  // pinned in path-bridge.policy.spec.js; CR-P3's garbage-prefixed
  // address bar is the residual re-disclosed in the F6 runbook).
  // Disclosed defensive delta: a pathname NOT under the mounted base
  // yields remainder null, which classifyReportSubpath itself
  // classifies 'unparseable' (non-string input — consumed, not
  // approximated) ⇒ noindex-eligible; conservative on an unknown, and
  // the shell serves only under the report subtree (T1 fallback scope),
  // so that class cannot boot in practice. Pure function of the
  // load-time pathname alone: deterministic and registration-order-
  // safe — the path bridge's boot-time mutation is the fragment
  // seeding (a hash write only), and the deferred re-flip cannot
  // interleave with run blocks.
  const bootRemainder = window.location.pathname.indexOf(REPORT_BASE_PATH) === 0
    ? window.location.pathname.slice(REPORT_BASE_PATH.length)
    : null;
  const bootSubpathClass = classifyReportSubpath(bootRemainder);

  // Exactly-one-tag semantics by construction — canonical.service's
  // replace-on-set / remove-on-clear discipline, applied to the robots
  // meta: inject() first removes every FOREIGN robots tag (defensive
  // against tags injected elsewhere; the shell ships none), keeps/reuses
  // our own attached node, and sets the pinned content value; remove()
  // clears every robots tag and forgets the handle, so absence is
  // ensured, never merely left stale — the symmetric hard-negative half
  // of D4 (a valid record must never keep a noindex left over from a
  // previous notFound/error/garbage view).
  let robotsMeta = null;
  const allRobotsMetas = () => document.querySelectorAll('meta[name="robots"]');
  const injectNoindex = () => {
    allRobotsMetas().forEach((meta) => {
      if (meta !== robotsMeta) {
        meta.remove();
      }
    });
    if (!robotsMeta || !robotsMeta.isConnected) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', 'noindex');
  };
  const removeNoindex = () => {
    allRobotsMetas().forEach((meta) => meta.remove());
    robotsMeta = null;
  };

  // The `response` resolve exists on exactly the two report states, and
  // @uirouter 1.0.7's UIInjector.get is single-argument (a missing
  // resolvable falls through to the ng1 $injector, which throws "Unknown
  // provider") — so the lookup is gated on the report state names, the
  // same gate canonical.run.js of record uses. On every other state the
  // response stays undefined and the policy's error/default branches
  // decide.
  $transitions.onSuccess({}, (trans) => {
    const stateName = trans.$to().name;
    const response = (stateName === 'iReport' || stateName === 'sReport')
      ? trans.injector().get('response')
      : undefined;
    if (symbolNoindexDecision(stateName, response, bootSubpathClass)) {
      injectNoindex();
    } else {
      removeNoindex();
    }
  });
});

angular.module('hgnc.symbolReport').run(function($transitions, $trace) {
  'ngInject';
  
  $transitions.onError({ }, function(trans) {
    const err = trans.error();
    // [2026-11-23, F6 post-redeploy live-defects hotfix Task 3 — spec Pin
    // W2 consumption site (i); runbook §10.2 pathway classification]
    // First-line filter: ui-router's benign control-flow rejection
    // classes (RejectType 2 SUPERSEDED incl. redirected, 3 ABORTED,
    // 5 IGNORED — vendored rejectFactory.js:9–16) are not errors — the
    // superseding/ignored transition carries the page — so they return
    // here, BEFORE any error-state redirect. This blanket hook (blame
    // d5109d6, 2023) fed T#1's SameAsPending IGNORE into the redirect,
    // rendering the error page mid-boot on slow networks and spinning
    // the unbounded error→error IGNORED cascade (§10.2 trace); type-6/4
    // Rejections and non-Rejection throwables (the CGI 500/400
    // resolve-failure class) keep redirecting — the error state's
    // legitimate purpose, pinned true by transition-error.policy.spec.js.
    if (!isHardTransitionError(err)) return;
    const errorState = trans.router.stateService.get('error');
    errorState.data = {error: err};
    const hello = trans.router.stateService.go(errorState);
    return hello;
  });

});

// [2026-11-23, F6 post-redeploy live-defects hotfix Task 3 — spec Pin W2
// consumption site (ii); runbook §10.2] The filtered defaultErrorHandler:
// ui-router routes every transitionTo/go rejection that is neither
// IGNORED nor redirected-SUPERSEDED to defaultErrorHandler()
// (vendored stateService.js:342–365, rejectedTransitionHandler), whose
// default logs every Rejection's toString (stateService.js:33–37) — the
// verbatim live false-alarm console line (`Transition Rejection($id: …
// type: 2, … detail: "null")`, rejectFactory.js:25–32). This
// registration keeps HARD errors logging exactly as before (delegate to
// the captured original handler) and silences only the benign
// control-flow classes the same policy filters at the hook above —
// benign classes are control flow, not errors. defaultErrorHandler()
// with no argument returns the current handler unchanged
// (stateService.js:537–538 — public StateService API), which is the
// capture here; nothing else in this app overrides it.
angular.module('hgnc.symbolReport').run(function srTransitionErrorPolicyRun($state) {
  'ngInject';

  const originalDefaultErrorHandler = $state.defaultErrorHandler();
  $state.defaultErrorHandler(function(error) {
    if (isHardTransitionError(error)) {
      originalDefaultErrorHandler(error);
    }
  });
});

export default srModule;