// F2b Task 1 — golden corpus integrity harness (golden-fixtures).
//
// This file is the frozen contract on the generated corpora of record under
// test/fixtures/: the manifest (path \t bytes \t sha256, F1 TSV convention)
// must pin every fixture byte, and the corpus counts must be exactly the
// census captured from the Jekyll of record (181 markdown pairs, 141 TOC
// filter inputs, 30 TOC expected outputs). Every expected value in the
// corpora is the Ruby implementation's own output (no mocks — spec F2b
// Testing Strategy); this harness only proves the bytes on disk are the
// bytes the capture wrote, and that re-running capture.sh (the only writer
// of test/fixtures/**) reproduces them byte-identically via the manifest.
//
// Why existence assertions instead of letting readdir throw: the task's RED
// must read as a behavioral failure ("MANIFEST.tsv missing — run capture.sh"),
// never as an ENOENT stack trace (spec F2b "RED discipline").

const { test, describe } = require("node:test");
const assert = require("node:assert/strict");
const { existsSync, readdirSync, readFileSync, statSync } = require("node:fs");
const { createHash } = require("node:crypto");
const path = require("node:path");

const TEST_ROOT = __dirname; // server/hgnc/test
const HGNC_ROOT = path.resolve(TEST_ROOT, ".."); // server/hgnc
const FIXTURES_DIR = path.join(TEST_ROOT, "fixtures");
const MANIFEST = path.join(FIXTURES_DIR, "MANIFEST.tsv");
const MARKDOWN_DIR = path.join(FIXTURES_DIR, "markdown");
const TOC_DIR = path.join(FIXTURES_DIR, "toc");
const KRAMDOWN_CASES_DIR = path.join(FIXTURES_DIR, "kramdown-cases");
const AUTHORED_KRAMDOWN_CASES_DIR = path.join(
  TEST_ROOT,
  "golden",
  "cases",
  "kramdown"
);
const WORKLIST = path.join(TEST_ROOT, "golden", "f2a-red82.txt");
const DEV_PAGES = path.join(HGNC_ROOT, "baseline", "dev-pages.tsv");

// The F1 gate of record walks the served tree; the corpus censuses it is
// pinned to (spec F2b "State of record"): every one of the 181 markdown
// documents, and the 141 toc_generate invocations of which 30 change the
// content (111 identity).
const MARKDOWN_PAIRS = 181;
const TOC_INPUTS = 141;
const TOC_EXPECTED = 30;

function captureHint() {
  return "missing — run the in-container capture: docker exec hgnc-webserver-dev sh -c 'cd /var/www/hgnc && sh test/golden/capture.sh real'";
}

// Recursively list every file under dir as /-separated paths relative to
// dir. Returns [] when dir is absent so count assertions fail behaviorally
// instead of crashing.
function listFiles(dir) {
  if (!existsSync(dir)) {
    return [];
  }
  const out = [];
  const walk = (current) => {
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      const child = path.join(current, entry.name);
      if (entry.isDirectory()) {
        walk(child);
      } else if (entry.isFile()) {
        out.push(path.relative(dir, child).split(path.sep).join("/"));
      }
    }
  };
  walk(dir);
  return out;
}

function sha256(file) {
  return createHash("sha256").update(readFileSync(file)).digest("hex");
}

// Manifest rows: path -> { bytes, sha256 }. Skips '#' comment lines (F1 TSV
// convention). Returns {} when the manifest is absent.
function readManifest() {
  if (!existsSync(MANIFEST)) {
    return {};
  }
  const rows = {};
  for (const line of readFileSync(MANIFEST, "utf8").split("\n")) {
    if (line === "" || line.startsWith("#")) {
      continue;
    }
    const [rel, bytes, sha] = line.split("\t");
    assert.ok(
      rel && bytes && /^[0-9a-f]{64}$/.test(sha),
      `malformed MANIFEST.tsv row: ${JSON.stringify(line)}`
    );
    rows[rel] = { bytes: Number(bytes), sha };
  }
  return rows;
}

function countByName(dir, name) {
  return listFiles(dir).filter((rel) => rel.split("/").pop() === name).length;
}

describe("golden-fixtures: manifest", () => {
  test("golden-fixtures: manifest exists", () => {
    assert.ok(existsSync(MANIFEST), `test/fixtures/MANIFEST.tsv ${captureHint()}`);
  });

  test("golden-fixtures: manifest matches every file under test/fixtures (bytes + sha256, no unmanifested file, sorted)", () => {
    assert.ok(existsSync(MANIFEST), `test/fixtures/MANIFEST.tsv ${captureHint()}`);
    // The manifest cannot contain its own sha256 (self-reference), so it
    // pins every fixture EXCEPT MANIFEST.tsv itself — the same one-file
    // exception capture.sh's writer makes.
    const rows = readManifest();
    const actual = {};
    for (const rel of listFiles(FIXTURES_DIR)) {
      if (rel === "MANIFEST.tsv") {
        continue;
      }
      const full = path.join(FIXTURES_DIR, rel);
      actual[rel] = { bytes: statSync(full).size, sha: sha256(full) };
    }
    const manifestPaths = Object.keys(rows).sort();
    assert.deepEqual(
      Object.keys(actual).sort(),
      manifestPaths,
      "manifest paths and on-disk fixture paths differ (unmanifested file, or manifest row without a file)"
    );
    assert.ok(manifestPaths.length > 0, "manifest is empty — fixtures not captured");
    // Determinism guard: the manifest is written sorted so a re-capture
    // diffs as pure content, never as row order.
    assert.deepEqual(
      Object.keys(rows),
      Object.keys(rows).slice().sort(),
      "manifest rows are not sorted"
    );
    for (const rel of manifestPaths) {
      assert.equal(actual[rel].bytes, rows[rel].bytes, `byte size mismatch: ${rel}`);
      assert.equal(actual[rel].sha, rows[rel].sha, `sha256 mismatch: ${rel}`);
    }
  });
});

describe("golden-fixtures: markdown corpus", () => {
  test("golden-fixtures: markdown corpus has exactly 181 pairs (source.md + expected.html per document)", () => {
    assert.ok(existsSync(MARKDOWN_DIR), `test/fixtures/markdown/ ${captureHint()}`);
    assert.equal(countByName(MARKDOWN_DIR, "expected.html"), MARKDOWN_PAIRS);
    assert.equal(countByName(MARKDOWN_DIR, "source.md"), MARKDOWN_PAIRS);
    // every expected has its source sibling and vice versa
    const sources = new Set(
      listFiles(MARKDOWN_DIR).filter((rel) => rel.endsWith("/source.md"))
    );
    const expecteds = listFiles(MARKDOWN_DIR).filter((rel) =>
      rel.endsWith("/expected.html")
    );
    assert.equal(expecteds.length, MARKDOWN_PAIRS);
    for (const rel of expecteds) {
      assert.ok(
        sources.has(rel.replace(/\/expected\.html$/, "/source.md")),
        `expected.html without sibling source.md: ${rel}`
      );
    }
  });
});

describe("golden-fixtures: toc corpus", () => {
  test("golden-fixtures: toc corpus has exactly 141 inputs", () => {
    assert.ok(existsSync(TOC_DIR), `test/fixtures/toc/ ${captureHint()}`);
    assert.equal(countByName(TOC_DIR, "input.html"), TOC_INPUTS);
  });

  test("golden-fixtures: toc corpus has exactly 30 expected files", () => {
    assert.ok(existsSync(TOC_DIR), `test/fixtures/toc/ ${captureHint()}`);
    assert.equal(countByName(TOC_DIR, "expected.html"), TOC_EXPECTED);
  });

  test("golden-fixtures: every changed toc pair has input.html !== expected.html", () => {
    assert.ok(existsSync(TOC_DIR), `test/fixtures/toc/ ${captureHint()}`);
    const pairs = listFiles(TOC_DIR)
      .filter((rel) => rel.endsWith("/expected.html"))
      .map((rel) => rel.replace(/\/expected\.html$/, ""));
    assert.equal(pairs.length, TOC_EXPECTED);
    for (const rel of pairs) {
      const input = readFileSync(path.join(TOC_DIR, rel, "input.html"));
      const expected = readFileSync(path.join(TOC_DIR, rel, "expected.html"));
      assert.ok(
        !input.equals(expected),
        `toc pair flagged as changed but input.html === expected.html: ${rel}`
      );
    }
    // identity invocations write input only — an expected.html must never
    // exist for an identity pair; the count equality above (141/30) plus
    // the !== check pins the split.
  });
});

describe("golden-fixtures: kramdown cases", () => {
  // Vacuous today (zero authored kramdown cases exist at Task 1); implemented
  // anyway so the authored-input <-> expected-file contract is in force the
  // moment Task 5 authors the first case (spec Task 1 amendment 2026-12-11).
  test("golden-fixtures: every authored kramdown case has its expected file and vice versa", () => {
    const authored = listFiles(AUTHORED_KRAMDOWN_CASES_DIR).filter((rel) =>
      rel.endsWith(".md")
    );
    const expected = listFiles(KRAMDOWN_CASES_DIR).filter((rel) =>
      rel.endsWith(".expected.html")
    );
    const authoredNames = authored
      .map((rel) => rel.replace(/\.md$/, ""))
      .sort();
    const expectedNames = expected
      .map((rel) => rel.replace(/\.expected\.html$/, ""))
      .sort();
    assert.deepEqual(
      expectedNames,
      authoredNames,
      "authored case inputs (test/golden/cases/kramdown/*.md) and generated expected files (test/fixtures/kramdown-cases/<case>.expected.html) differ"
    );
  });
});

describe("golden-fixtures: worklist of record", () => {
  test("golden-fixtures: f2a-red82.txt has 82 unique paths, each present in baseline/dev-pages.tsv", () => {
    assert.ok(
      existsSync(WORKLIST),
      "test/golden/f2a-red82.txt missing — record it with the spec's worklist command (frozen record, never regenerated)"
    );
    assert.ok(
      existsSync(DEV_PAGES),
      "baseline/dev-pages.tsv missing — the F1 baseline of record must be present"
    );
    const paths = readFileSync(WORKLIST, "utf8")
      .split("\n")
      .filter((line) => line !== "");
    assert.equal(paths.length, 82, "worklist must carry exactly 82 paths");
    assert.equal(new Set(paths).size, 82, "worklist paths must be unique");
    const manifestPages = new Set(
      readFileSync(DEV_PAGES, "utf8")
        .split("\n")
        .filter((line) => line !== "" && !line.startsWith("#"))
        .map((line) => line.split("\t")[0])
    );
    for (const p of paths) {
      assert.ok(
        manifestPages.has(p),
        `worklist path not in baseline/dev-pages.tsv: ${p}`
      );
    }
  });
});
