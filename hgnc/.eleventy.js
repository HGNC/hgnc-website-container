// .eleventy.js — F2a Task 1: the Eleventy scaffold for the Jekyll swap.
//
// Config-only Jekyll compatibility: the app/ template tree renders unmodified
// (zero app/ source edits); every Jekyll → Eleventy compat gap the 2026-12-08
// spec-time probe surfaced is closed here, at config level.
//
// Eleventy resolves this file from its cwd (/var/www/hgnc — the gulp cwd), so
// the spawned CLI needs no --config flag. Beware the glob root: ignore and
// passthrough entries are matched from the Eleventy project root (the cwd),
// NOT from dir.input — see the ignore block below.

const { createMarkdown } = require("./eleventy/markdown");

// F2b Task 3: the toc_generate filter — port of app/_plugins/tocGenerator.rb
// (pinned by test/toc-generator.test.js). See the module header for the
// port's fidelity notes.
const { tocGenerate } = require("./eleventy/toc-generator");

// F2b Task 4: the canonical-base guard, moved behaviour-identical (port of
// the F2a inline guard; pinned by test/config-guards.test.js).
const {
  CANONICAL_BASE_ENV_VAR,
  canonicalBaseError,
} = require("./eleventy/config-guards");

// F2b Task 4: Jekyll 4.4.1's post data model — the posts permalink shim
// (moved behaviour-identical from this file), the category collections
// comparator/membership rules (document.rb:342-348, 426-446; site.rb
// post_attr_hash) and the site.categories drop factory with lazy
// content/excerpt (excerpt.rb; Eleventy 3.1.8's templateContent population
// order). Pinned by test/jekyll-data.test.js.
const {
  jekyllPostsPermalink,
  createCategories,
  jekyllPostCollection,
} = require("./eleventy/jekyll-data");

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
  // the firewall env var is the single source. F2b Task 4 adds
  // site.categories via eleventyComputed (below) — the deep merge keeps this
  // site.url intact on every page.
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

  // Markdown of record (R6): eleventy/markdown.js — the port of Jekyll
  // 4.4.1's converter (kramdown 2.5.2 with the GFM parser, Jekyll's
  // default input), pinned by the F2b markdown unit tests (Task 5a:
  // test/markdown-inline.test.js).
  // markdown-it 14.3.3 + markdown-it-anchor 9.2.1 (the F2a pins, R6) with
  // html: true (Jekyll/kramdown passed raw HTML through; linkify and
  // typographer stay off — markdown-it defaults, not kramdown behavior).
  // No footnote/deflist plugins: zero content usage today; F2b's diff
  // decides if that changes. The instance is shared with
  // eleventy/jekyll-data.js (the excerpt rule re-renders the excerpt head
  // through the same pipeline — Jekyll's converter of record).
  const markdown = createMarkdown();
  eleventyConfig.setLibrary("md", markdown);

  // F2b Task 9 — the indented-code-block rule must survive Eleventy's
  // setLibrary default. Eleventy 3.1.8's Engines/Markdown.js setLibrary()
  // disables markdown-it's "code" block rule on ANY library passed through
  // setLibrary("md", …) — "Disable indented code blocks by default (Issue
  // #2438)" — which runs BEFORE TemplateEngine.setEngineLib applies
  // config.libraryAmendments.md (the documented after-hook), so the
  // amendment below re-enables it on the live instance. kramdown (Jekyll
  // 4.4.1's converter) renders 4-space-indented lines as <pre><code>; with
  // the rule disabled they degrade to paragraph text, and the corpus's one
  // such line (the 2020-02-26 announcement post's URL template, whose
  // <HGNC ID> placeholder must stay escaped inside the code block) broke
  // both that page and the announcements listing that re-renders its
  // post.content. createMarkdown() itself leaves the rule enabled — the
  // unit tests pin that configuration; this amendment only aligns the
  // build's instance with it (pinned by test/config-guards.test.js, the
  // wiring describe's disable-then-amend replay).
  eleventyConfig.amendLibrary("md", (md) => md.enable("code"));

  // F2b Task 4: the two Jekyll post collections. site.categories is
  // posts-only and path-shaped (site.rb post_attr_hash over posts.docs;
  // document.rb:426-446): announcements = app/news/announcements/_posts/*,
  // newsletters = app/news/newsletters/_posts/* (all 79 newsletters also
  // declare front-matter categories: newsletters — union'd per Jekyll).
  // Sorted by the Jekyll comparator (date desc, path desc — the 2018-05-30
  // tie), pinned by test/jekyll-data.test.js.
  eleventyConfig.addCollection("announcements", (collectionApi) =>
    jekyllPostCollection(collectionApi, "announcements"),
  );
  eleventyConfig.addCollection("newsletters", (collectionApi) =>
    jekyllPostCollection(collectionApi, "newsletters"),
  );

  // Computed shims. The page shim: Jekyll's page.* namespace exposes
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
  // Boolean(data.no_toc) maps true/false/absent exactly as Jekyll does.
  // Pinned by test/config-guards.test.js (key set + no_toc mapping — the F2a
  // coverage carve-out of record).
  // The permalink shim: jekyllPostsPermalink, moved from this file (port of
  // Jekyll's /:categories/:year/:month/:day/:title/ with the front-matter
  // date override; pinned by test/jekyll-data.test.js).
  // The site shim (F2b Task 4): eleventyComputed.site.categories — a
  // computed-data function nested under eleventyComputed receives the page's
  // data (including collections), unlike a top-level
  // addGlobalData("eleventyComputed.x", fn) function (observed: called with
  // no argument). Eleventy resolves it in the deferred computed pass
  // (resolveRemainingComputedData, after collections populate) and
  // lodashSets it into this page's site object, leaving site.url above
  // intact. The drop objects' content/excerpt are lazy getters — reading
  // templateContent during computed data would throw
  // TemplateContentPrematureUseError.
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
    site: {
      categories: (data) => createCategories(data.collections, markdown),
    },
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
