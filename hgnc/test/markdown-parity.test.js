// F2b Task 8 — the kramdown-compat markdown factory: raw-HTML
// serialization (K10) + the 181 real-pair markdown parity test that
// closes the markdown layer.
//
// Two describes:
//   kramdown-cases: rawhtml-ser-* — one test per authored synthetic case
//     under test/golden/cases/kramdown/rawhtml-ser-*.md plus the
//     prefix-scoped 1:1 integrity test (the Task 5b amendment (a)
//     shape; the rawhtml-struct-* map is in test/markdown-rawhtml.test.js).
//   real-pair parity — one test per real pair
//     (test/fixtures/markdown/<source path>/): createMarkdown().render(
//     source.md) must equal the Ruby-generated expected.html
//     byte-for-byte. The 181 count and the exact "real-pair: <source
//     path>" names are pinned by the Task-8 Verify line (it greps the
//     TAP "ok" lines), so no other test may share the prefix.
//
// The K10 rule of record (the pinned oracle facts, kramdown 2.5.2 with
// Jekyll 4.4.1's effective options — oracles decide rules, goldens
// decide bytes): kramdown re-serializes every HTML tag it parses —
// nested tags inside a K9 raw block (parser/html.rb:151 parse_raw_html
// → handle_html_start_tag → parse_html_attributes) and span-context
// tags in paragraphs (parser/kramdown/html.rb:102 parse_span_html) —
// as <name attr="value" …> with: the tag joined onto one line
// (whitespace between attributes collapses to single spaces,
// tabs/blank lines/indent vanish, none before ">"; a newline INSIDE a
// quoted value is kept), values escaped with escape_html(:attribute) —
// & < > " (never '), an & that begins an entity reference passing
// through (utils/html.rb:61 ESCAPE_ATTRIBUTE_RE) — valueless
// attributes → name="", unquoted → quoted, single quotes → double,
// duplicates → last wins (first position kept), a whitespace-only id
// dropped (converter/html.rb html_attributes); tag and attribute names
// lowercased for KNOWN elements (parser/html.rb:57-70), unknown tags
// keep their spelling entirely (parse_html_attributes in_html_tag=
// false); void elements (HTML_ELEMENTS_WITHOUT_BODY) emit " />" in both
// contexts, and a self-closed NON-void tag emits " />" in a raw block
// but <x></x> in span context (converter/html.rb:212's two branches);
// a raw <hr> line at block level emits <hr /> plus a :blank (the
// terminator is never scanned away — handle_kramdown_html_tag skips
// the TRAILING_WHITESPACE scan for closed elements — merging with any
// following blank run; kramdown's adapt_source always ends the source
// with "\n" so the blank appears at EOF too); <td >/<th > lose the
// stray space; close tags re-emit </name> with the normalized name.
//
// Case coverage (each case isolates the oracle fact it pins):
//   fact 2  multi-line tag joined onto one line:
//       rawhtml-ser-multiline-join (a nested multi-line <img> inside a
//       K9 raw block), tag-ws-collapse (tabs/blank-line runs/indent
//       inside a start tag collapse; space before ">" vanishes; the
//       close tag </div > re-emits </div>)
//   fact 3  attribute-value escaping:
//       rawhtml-ser-attr-amp-escape (bare & → &amp; in an iframe src
//       with ?a=1&b=2 style query params), attr-entity-passthrough
//       (&amp; &#169; &nbsp; pass through as written — entities are NOT
//       decoded in values), attr-quote-escape (" → &quot;, < → &lt;,
//       ' untouched — the values also make text-vs-attribute escaping
//       visible: the entity passthrough differs from the K4 text rule)
//   fact 4  attribute forms:
//       rawhtml-ser-attr-valueless (<input disabled> in span context →
//       disabled=""; <iframe allowfullscreen …> in a raw block),
//       attr-unquoted (class=a → class="a", value case kept),
//       attr-duplicate (class="a" id="i" class="b" → last wins at the
//       first position, both contexts)
//   fact 5  casing:
//       rawhtml-ser-case-known (DIV CLASS="Q" → div class="Q", value
//       case kept, both contexts), case-unknown (Bucket-List Data-X
//       keeps its spelling entirely)
//   fact 6  single-quoted values → double-quoted:
//       rawhtml-ser-single-quotes (both contexts)
//   fact 7  void elements:
//       rawhtml-ser-void-nested (<br>, <br/>, <img …>, <hr> nested
//       inside a raw block all → " />"), void-span (the span-context
//       forms: <br>, <input type="text">, <img …> — the br/img halves
//       were already pinned by Task 5a's K5 renderHtmlInline and are
//       kept as class coverage; the <input … /> form is the new
//       divergence), void-block-meta (<meta …> and <link …> at block
//       level → " />" + the :blank, each followed by a paragraph)
//   fact 8  the raw <hr> line at block level:
//       rawhtml-ser-hr-block (<hr>\ntext → <hr /> + blank + <p>),
//       hr-block-eof (<hr> as the whole source — the :blank appears at
//       EOF too, kramdown's adapt_source semantics)
//   fact 9  <td >/<th > stray spaces:
//       rawhtml-ser-td-space (a table raw block with <td >/<th > and
//       </td > close tags)
//   span-context normalization of the whole open tag:
//       rawhtml-ser-span-tag-normalize (a paragraph <a …> tag: extra
//       whitespace collapsed, & escaped, CLASS lowercased — the span
//       path is different code from the raw-block path)
//
// Cases already green at the seam RED (the Task-7 factory passes them
// byte-for-byte by construction — kept as REGRESSION PINS so a later
// refactor that disturbs the class goes red here, not in the page
// gate): rawhtml-ser-attr-entity-passthrough (Task 7's verbatim
// nested-tag passthrough coincides with kramdown's entity passthrough
// — the case pins that the K10 escaper keeps its REFERENCE_RE
// alternative first), rawhtml-ser-case-unknown (unknown tags keep
// their spelling, which is also the verbatim bytes), and the br/img
// halves of rawhtml-ser-void-span (Task 5a's K5 forms — noted above).
//
// The real-pair side: 181 pairs, byte-exact. At this task's RED of
// record 159 passed / 22 failed (the 22 = the K10 classes A/B/C mapped
// in the spec's Task 8 entry + the two non-K10 residuals pinned as
// corrections of record: news/announcements/index.md's leading blank
// run — a K6 layout rule reached only through the Liquid-rendered
// listing page — and the 2018-11-07 newsletter's U+00A0 before an
// emphasis closer, kramdown's ASCII-only \s flanking test). No mocks:
// every expected value is the real implementation's own output (spec
// F2b Testing Strategy).

const { test, describe } = require("node:test");
const assert = require("node:assert/strict");
const { existsSync, readdirSync, readFileSync, statSync } = require("node:fs");
const path = require("node:path");

const { createMarkdown } = require("../eleventy/markdown");

// --- kramdown-cases: rawhtml-ser-* (the K10 synthetic cases) ---

const CASES_DIR = path.join(__dirname, "golden", "cases", "kramdown");
const FIXTURES_DIR = path.join(__dirname, "fixtures", "kramdown-cases");
const CASE_SUFFIX = ".md";
const SOURCE_SUFFIX = ".source.md";
const EXPECTED_SUFFIX = ".expected.html";
const PREFIX = "rawhtml-ser-";

// loadCases() — one entry per authored case (the Task 7 shape): the
// source and the expected come from the CAPTURED pair under
// test/fixtures/kramdown-cases/ (the Ruby implementations' own in/out;
// the authored file's empty front matter is not part of the input).
// Returns [] when the dir is absent so the 1:1 assertion below fails
// behaviorally instead of crashing (spec F2b "RED discipline").
function loadCases(prefix) {
  if (!existsSync(CASES_DIR)) {
    return [];
  }
  return readdirSync(CASES_DIR)
    .filter(
      (name) => name.startsWith(prefix) && name.endsWith(CASE_SUFFIX)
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

describe("kramdown-cases: rawhtml-ser-*", () => {
  const cases = loadCases(PREFIX);

  // The prefix-scoped 1:1 integrity test (the Task 5b amendment (a)):
  // every authored rawhtml-ser-*.md input has its generated expected
  // file and vice versa.
  test("kramdown-cases: authored inputs and Ruby-generated expected files match 1:1", () => {
    assert.ok(
      cases.length >= 1,
      `expected at least 1 authored rawhtml-ser-*.md case, found ${cases.length}`
    );
    const expectedNames = existsSync(FIXTURES_DIR)
      ? readdirSync(FIXTURES_DIR)
          .filter((name) => name.endsWith(EXPECTED_SUFFIX))
          .map((name) => name.slice(0, -EXPECTED_SUFFIX.length))
          .filter((name) => name.startsWith(PREFIX))
          .sort()
      : [];
    assert.deepEqual(
      expectedNames,
      cases.map((c) => c.name),
      "authored case inputs (test/golden/cases/kramdown/" +
        "rawhtml-ser-*.md) and generated expected files (test/fixtures/kramdown-cases/<case>.expected.html) differ - run: docker exec hgnc-webserver-dev sh -c 'cd /var/www/hgnc && sh test/golden/capture.sh cases'"
    );
  });

  for (const c of cases) {
    test(`kramdown-cases: ${c.name}`, () => {
      assert.equal(createMarkdown().render(c.source), c.expected);
    });
  }
});

// --- real-pair parity (the 181 corpus pairs) ---

// Each real pair is test/fixtures/markdown/<source path>/ holding
// source.md (the byte-exact post-Liquid string Jekyll's converter saw,
// captured in-container) + expected.html (kramdown 2.5.2's own output
// through Jekyll 4.4.1's converter). The <source path> is the directory
// relative to test/fixtures/markdown/ — the "real-pair: <source path>"
// name is pinned by the Task-8 Verify line (grep on the TAP "ok" lines).
const MARKDOWN_DIR = path.join(__dirname, "fixtures", "markdown");

function existsSource(dir) {
  try {
    statSync(path.join(dir, "source.md"));
    return true;
  } catch {
    return false;
  }
}

// loadRealPairs() — walk MARKDOWN_DIR collecting every directory that
// holds a source.md (a parent like about/sab/ also holds child
// directories; only dirs with source.md are pairs). Sorted by the
// source path for a stable test order.
function loadRealPairs(dir, base) {
  const pairs = [];
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (!statSync(full).isDirectory()) {
      continue;
    }
    if (existsSource(full)) {
      pairs.push(base ? base + "/" + name : name);
    }
    pairs.push(...loadRealPairs(full, base ? base + "/" + name : name));
  }
  return pairs;
}

describe("real-pair parity", () => {
  const pairs = loadRealPairs(MARKDOWN_DIR, "").sort();

  for (const sourcePath of pairs) {
    test(`real-pair: ${sourcePath}`, () => {
      const dir = path.join(MARKDOWN_DIR, sourcePath);
      const source = readFileSync(path.join(dir, "source.md"), "utf8");
      const expected = readFileSync(path.join(dir, "expected.html"), "utf8");
      assert.equal(createMarkdown().render(source), expected);
    });
  }
});
