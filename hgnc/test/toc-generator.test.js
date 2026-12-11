// F2b Task 3 — the tocGenerator port (toc-generator).
//
// Two corpora pin the port of app/_plugins/tocGenerator.rb (Jekyll 4.4.1's
// site plugin, Nokogiri 1.19.6 / libxml2 2.13.9):
//
//   toc-pair   the 141 real filter invocations captured from the Jekyll of
//              record under test/fixtures/toc/<url path>/: 30 carry an
//              expected.html (the changed invocations — the full libxml2
//              re-serialization with the TOC panel inserted before the
//              first body child and the tocAnchor-* ids set on every
//              collected h2/h3) and 111 are input-only (the identity —
//              no <h2>, so the Ruby returns its input unchanged, byte
//              exact, never re-serialized).
//   toc-cases  the authored synthetic cases under
//              test/golden/cases/toc/*.in.html, whose expected files are
//              the UNMODIFIED plugin's own output under a stub Liquid
//              @context (config {} — every knob at its default), captured
//              in-container by `sh test/golden/capture.sh cases`; never
//              hand-edited.
//
// Case-suite coverage (one or more cases per tocGenerator.rb rule): h2-only
// TOCs, nested h3 numbering (toc_section/item_number arithmetic), an h3
// before the first h2 (collected by no h2 — no id, no entry), h3s collected
// across intervening non-h2 elements, h2/h3 in different parents (the
// XPath's same-parent scope + cross-parent counter continuation),
// h3/h1/h4-only and heading-free identity, existing ids replaced in place
// (both attribute positions), heading text with entities, a bare ampersand,
// child elements (Node#text concatenation) and whitespace, long numbering
// (two-digit sections and inner numbers), the sequential-gsub %-escape
// quirks (%4 in heading text is substituted with the nested <ul> for a
// parent h2 and removed for a leaf; %1-%3 stay literal), empty and
// blank-only headings, and a content-rich round trip (table, pre,
// body-level comment, dl, void elements, entities in attributes).
//
// No mocks: every expected value is the real Ruby implementation's own
// output (spec F2b Testing Strategy).

const { test, describe } = require("node:test");
const assert = require("node:assert/strict");
const { existsSync, readdirSync, readFileSync } = require("node:fs");
const path = require("node:path");

const { tocGenerate } = require("../eleventy/toc-generator");

const TOC_DIR = path.join(__dirname, "fixtures", "toc");
const CASES_DIR = path.join(__dirname, "golden", "cases", "toc");
const EXPECTED_DIR = path.join(__dirname, "fixtures", "toc-cases");
const CASE_SUFFIX = ".in.html";
const EXPECTED_SUFFIX = ".expected.html";

// Census of record (spec F2b State of record): 141 invocations, 30 changed,
// 111 identity.
const TOC_PAIRS = 141;
const TOC_CHANGED = 30;
const TOC_IDENTITY = 111;

// The real corpus's pair dirs: every directory under test/fixtures/toc/
// holding input.html. url = the directory path relative to test/fixtures/toc
// (the page's URL path without the leading slash). Returns [] when the dir
// is absent so the count assertion fails behaviorally instead of crashing
// (spec F2b "RED discipline").
function listPairs() {
  if (!existsSync(TOC_DIR)) {
    return [];
  }
  const pairs = [];
  const walk = (dir, rel) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        walk(path.join(dir, entry.name), rel + "/" + entry.name);
      } else if (entry.isFile() && entry.name === "input.html") {
        pairs.push({
          url: rel.slice(1), // drop the leading "/"
          hasExpected: existsSync(path.join(dir, "expected.html")),
        });
      }
    }
  };
  walk(TOC_DIR, "");
  return pairs.sort((a, b) => (a.url < b.url ? -1 : a.url > b.url ? 1 : 0));
}

function readPairFile(url, name) {
  return readFileSync(path.join(TOC_DIR, url, name), "utf8");
}

// Authored case names (test/golden/cases/toc/<case>.in.html), sorted.
function listCaseNames() {
  if (!existsSync(CASES_DIR)) {
    return [];
  }
  return readdirSync(CASES_DIR)
    .filter((name) => name.endsWith(CASE_SUFFIX))
    .map((name) => name.slice(0, -CASE_SUFFIX.length))
    .sort();
}

describe("toc-pair", () => {
  const pairs = listPairs();
  const changed = pairs.filter((pair) => pair.hasExpected);
  const identity = pairs.filter((pair) => !pair.hasExpected);

  test("toc-pair: corpus counts - 141 invocations, 30 changed, 111 identity", () => {
    assert.equal(pairs.length, TOC_PAIRS, "toc pair dirs (input.html) != 141");
    assert.equal(changed.length, TOC_CHANGED, "toc pairs with expected.html != 30");
    assert.equal(identity.length, TOC_IDENTITY, "input-only toc pairs != 111");
  });

  // The 30 changed invocations: tocGenerate must reproduce the Ruby filter
  // byte-for-byte — the whole-content libxml2 re-serialization, not just
  // "content + a TOC panel".
  for (const pair of changed) {
    test(`toc-pair changed: ${pair.url}`, () => {
      assert.equal(
        tocGenerate(readPairFile(pair.url, "input.html")),
        readPairFile(pair.url, "expected.html")
      );
    });
  }

  // The 111 identity invocations: no <h2> → the Ruby returns html unchanged
  // (the `else return html` branch) — byte-exact identity, the input is
  // never re-serialized.
  for (const pair of identity) {
    test(`toc-pair identity: ${pair.url}`, () => {
      const input = readPairFile(pair.url, "input.html");
      assert.equal(tocGenerate(input), input);
    });
  }
});

describe("toc-cases", () => {
  const caseNames = listCaseNames();

  test("toc-cases: authored inputs and Ruby-generated expected files match 1:1 and number at least 12", () => {
    assert.ok(
      caseNames.length >= 12,
      `expected at least 12 authored toc cases, found ${caseNames.length}`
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
      "authored case inputs (test/golden/cases/toc/*.in.html) and generated expected files (test/fixtures/toc-cases/<case>.expected.html) differ - run: docker exec hgnc-webserver-dev sh -c 'cd /var/www/hgnc && sh test/golden/capture.sh cases'"
    );
  });

  // One test per case: the whole-output byte assertion against the
  // unmodified app/_plugins/tocGenerator.rb's own output (identity cases
  // included — their expected file is the input itself, byte-identical).
  for (const name of caseNames) {
    test(`toc-cases: ${name}`, () => {
      const input = readFileSync(path.join(CASES_DIR, name + CASE_SUFFIX), "utf8");
      const expected = readFileSync(
        path.join(EXPECTED_DIR, name + EXPECTED_SUFFIX),
        "utf8"
      );
      assert.equal(tocGenerate(input), expected);
    });
  }
});
