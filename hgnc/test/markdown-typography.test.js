// F2b Task 5b — the kramdown-compat markdown factory: typography and text
// escaping classes (K3/K4).
//
// One test per authored synthetic case under
// test/golden/cases/kramdown/typo-*.md and escape-*.md:
// createMarkdown().render(source) must equal the Ruby-generated expected
// file byte-for-byte. The expected files are kramdown 2.5.2's own output
// (through Jekyll 4.4.1's converter — the GFM parser, Jekyll's default
// input) captured in-container by `sh test/golden/capture.sh cases` (never
// hand-edited). The rendered source is the CAPTURED <case>.source.md —
// the byte-exact post-Liquid string the converter saw (the authored file
// carries an empty front matter so the case body is copied verbatim by
// capture.sh). No mocks: every expected value is the real implementation's
// own output (spec F2b Testing Strategy).
//
// Case coverage (all SINGLE-BLOCK per the spec's case-authoring
// constraints — one paragraph, no K5/K6+ constructs):
//   K3  smart quotes (kramdown parser/kramdown/smart_quotes.rb): quote
//       pairs (typo-quote-single-pair, typo-quote-double-pair), apostrophe
//       after a word (typo-apostrophe-word) / after a space + the decade
//       '80s form (typo-apostrophe-space), the ambiguous leading quote
//       not followed by a word character taking the CLOSING form
//       (typo-quote-ambiguous)
//   K3  typographic symbols (typographic_symbol.rb): ellipsis before a
//       digit (typo-ellipsis-digit) and before a trailing dot
//       (typo-ellipsis-trailing), ' -- ' (typo-dash-spaced), '---'
//       (typo-emdash), 'x--y' (typo-dash-inner)
//   K3  non-disturbance: kramdown leaves '(c)' and '+-' literal —
//       markdown-it's typographer option would convert them (typo-literal-
//       markers pins that the port never disturbs them)
//   K4  text escaping (kramdown utils/html.rb escape_html :text): bare
//       '&' (escape-amp-bare), entities render as characters (escape-
//       entity), '<' + space (escape-lt-space), the escaped '"' and the
//       &quot; entity both stay unescaped '"' (escape-quote-literal), the
//       escape-set edge '\%22' stays literal — kramdown's escaped-char
//       set has no '%' while markdown-it's does (escape-percent-escape)
//   K4  attribute-context parity: a link href's '&' -> '&amp;'
//       (escape-link-amp — kramdown's :attribute escape, unchanged)

const { test, describe } = require("node:test");
const assert = require("node:assert/strict");
const { existsSync, readdirSync, readFileSync } = require("node:fs");
const path = require("node:path");

const { createMarkdown } = require("../eleventy/markdown");

const CASES_DIR = path.join(__dirname, "golden", "cases", "kramdown");
const FIXTURES_DIR = path.join(__dirname, "fixtures", "kramdown-cases");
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
// markdown-inline.test.js / nokogiri-html.test.js shape).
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

// One describe per prefix, each with its own 1:1 integrity test + one test
// per case (the whole-output byte assertion). Cases already kramdown-equal
// under plain markdown-it (typo-literal-markers, escape-amp-bare,
// escape-entity, escape-lt-space, escape-link-amp) pin that the compat
// layer does not disturb them.
function describeCases(prefix) {
  describe(`kramdown-cases: ${prefix}*`, () => {
    const cases = loadCases(prefix);

    test("kramdown-cases: authored inputs and Ruby-generated expected files match 1:1", () => {
      assert.ok(
        cases.length >= 1,
        `expected at least 1 authored ${prefix}*.md case, found ${cases.length}`
      );
      const expectedNames = existsSync(FIXTURES_DIR)
        ? readdirSync(FIXTURES_DIR)
            .filter((name) => name.endsWith(EXPECTED_SUFFIX))
            .map((name) => name.slice(0, -EXPECTED_SUFFIX.length))
            .filter((name) => name.startsWith(prefix))
            .sort()
        : [];
      assert.deepEqual(
        expectedNames,
        cases.map((c) => c.name),
        "authored case inputs (test/golden/cases/kramdown/" +
          prefix +
          "*.md) and generated expected files (test/fixtures/kramdown-cases/<case>.expected.html) differ - run: docker exec hgnc-webserver-dev sh -c 'cd /var/www/hgnc && sh test/golden/capture.sh cases'"
      );
    });

    for (const c of cases) {
      test(`kramdown-cases: ${c.name}`, () => {
        assert.equal(createMarkdown().render(c.source), c.expected);
      });
    }
  });
}

describeCases("typo-");
describeCases("escape-");
