// Unit spec for the genegroup canonical policy: a PURE function
// groupCanonicalHref(stateName, params, response, origin, pathname) → href | null.
// No Angular boot, no DOM — the mapping alone is under test here (the
// $transitions glue lives in canonical.run.js and is covered by the R5c
// integration tier). URLs must be built ONLY from the origin/pathname
// passed in (C7: no hard-coded hosts, no location.href).
//
// F11 Task 4 (spec f11-genegroup-path-urls.md, D5) — pre-sanctioned
// byte-form supersession: every expected report href flipped from the
// legacy fragment form (…/data/genegroup/#!/group/<id>, the param-derived
// encodeURIComponent form) to the pinned path form
// (…/data/genegroup/<resolved id> — the resolved family_new.id, digits
// verbatim, D1); the loaded/entry forms stay whatever the caller passes.
// Assertion structure and intent are verbatim (exactly-one, byte-
// exactness, null-guard family, clear-on-error); only the byte form
// changed, plus this file's new D5 cases (the response-param semantics —
// the resolved response drives the href — and the root-branch classify
// semantics, the F6-T5b analog). The path constant in the report href is
// the app's mounted genegroup path — a path, not a host; C7 (no
// location.href, no hard-coded HOST) is preserved, and the origin stays
// the passed-in one.
import groupCanonicalHref from './canonical.policy';

describe('groupCanonicalHref', () => {
  const origin = 'http://localhost:8079';
  const pathname = '/data/genegroup/';

  describe("state 'root'", () => {
    it('should return the fragment-free shell self-canonical (origin + pathname)', () => {
      expect(groupCanonicalHref('root', {}, null, origin, pathname))
        .toBe('http://localhost:8079/data/genegroup/');
    });

    it('should use exactly the origin and pathname passed in (no hard-coded host)', () => {
      expect(groupCanonicalHref('root', {}, null, 'https://www.genenames.org', '/data/genegroup/'))
        .toBe('https://www.genenames.org/data/genegroup/');
    });
  });

  // F11 Task 4 (D5, the F6-T5b analog): garbage-arrival clears; the root
  // self-canonical applies ONLY at the mounted base. The remainder of the
  // passed pathname under the mounted genegroup base is classified by
  // T2's classifyGenegroupSubpath (CONSUMED inside the policy — never
  // re-implemented here, the F6-T5b/noindex landing-admission precedent),
  // and only class 'base' (remainder '') keeps the shipped origin +
  // pathname self-canonical, byte-identical form. Every other class
  // returns null ⇒ the run block clears the tag: a garbage or
  // record-shaped URL is not the groups index and must never be
  // self-canonicalized onto a root view.
  describe("state 'root' garbage arrivals (F11 Task 4, D5 — the T5b analog)", () => {
    it('should clear (null) a garbage subpath under the mounted base (the D5 near-miss itself, genegroup edition)', () => {
      // The near-miss in THIS vocabulary: a MULTI-segment subpath
      // ('group/2' — the F6-runbook §4.1 row-7 URL whose supersession
      // D2 discloses) is class 'unparseable' (D1: "Multi-segment
      // subpaths are unparseable"), so no route seeds, otherwise('/')
      // boots to root with the address bar still at the garbage
      // pathname — the shipped root branch would return origin +
      // pathname (the garbage URL self-canonical).
      expect(groupCanonicalHref('root', {}, null, origin, '/data/genegroup/group/2'))
        .toBe(null);
    });

    it('should clear (null) multi-segment garbage under the mounted base', () => {
      expect(groupCanonicalHref('root', {}, null, origin, '/data/genegroup/a/b/c'))
        .toBe(null);
    });

    it("should clear (null) the '<N>/' trailing-empty-segment boundary under the mounted base", () => {
      // '594/' is two segments, the second empty — class 'unparseable'
      // (parseGroupSubpath rejects the empty second segment), so the
      // boundary between garbage and route-shaped is consumed, not
      // re-drawn here. D4's trailing-empty-segment boundary class.
      expect(groupCanonicalHref('root', {}, null, origin, '/data/genegroup/594/'))
        .toBe(null);
    });

    it("should clear (null) a 'group'-class remainder at root", () => {
      // A single non-empty segment is class 'group' (route-shaped — the
      // class a path-form record load seeds; the app's own
      // error/notFound handling covers bad VALUES, never this
      // classifier — the F6-D3 pin). Theoretically unreachable at root
      // (route-shaped remainders seed the report state), but degenerate
      // arrivals must never canonicalize a record-shaped URL onto a
      // root view — the F6-T5b B3 family.
      expect(groupCanonicalHref('root', {}, null, origin, '/data/genegroup/594'))
        .toBe(null);
    });

    it('should clear (null) a pathname outside the mounted base', () => {
      // The no-trailing-slash form is not under the mounted base (Apache
      // DirectorySlash redirects it anyway); a wholly foreign pathname
      // never was. Neither carries a root self-canonical.
      expect(groupCanonicalHref('root', {}, null, origin, '/data/genegroup'))
        .toBe(null);
      expect(groupCanonicalHref('root', {}, null, origin, '/some/other/path'))
        .toBe(null);
    });

    it('should re-affirm the base pathname self-canonical (byte-identical shipped form)', () => {
      // The over-narrowing guard: the mounted base itself keeps the
      // shipped origin + pathname self-canonical, byte-identical.
      expect(groupCanonicalHref('root', {}, null, origin, '/data/genegroup/'))
        .toBe('http://localhost:8079/data/genegroup/');
    });
  });

  describe("state 'report'", () => {
    // The canonical is built from the RESOLVED response (response.data.
    // groupID), never from URL params, so every arrival form of the same
    // group produces a byte-identical path-form href by construction
    // (D5): the legacy fragment load, the path-URL load and the in-app
    // transition all dedupe onto the one pinned form.
    const group594Response = { data: { groupID: 594 } };

    it('should return the group self-canonical', () => {
      expect(groupCanonicalHref('report', { groupId: '594' }, group594Response, origin, pathname))
        .toBe('http://localhost:8079/data/genegroup/594');
    });

    it('should be identity for integer group ids', () => {
      expect(groupCanonicalHref('report', { groupId: 5 }, { data: { groupID: 5 } }, origin, pathname))
        .toBe('http://localhost:8079/data/genegroup/5');
    });

    it('should emit the RESOLVED id, never the URL param, when the two differ', () => {
      // D5's resolved-id builder: the href is built from the RESOLVED
      // groupID plus the mounted base path, never from the entry URL, so
      // a params id differing from the resolved id must emit the RESOLVED
      // one — the dedupe-by-construction the group-canonical harness's
      // path-form cases pin against the live stack.
      expect(groupCanonicalHref('report', { groupId: '999' }, group594Response, origin, pathname))
        .toBe('http://localhost:8079/data/genegroup/594');
    });

    it('should keep the id byte-form un-encoded (digits verbatim, never encodeURIComponent)', () => {
      // D1: the id is family_new.id — an int PK, digits — concatenated
      // verbatim; the shipped encodeURIComponent behaviour is superseded
      // by the resolved-id builder (pre-sanctioned supersession). No
      // percent-encoding may appear in the emitted href.
      const href = groupCanonicalHref('report', { groupId: '594' }, group594Response, origin, pathname);
      expect(href).toContain('/data/genegroup/594');
      expect(href).not.toContain('%');
    });

    it('should build only from the passed origin (no hard-coded host)', () => {
      expect(groupCanonicalHref('report', { groupId: '594' }, group594Response, 'https://www.genenames.org', '/data/genegroup/'))
        .toBe('https://www.genenames.org/data/genegroup/594');
    });

    it('should ignore the pathname (arrival-form-independent byte-stability)', () => {
      // The report href is deliberately NOT pathname-derived: a legacy
      // fragment load still sits on the shell base at transition time
      // while a path-URL load sits at the record URL — only origin + the
      // mounted base path + the resolved id is byte-stable across every
      // arrival form (D5; the F6-D5 rationale carried over, group-route
      // edition).
      expect(groupCanonicalHref('report', { groupId: '594' }, group594Response, origin, '/data/genegroup/'))
        .toBe('http://localhost:8079/data/genegroup/594');
      expect(groupCanonicalHref('report', { groupId: '594' }, group594Response, origin, '/data/genegroup/594'))
        .toBe('http://localhost:8079/data/genegroup/594');
    });
  });

  // Null-guard family, extended by D5: a report state without its own
  // route param is a malformed transition, and a report state whose
  // resolve produced no usable data (the CGI 204 soft-404, an absent
  // response, a data-less payload) must never be canonicalized — the
  // policy must answer null (⇒ caller clears) rather than throw or emit.
  // Mirrors symbol-report's family.
  describe("state 'report' null-guard family (param + resolved data)", () => {
    const group594Response = { data: { groupID: 594 } };

    it('should return null when params is undefined', () => {
      expect(groupCanonicalHref('report', undefined, group594Response, origin, pathname)).toBe(null);
    });

    it('should return null when params is the empty object', () => {
      expect(groupCanonicalHref('report', {}, group594Response, origin, pathname)).toBe(null);
    });

    it("should return null when params has no groupId key", () => {
      expect(groupCanonicalHref('report', { something: 'else' }, group594Response, origin, pathname)).toBe(null);
    });

    it('should return null when the response is absent', () => {
      // The run block passes undefined for every non-report state, and a
      // report transition can never legitimately land without its
      // resolve — but the policy guards it anyway: null ⇒ clear, never
      // a crash.
      expect(groupCanonicalHref('report', { groupId: '594' }, undefined, origin, pathname)).toBe(null);
      expect(groupCanonicalHref('report', { groupId: '594' }, null, origin, pathname)).toBe(null);
    });

    it('should return null when response.data is falsy (204 notFound soft-404)', () => {
      // The 204 resolve lands here already (soft-404 INSIDE the report
      // state) — the transition-time clear (D5). ReportCtrl's own 204
      // clear stays as defense-in-depth (D5's letter: removing it would
      // reopen reviewed controller code for no gain).
      expect(groupCanonicalHref('report', { groupId: '999999999' }, { data: null }, origin, pathname)).toBe(null);
    });

    it('should return null when response.data is truthy but lacks groupID (the UNDEFINED guard)', () => {
      // The 'UNDEFINED' trap (the F6-D5 family, R7 backlog item 5):
      // String() coerces an ABSENT member to the truthy string
      // 'UNDEFINED', which a !id check on the coerced value can never
      // catch — the raw member must be guarded BEFORE the coercion. A
      // naive builder would emit …/genegroup/UNDEFINED here; this pin is
      // the binding test against it.
      const noIdData = { data: {} };
      expect(groupCanonicalHref('report', { groupId: '594' }, noIdData, origin, pathname)).toBe(null);
    });
  });

  describe("state 'error'", () => {
    it('should return null (caller must clear any existing tag)', () => {
      expect(groupCanonicalHref('error', { error: 'anything' }, null, origin, pathname)).toBe(null);
    });
  });

  describe('unknown states', () => {
    it('should return null for any other state name', () => {
      expect(groupCanonicalHref('somewhere', {}, null, origin, pathname)).toBe(null);
    });

    it('should return null even for a state carrying report-like params and response', () => {
      const response = { data: { groupID: 594 } };
      expect(groupCanonicalHref('other.report', { groupId: '594' }, response, origin, pathname)).toBe(null);
    });
  });
});
