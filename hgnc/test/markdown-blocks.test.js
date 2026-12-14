// F2b Task 6 — the kramdown-compat markdown factory: block classes
// (K6 layout, K7 tables + trailing IAL, K8 definition lists).
//
// One test per authored synthetic case under
// test/golden/cases/kramdown/blocks-*.md: createMarkdown().render(source)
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
// Case coverage (each case isolates the construct it pins so a failure
// localizes to K6, K7 or K8 — the spec's case-authoring constraint):
//   K6  block layout (kramdown converter/html.rb: "\n" after every block
//       plus one per following blank-line run — its :blank elements —
//       trailing blank runs, indented inside containers, 2-space nesting
//       for list items/blockquotes/tables/dl):
//       blocks-para-blank (one blank run between paragraphs),
//       blocks-para-blank-run (a multi-line blank run still emits one
//       "\n" — kramdown merges blank runs into one :blank),
//       blocks-trailing-blank (a trailing blank run adds one "\n";
//       leading runs are uncapturable — Jekyll's reader strips leading
//       blank lines, the Task 5a note), blocks-header-para (blank run
//       after a header), blocks-codeblock (a block whose layout both
//       parsers already agree on — pins that the K6 renderer takeover
//       does not disturb it), blocks-hr (thematic break with blank runs
//       around it), blocks-ul-tight / blocks-ul-loose / blocks-ul-nested
//       (2-space nesting, the tight one-line <li>, the loose
//       <li>/<p> form, the "\n" joiner between a tight item's inline
//       content and its nested list), blocks-ol-tight, blocks-list-para
//       (the blank gap after a container block), blocks-bq-para
//       (blockquote nesting + root gap), blocks-bq-inner-blank (the
//       empty line between paragraphs inside a blockquote — the
//       help/hcop form)
//   K7  tables (kramdown parser/kramdown/table.rb + converter/html.rb):
//       the indented <table>/<thead>/<tbody> form (blocks-table-plain),
//       alignment styles with the space after the colon
//       (blocks-table-align), the "="-row footer separator that closes
//       the tbody without adding a row (blocks-table-fsep — the
//       2014-01-08 announcement form), the trailing inline attribute
//       list {: class="zebra" } attached to the table
//       (blocks-table-ial — the corpus form), empty cells render as
//       U+00A0 (blocks-table-empty-cell — entity_to_str(ENTITY_NBSP)
//       under entity_output :as_char in a UTF-8 document)
//   K7  the trailing IAL on a paragraph (blocks-ial-para — kramdown
//       parser/kramdown/extensions.rb parse_block_extensions: the attrs
//       merge onto the directly-preceding block)
//   K8  definition lists (kramdown parser/kramdown/list.rb
//       parse_definition_list, the project-owned block rule):
//       blocks-dl-single (Term / ": definition" -> <dl>/<dt>/<dd>),
//       blocks-dl-terms (a multi-line term group -> several <dt>),
//       blocks-dl-multi-def (": D1" newline ": D2" -> several <dd>),
//       blocks-dl-groups (blank-line-separated term groups stay ONE
//       <dl> — the about/guidelines merge), blocks-dl-para-split (a
//       paragraph between two groups splits the <dl> — the
//       about/guidelines two-block shape), blocks-dl-multiline-def
//       (a 2-space-indented continuation line joins the definition
//       text), blocks-dl-blank-def (a blank line between term and
//       definition — kramdown's first_as_para: the <dd> content is a
//       real <p>)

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
// markdown-inline.test.js / markdown-typography.test.js shape).
function loadCases(prefix) {
  if (!existsSync(CASES_DIR)) {
    return [];
  }
  // Sort by the case NAME, not the file name: the integrity test below
  // sorts the expected-file names the same way, and the two orders differ
  // for names that are prefixes of each other ("blocks-para-blank.md"
  // sorts AFTER "blocks-para-blank-run.md" because "." > "-", while the
  // stripped "blocks-para-blank" sorts before "blocks-para-blank-run").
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
// prefix-scoped to blocks- (the Task 5b amendment (a): an unscoped
// enumeration is tripped by every later task's fixtures).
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

describeCases("blocks-");
