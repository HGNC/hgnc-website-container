// .eleventy.js — F2a Task 1: the Eleventy scaffold for the Jekyll swap.
//
// Config-only Jekyll compatibility: the app/ template tree renders unmodified
// (zero app/ source edits); every Jekyll → Eleventy compat gap the 2026-12-08
// spec-time probe surfaced is closed here, at config level. F2b owns the
// byte-exact port of the shims marked [F2b] below — F2a only needs the
// page set, the URLs and the canonicals right.
//
// Eleventy resolves this file from its cwd (/var/www/hgnc — the gulp cwd), so
// the spawned CLI needs no --config flag. Beware the glob root: ignore and
// passthrough entries are matched from the Eleventy project root (the cwd),
// NOT from dir.input — see the ignore block below.

const markdownIt = require("markdown-it");
const anchor = require("markdown-it-anchor");

// F2b Task 3: the toc_generate filter — port of app/_plugins/tocGenerator.rb
// (pinned by test/toc-generator.test.js). See the module header for the
// port's fidelity notes.
const { tocGenerate } = require("./eleventy/toc-generator");

// Canonical base provenance (C2): the absolute base for every emitted
// canonical href. Strict shape (scheme + host[:port] only) — anything looser
// lets values containing quotes, userinfo, whitespace or newlines through,
// and those break out of the href attribute. Deliberately duplicated from
// gulpfile.js (defence in depth, SA-P2 lineage): the gulp task validates
// before spawning, this config re-validates the spawned child's environment.
const CANONICAL_BASE_PATTERN = /^https?:\/\/[A-Za-z0-9.-]+(:[0-9]+)?$/;

// Provenance firewall (the 2026-10-15 lesson): the Eleventy child reads ONLY
// ELEVENTY_CANONICAL_BASE_URL — never CANONICAL_BASE_URL (the dev-container
// literal http://localhost:8079) — so even a bare `node_modules/.bin/eleventy`
// run outside the gulp wrapper cannot silently inherit the dev base and bake
// localhost canonicals into a dist-staged build.
const CANONICAL_BASE_ENV_VAR = "ELEVENTY_CANONICAL_BASE_URL";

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

// dir.input of record — ignore/passthrough entries are project-root-relative,
// so they carry this prefix (a bare "img" would silently match nothing).
const INPUT_DIR = "app";

// Jekyll's exclude set (server/hgnc/_config.yml). Eleventy never writes these
// trees: gulp's copyAdmDev owns them in the real pipeline — including
// fonts/** (its 8 vendor font-demo .html pages land in dev/ via gulp, never
// via Eleventy) and js/ (58 vendor .html templates). Without these ignores
// the 66 excluded .html sources would leak into the page set (184 → 250).
const JEKYLL_EXCLUDE_DIRS = [
  "img",
  "css",
  "js",
  "fonts",
  "cgi-bin",
  "cpan",
  "lib",
  "partial",
];
const JEKYLL_EXCLUDE_IMAGE_EXTENSIONS = [
  "png",
  "jpg",
  "jpeg",
  "gif",
  "webp",
  "svg",
  "ico",
];

// Jekyll's verbatim-copy set. Eleventy 3 has no default passthrough copy, so
// the files Jekyll shipped byte-verbatim must be copied explicitly — exactly
// the Jekyll-copied set, nothing more: robots.txt, BingSiteAuth.xml,
// files/** (136 newsletter PDFs) and t/** (the 7-file .t copy quirk).
const JEKYLL_PASSTHROUGH_FILES = ["robots.txt", "BingSiteAuth.xml"];
const JEKYLL_PASSTHROUGH_DIRS = ["files", "t"];

// Jekyll's posts permalink /:categories/:year/:month/:day/:title/ — for the
// 111 posts under news/{announcements,newsletters}/_posts/, :categories is
// the input path above _posts and :title is the filename slug after the
// date prefix. The trailing $ anchor keeps non-post pages out.
const JEKYLL_POST_PATH = /(.+)\/_posts\/(\d{4})-(\d{2})-(\d{2})-(.+)\.(?:md|html)$/;
const INPUT_DIR_PREFIX = /^(?:\.\/)?app\//;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

// [F2b] posts permalink shim: reproduces Jekyll's /:categories/:year/:month/
// :day/:title/ from page.inputPath + the front-matter date. Jekyll's rule: a
// front-matter date: wins over the filename date (2018-11-12-new-website-to-
// be-released.md carries date: 2018-05-30 and serves at 2018/05/30/) — which
// is exactly what Eleventy's data.date gives (front matter overrides; the
// filename date only when absent). Timezone-safe by construction: the date
// parts are derived from a toISOString() slice — a UTC render — never from
// local-time Date getters; both sources are UTC-midnight by construction
// (js-yaml builds date-only scalars with Date.UTC, Eleventy parses filename
// dates with luxon { zone: "utc" }), so the slice is exact in any container
// timezone. Non-post pages return undefined and fall through to Eleventy's
// default permalink behaviour unchanged.
function jekyllPostsPermalink(data) {
  const inputPath =
    data.page && typeof data.page.inputPath === "string"
      ? data.page.inputPath
      : "";
  const match = JEKYLL_POST_PATH.exec(inputPath);
  if (!match) {
    return undefined;
  }

  let isoDate = match[2] + "-" + match[3] + "-" + match[4]; // filename date
  const date = data.date; // front-matter date wins (Jekyll rule)
  if (typeof date === "string" && ISO_DATE.test(date)) {
    isoDate = date;
  } else if (date instanceof Date && !Number.isNaN(date.getTime())) {
    const iso = date.toISOString().slice(0, 10); // UTC — see comment above
    if (ISO_DATE.test(iso)) {
      isoDate = iso;
    }
  }

  const categories = match[1].replace(INPUT_DIR_PREFIX, "");
  const slug = match[5];

  // :year/:month/:day/ — Jekyll's permalink slashes the date apart; the
  // regex-derived parts stay verbatim otherwise.
  return "/" + categories + "/" + isoDate.replace(/-/g, "/") + "/" + slug + "/";
}

module.exports = function (eleventyConfig) {
  // Canonical base: validate and fail loud before anything renders — a
  // missing/invalid ELEVENTY_CANONICAL_BASE_URL aborts the build rather than
  // silently baking wrong canonicals into 184 pages (the 2026-10-15 lesson).
  const canonicalBase = process.env[CANONICAL_BASE_ENV_VAR];
  const baseError = canonicalBaseError(CANONICAL_BASE_ENV_VAR, canonicalBase);
  if (baseError) {
    throw new Error(baseError);
  }

  // site.* census across all template sources: site.url only. Jekyll fed it
  // from _config.yml plus the gulp-generated canonical override config; here
  // the firewall env var is the single source.
  eleventyConfig.addGlobalData("site", { url: canonicalBase });

  // Jekyll exclude set → ignores (project-root-relative — see INPUT_DIR).
  for (const dir of JEKYLL_EXCLUDE_DIRS) {
    eleventyConfig.ignores.add(INPUT_DIR + "/" + dir + "/**");
  }
  for (const ext of JEKYLL_EXCLUDE_IMAGE_EXTENSIONS) {
    eleventyConfig.ignores.add("**/*." + ext);
  }

  // Jekyll verbatim-copy set → passthrough copies.
  for (const file of JEKYLL_PASSTHROUGH_FILES) {
    eleventyConfig.addPassthroughCopy(INPUT_DIR + "/" + file);
  }
  for (const dir of JEKYLL_PASSTHROUGH_DIRS) {
    eleventyConfig.addPassthroughCopy(INPUT_DIR + "/" + dir);
  }

  // Jekyll's unquoted include syntax: all 6 includes use Jekyll's unquoted
  // {% include name.html %} form. Under Eleventy's default
  // dynamicPartials: true the unquoted token resolves as a variable → fatal
  // illegal file path "undefined" and 0 files written; dynamicPartials:
  // false makes every existing include work verbatim.
  eleventyConfig.setLiquidOptions({ dynamicPartials: false });

  // toc_generate: port of app/_plugins/tocGenerator.rb (Jekyll 4.4.1's site
  // plugin; the Nokogiri 1.19.6 / libxml2 2.13.9 round trip runs through
  // eleventy/nokogiri-html.js), pinned by test/toc-generator.test.js over
  // the 141 captured filter invocations (30 changed byte-identical, 111
  // identity) and the synthetic toc cases. default.html pipes every
  // non-no_toc page (plus three newsletter layouts) through
  // {{ content | toc_generate }}.
  eleventyConfig.addLiquidFilter("toc_generate", (content) => tocGenerate(content));

  // Markdown of record (R6): markdown-it with html: true (Jekyll/kramdown
  // passed raw HTML through; linkify/typographer stay off — markdown-it
  // defaults) + markdown-it-anchor with its defaults (default slugify, no
  // permalink links) as the kramdown auto_ids analog. No footnote/deflist
  // plugins: zero content usage today; F2b's diff decides if that changes.
  eleventyConfig.setLibrary("md", markdownIt({ html: true }).use(anchor));

  // [F2b] computed shims. The page shim: Jekyll's page.* namespace exposes
  // front-matter keys; Eleventy's built-in page object lacks them (page.url
  // and page.date survive as built-ins and merge with these). The layout key
  // is load-bearing: meta-tags.html's canonical-exclusion guard reads
  // page.layout, and without the shim the guard never fires — the two report
  // shells and two error pages would carry baked canonicals (R5a red + R5c
  // pre-JS zero-canonical red). Key set is the grep-derived page.* census —
  // no speculative keys — plus no_toc (added at F2b Task 3): the F2a census
  // missed it, and it is the layout-level gate of the toc_generate layer —
  // default.html's {% if page.no_toc %} picks the {{ content }} branch for
  // the 31 no_toc front-matter sources. It must be a boolean function, NOT a
  // "{{ no_toc }}" Liquid string: liquidjs renders "" as TRUTHY in an {% if
  // %} (verified in-container), so the string form would also eat the three
  // no_toc: false sources' TOCs ("false" is a truthy string too) —
  // Boolean(data.no_toc) maps true/false/absent exactly as Jekyll does. The
  // permalink shim: jekyllPostsPermalink above.
  eleventyConfig.addGlobalData("eleventyComputed", {
    page: {
      title: "{{ title }}",
      layout: "{{ layout }}",
      description: "{{ description }}",
      season: "{{ season }}",
      code: "{{ code }}",
      pdf: "{{ pdf }}",
      no_toc: (data) => Boolean(data.no_toc),
    },
    permalink: jekyllPostsPermalink,
  });

  return {
    dir: {
      input: "app",
      output: "dev",
      includes: "_includes",
      layouts: "_layouts",
      data: "_data", // absent under app/ — tolerated (no global data files)
    },
    // Explicit: .md content and .html templates both render through Liquid,
    // as they did under Jekyll.
    markdownTemplateEngine: "liquid",
    htmlTemplateEngine: "liquid",
  };
};
