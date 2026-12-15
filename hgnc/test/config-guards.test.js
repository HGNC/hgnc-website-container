// F2b Task 4 — canonical-base guards (config-guards) + the .eleventy.js
// computed-shim wiring (the F2a coverage carve-out of record, discharged
// here per the F2b Testing Strategy: "canonicalBaseError's reject-set, …
// and the computed page shim's key set become unit-tested").
//
// CANONICAL_BASE_PATTERN / canonicalBaseError moved behaviour-identical from
// .eleventy.js (the provenance firewall of record: the Eleventy child reads
// ONLY ELEVENTY_CANONICAL_BASE_URL — never CANONICAL_BASE_URL — and a
// missing/invalid base aborts the build rather than baking broken canonicals
// into 184 pages). The reject-set below is the C2/2026-10-15 threat model:
// anything that could break out of the canonical href attribute must fail.

const { test, describe, before } = require("node:test");
const assert = require("node:assert/strict");
// F2b Task 9: the md-wiring test below reads the real fixture pair (the
// same test/fixtures/markdown/ tree test/markdown-parity.test.js pins).
const { readFileSync } = require("node:fs");
const path = require("node:path");

const {
  CANONICAL_BASE_ENV_VAR,
  CANONICAL_BASE_PATTERN,
  canonicalBaseError,
} = require("../eleventy/config-guards");
// F2b Task 11: the render-arity pin below drives the markdown factory
// directly (the reader strip lives in the factory's md.render override,
// eleventy/markdown.js — no .eleventy.js wiring load needed).
const { createMarkdown } = require("../eleventy/markdown");

const ENV_VAR = "ELEVENTY_CANONICAL_BASE_URL";

// Reject-set: every value class that must NOT pass the guard. Sourced from
// the F2b Task 4 contract: missing, empty, whitespace, newline, quotes,
// userinfo, path, query, attribute-breakout.
const REJECTED = [
  [undefined, "missing (undefined)"],
  [null, "missing (null)"],
  ["", "empty string"],
  ["   ", "whitespace only"],
  ["\t", "tab only"],
  ["\n", "newline only"],
  ["https://example.org\n", "trailing newline"],
  ["https://example.org extra", "embedded space"],
  ["\nhttps://example.org", "leading newline"],
  ['https://example.org"', "trailing quote"],
  ['" onmouseover="alert(1)', "attribute breakout (onmouseover)"],
  ["'><script>alert(1)</script>", "attribute breakout (script)"],
  ["https://user:pass@example.org", "userinfo (user:pass)"],
  ["https://user@example.org", "userinfo (user)"],
  ["https://example.org/", "path"],
  ["https://example.org/page", "path (page)"],
  ["https://example.org?q=1", "query"],
  ["https://example.org#frag", "fragment"],
  ["ftp://example.org", "wrong scheme"],
  ["javascript:alert(1)", "javascript scheme"],
  ["example.org", "no scheme"],
  ["https://", "host missing"],
  ["//example.org", "scheme missing"],
];

const ACCEPTED = [
  ["http://localhost:8079", "host + dev port"],
  ["https://www.genenames.org", "plain host"],
  ["https://example.org:8443", "host + port"],
  ["http://sub.domain-1.example.org", "multi-label host with digits/hyphens"],
];

describe("canonicalBaseError reject-set", () => {
  for (const [value, label] of REJECTED) {
    test(`rejects: ${label}`, () => {
      const err = canonicalBaseError(ENV_VAR, value);
      assert.notEqual(err, null, `expected an error for ${JSON.stringify(value)}`);
      assert.ok(err.includes(ENV_VAR), "error names the env var");
      assert.ok(err.includes(String(value)), "error echoes the value");
    });
  }

  for (const [value, label] of ACCEPTED) {
    test(`accepts: ${label}`, () => {
      assert.equal(canonicalBaseError(ENV_VAR, value), null);
    });
  }
});

describe("CANONICAL_BASE_PATTERN", () => {
  for (const [value, label] of REJECTED) {
    test(`does not match: ${label}`, () => {
      assert.equal(CANONICAL_BASE_PATTERN.test(value), false);
    });
  }

  for (const [value, label] of ACCEPTED) {
    test(`matches: ${label}`, () => {
      assert.equal(CANONICAL_BASE_PATTERN.test(value), true);
    });
  }
});

describe("CANONICAL_BASE_ENV_VAR", () => {
  test("is the provenance-firewall variable (never CANONICAL_BASE_URL)", () => {
    assert.equal(CANONICAL_BASE_ENV_VAR, "ELEVENTY_CANONICAL_BASE_URL");
  });
});

// The .eleventy.js wiring seam: load the real config function against a
// recorder stand-in for the Eleventy config API. This pins what Task 4 wires
// (the two post collections, the eleventyComputed.site.categories computed
// function, site.url staying intact) and the F2a page-shim key set.
describe(".eleventy.js wiring", () => {
  let wiring;

  before(() => {
    const previous = process.env[ENV_VAR];
    process.env[ENV_VAR] = "https://www.genenames.org";
    try {
      wiring = loadEleventyConfig();
    } finally {
      if (previous === undefined) {
        delete process.env[ENV_VAR];
      } else {
        process.env[ENV_VAR] = previous;
      }
    }
  });

  function loadEleventyConfig() {
    const calls = {
      globalData: {},
      collections: {},
      filters: {},
      libraries: {},
      // F2b Task 9: Eleventy's amendLibrary hook — TemplateEngine
      // .setEngineLib applies config.libraryAmendments.<name> AFTER the
      // engine's own setLibrary handling, so the captured order replays
      // what the live instance undergoes.
      amendments: {},
      liquidOptions: null,
      ignores: [],
      passthroughs: [],
    };
    const fakeConfig = {
      ignores: { add: (pattern) => calls.ignores.push(pattern) },
      addPassthroughCopy: (p) => calls.passthroughs.push(p),
      addGlobalData: (name, value) => {
        calls.globalData[name] = value;
      },
      addCollection: (name, fn) => {
        calls.collections[name] = fn;
      },
      addLiquidFilter: (name, fn) => {
        calls.filters[name] = fn;
      },
      setLibrary: (name, lib) => {
        calls.libraries[name] = lib;
      },
      amendLibrary: (name, fn) => {
        (calls.amendments[name] = calls.amendments[name] || []).push(fn);
      },
      setLiquidOptions: (opts) => {
        calls.liquidOptions = opts;
      },
    };
    require("../.eleventy")(fakeConfig);
    return calls;
  }

  test("guards are imported from eleventy/config-guards (the move)", () => {
    // The build-time guard must run the moved module's error (config-guards
    // owns it now), not an inline copy: an invalid env var must abort the
    // config load. The required module is the cached config function — it
    // reads the env var at call time, so this needs no cache surgery.
    const previous = process.env[ENV_VAR];
    process.env[ENV_VAR] = "https://user:pw@example.org";
    try {
      assert.throws(
        () => require("../.eleventy")({}),
        /ELEVENTY_CANONICAL_BASE_URL/,
      );
    } finally {
      process.env[ENV_VAR] = previous;
    }
  });

  test("page shim key set (the F2a census + no_toc; no speculative keys)", () => {
    const page = wiring.globalData.eleventyComputed.page;
    assert.ok(page, "eleventyComputed.page exists");
    assert.deepEqual(Object.keys(page).sort(), [
      "code",
      "description",
      "layout",
      "no_toc",
      "pdf",
      "season",
      "title",
    ]);
  });

  test("page.no_toc maps true/false/absent to real booleans", () => {
    const { no_toc } = wiring.globalData.eleventyComputed.page;
    assert.equal(typeof no_toc, "function");
    // YAML gives real booleans; Boolean() maps them exactly. The string
    // "{{ no_toc }}" form is wrong because LiquidJS renders "" and "false"
    // as truthy.
    assert.equal(no_toc({ no_toc: true }), true);
    assert.equal(no_toc({ no_toc: false }), false);
    assert.equal(no_toc({}), false);
  });

  test("site global data keeps site.url (canonicals)", () => {
    assert.deepEqual(wiring.globalData.site, {
      url: "https://www.genenames.org",
    });
  });

  test("eleventyComputed.site.categories is a collections-driven function", () => {
    const site = wiring.globalData.eleventyComputed.site;
    assert.ok(site, "eleventyComputed.site exists");
    assert.equal(typeof site.categories, "function");
    // the computed seam: receives the page data (collections included) and
    // returns the category-keyed drop arrays.
    const drops = site.categories({
      collections: {
        announcements: [
          {
            inputPath:
              "./app/news/announcements/_posts/2018-05-30-new-species-data-available-in-HCOP.md",
            url: "/news/announcements/2018/05/30/new-species-data-available-in-HCOP/",
            date: new Date(Date.UTC(2018, 4, 30)),
            data: {
              title: "New species data available in HCOP",
              date: new Date(Date.UTC(2018, 4, 30)),
            },
            rawInput: "First.\n\nSecond.",
          },
          {
            inputPath:
              "./app/news/announcements/_posts/2018-11-12-new-website-to-be-released.md",
            url: "/news/announcements/2018/05/30/new-website-to-be-released/",
            date: new Date(Date.UTC(2018, 4, 30)),
            data: {
              title: "New website to be released 13th November 2018",
              date: new Date(Date.UTC(2018, 4, 30)),
            },
            rawInput: "At 10am.\n\nLater.",
          },
        ],
        newsletters: [],
      },
    });
    assert.equal(drops.announcements.length, 2);
    assert.equal(
      drops.announcements[0].url,
      "/news/announcements/2018/05/30/new-website-to-be-released/",
    );
    assert.equal(drops.announcements[0].excerpt, "<p>At 10am.</p>\n");
  });

  test("post collections registered: announcements and newsletters", () => {
    assert.equal(typeof wiring.collections.announcements, "function");
    assert.equal(typeof wiring.collections.newsletters, "function");
    const api = {
      getAll: () => [
        {
          inputPath:
            "./app/news/announcements/_posts/2018-05-30-new-species-data-available-in-HCOP.md",
          url: "/news/announcements/2018/05/30/new-species-data-available-in-HCOP/",
          date: new Date(Date.UTC(2018, 4, 30)),
          data: { title: "New species", date: new Date(Date.UTC(2018, 4, 30)) },
        },
        {
          inputPath:
            "./app/news/announcements/_posts/2018-11-12-new-website-to-be-released.md",
          url: "/news/announcements/2018/05/30/new-website-to-be-released/",
          date: new Date(Date.UTC(2018, 4, 30)),
          data: {
            title: "New website",
            date: new Date(Date.UTC(2018, 4, 30)),
          },
        },
        {
          inputPath: "./app/news/newsletters/_posts/2000-07-01-Nome-News-Issue-1.md",
          url: "/news/newsletters/2000/07/01/Nome-News-Issue-1/",
          date: new Date(Date.UTC(2000, 6, 1)),
          data: {
            title: "Nome News Issue 1",
            date: new Date(Date.UTC(2000, 6, 1)),
            categories: "newsletters",
          },
        },
      ],
    };
    const announcements = wiring.collections.announcements(api);
    assert.equal(announcements.length, 2);
    assert.equal(
      announcements[0].url,
      "/news/announcements/2018/05/30/new-website-to-be-released/",
    );
    const newsletters = wiring.collections.newsletters(api);
    assert.equal(newsletters.length, 1);
    assert.equal(
      newsletters[0].url,
      "/news/newsletters/2000/07/01/Nome-News-Issue-1/",
    );
  });

  // F2b Task 9 — the Eleventy setLibrary("md") indented-code disable and
  // the amendLibrary re-enable of record. Eleventy 3.1.8's
  // Engines/Markdown.js setLibrary() disables markdown-it's "code" block
  // rule (indented code blocks) on ANY library passed through
  // setLibrary("md", …) — "Disable indented code blocks by default (Issue
  // #2438)" — BEFORE TemplateEngine.setEngineLib applies
  // config.libraryAmendments.md (the documented after-hook). kramdown
  // (Jekyll 4.4.1's converter) renders 4-space-indented lines as
  // <pre><code>, so the wired instance must re-enable the rule. This test
  // replays that exact ordering on a freshly-wired instance (a fresh
  // loadEleventyConfig(), so the shared wiring's instance is not mutated):
  // disable → apply the captured amendments → the real fixture pair must
  // render byte-exact.
  test("amendLibrary(md) re-enables indented code blocks after Eleventy's disable", () => {
    const previous = process.env[ENV_VAR];
    process.env[ENV_VAR] = "https://www.genenames.org";
    let wiringRun;
    try {
      wiringRun = loadEleventyConfig();
    } finally {
      if (previous === undefined) {
        delete process.env[ENV_VAR];
      } else {
        process.env[ENV_VAR] = previous;
      }
    }
    const md = wiringRun.libraries.md;
    assert.ok(md, 'wiring registers a "md" library');
    // Eleventy's Engines/Markdown.js setLibrary() — the disable of record.
    md.disable("code");
    // TemplateEngine.setEngineLib then applies the captured amendments.
    for (const amend of wiringRun.amendments.md || []) {
      amend(md);
    }
    // The synthetic pin: an indented line is a code block, not a paragraph
    // (kramdown's indented-code semantics).
    assert.equal(
      md.render("    code\n"),
      "<pre><code>code\n</code></pre>\n",
    );
    // The real pair: the 2020-02-26 announcement post — the corpus's
    // 4-space-indented URL-template line is the page-parity residual this
    // wiring closes (its <HGNC ID> tag must stay escaped inside the code
    // block, not become an html_inline).
    const fixtureDir = path.join(
      __dirname,
      "fixtures",
      "markdown",
      "news",
      "announcements",
      "_posts",
      "2020-02-26-Alliance-of-Genomic-Resources-cross-references-now-in-REST.md",
    );
    const source = readFileSync(path.join(fixtureDir, "source.md"), "utf8");
    const expected = readFileSync(
      path.join(fixtureDir, "expected.html"),
      "utf8",
    );
    assert.equal(md.render(source), expected);
  });
});

// F2b Task 11 — the render-arity reader-strip pin (gate r1's P2 of
// record, CR + TE). Task 8 note (b): Jekyll 4.4.1's front-matter reader
// (document.rb:13 YAML_FRONT_MATTER_REGEXP — the post_match starts at
// the first non-whitespace character) consumes a file body's whole
// leading whitespace run, so Jekyll's kramdown never sees it, while
// Eleventy's gray-matter keeps it; Eleventy 3.1.8's markdown engine
// then calls mdlib.render(liquidOutput, data) (Engines/Markdown.js:80),
// and that second argument marks the template-engine path where the
// factory's md.render override emulates the reader strip (Task 8's
// 57-page heal of record). BARE md.render(str) calls — the parity
// test's converter contract and the excerpt re-render in
// eleventy/jekyll-data.js — take the string verbatim (the K6/D
// leading-blank rule). The recorded fragility is exactly the coupling
// to Eleventy's render arity, and gate r1 found the arity-gated branch
// had ZERO unit coverage (every render() call in the F2b suite was
// bare; only the frozen Perl page gate netted it) — the same
// structural-blindness class Task 9 closed for disable("code") with
// the amendLibrary replay above. Hence both arities pinned: bare vs {}
// DIFFER on the leading blank. The behaviour pre-exists (Task 8), so
// the RED of record is a MUTATION RED (the Task-6 addendum precedent):
// with the env guard in eleventy/markdown.js temporarily removed, the
// {} assertion below fails behaviorally.
describe("md.render arity (the reader strip)", () => {
  test("md.render strips the leading whitespace run only on Eleventy's render(str, data) path — both arities pinned", () => {
    const md = createMarkdown(); // fresh instance; the strip lives in the factory's md.render override
    assert.equal(
      md.render("\n\nA para.\n\nB para.\n", {}),
      "<p>A para.</p>\n\n<p>B para.</p>\n",
    );
    assert.equal(
      md.render("\n\nA para.\n\nB para.\n"),
      "\n<p>A para.</p>\n\n<p>B para.</p>\n",
    );
  });
});
