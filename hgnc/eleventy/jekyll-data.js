// eleventy/jekyll-data.js — F2b Task 4: Jekyll 4.4.1's post data model for
// the three unmodified listing templates (newsletter-archive.html,
// current-newsletter.html, news/announcements/index.md), port of record;
// pinned by test/jekyll-data.test.js.
//
// What each piece stands in for:
//
//   jekyllPostsPermalink  Jekyll's /:categories/:year/:month/:day/:title/
//                         post permalink (front-matter date wins over the
//                         filename date — the 2018-11-12-new-website-to-be-
//                         released.md post serves at 2018/05/30/). Moved
//                         behaviour-identical from .eleventy.js.
//   jekyllPostComparator  Document#<=> (document.rb:342-348: data date,
//                         then path) combined with site.rb's post_attr_hash
//                         `posts.sort!.reverse!` (site.rb:262-267) → date
//                         DESCENDING, ties broken by path DESCENDING.
//   postCategories        Document categories (document.rb:426-446): the
//                         superdirectories of _posts in the input path UNION
//                         front-matter `categories` (string or array) and
//                         the singular `category` key.
//   createCategories      site.categories (site.rb post_attr_hash): posts
//                         grouped per category, each array sorted by the
//                         comparator, as drop objects.
//
// The drops carry `title`, `url` and `date` as plain values; `content` and
// `excerpt` are deliberately LAZY getters:
//
//   content  Eleventy 3.1.8 populates the collection items' templateContent
//            in TemplateMap#populateContentDataInMap, AFTER computed data
//            resolves (resolveRemainingComputedData runs earlier in
//            TemplateMap#cache); the augmented property (Template.js
//            augmentWithTemplateContentProperty) throws
//            TemplateContentPrematureUseError while unrendered. Reading it
//            at render time is the exact analog of Jekyll's renderer.rb:85
//            (a document's content becomes its converted HTML, and posts
//            render before pages — site.rb:210-211 — so the listings see
//            converted content).
//   excerpt  jekyll's excerpt.rb: Excerpt.new(doc) is created at read time
//            (document.rb read_post_data → generate_excerpt) and captures
//            doc.content — the RAW markdown, front matter stripped (exactly
//            Eleventy's item.rawInput, from getPreRender → gray-matter's
//            content) — partitioned at the first "\n\n" (the default
//            excerpt_separator; no lstrip in jekyll 4.4.1). At access time
//            the head is re-rendered through the markdown converter (Liquid
//            pass first per renderer.rb, then markdown). Jekyll also
//            appends markdown link-reference definitions from the tail whose
//            label the head references (excerpt.rb
//            extract_markdown_link_reference_definitions — 7 newsletters use
//            reference-style links) — ported below.
//
// LIMITATION of record: the Liquid pass over the excerpt head is SKIPPED
// (not vacuously re-run). Zero post bodies contain Liquid constructs (grep
// of record: no "{%" / "{{" under app/news/**/_posts/), so jekyll 4.4.1
// would skip it too (Excerpt#render_with_liquid? checks
// Utils.has_liquid_construct?) — but a future post body containing Liquid
// would render differently here (raw tags in the excerpt) than under Jekyll.
// The same applies to excerpt.rb's sanctify_liquid_tags (closing tags
// appended to the head when the separator splits a Liquid block): no corpus
// usage, not ported.
//
// The drop's `date` is re-anchored per post (see toRenderDate): LiquidJS
// 10.31.0's `date` filter formats through LOCAL getters (strftime impl),
// while the collection dates are UTC-midnight by construction (js-yaml
// builds date-only scalars with Date.UTC; Eleventy parses filename dates
// with luxon { zone: "utc" }) — a naive UTC-midnight Date would render
// 2018-11-07 as "Nov 6, 2018" in any timezone west of UTC.

// Jekyll's posts permalink pattern: :categories is the input path above
// _posts and :title is the filename slug after the date prefix. The trailing
// $ anchor keeps non-post pages out.
const JEKYLL_POST_PATH =
  /(.+)\/_posts\/(\d{4})-(\d{2})-(\d{2})-(.+)\.(?:md|html)$/;
const INPUT_DIR_PREFIX = /^(?:\.\/)?app\//;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

// The site's two _posts trees (the only post collections Jekyll read here);
// site.categories derives its keys from these items' categories.
const POST_COLLECTION_NAMES = ["announcements", "newsletters"];

// Port of .eleventy.js's F2a shim (behaviour-identical move). Timezone-safe
// by construction: the date parts are derived from a toISOString() slice — a
// UTC render — never from local-time Date getters; both sources are
// UTC-midnight by construction (js-yaml builds date-only scalars with
// Date.UTC, Eleventy parses filename dates with luxon { zone: "utc" }), so
// the slice is exact in any container timezone. Non-post pages return
// undefined and fall through to Eleventy's default permalink behaviour.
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

// The comparator used per category. Jekyll: Document#<=> compares
// data["date"] (front matter wins — see modify_date) then path; post_attr_hash
// does sort!.reverse! → date DESC, path DESC on ties. Ruby String#<=> is
// bytewise; these input paths are ASCII, so JS string comparison matches.
function jekyllPostComparator(a, b) {
  const ta = postTimestamp(a);
  const tb = postTimestamp(b);
  if (!Number.isNaN(ta) && !Number.isNaN(tb) && ta !== tb) {
    return ta < tb ? 1 : -1; // date DESCENDING
  }
  // Tie (or a missing date on either side — Ruby's nil <=> falls through):
  // path DESCENDING.
  const pa = (a && a.inputPath) || "";
  const pb = (b && b.inputPath) || "";
  if (pa !== pb) {
    return pa > pb ? -1 : 1;
  }
  return 0;
}

// The post's date: Eleventy's collection item `date` (data.page.date —
// getMappedDate: front matter first, filename date fallback, always a Date).
function postDate(item) {
  return item && item.date !== undefined
    ? item.date
    : item && item.data
      ? item.data.date
      : undefined;
}

// The post's sort timestamp (NaN when there is no usable Date — Ruby's nil
// <=> nil falls through to the path comparison).
function postTimestamp(item) {
  const d = postDate(item);
  return d instanceof Date && !Number.isNaN(d.getTime()) ? d.getTime() : Number.NaN;
}

// Jekyll document.rb:426-446: categories_from_path (every superdirectory of
// _posts, relative to the source) merged with populate_categories
// (Array(data["categories"]) + the singular/plural category keys, uniq).
// Non-post pages contribute nothing (they have no _posts superdirectories
// and site.categories is posts-only).
function postCategories(item) {
  const inputPath = (item && item.inputPath) || "";
  const match = JEKYLL_POST_PATH.exec(inputPath);
  const categories = [];
  if (match) {
    const dirs = match[1].replace(INPUT_DIR_PREFIX, "").split("/");
    for (const dir of dirs) {
      if (dir && !categories.includes(dir)) {
        categories.push(dir);
      }
    }
  }
  const data = (item && item.data) || {};
  for (const key of ["category", "categories"]) {
    const value = data[key];
    if (typeof value === "string") {
      if (!categories.includes(value)) {
        categories.push(value);
      }
    } else if (Array.isArray(value)) {
      for (const c of value) {
        if (typeof c === "string" && !categories.includes(c)) {
          categories.push(c);
        }
      }
    }
  }
  return categories;
}

// Re-anchor a UTC-midnight collection date to LOCAL midnight so LiquidJS's
// local-getter `date` filter renders the front-matter calendar date in any
// container timezone (see the module header). Non-Date values pass through
// untouched.
function toRenderDate(date) {
  if (date instanceof Date && !Number.isNaN(date.getTime())) {
    const [y, m, d] = date.toISOString().slice(0, 10).split("-");
    return new Date(Number(y), Number(m) - 1, Number(d));
  }
  return date;
}

// jekyll excerpt.rb: partition at the first excerpt_separator (default
// "\n\n", no lstrip); when the tail carries markdown link-reference
// definitions whose label the head references, they are appended (so the
// excerpt's reference-style links resolve). The Liquid-block sanctify step
// is not ported — see the LIMITATION of record in the module header.
const EXCERPT_SEPARATOR = "\n\n";
// excerpt.rb MKDWN_LINK_REF_REGEX: a line-start (≤3 spaces) definition
// "[label]: destination…" (group 1 = the bracketed label).
const MKDWN_LINK_REF_REGEX = /^ {0,3}(\[[^\]]+\])(:.+)$/gm;

function extractExcerptSource(rawInput) {
  let content = typeof rawInput === "string" ? rawInput : "";
  // doc.content semantics: Jekyll's Document read strips the file
  // body's whole leading whitespace run with the front matter
  // (document.rb:13 YAML_FRONT_MATTER_REGEXP — the post_match starts
  // at the first non-whitespace character; Eleventy's gray-matter
  // keeps it, and the K6 leading-blank rule would otherwise surface
  // it — F2b Task 8). The drop's doc.content IS that stripped string,
  // so the excerpt partitions it — the strip is applied here, not at
  // the markdown call, to keep the converter contract verbatim (the
  // createMarkdown data-argument strip covers the page path only).
  content = content.replace(/^\s+/, "");
  const idx = content.indexOf(EXCERPT_SEPARATOR);
  if (idx === -1) {
    return content; // tail empty → the whole content is the excerpt
  }
  const head = content.slice(0, idx);
  const tail = content.slice(idx + EXCERPT_SEPARATOR.length);

  const definitions = [];
  let match;
  MKDWN_LINK_REF_REGEX.lastIndex = 0;
  while ((match = MKDWN_LINK_REF_REGEX.exec(tail)) !== null) {
    if (head.includes(match[1])) {
      definitions.push(match[1] + match[2]);
    }
  }
  if (definitions.length === 0) {
    return head;
  }
  return head + "\n\n" + definitions.join("\n");
}

// The drop for one post: plain title/url/date + lazy content/excerpt (see
// the module header for the laziness contract).
function createPostDrop(item, markdown) {
  return {
    title: item && item.data ? item.data.title : undefined,
    url: item && item.url,
    date: toRenderDate(postDate(item)),
    get content() {
      // Reads the item's templateContent at render time — populated after
      // computed data (TemplateMap#populateContentDataInMap); the premature
      // getter would throw during computed-data resolution.
      return item.templateContent;
    },
    get excerpt() {
      return markdown.render(extractExcerptSource(item.rawInput));
    },
  };
}

// site.categories (site.rb post_attr_hash): every post of the two _posts
// collections, grouped by each category it declares (path-derived ∪
// front-matter), each array sorted by the Jekyll comparator and mapped to
// drop objects. `markdown` is the site's md library instance (shared with
// .eleventy.js's setLibrary("md", …) — Task 5 owns the kramdown factory).
function createCategories(collections, markdown) {
  const items = [];
  for (const name of POST_COLLECTION_NAMES) {
    const arr = collections && collections[name];
    if (Array.isArray(arr)) {
      items.push(...arr);
    }
  }

  const byCategory = new Map();
  for (const item of items) {
    // Posts only (post_attr_hash iterates posts.docs); the path shape is the
    // post discriminator.
    if (!JEKYLL_POST_PATH.test((item && item.inputPath) || "")) {
      continue;
    }
    for (const category of postCategories(item)) {
      if (!byCategory.has(category)) {
        byCategory.set(category, []);
      }
      byCategory.get(category).push(item);
    }
  }

  const categories = {};
  for (const [category, categoryItems] of byCategory) {
    categories[category] = categoryItems
      .sort(jekyllPostComparator)
      .map((item) => createPostDrop(item, markdown));
  }
  return categories;
}

// The addCollection callback body for one Jekyll category: the collection
// API's items filtered to posts declaring the category (path-derived ∪
// front-matter), sorted with the comparator.
function jekyllPostCollection(collectionApi, category) {
  const all =
    collectionApi && typeof collectionApi.getAll === "function"
      ? collectionApi.getAll()
      : [];
  return all
    .filter(
      (item) =>
        JEKYLL_POST_PATH.test((item && item.inputPath) || "") &&
        postCategories(item).includes(category),
    )
    .sort(jekyllPostComparator);
}

module.exports = {
  jekyllPostsPermalink,
  jekyllPostComparator,
  postCategories,
  createCategories,
  jekyllPostCollection,
};
