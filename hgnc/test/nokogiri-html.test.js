// F2b Task 2 — the Nokogiri HTML-fragment layer (nokogiri-html).
//
// One test per authored synthetic case under test/golden/cases/nokogiri/:
// serializeXhtmlChildren(parseBodyChildren(input)) must equal the
// Ruby-generated expected file byte-for-byte. The expected files are the
// output of the exact expression app/_plugins/tocGenerator.rb ends with —
// Nokogiri::HTML(input).css('body').children.to_xhtml(indent:3,
// indent_text:" ") — captured in-container by `sh test/golden/capture.sh
// cases` (Nokogiri 1.19.6 / libxml2 2.13.9; never hand-edited). No mocks:
// every expected value is the real implementation's own output (spec F2b
// Testing Strategy).
//
// Case-suite coverage (one or more cases per libxml2 2.13.9 / Nokogiri 1.19.6
// rule): element-only indentation (3 spaces x depth, \n before each child and
// the end tag), mixed content verbatim, blank-node dropping at
// html/head/body level only (when the parent has no children yet), the
// implied <p> for leading body-level text, text-node adjacency at top level,
// text escaping (& < > only), attribute serialization (lowercase names,
// source order, double quotes, value escaping, valueless -> name="", the
// boolean-attribute quirk disabled -> disabled="disabled"), void " />" vs
// non-void open+close, entity decoding (named HTML4 table, numeric dec/hex,
// lenient no-semicolon numeric refs, unknown -> literal, invalid codepoints
// dropped), comments (verbatim; \n but no indent as element-only children),
// head-ish elements routed out of body before it opens, script/style CDATA
// (raw text, ]]> split, inline form inside mixed parents), pre content,
// libxml2 auto-close rules (p before blocks, li, dt/dd asymmetry, tr/td/th,
// a in a), stray end tags, tables without implied tbody, uppercase tags.

const { test, describe } = require("node:test");
const assert = require("node:assert/strict");
const { existsSync, readdirSync, readFileSync } = require("node:fs");
const path = require("node:path");

const {
  parseBodyChildren,
  serializeXhtmlChildren,
} = require("../eleventy/nokogiri-html");

const CASES_DIR = path.join(__dirname, "golden", "cases", "nokogiri");
const EXPECTED_DIR = path.join(__dirname, "fixtures", "nokogiri-cases");
const CASE_SUFFIX = ".in.html";
const EXPECTED_SUFFIX = ".expected.html";

// Authored case names (test/golden/cases/nokogiri/<case>.in.html), sorted.
// Returns [] when the dir is absent so the 1:1 assertion fails behaviorally
// instead of crashing (spec F2b "RED discipline").
function listCaseNames() {
  if (!existsSync(CASES_DIR)) {
    return [];
  }
  return readdirSync(CASES_DIR)
    .filter((name) => name.endsWith(CASE_SUFFIX))
    .map((name) => name.slice(0, -CASE_SUFFIX.length))
    .sort();
}

describe("nokogiri-cases", () => {
  const caseNames = listCaseNames();

  test("nokogiri-cases: authored inputs and Ruby-generated expected files match 1:1 and number at least 40", () => {
    assert.ok(
      caseNames.length >= 40,
      `expected at least 40 authored nokogiri cases, found ${caseNames.length}`
    );
    const expectedNames = existsSync(EXPECTED_DIR)
      ? readdirSync(EXPECTED_DIR)
          .filter((name) => name.endsWith(EXPECTED_SUFFIX))
          .map((name) => name.slice(0, -EXPECTED_SUFFIX.length))
          .sort()
      : [];
    assert.deepEqual(
      expectedNames,
      caseNames,
      "authored case inputs (test/golden/cases/nokogiri/*.in.html) and generated expected files (test/fixtures/nokogiri-cases/<case>.expected.html) differ - run: docker exec hgnc-webserver-dev sh -c 'cd /var/www/hgnc && sh test/golden/capture.sh cases'"
    );
  });

  // One test per case: the whole-output byte assertion. Cases whose expected
  // output is the empty string (e.g. blank-only-input) pin libxml2 dropping
  // everything before the body opens.
  for (const name of caseNames) {
    test(`nokogiri-cases: ${name}`, () => {
      const input = readFileSync(
        path.join(CASES_DIR, name + CASE_SUFFIX),
        "utf8"
      );
      const expected = readFileSync(
        path.join(EXPECTED_DIR, name + EXPECTED_SUFFIX),
        "utf8"
      );
      assert.equal(serializeXhtmlChildren(parseBodyChildren(input)), expected);
    });
  }
});

describe("nokogiri-html: node shape contract", () => {
  // The spec's fixed node representation (Project Structure): plain objects
  // { type: "element" | "text" | "comment", name, attrs: [[name, value]],
  // children: [...] } with text/comment nodes carrying `text`. Pinned so the
  // two exported functions can be tested and composed independently.
  test("nokogiri-html: parseBodyChildren returns plain spec-shaped nodes", () => {
    assert.deepEqual(parseBodyChildren('<div class="a">x<!--c--></div>'), [
      {
        type: "element",
        name: "div",
        attrs: [["class", "a"]],
        children: [
          { type: "text", text: "x" },
          { type: "comment", text: "c" },
        ],
      },
    ]);
  });

  test("nokogiri-html: serializeXhtmlChildren renders a hand-built node tree", () => {
    assert.equal(
      serializeXhtmlChildren([
        {
          type: "element",
          name: "div",
          attrs: [],
          children: [
            {
              type: "element",
              name: "p",
              attrs: [["id", "x"]],
              children: [{ type: "text", text: "a" }],
            },
          ],
        },
        { type: "comment", text: " t " },
      ]),
      '<div>\n   <p id="x">a</p>\n</div><!-- t -->'
    );
  });

  test("nokogiri-html: parseBodyChildren/serializeXhtmlChildren are the pair the port composes", () => {
    // The tocGenerator port (Task 3) parses the whole content, rewrites it,
    // and re-serializes body children; a minimal round trip proves the pair
    // agrees on the node representation.
    const html = "<p>a</p>tail";
    assert.equal(serializeXhtmlChildren(parseBodyChildren(html)), html);
  });
});
