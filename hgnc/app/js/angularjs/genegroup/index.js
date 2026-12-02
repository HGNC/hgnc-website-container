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

// F11 Task 6 (spec f11-genegroup-path-urls.md, D4): the unknown-ID
// noindex decision lives in the pure policy (noindex.policy.js); the
// ggNoindexRun block below is the glue the Task-6 Files list pins into
// index.js (house style would put it in a noindex.run.js — the Files
// list is the source of truth for the split, the symbol-report
// precedent carried). The boot classification is CONSUMED from the T2
// path-bridge policy (classifyGenegroupSubpath + the D8 named export
// GENEGROUP_BASE_PATH — imported, never re-declared: no new CR-3-class
// base-path-literal carry-in is created).
import groupNoindexDecision from './noindex.policy';
import { classifyGenegroupSubpath, GENEGROUP_BASE_PATH } from './path-bridge.policy';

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

// F11 Task 6 (spec f11-genegroup-path-urls.md, D4): the noindex wiring —
// the srNoindexRun seam ported to the genegroup vocabulary (the
// symbol-report index.js run block, F6 Task 5). Same $transitions.
// onSuccess family as the canonical run block: ui-router 1.0.x fires
// onSuccess on the initial transition too, so one hook covers
// create-on-first-route-resolution and update/clear-on-every-subsequent-
// transition. Independent DOM concern from the canonical hook (different
// tags), so its registration order relative to the blocks above is
// immaterial. [T4 finding, user-endorsed, carried in the T5 GO row —
// honored] the wiring covers BOTH members of D4's enumerated set: the
// BOOT classes (the default branch of the decision — root booted at an
// unparseable garbage URL) AND the ERROR-STATE path (the `error` branch
// — where the genegroup index.html-arrival class lands: 'group' class →
// report seed → CGI 400 → resolve rejects → error state; D4-compliant
// via that member, not symbol-report's 'unparseable' boot-class
// mechanism — outcome identical: noindex + zero canonicals).
angular.module('hgnc.genegroup').run(function ggNoindexRun($transitions) {
  'ngInject';

  // Boot-time capture, ONCE: the loaded URL's subpath classification,
  // CONSUMED from the T2 path-bridge policy (classifyGenegroupSubpath —
  // the unparseable-subpath classification was built there for this
  // seam, never duplicated here). [F6 gate round-1 remediation P2-B,
  // ported] The capture is hash-independent by design: it reads
  // window.location.pathname ONLY — the remainder of the pathname under
  // the module's mounted base (the IMPORTED GENEGROUP_BASE_PATH, the D8
  // shape — never a module-local literal), then classifyGenegroupSubpath
  // — the same pathname-only derivation shape T4's canonical root branch
  // uses (canonical.policy.js). The FULL pathBridgeDecision is the wrong
  // seam here: its basePath derivation takes the pathname verbatim
  // whenever a hash is present, so a hash-carrying garbage arrival
  // (…/data/genegroup/group/2#!/foo) could self-derive its base on the
  // hash-coupled reading — the D4-forbidden indexable contentless 200
  // the f6 gate round-1 probe caught on symbol-report. (The genegroup
  // decision's own subpathClass is ANCHORED at the mounted base and so
  // already hash-independent by construction, but the seam mirrors the
  // symbol-report form per the wiring-discipline pin — pathname ONLY,
  // never the hash-coupled full decision.) Disclosed defensive delta,
  // carried from the reference: a pathname NOT under the mounted base
  // yields remainder null, which classifyGenegroupSubpath itself
  // classifies 'unparseable' (non-string input — consumed, not
  // approximated) ⇒ noindex-eligible; conservative on an unknown, and
  // the shell serves only under the genegroup subtree (T1's fallback
  // scope), so that class cannot boot in practice. Pure function of the
  // load-time pathname alone: deterministic and registration-order-safe
  // — the path bridge's boot-time mutation is the fragment seeding (a
  // hash write only), and the deferred re-flip cannot interleave with
  // run blocks.
  const bootRemainder = window.location.pathname.indexOf(GENEGROUP_BASE_PATH) === 0
    ? window.location.pathname.slice(GENEGROUP_BASE_PATH.length)
    : null;
  const bootSubpathClass = classifyGenegroupSubpath(bootRemainder);

  // Exactly-one-tag semantics by construction — canonical.service's
  // replace-on-set / remove-on-clear discipline (F2 C6), applied to the
  // robots meta: inject() first removes every FOREIGN robots tag
  // (defensive against tags injected elsewhere; the shell ships none),
  // keeps/reuses our own attached node, and sets the pinned content
  // value; remove() clears every robots tag and forgets the handle, so
  // absence is ensured, never merely left stale — the symmetric
  // hard-negative half of D4 (a valid record must never keep a noindex
  // left over from a previous notFound/error/garbage view).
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

  // The `response` resolve exists on the `report` state (getGroup —
  // genegroup.config.js; root carries its own getGroupIndex resolve,
  // unused here), and @uirouter 1.0.7's UIInjector.get is
  // single-argument (a missing resolvable falls through to the ng1
  // $injector, which throws "Unknown provider") — so the lookup is
  // gated on the report state name, the same gate canonical.run.js of
  // this bundle uses. On every other state the response stays undefined
  // and the policy's error/default branches decide.
  $transitions.onSuccess({}, (trans) => {
    const stateName = trans.$to().name;
    const response = stateName === 'report'
      ? trans.injector().get('response')
      : undefined;
    if (groupNoindexDecision(stateName, response, bootSubpathClass)) {
      injectNoindex();
    } else {
      removeNoindex();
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