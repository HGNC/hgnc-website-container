// Unit spec for the Genegroup service's CGI query-id encoding (R13
// site-half remediation — spec genegroup-cgi-encode-remediation.md, the
// site-maps repo's .ai/specs copy is the spec of record; D1/D2/D3). The
// class under test: the service concatenates the group id into CGI query
// strings at five seams (getGroup, getConnections, getLocusTypeStats,
// getRecursiveLocusTypeStats, getGenesRecursively) — the class registered
// as the F11 gate P3 item 6 / F12 gate P3 item 5 exemplar
// genegroup.service.js:10, named over the whole five-seam set — and the
// remediation wraps each dynamic id in encodeURIComponent (the static
// literals stay raw; getGroupIndex is param-less, out of class).
//
// No Angular boot — the house no-boot unit pattern
// (report.component.spec.js precedent): the class is instantiated directly
// with a recording $http stub whose .get(url) records the requested URL
// and returns a chainable thenable (the .then/.catch chains resolve
// without a digest; the callbacks are never the observable), and a minimal
// stub $q for the .catch reject path.
//
// RED/PIN framing, split by case class (the report.component.spec.js
// disclosure pattern):
//   - The DIGIT pins are green-on-arrival PINs, not a TDD cycle: every
//     valid group id is digits and encodeURIComponent passes digits
//     byte-identically, so '594' must keep emitting the shipped request
//     URL — the zero-live-behavior-change proof (D1's risk profile). They
//     pass against the code as-is, before AND after the fix; if one fails,
//     valid traffic regressed, not a missing feature.
//   - The ADVERSARIAL cases are the committed RED (D3): pre-fix the id
//     concatenates raw, so the emitted URLs carry a raw '&' (a param
//     separator server-side — Apache2::Request splits the query into pairs
//     BEFORE validation), a raw '#' (RFC 3986 §3.4/§3.5: the fragment
//     truncates the request at the browser; the server never sees the
//     tail) and a raw space. Behavior-missing pre-fix — exactly the
//     failures this spec exists to commit.
//   - getRecursiveLocusTypeStats additionally pins the static
//     '&recursive=true' tail stays RAW (D2: a static well-formed literal —
//     encoding it would corrupt the request) and singular (one recursive
//     param, never an injected second one).
import Genegroup from './genegroup.service';

describe('Genegroup service (CGI query-id encode, R13)', () => {

  // Recording $http stub + stub $q — direct instantiation, no Angular
  // boot. The observable is the requested URL itself, captured at .get
  // call time; the thenable keeps the service's .then/.catch chain
  // structurally satisfiable without ever invoking a callback.
  function makeService() {
    const requested = [];
    const thenable = {
      then: () => thenable,
      catch: () => thenable
    };
    const $http = {
      get: (url) => {
        requested.push(url);
        return thenable;
      }
    };
    const $q = { reject: (reason) => reason };
    return { service: new Genegroup($http, $q), requested };
  }

  describe('getGroup (the report-state resolve seam — the only user-controlled id)', () => {

    it("PIN '594': the shipped byte-form unchanged (digits pass encodeURIComponent raw)", () => {
      const { service, requested } = makeService();
      service.getGroup('594');
      expect(requested).toEqual(['/cgi-bin/genegroup/group?id=594']);
    });

    it("RED '594&recursive=true': the id's '&' must be %26-encoded (a raw '&' is a param separator before validation)", () => {
      const { service, requested } = makeService();
      service.getGroup('594&recursive=true');
      expect(requested).toEqual(['/cgi-bin/genegroup/group?id=594%26recursive%3Dtrue']);
    });

    it("RED '594#frag': the id's '#' must be %23-encoded (a raw '#' truncates the query at the fragment)", () => {
      const { service, requested } = makeService();
      service.getGroup('594#frag');
      expect(requested).toEqual(['/cgi-bin/genegroup/group?id=594%23frag']);
    });

    it("RED '594 1': the id's space must be %20-encoded", () => {
      const { service, requested } = makeService();
      service.getGroup('594 1');
      expect(requested).toEqual(['/cgi-bin/genegroup/group?id=594%201']);
    });
  });

  describe('getConnections (the dead seam — zero app call-sites, still in the registered class)', () => {

    it("PIN '594': the shipped byte-form unchanged (digits pass encodeURIComponent raw)", () => {
      const { service, requested } = makeService();
      service.getConnections('594');
      expect(requested).toEqual(['/cgi-bin/genegroup/connections?id=594']);
    });

    it("RED '594&recursive=true': the id's '&' must be %26-encoded (a raw '&' is a param separator before validation)", () => {
      const { service, requested } = makeService();
      service.getConnections('594&recursive=true');
      expect(requested).toEqual(['/cgi-bin/genegroup/connections?id=594%26recursive%3Dtrue']);
    });

    it("RED '594#frag': the id's '#' must be %23-encoded (a raw '#' truncates the query at the fragment)", () => {
      const { service, requested } = makeService();
      service.getConnections('594#frag');
      expect(requested).toEqual(['/cgi-bin/genegroup/connections?id=594%23frag']);
    });

    it("RED '594 1': the id's space must be %20-encoded", () => {
      const { service, requested } = makeService();
      service.getConnections('594 1');
      expect(requested).toEqual(['/cgi-bin/genegroup/connections?id=594%201']);
    });
  });

  describe('getLocusTypeStats (the locus-type-stats non-recursive seam)', () => {

    it("PIN '594': the shipped byte-form unchanged (digits pass encodeURIComponent raw)", () => {
      const { service, requested } = makeService();
      service.getLocusTypeStats('594');
      expect(requested).toEqual(['/cgi-bin/genegroup/locus-type-stats?id=594']);
    });

    it("RED '594&recursive=true': the id's '&' must be %26-encoded (a raw '&' is a param separator before validation)", () => {
      const { service, requested } = makeService();
      service.getLocusTypeStats('594&recursive=true');
      expect(requested).toEqual(['/cgi-bin/genegroup/locus-type-stats?id=594%26recursive%3Dtrue']);
    });

    it("RED '594#frag': the id's '#' must be %23-encoded (a raw '#' truncates the query at the fragment)", () => {
      const { service, requested } = makeService();
      service.getLocusTypeStats('594#frag');
      expect(requested).toEqual(['/cgi-bin/genegroup/locus-type-stats?id=594%23frag']);
    });

    it("RED '594 1': the id's space must be %20-encoded", () => {
      const { service, requested } = makeService();
      service.getLocusTypeStats('594 1');
      expect(requested).toEqual(['/cgi-bin/genegroup/locus-type-stats?id=594%201']);
    });
  });

  describe('getRecursiveLocusTypeStats (the seam with the static recursive tail)', () => {

    it("PIN '594': the shipped byte-form unchanged (digits raw, static tail raw)", () => {
      const { service, requested } = makeService();
      service.getRecursiveLocusTypeStats('594');
      expect(requested).toEqual(['/cgi-bin/genegroup/locus-type-stats?id=594&recursive=true']);
    });

    it("PIN: the static tail stays RAW and singular — exactly one 'recursive' param, byte-form '&recursive=true'", () => {
      const { service, requested } = makeService();
      service.getRecursiveLocusTypeStats('594');
      const url = requested[0];
      expect(url.match(/recursive=/g).length).toBe(1);
      expect(url.slice(-'&recursive=true'.length)).toBe('&recursive=true');
    });

    it("RED '594&recursive=true': the id's '&' must be %26-encoded — the injectable-second-param case (D1's locus-type-stats surface)", () => {
      const { service, requested } = makeService();
      service.getRecursiveLocusTypeStats('594&recursive=true');
      expect(requested).toEqual(['/cgi-bin/genegroup/locus-type-stats?id=594%26recursive%3Dtrue&recursive=true']);
    });

    it("RED '594#frag': the id's '#' must be %23-encoded (a raw '#' truncates the query at the fragment)", () => {
      const { service, requested } = makeService();
      service.getRecursiveLocusTypeStats('594#frag');
      expect(requested).toEqual(['/cgi-bin/genegroup/locus-type-stats?id=594%23frag&recursive=true']);
    });

    it("RED '594 1': the id's space must be %20-encoded", () => {
      const { service, requested } = makeService();
      service.getRecursiveLocusTypeStats('594 1');
      expect(requested).toEqual(['/cgi-bin/genegroup/locus-type-stats?id=594%201&recursive=true']);
    });
  });

  describe('getGenesRecursively (the all-genes-under-hierarchy seam)', () => {

    it("PIN '594': the shipped byte-form unchanged (digits pass encodeURIComponent raw)", () => {
      const { service, requested } = makeService();
      service.getGenesRecursively('594');
      expect(requested).toEqual(['/cgi-bin/genegroup/all-genes-under-hierarchy?id=594']);
    });

    it("RED '594&recursive=true': the id's '&' must be %26-encoded (a raw '&' is a param separator before validation)", () => {
      const { service, requested } = makeService();
      service.getGenesRecursively('594&recursive=true');
      expect(requested).toEqual(['/cgi-bin/genegroup/all-genes-under-hierarchy?id=594%26recursive%3Dtrue']);
    });

    it("RED '594#frag': the id's '#' must be %23-encoded (a raw '#' truncates the query at the fragment)", () => {
      const { service, requested } = makeService();
      service.getGenesRecursively('594#frag');
      expect(requested).toEqual(['/cgi-bin/genegroup/all-genes-under-hierarchy?id=594%23frag']);
    });

    it("RED '594 1': the id's space must be %20-encoded", () => {
      const { service, requested } = makeService();
      service.getGenesRecursively('594 1');
      expect(requested).toEqual(['/cgi-bin/genegroup/all-genes-under-hierarchy?id=594%201']);
    });
  });
});
