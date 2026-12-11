// F2b Task 4 — the Jekyll data-model compat layer (jekyll-data).
//
// Pins the port of Jekyll 4.4.1's post data model that the three unmodified
// listing templates read (newsletter-archive.html, current-newsletter.html,
// news/announcements/index.md), against the Ruby sources of record:
//
//   comparator     Document#<=> (document.rb:342-348) = data date, then
//                  path — combined with site.rb's post_attr_hash
//                  `posts.sort!.reverse!` (site.rb:262-267) → date
//                  DESCENDING, ties broken by path DESCENDING. The site's
//                  only tie: 2018-11-12-new-website-to-be-released.md carries
//                  front-matter `date: 2018-05-30` (front matter wins over
//                  the filename date — document.rb modify_date), tying
//                  2018-05-30-new-species-data-available-in-HCOP.md; the
//                  baseline listings (test/fixtures/markdown/news/
//                  announcements/index.md/expected.html) show the
//                  2018-11-12 file first — the golden of record.
//   membership     Document categories (document.rb:426-446): the
//                  superdirectories of _posts in the input path
//                  (news, announcements / newsletters) UNION the
//                  front-matter `categories` (string — all 79 newsletters
//                  carry `categories: newsletters` — or array) and the
//                  singular `category` key. site.categories itself is
//                  posts-only (site.rb post_attr_hash iterates posts.docs),
//                  so non-post pages never join.
//   drops          { title, url, date } plain values + lazy `content`
//                  (item.templateContent — Eleventy 3.1.8 populates it in
//                  TemplateMap#populateContentDataInMap AFTER computed data
//                  resolves; the augmented getter throws
//                  TemplateContentPrematureUseError if read early) and lazy
//                  `excerpt` (jekyll excerpt.rb — see the module header).
//   permalink      jekyllPostsPermalink, moved behaviour-identical from
//                  .eleventy.js (the F2a [F2b] marker): /:categories/:year/
//                  :month/:day/:title/ with the front-matter date winning
//                  over the filename date.
//
// Expected values are read off the Jekyll sources and the captured goldens
// (spec F2b Testing Strategy — no mocks beyond stub collection items shaped
// like Eleventy's real TemplateMap entries).

const { test, describe } = require("node:test");
const assert = require("node:assert/strict");

const markdownIt = require("markdown-it");
const anchor = require("markdown-it-anchor");

const {
  jekyllPostsPermalink,
  jekyllPostComparator,
  postCategories,
  createCategories,
  jekyllPostCollection,
} = require("../eleventy/jekyll-data");

// The markdown instance of record — same construction as .eleventy.js
// (markdown-it html:true + markdown-it-anchor; Task 5 owns the kramdown
// factory — only the html:true raw passthrough matters for these cases).
const md = markdownIt({ html: true }).use(anchor);

// A stub shaped like an Eleventy 3.1.8 TemplateMap entry (Template.js
// getTemplateMapEntries): inputPath/url/date/data/rawInput + the augmented
// templateContent property.
function stubPost(overrides = {}) {
  const item = {
    inputPath:
      "./app/news/announcements/_posts/2018-05-30-new-species-data-available-in-HCOP.md",
    url: "/news/announcements/2018/05/30/new-species-data-available-in-HCOP/",
    date: new Date(Date.UTC(2018, 4, 30)),
    data: {
      title: "New species data available in HCOP",
      date: new Date(Date.UTC(2018, 4, 30)),
    },
    rawInput:
      "We are pleased to announce.\n\nIf there is a species or orthology source.",
    ...overrides,
  };
  // Eleventy's shape: templateContent is an accessor (initially absent).
  item.templateContent = undefined;
  return item;
}

// The site's date tie of record: the 2018-11-12 filename with a 2018-05-30
// front-matter date, vs the 2018-05-30 filename with the same date.
function stubTiePosts() {
  const newWebsite = stubPost({
    inputPath:
      "./app/news/announcements/_posts/2018-11-12-new-website-to-be-released.md",
    url: "/news/announcements/2018/05/30/new-website-to-be-released/",
    date: new Date(Date.UTC(2018, 4, 30)),
    data: {
      title: "New website to be released 13th November 2018",
      date: new Date(Date.UTC(2018, 4, 30)),
    },
  });
  const newSpecies = stubPost();
  return [newSpecies, newWebsite];
}

describe("comparator: Document#<=> reversed (date desc, path desc)", () => {
  test("date descending (newest first)", () => {
    const newer = stubPost({
      inputPath: "./app/news/announcements/_posts/2020-02-26-alliance.md",
      date: new Date(Date.UTC(2020, 1, 26)),
    });
    const older = stubPost();
    assert.ok(jekyllPostComparator(newer, older) < 0);
    assert.ok(jekyllPostComparator(older, newer) > 0);
    assert.deepEqual([older, newer].sort(jekyllPostComparator), [newer, older]);
  });

  test("the 2018-05-30 tie breaks by path descending (2018-11-12 file first)", () => {
    const [newSpecies, newWebsite] = stubTiePosts();
    // "2018-11-12-…" > "2018-05-30-…" lexicographically → sorts first.
    assert.ok(jekyllPostComparator(newWebsite, newSpecies) < 0);
    assert.ok(jekyllPostComparator(newSpecies, newWebsite) > 0);
    assert.deepEqual(
      [newSpecies, newWebsite].sort(jekyllPostComparator),
      [newWebsite, newSpecies],
    );
  });

  test("equal date and path compares 0", () => {
    const a = stubPost();
    const b = stubPost();
    assert.equal(jekyllPostComparator(a, b), 0);
  });
});

describe("categories membership: path-derived ∪ front-matter", () => {
  test("path-derived: news + announcements for an announcement post", () => {
    assert.deepEqual(postCategories(stubPost()), ["news", "announcements"]);
  });

  test("path-derived: news + newsletters for a newsletter post", () => {
    const item = stubPost({
      inputPath:
        "./app/news/newsletters/_posts/2018-11-07-HGNC-Newsletter-Autumn-Winter-2018.md",
      data: {
        title: "HGNC Newsletter Autumn/Winter 2018",
        date: new Date(Date.UTC(2018, 10, 7)),
        categories: "newsletters",
      },
    });
    assert.deepEqual(postCategories(item), ["news", "newsletters"]);
  });

  test("front-matter categories as array union path-derived", () => {
    const item = stubPost({
      inputPath: "./app/news/announcements/_posts/2014-01-08-new-features.md",
      data: { title: "New features", categories: ["announcements", "extra"] },
    });
    assert.deepEqual(postCategories(item), ["news", "announcements", "extra"]);
  });

  test("singular front-matter category key joins the union", () => {
    const item = stubPost({
      data: { title: "New features", category: "solo" },
    });
    assert.deepEqual(postCategories(item), ["news", "announcements", "solo"]);
  });

  test("non-post page has no categories", () => {
    const page = {
      inputPath: "./app/about/index.md",
      data: { title: "About" },
    };
    assert.deepEqual(postCategories(page), []);
  });
});

describe("jekyllPostsPermalink", () => {
  test("filename date when no front-matter date", () => {
    assert.equal(
      jekyllPostsPermalink({
        page: {
          inputPath:
            "./app/news/newsletters/_posts/2000-07-01-Nome-News-Issue-1.md",
        },
      }),
      "/news/newsletters/2000/07/01/Nome-News-Issue-1/",
    );
  });

  test("string front-matter date overrides the filename date (the 2018-11-12 post)", () => {
    assert.equal(
      jekyllPostsPermalink({
        page: {
          inputPath:
            "./app/news/announcements/_posts/2018-11-12-new-website-to-be-released.md",
        },
        date: "2018-05-30",
      }),
      "/news/announcements/2018/05/30/new-website-to-be-released/",
    );
  });

  test("Date object front-matter date (UTC render)", () => {
    assert.equal(
      jekyllPostsPermalink({
        page: {
          inputPath: "./app/news/announcements/_posts/2012-03-26-ifitm3.md",
        },
        date: new Date(Date.UTC(2012, 2, 26)),
      }),
      "/news/announcements/2012/03/26/ifitm3/",
    );
  });

  test("non-post path → undefined (Eleventy default permalink applies)", () => {
    assert.equal(
      jekyllPostsPermalink({ page: { inputPath: "./app/about/index.md" } }),
      undefined,
    );
    assert.equal(jekyllPostsPermalink({}), undefined);
  });
});

describe("jekyllPostCollection: the addCollection callback body", () => {
  test("filters posts by category membership and sorts with the comparator", () => {
    const [newSpecies, newWebsite] = stubTiePosts();
    const other = stubPost({
      inputPath: "./app/news/newsletters/_posts/2000-07-01-Nome-News-Issue-1.md",
      data: { title: "Nome News Issue 1", categories: "newsletters" },
    });
    const page = { inputPath: "./app/about/index.md", data: { title: "About" } };
    const api = { getAll: () => [page, newSpecies, other, newWebsite] };
    assert.deepEqual(jekyllPostCollection(api, "announcements"), [
      newWebsite,
      newSpecies,
    ]);
    assert.deepEqual(jekyllPostCollection(api, "newsletters"), [other]);
  });
});

describe("createCategories drops", () => {
  function categories() {
    const [newSpecies, newWebsite] = stubTiePosts();
    const issue1 = stubPost({
      inputPath:
        "./app/news/newsletters/_posts/2000-07-01-Nome-News-Issue-1.md",
      url: "/news/newsletters/2000/07/01/Nome-News-Issue-1/",
      date: new Date(Date.UTC(2000, 6, 1)),
      data: {
        title: "Nome News Issue 1",
        date: new Date(Date.UTC(2000, 6, 1)),
        categories: "newsletters",
      },
    });
    const newsletter = stubPost({
      inputPath:
        "./app/news/newsletters/_posts/2018-11-07-HGNC-Newsletter-Autumn-Winter-2018.md",
      url: "/news/newsletters/2018/11/07/HGNC-Newsletter-Autumn-Winter-2018/",
      date: new Date(Date.UTC(2018, 10, 7)),
      data: {
        title: "HGNC Newsletter Autumn/Winter 2018",
        date: new Date(Date.UTC(2018, 10, 7)),
        categories: "newsletters",
      },
    });
    return createCategories(
      {
        announcements: [newSpecies, newWebsite],
        newsletters: [issue1, newsletter],
      },
      md,
    );
  }

  test("keyed by category, arrays sorted newest-first (the tie included)", () => {
    const cats = categories();
    assert.deepEqual(Object.keys(cats).sort(), [
      "announcements",
      "news",
      "newsletters",
    ]);
    assert.equal(cats.announcements.length, 2);
    assert.equal(
      cats.announcements[0].url,
      "/news/announcements/2018/05/30/new-website-to-be-released/",
    );
    assert.equal(
      cats.announcements[1].url,
      "/news/announcements/2018/05/30/new-species-data-available-in-HCOP/",
    );
    // newsletters: newest (2018-11-07) first, 2000-07-01 last — the archive's
    // first/last hrefs of record.
    assert.equal(cats.newsletters.length, 2);
    assert.equal(
      cats.newsletters[0].url,
      "/news/newsletters/2018/11/07/HGNC-Newsletter-Autumn-Winter-2018/",
    );
    assert.equal(
      cats.newsletters[1].url,
      "/news/newsletters/2000/07/01/Nome-News-Issue-1/",
    );
    // the path-derived "news" category holds every post (site.rb
    // post_attr_hash groups by every category a post declares).
    assert.equal(cats.news.length, 4);
  });

  test("drop plain fields: title, url, date", () => {
    const cats = categories();
    const drop = cats.announcements[1];
    assert.equal(drop.title, "New species data available in HCOP");
    assert.equal(
      drop.url,
      "/news/announcements/2018/05/30/new-species-data-available-in-HCOP/",
    );
    // date must render through LiquidJS's `date` filter (local-getter
    // strftime) as the front-matter calendar date in ANY timezone: the
    // collection dates are UTC-midnight, so the drop re-anchors them to
    // local midnight (see the module header).
    assert.ok(drop.date instanceof Date);
    assert.equal(drop.date.getFullYear(), 2018);
    assert.equal(drop.date.getMonth(), 4);
    assert.equal(drop.date.getDate(), 30);
  });

  test("creating categories never touches templateContent (lazy getters)", () => {
    const [newSpecies, newWebsite] = stubTiePosts();
    // Eleventy's augmented property: a getter that throws while content is
    // unrendered (Template.js augmentWithTemplateContentProperty).
    for (const item of [newSpecies, newWebsite]) {
      Object.defineProperty(item, "templateContent", {
        enumerable: true,
        configurable: true,
        get() {
          throw new Error("Tried to use templateContent too early");
        },
      });
    }
    let cats;
    assert.doesNotThrow(() => {
      cats = createCategories(
        { announcements: [newSpecies, newWebsite] },
        md,
      );
    });
    // after population: the getter reads the live value
    Object.defineProperty(newWebsite, "templateContent", {
      enumerable: true,
      configurable: true,
      value: "<p>At 10am GMT…</p>\n",
    });
    assert.equal(cats.announcements[0].content, "<p>At 10am GMT…</p>\n");
  });

  test("content getter returns item.templateContent at access time", () => {
    const item = stubPost();
    const cats = createCategories({ announcements: [item] }, md);
    assert.equal(cats.announcements[0].content, undefined);
    item.templateContent = "<p>converted</p>\n";
    assert.equal(cats.announcements[0].content, "<p>converted</p>\n");
  });

  test("excerpt: markdown pipeline over the first \\n\\n block (excerpt.rb)", () => {
    const item = stubPost({
      rawInput: "First block text.\n\nSecond block text.",
    });
    const cats = createCategories({ announcements: [item] }, md);
    // Jekyll's Excerpt captures doc.content (raw markdown, front matter
    // stripped) at read time and partitions at the first "\n\n"; the head is
    // re-rendered through the markdown converter at access time.
    assert.equal(cats.announcements[0].excerpt, "<p>First block text.</p>\n");
  });

  test("excerpt: whole content when no separator is present", () => {
    const item = stubPost({ rawInput: "Only block text." });
    const cats = createCategories({ announcements: [item] }, md);
    assert.equal(cats.announcements[0].excerpt, "<p>Only block text.</p>\n");
  });

  test("excerpt: markdown link-reference definitions appended (excerpt.rb)", () => {
    // 7 newsletters use reference-style links; Jekyll appends the tail's
    // definitions whose label the head references.
    const item = stubPost({
      rawInput: "See [the tool][1] now.\n\n[1]: /tools/hcop/\n\nLater text.",
    });
    const cats = createCategories({ announcements: [item] }, md);
    const excerpt = cats.announcements[0].excerpt;
    assert.ok(excerpt.includes('<a href="/tools/hcop/">'));
    assert.ok(!excerpt.includes("Later text"));
  });

  test("empty collections (the computed-data proxy pass) → empty object", () => {
    // ComputedDataProxy.findVarsUsed calls the site.categories function once
    // with proxy data where collections.X is [] — must not throw.
    assert.deepEqual(createCategories({}, md), {});
    assert.deepEqual(
      createCategories({ announcements: [], newsletters: [] }, md),
      {},
    );
  });
});
