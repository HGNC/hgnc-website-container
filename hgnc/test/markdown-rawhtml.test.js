// F2b Task 7 — the kramdown-compat markdown factory: raw-HTML structure
// (K9 — kramdown's block/span classification of raw HTML).
//
// One test per authored synthetic case under
// test/golden/cases/kramdown/rawhtml-struct-*.md: createMarkdown().render(source)
// must equal the Ruby-generated expected file byte-for-byte. The expected
// files are kramdown 2.5.2's own output (through Jekyll 4.4.1's converter
// — the GFM parser, Jekyll's default input) captured in-container by
// `sh test/golden/capture.sh cases` (never hand-edited). The rendered
// source is the CAPTURED <case>.source.md — the byte-exact post-Liquid
// string the converter saw (the authored file carries an empty front
// matter so the case body is copied verbatim by capture.sh). No mocks:
// every expected value is the real implementation's own output (spec F2b
// Testing Strategy).
//
// K9's rule of record (the pinned oracle facts, kramdown 2.5.2 with
// Jekyll 4.4.1's effective options — parse_block_html=false,
// parse_span_html=true): a line starting with a tag whose name is NOT in
// kramdown's HTML_SPAN_ELEMENTS (parser/html.rb:60 — known block tags AND
// unknown/custom tags) opens a block-level raw HTML element that runs to
// its matching close tag (same line or any later line, blank lines inside
// are literal, EOF auto-closes); its content is RAW — no markdown, no
// span parsing, no typography, text escaped &<> only; script/style bodies
// are verbatim; after the close tag the rest of the line is parsed fresh;
// a span-element tag at line start is paragraph content. Cases that were
// already green under the Task-6 factory (markdown-it's own html_block
// passes raw bytes through verbatim, which coincides with kramdown for
// shapes without &<>, without a post-close tail and with the close tag
// followed by a blank line/EOF) are justified REGRESSION PINS below —
// they pin the byte-form of the class so a later refactor that disturbs
// it goes red here, not in the page gate.
//
// Case coverage (each case isolates the oracle fact it pins):
//   fact 1  block tag at a block boundary:
//       rawhtml-struct-block-close-later (close tag on a later line;
//       JUSTIFIED PIN — the raw bytes coincide with markdown-it's type-6
//       html_block swallow, but the case pins that the close-later-line
//       structure stays byte-exact), rawhtml-struct-unknown-tag (an
//       unknown/custom tag like <bucket-list> is a block element and the
//       line after its close tag is parsed as markdown, not swallowed to
//       the next blank line), rawhtml-struct-blank-inside (blank lines
//       inside a raw element are literal content), rawhtml-struct-
//       unclosed-eof (no close tag: runs to EOF and is auto-closed)
//   fact 2  raw content is text-escaped &<> only:
//       rawhtml-struct-raw-escape (a & b < c inside <div>), pre-escape
//       (the same inside <pre>), nested-tags (text between nested tags
//       escapes, the tag text itself passes through — the K10
//       re-serialization side is Task 8)
//   fact 3  after the close tag the rest of the line is parsed fresh:
//       rawhtml-struct-block-close-tail (<p>a</p> *em*), block-then-span
//       (the about/pjm shape: <p>…</p> newline <a …> — markdown-it's
//       type-6 html block swallows the second line, kramdown makes it a
//       paragraph)
//   fact 4  script/style/comments:
//       rawhtml-struct-script-verbatim (script body verbatim, NOT
//       escaped, and the line terminator after </script> is an extra
//       blank — kramdown skips the TRAILING_WHITESPACE scan for
//       script/style so it becomes a :blank), comment-single /
//       comment-multiline (a block comment is verbatim + "\n" and the
//       next line is a new block; JUSTIFIED PINS — markdown-it's own
//       type-2 html_block emits the same bytes)
//   fact 5  span-element tag at line start is paragraph content:
//       rawhtml-struct-span-linestart (an open tag alone on its line is
//       paragraph content, not markdown-it's type-7 html block)
//   fact 6  paragraph interruption (kramdown's LAZY_END /
//       PARAGRAPH_END_GFM): a line starting with a tag whose name is
//       outside HTML_SPAN_ELEMENTS ∪ {script} ENDS the paragraph
//       (rawhtml-struct-para-interrupt); a comment, a script line or a
//       span-element tag does NOT — it becomes span content inside the
//       <p> (para-comment, para-script; para-span is the span-tag form,
//       a JUSTIFIED PIN — markdown-it already continues the paragraph
//       there)
//   fact 7  span context: a block-element tag mid-paragraph is escaped
//       as text (rawhtml-struct-span-escape); an unmatched block close
//       tag at line start joins the paragraph (rawhtml-struct-stray-
//       close — kramdown re-parses the line as a paragraph and appends
//       it to the preceding :p)
//   fact 9  containers apply the same per-line rules:
//       rawhtml-struct-list-interrupt (a block tag line ends the list;
//       JUSTIFIED PIN — markdown-it's html_block alt chain already ends
//       it and the bytes coincide), rawhtml-struct-bq-div (a raw block
//       inside a blockquote is indented like any other child)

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
// markdown-inline.test.js / markdown-blocks.test.js shape).
function loadCases(prefix) {
  if (!existsSync(CASES_DIR)) {
    return [];
  }
  // Sort by the case NAME, not the file name (the markdown-blocks.test.js
  // note: the two orders differ for names that are prefixes of each
  // other, and the integrity test below sorts the expected-file names the
  // same way).
  return readdirSync(CASES_DIR)
    .filter(
      (name) =>
        name.startsWith(prefix) && name.endsWith(CASE_SUFFIX)
    )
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
    })
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
}

// One describe per prefix with its own 1:1 integrity test + one test per
// case (the whole-output byte assertion). The integrity test is
// prefix-scoped to rawhtml-struct- (the Task 5b amendment (a): an
// unscoped enumeration is tripped by every other task's fixtures).
describe("kramdown-cases: rawhtml-struct-*", () => {
  const cases = loadCases("rawhtml-struct-");

  test("kramdown-cases: authored inputs and Ruby-generated expected files match 1:1", () => {
    assert.ok(
      cases.length >= 1,
      `expected at least 1 authored rawhtml-struct-*.md case, found ${cases.length}`
    );
    const expectedNames = existsSync(FIXTURES_DIR)
      ? readdirSync(FIXTURES_DIR)
          .filter((name) => name.endsWith(EXPECTED_SUFFIX))
          .map((name) => name.slice(0, -EXPECTED_SUFFIX.length))
          .filter((name) => name.startsWith("rawhtml-struct-"))
          .sort()
      : [];
    assert.deepEqual(
      expectedNames,
      cases.map((c) => c.name),
      "authored case inputs (test/golden/cases/kramdown/" +
        "rawhtml-struct-*.md) and generated expected files (test/fixtures/kramdown-cases/<case>.expected.html) differ - run: docker exec hgnc-webserver-dev sh -c 'cd /var/www/hgnc && sh test/golden/capture.sh cases'"
    );
  });

  for (const c of cases) {
    test(`kramdown-cases: ${c.name}`, () => {
      assert.equal(createMarkdown().render(c.source), c.expected);
    });
  }
});
