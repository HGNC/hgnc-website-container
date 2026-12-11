// eleventy/config-guards.js — F2b Task 4: the canonical-base guard, moved
// behaviour-identical from .eleventy.js (the [F2b] "config-guards" move of
// record; pinned by test/config-guards.test.js).
//
// Canonical base provenance (C2): the absolute base for every emitted
// canonical href. Strict shape (scheme + host[:port] only) — anything looser
// lets values containing quotes, userinfo, whitespace or newlines through,
// and those break out of the href attribute. Deliberately duplicated from
// gulpfile.js (defence in depth, SA-P2 lineage): the gulp task validates
// before spawning, this config re-validates the spawned child's environment.

// Provenance firewall (the 2026-10-15 lesson): the Eleventy child reads ONLY
// ELEVENTY_CANONICAL_BASE_URL — never CANONICAL_BASE_URL (the dev-container
// literal http://localhost:8079) — so even a bare `node_modules/.bin/eleventy`
// run outside the gulp wrapper cannot silently inherit the dev base and bake
// localhost canonicals into a dist-staged build.
const CANONICAL_BASE_ENV_VAR = "ELEVENTY_CANONICAL_BASE_URL";

// Scheme + host[:port] only: no path, query, fragment, userinfo, whitespace
// or quotes can survive this shape.
const CANONICAL_BASE_PATTERN = /^https?:\/\/[A-Za-z0-9.-]+(:[0-9]+)?$/;

// Returns the abort-the-build error string for a missing/invalid base, or
// null when the base is valid. The build must fail loud rather than bake
// broken canonicals into 184 pages.
function canonicalBaseError(envVar, base) {
  if (!base || !CANONICAL_BASE_PATTERN.test(base)) {
    return (
      "ERROR: " +
      envVar +
      " is missing or invalid - expected scheme + host[:port] only, no path, query, userinfo, whitespace or quotes (e.g. https://example.org or http://localhost:8079); got: '" +
      base +
      "'"
    );
  }
  return null;
}

module.exports = {
  CANONICAL_BASE_ENV_VAR,
  CANONICAL_BASE_PATTERN,
  canonicalBaseError,
};
