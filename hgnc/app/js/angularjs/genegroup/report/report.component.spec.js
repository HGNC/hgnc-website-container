// Unit spec for ReportCtrl's 204-notFound branch — the soft-404 that
// resolves INSIDE the `report` state (a nonexistent integer group id makes
// the CGI answer HTTP 204, which $http treats as success, so the resolve
// never rejects and ReportCtrl renders its own UI).
//
// PIN, not a TDD cycle (F0 P2-2 framing): this branch shipped with the
// Canonical integration (spec F2 Task 4) and is integration-proven by R5c
// case G (deep-link a nonexistent integer id → notFound UI renders → ZERO
// canonical tags). This file pins that shipped behaviour at the unit tier —
// it is expected to pass against the code as-is; if it fails, shipped
// behaviour regressed, not a missing feature.
//
// ReportCtrl is instantiated directly from the component definition with
// mocked $window/$exceptionHandler/HelpModal; Canonical is the REAL service
// (the branch under test is exactly its clear() contract: the head must end
// with zero canonical tags, not a stale one left by the transition-time
// policy).
import Canonical from '../../components/canonical/canonical.service';
import Report from './report.component';

describe('ReportCtrl (204 notFound → clear pin)', () => {
  const canonicalLinks = () =>
    document.head.querySelectorAll('link[rel="canonical"]');
  const clearHead = () => canonicalLinks().forEach((link) => link.remove());

  let ctrl, canonical, $exceptionHandler;

  function makeCtrl(response) {
    const ReportCtrl = Report.controller;
    const $window = {
      document: {
        title: '',
        querySelector: () => ({ setAttribute: () => {} })
      },
      dataLayer: []
    };
    const HelpModal = { open: () => {} };
    ctrl = new ReportCtrl($window, $exceptionHandler, HelpModal, canonical);
    // The component's `response: "<"` binding, supplied by hand.
    ctrl.response = response;
  }

  beforeEach(() => {
    canonical = new Canonical();
    $exceptionHandler = jasmine.createSpy('$exceptionHandler');
  });

  afterEach(clearHead);

  describe('with a {status: 204, data: {}} response (no groupID)', () => {
    const notFoundResponse = { status: 204, data: {} };

    it('should render the notFound UI (notFound true, group message set, no exception)', () => {
      makeCtrl(notFoundResponse);
      ctrl.$onInit();
      expect(ctrl.notFound).toBe(true);
      expect(ctrl.groupMessage).toBe('Group not found');
      // 204 is the expected not-found contract, not an unknown error —
      // the branch must NOT route through $exceptionHandler.
      expect($exceptionHandler).not.toHaveBeenCalled();
    });

    it('should clear the canonical tag the transition-time policy set (zero tags in head)', () => {
      // Pre-set exactly as canonical.run.js would have on the successful
      // transition INTO this state: report states self-canonicalize.
      // [F11 Task 5 pre-sanctioned supersession (c), Testing Strategy
      // supersession list: the pre-set literal flipped fragment→path
      // byte-form — the path form of the same intent, the D5 form the
      // T4 canonical policy emits for a resolved report (a prior valid
      // transition's standing tag, the in-app valid→204 premise); the
      // defense-in-depth premise stands and the intent — the
      // controller's clear works — is preserved verbatim.]
      canonical.set('http://localhost:8079/data/genegroup/999999999');
      expect(canonicalLinks().length).toBe(1);

      makeCtrl(notFoundResponse);
      ctrl.setGroup();
      expect(canonicalLinks().length).toBe(0);
    });
  });
});

// F11 Task 5 (spec f11-genegroup-path-urls.md, D6) — RED-first, not a pin
// (the describe above pins the SHIPPED 204 clear): the per-record <title>
// composition at the controller's existing live seam (setGroup's success
// branch — the site's only per-record title binding; the shipped
// name-only literal becomes the pure title policy's call) plus the 204
// reset (the P2-A analog: an in-app valid→204 transition must never keep
// the previous record's title — the F6 symbol-report setReport
// 204-branch precedent, gate round-1 P2-A). Pre-change both halves fail
// behavior-missing: the shipped controller sets
// '<groupName> | HUGO Gene Nomenclature Committee' and the 204 branch
// never touches document.title. The live meta[name="Description"]
// binding is pinned here as untouched-by-the-seam-edit (D6: already
// shipped, F11 leaves it alone).
describe('ReportCtrl (F11 Task 5: D6 title composition + the 204 reset)', () => {
  const validResponse = {
    status: 200,
    data: { groupID: 594, groupName: 'Immunoglobulin like domain containing' }
  };
  const notFoundResponse = { status: 204, data: {} };
  // Byte-exact pins: the D6 composition for the harness probe group (the
  // string f11-genegroup-path-urls.mjs case E asserts live) and the
  // shell's static title (the 204 reset target, byte-pinned against the
  // shipped shell — the served /data/genegroup/ index <title>).
  const d6Title =
    'Immunoglobulin like domain containing (group 594) | HUGO Gene Nomenclature Committee';
  const shellStaticTitle = 'Gene group | HUGO Gene Nomenclature Committee';

  let ctrl, canonical, $exceptionHandler;

  function makeCtrl(response, standingTitle, metaDescription) {
    const ReportCtrl = Report.controller;
    const $window = {
      document: {
        title: standingTitle,
        querySelector: () => metaDescription
      },
      dataLayer: []
    };
    const HelpModal = { open: () => {} };
    ctrl = new ReportCtrl($window, $exceptionHandler, HelpModal, canonical);
    // The component's `response: "<"` binding, supplied by hand.
    ctrl.response = response;
  }

  beforeEach(() => {
    canonical = new Canonical();
    $exceptionHandler = jasmine.createSpy('$exceptionHandler');
  });

  describe("setGroup success branch — the D6 composition (the live seam)", () => {
    it('should set the D6 composition title (byte-exact)', () => {
      makeCtrl(validResponse, '', { setAttribute: () => {} });
      ctrl.$onInit();
      expect(ctrl._$window.document.title).toBe(d6Title);
    });

    it('should set the Group-only fallback form for a no-name record', () => {
      // D6's absent/empty-name fallback (the pure policy's no-name form,
      // pinned here at the seam the way the task's case-E note pins the
      // unit-tier coverage): 'Group <N> | HUGO Gene Nomenclature
      // Committee' — never a 'undefined | …' leak.
      makeCtrl({ status: 200, data: { groupID: 999 } }, '', { setAttribute: () => {} });
      ctrl.$onInit();
      expect(ctrl._$window.document.title).toBe(
        'Group 999 | HUGO Gene Nomenclature Committee'
      );
    });

    it('should still bind the per-record meta Description (the live binding untouched by the T5 seam edit)', () => {
      const metaDescription = jasmine.createSpyObj('metaDescription', ['setAttribute']);
      makeCtrl(validResponse, '', metaDescription);
      ctrl.$onInit();
      expect(metaDescription.setAttribute).toHaveBeenCalled();
      const args = metaDescription.setAttribute.calls.mostRecent().args;
      expect(args[0]).toBe('content');
      expect(args[1]).toContain('Immunoglobulin like domain containing');
    });
  });

  describe('the 204 branch resets the title (D6, the P2-A analog)', () => {
    it('should reset a standing record title to the shell static (in-app valid→204)', () => {
      // The in-app journey's shape: the previous record's D6 title is
      // standing on the document when the 204 transition lands — the
      // defect class the reset exists for (pre-change this FAILs with
      // the previous record's title still standing).
      makeCtrl(notFoundResponse, d6Title, { setAttribute: () => {} });
      ctrl.$onInit();
      expect(ctrl.notFound).toBe(true);
      expect(ctrl._$window.document.title).toBe(shellStaticTitle);
    });

    it('should leave the shell static standing on a fresh 204 deep-link (no record ever rendered)', () => {
      // The byte-identity half of D6's letter: a fresh 204 deep-link
      // boots with the shell's own static title and the reset is
      // byte-identical to it — the in-app reset merely restores what a
      // fresh boot would show.
      makeCtrl(notFoundResponse, shellStaticTitle, { setAttribute: () => {} });
      ctrl.$onInit();
      expect(ctrl._$window.document.title).toBe(shellStaticTitle);
    });
  });
});
