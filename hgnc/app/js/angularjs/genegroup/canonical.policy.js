// Pure policy for the genegroup app's canonical links: maps a ui-router
// state to the canonical href, or null when NO canonical may exist (the
// caller must then CLEAR any existing tag — absence is ensured, not merely
// left stale).
//
// Deliberately free of Angular and of the DOM so the mapping is unit-testable
// without a boot; the $transitions glue lives in canonical.run.js. URLs are
// built ONLY from the origin passed in (plus, for the root self-canonical,
// the pathname) — C7: never location.href, never a hard-coded host.
//
// F11 (spec f11-genegroup-path-urls.md, D5, Task 4): the report href
// flipped from the legacy fragment form (origin + pathname +
// '#!/group/' + encodeURIComponent(params.groupId)) to the pinned PATH
// form (D1 shape) — origin + the app's mounted genegroup base + the
// RESOLVED family_new.id. The flip is deliberately NOT pathname-derived:
// the Task-2 path-bridge leaves a path-form load's pathname at the record
// URL while a legacy fragment load still sits on the shell base at
// transition time, so only origin + a path constant + the resolved id is
// byte-stable across every arrival form (the F6-D5 rationale, group-route
// edition). The path constant is a PATH, not a host — C7's host half is
// untouched.
//
// The group's authoritative id is taken from the RESOLVED response
// (response.data.groupID), never from URL params, so any arrival form of
// the same group produces a byte-identical href by construction (one URL
// per group = the bare-id path form only, D1). The id is concatenated
// verbatim as digits — no encodeURIComponent; the shipped encodeURIComponent
// behaviour is superseded by the resolved-id builder (pre-sanctioned).
// A 204 / data-less resolve lands in the null-guard family below → null ⇒
// the caller clears at transition time (the soft-404 must never be
// canonicalized), with ReportCtrl's own 204 clear kept as defense-in-depth
// (D5: idempotent; removing it would reopen reviewed controller code for
// no gain).
import { GENEGROUP_BASE_PATH, classifyGenegroupSubpath } from './path-bridge.policy';

// (GENEGROUP_BASE_PATH is imported, never re-declared — the D8 shape from
// day one: the mounted base is exported by the path-bridge policy and
// consumed here, so no new CR-3-class base-path-literal carry-in is
// created. It is a PATH, not a host — C7: a path, never a host; the
// origin always stays the passed-in one.)

export default function groupCanonicalHref(stateName, params, response, origin, pathname) {
  switch (stateName) {
    case 'root': {
      // F11 Task 4 (D5, the F6-T5b analog): garbage-arrival CLEARS; the
      // root self-canonical applies ONLY at the mounted base. The
      // remainder of the passed pathname under the mounted genegroup
      // base is classified by T2's classifyGenegroupSubpath (CONSUMED
      // here, never re-implemented — the noindex landing-admission
      // precedent), and only class 'base' (remainder '') keeps the
      // shipped origin + pathname self-canonical, byte-identical form.
      // Every other class returns null ⇒ the caller clears the tag: a
      // garbage URL is not the groups index and must never be
      // self-canonicalized (never canonicalize a record-shaped or
      // garbage URL onto a root view):
      //   - 'group' (a single non-empty segment — the class a path-form
      //     record load seeds): route-shaped remainders at root
      //     (theoretically unreachable — they seed the report state)
      //     never canonicalize a record-shaped URL onto a root view.
      //   - 'unparseable' covers multi-segment subpaths (the F6-runbook
      //     §4.1 row-7 class whose supersession D2 discloses) and the
      //     '<N>/' trailing-empty-segment boundary — D4's garbage class.
      //   - a pathname not under the mounted base (e.g. the no-trailing-
      //     slash form Apache DirectorySlash redirects anyway) yields a
      //     null remainder, which classifyGenegroupSubpath itself
      //     classifies 'unparseable' (non-string input) — consumed, not
      //     approximated.
      // Why NOT the full pathBridgeDecision: its basePath derivation
      // takes the pathname verbatim whenever a hash is present, so a
      // fragment-carrying garbage pathname would derive a base and re-
      // enter the near-miss one level deeper. Classification of the
      // remainder under the MOUNTED base is hash-independent and keys on
      // exactly the pathname.
      const mountedRemainder = typeof pathname === 'string' && pathname.indexOf(GENEGROUP_BASE_PATH) === 0
        ? pathname.slice(GENEGROUP_BASE_PATH.length)
        : null;
      return classifyGenegroupSubpath(mountedRemainder) === 'base' ? origin + pathname : null;
    }
    case 'report': {
      // Null-guard family: a report state without its own route param is a
      // malformed transition — clear rather than emit (mirrors symbol-
      // report's family; a '#!/group/undefined' href must never leak).
      if (!params?.groupId) {
        return null;
      }
      // Guard the RAW id member BEFORE the String coercion: String()
      // coerces an ABSENT member to the truthy string 'UNDEFINED',
      // which a !id check on the coerced value could never catch (the
      // 'UNDEFINED' trap — the explicit guard pinned as R7 backlog item
      // 5; the F6-D5 family). A 204 also lands here (response.data
      // falsy) → null ⇒ the caller clears at transition time (the
      // soft-404 must never be canonicalized).
      if (!response?.data?.groupID) {
        return null;
      }
      // F11 D5 (D1 shape): the pinned path form. Pathname is deliberately
      // unused here — arrival-form-independent by construction, so every
      // arrival form of the same group dedupes byte-identically
      // whichever way the visitor landed. The id concatenates verbatim
      // as digits (D1: no encoding concern).
      return origin + GENEGROUP_BASE_PATH + String(response.data.groupID);
    }
    default:
      // 'error' and any unknown state: emitting would canonicalize an error
      // page (PRD non-goal: actively harmful) — signal the caller to clear.
      return null;
  }
}
