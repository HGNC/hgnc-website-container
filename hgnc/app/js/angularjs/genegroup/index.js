import angular from 'angular';
import '@uirouter/angularjs';

import './../pubmedalizer';

import 'ng-table';
import 'ng-table-export';
import 'angular-spinner';
import 'angular-sanitize';

// Mount on window for testing 'hgnc.groupMap'
const ggModule = angular.module('hgnc.genegroup', [
  'ui.router', 'ngTable', 'ngTableExport', 'angularSpinner', 'ngSanitize',
  'hgnc.pubmedalizer'
]);

import Genegroup from './genegroup.service';
angular.module('hgnc.genegroup').service('Genegroup', Genegroup);

import GGIndex from './gg-index/index.component';
angular.module('hgnc.genegroup').component('ggIndex', GGIndex);

import GGReport from './report/report.component';
angular.module('hgnc.genegroup').component('ggReport', GGReport);

import GGError from './error/error.component';
angular.module('hgnc.genegroup').component('ggError', GGError);

import ggConfig from './genegroup.config';
angular.module('hgnc.genegroup').config(ggConfig);

import ggCanonicalRun from './canonical.run';
angular.module('hgnc.genegroup').run(ggCanonicalRun);

// Registered AFTER the canonical run block on purpose: same-criteria
// $transitions.onSuccess hooks run in registration order, so the canonical
// href is computed from the pre-conversion URL before the path bridge
// rewrites the address bar to the F11 path form — the shipped
// fragment-form canonical byte-form stays intact until Task 4's
// pre-sanctioned supersession flips it (the symbol-report index.js
// ordering-comment precedent, carried).
import ggPathBridgeRun from './path-bridge.run';
angular.module('hgnc.genegroup').run(ggPathBridgeRun);

// W2 consumption-site import (F11 Task 3 — spec f11-genegroup-path-urls.md,
// D3's W2 half; the port of the f6-post-redeploy-live-defects-hotfix W2
// pin, runbook §10.2/§10.4): the benign-vs-hard transition-rejection
// triage the blanket onError hook's first-line filter below and the
// filtered defaultErrorHandler registration after it both consume. Pure
// policy — no Angular, no DOM (house pattern).
import { isHardTransitionError } from './transition-error.policy';

angular.module('hgnc.genegroup').run(function($transitions, $trace) {
  'ngInject';
  
  $transitions.onError({ }, function(trans) {
    const err = trans.error();
    // [2026-12-01, F11 Task 3 — spec Pin W2 consumption site (i); the
    // f6-post-redeploy-live-defects-hotfix W2 lineage, runbook §10.2
    // pathway classification] First-line filter: ui-router's benign
    // control-flow rejection classes (RejectType 2 SUPERSEDED incl.
    // redirected, 3 ABORTED, 5 IGNORED — vendored rejectFactory.js:9–16)
    // are not errors — the superseding/ignored transition carries the
    // page — so they return here, BEFORE any error-state redirect. This
    // blanket hook (the shipped 2023 form) fed the throttled
    // index→group journey's benign rejection into the redirect,
    // rendering the error page mid-journey (the 2026-12-01 organic
    // repro, reproduced in-harness by f11-genegroup-path-urls.mjs case
    // O's pre-change RED); type-4/6 Rejections and non-Rejection
    // throwables (the CGI 500/400 resolve-failure class) keep
    // redirecting — the error state's legitimate purpose (D3: the
    // hook's hard-error purpose stands — class-scoped suppression,
    // never blanket), pinned true by transition-error.policy.spec.js.
    if (!isHardTransitionError(err)) return;
    const errorState = trans.router.stateService.get('error');
    errorState.data = {error: err};
    const hello = trans.router.stateService.go(errorState);
    return hello;
  });

});

// [2026-12-01, F11 Task 3 — spec Pin W2 consumption site (ii); the
// f6-post-redeploy-live-defects-hotfix W2 lineage, runbook §10.2] The
// filtered defaultErrorHandler: ui-router routes every transitionTo/go
// rejection that is neither IGNORED nor redirected-SUPERSEDED to
// defaultErrorHandler() (vendored stateService.js:342–365,
// rejectedTransitionHandler), whose default logs every Rejection's
// toString (stateService.js:33–37) — the verbatim live false-alarm
// console line (`Transition Rejection($id: … type: 2, … detail: "null")`,
// rejectFactory.js:25–32). This registration keeps HARD errors logging
// exactly as before (delegate to the captured original handler) and
// silences only the benign control-flow classes the same policy filters
// at the hook above — benign classes are control flow, not errors.
// defaultErrorHandler() with no argument returns the current handler
// unchanged (stateService.js:537–538 — public StateService API), which
// is the capture here; nothing else in this app overrides it.
angular.module('hgnc.genegroup').run(function ggTransitionErrorPolicyRun($state) {
  'ngInject';

  const originalDefaultErrorHandler = $state.defaultErrorHandler();
  $state.defaultErrorHandler(function(error) {
    if (isHardTransitionError(error)) {
      originalDefaultErrorHandler(error);
    }
  });
});

import GenesInNode from './report/genes-in-node/genes-in-node.component';
angular.module('hgnc.genegroup').component('genesInNode', GenesInNode);

import GenesInBranch from './report/genes-in-branch/genes-in-branch.component';
angular.module('hgnc.genegroup').component('genesInBranch', GenesInBranch);

import PfamDomDraw from './report/pfam-dom-draw/pfam-dom-draw.component';
angular.module('hgnc.genegroup').component('domDraw', PfamDomDraw);

import Hag from './report/hag/hag.component';
angular.module('hgnc.genegroup').component('hagMap', Hag);


export default ggModule;