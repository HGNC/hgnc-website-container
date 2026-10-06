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
      canonical.set('http://localhost:8079/data/genegroup/#!/group/999999999');
      expect(canonicalLinks().length).toBe(1);

      makeCtrl(notFoundResponse);
      ctrl.setGroup();
      expect(canonicalLinks().length).toBe(0);
    });
  });
});
