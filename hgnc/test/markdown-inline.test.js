// F2b Task 5a — the kramdown-compat markdown factory: inline-level classes
// (K1/K2/K5/K13/K14).
//
// One test per authored synthetic case under
// test/golden/cases/kramdown/inline-*.md: createMarkdown().render(source)
// must equal the Ruby-generated expected file byte-for-byte. The expected
// files are kramdown 2.5.2's own output (through Jekyll 4.4.1's converter —
// the GFM parser, Jekyll's default input) captured in-container by `sh
// test/golden/capture.sh cases` (never hand-edited). The rendered source is
// the CAPTURED <case>.source.md — the byte-exact post-Liquid string the
// converter saw (the authored file carries an empty front matter so the
// case body is copied verbatim by capture.sh). No mocks: every expected
// value is the real implementation's own output (spec F2b Testing
// Strategy).
//
// Case coverage (one or more cases per class, all SINGLE-BLOCK per the
// spec's case-authoring constraints — no K3/K4 text constructs, no <hr>,
// no K6+ block constructs; the blank-line runs that would pull in K6 are
// avoided by putting the paragraph directly after the header line):
//   K1  blank-only source -> "\n" (inline-blank; the 80 real blank
//       sources are all 0-byte -> "\n" — the leading-whitespace variants
//       cannot be captured: Jekyll's reader strips leading whitespace,
//       so they collapse to the empty source)
//   K2  header ids: markdown-it-anchor reconfigured (tabIndex: false,
//       kramdown-parser-gfm 1.1.0's slug algorithm, dedupe via
//       uniqueSlugStartIndex: 1) — amp leaves "--", ":" stripped,
//       "_" kept, duplicate header text -> "-1"
//   K5  raw inline tag forms in paragraph context: <br>/<br/> ->
//       <br /> (bare/slash/already-normal), single-line <img ...> ->
//       <img ... /> (bare/already-normal); <hr> forms are DEFERRED to
//       Tasks 6-8 (block-classified in both parsers)
//   K13 markdown hard break: two trailing spaces + newline -> <br />\n
//       (the leading soft newline line pins markdown-it's softbreak "\n"
//       as already kramdown-equal)
//   K14 markdown image syntax: ![alt](src "title") -> <img src alt title
//       /> in kramdown's attribute order (titled and empty-alt forms)

const { test, describe } = require("node:test");
const assert = require("node:assert/strict");
const { existsSync, readdirSync, readFileSync } = require("node:fs");
const path = require("node:path");

const { createMarkdown } = require("../eleventy/markdown");

const CASES_DIR = path.join(__dirname, "golden", "cases", "kramdown");
const FIXTURES_DIR = path.join(__dirname, "fixtures", "kramdown-cases");
const PREFIX = "inline-";
const CASE_SUFFIX = ".md";
const SOURCE_SUFFIX = ".source.md";
const EXPECTED_SUFFIX = ".expected.html";

// loadCases(prefix) — one entry per authored case (test/golden/cases/
// kramdown/<prefix>*.md): { name, source, expected }. The source and the
// expected come from the CAPTURED pair under test/fixtures/kramdown-cases/
// (the Ruby implementations' own in/out — the authored file is the
// authoring artifact, its front matter is not part of the rendered input).
// Returns [] when the dir is absent so the 1:1 assertion below fails
// behaviorally instead of crashing (spec F2b "RED discipline", the
// nokogiri-html.test.js shape).
function loadCases(prefix) {
  if (!existsSync(CASES_DIR)) {
    return [];
  }
  return readdirSync(CASES_DIR)
    .filter(
      (name) =>
        name.startsWith(prefix) && name.endsWith(CASE_SUFFIX)
    )
    .sort()
    .map((name) => {
      const caseName = name.slice(0, -CASE_SUFFIX.length);
      return {
        name: caseName,
        source: readFileSync(
          path.join(FIXTURES_DIR, caseName + SOURCE_SUFFIX),
          "utf8"
        ),
        expected: readFileSync(
          path.join(FIXTURES_DIR, caseName + EXPECTED_SUFFIX),
          "utf8"
        ),
      };
    });
}

describe("kramdown-cases: inline-*", () => {
  const cases = loadCases(PREFIX);

  test("kramdown-cases: authored inputs and Ruby-generated expected files match 1:1", () => {
    assert.ok(
      cases.length >= 1,
      `expected at least 1 authored inline-* case, found ${cases.length}`
    );
    // The fixtures dir is shared by every kramdown case prefix (inline-*
    // from Task 5a, typo-*/escape-* from Task 5b and the later tasks):
    // each test file owns its own prefix, so this 1:1 check enumerates
    // only this file's expected files. (2026-12-14 Task 5b amendment,
    // user decision of record.)
    const expectedNames = existsSync(FIXTURES_DIR)
      ? readdirSync(FIXTURES_DIR)
          .filter(
            (name) =>
              name.startsWith(PREFIX) && name.endsWith(EXPECTED_SUFFIX)
          )
          .map((name) => name.slice(0, -EXPECTED_SUFFIX.length))
          .sort()
      : [];
    assert.deepEqual(
      expectedNames,
      cases.map((c) => c.name),
      "authored case inputs (test/golden/cases/kramdown/inline-*.md) and generated expected files (test/fixtures/kramdown-cases/<case>.expected.html) differ - run: docker exec hgnc-webserver-dev sh -c 'cd /var/www/hgnc && sh test/golden/capture.sh cases'"
    );
  });

  // One test per case: the whole-output byte assertion. Cases already
  // kramdown-equal under a plain markdown-it (the already-normal <br />/
  // <img ... /> forms) pin that the compat layer does not disturb them.
  for (const c of cases) {
    test(`kramdown-cases: ${c.name}`, () => {
      assert.equal(createMarkdown().render(c.source), c.expected);
    });
  }
});
