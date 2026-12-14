// F2b Task 5a — the kramdown-compat markdown factory.
//
// Port of Jekyll 4.4.1's markdown converter: kramdown 2.5.2 running the
// GFM parser (kramdown-parser-gfm 1.1.0 — Jekyll 4.4's default
// `input: "GFM"`, jekyll-4.4.1/lib/jekyll/configuration.rb:72), as
// reproduced by a markdown-it 14.3.3 + markdown-it-anchor 9.2.1 instance
// (the F2a pins, R6 — no new dependencies, spec F2b D-A). Pinned by
// test/markdown-inline.test.js (the Ruby-generated inline-* cases) and
// extended class by class by Tasks 5b-8 (K3/K4 typography+escaping, K6-K8
// blocks, K9/K10 raw HTML).
//
// This task's classes (the option/renderer-level ones):
//   K1  blank-only source -> "\n"
//   K2  header auto-ids: kramdown-parser-gfm's slug algorithm, no
//       tabindex attribute
//   K5  raw inline <br>/<img> tag forms -> the void " />" form
//   K13 markdown hard breaks -> "<br />\n"  (xhtmlOut)
//   K14 markdown image syntax -> "<img src alt title />"  (xhtmlOut)
// The <hr> raw-tag forms are DEFERRED to Tasks 6-8 (block-classified in
// both parsers — not pinnable green under 5a's single-block rules), and
// raw-tag attribute re-joining/normalization is K10 (Task 8).
//
// The instance is shared with .eleventy.js's createCategories(...) (the
// Jekyll excerpt rule re-renders the excerpt head through the same
// pipeline — Jekyll's converter of record, eleventy/jekyll-data.js).

const markdownIt = require("markdown-it");
const anchor = require("markdown-it-anchor");

// K2 — kramdown's header-id algorithm. The slug of record is
// kramdown-parser-gfm 1.1.0's generate_gfm_header_id (parser/gfm.rb:108),
// NOT kramdown 2.5.2's own basic_generate_id (converter/base.rb:237): the
// GFM one keeps "_" and digits at the start, the kramdown one strips both
// (Jekyll 4.4.1 defaults input: "GFM", so the goldens — e.g. the
// "rest-service-entrez_id-and-hgnc_id-..." id — follow the GFM algorithm;
// verified in-container against kramdown 2.5.2 both ways). The algorithm:
// downcase, remove every char outside \p{Word}/"-"/space/tab, then each
// space/tab -> "-". The "-1"/"-2" de-duplication is markdown-it-anchor's
// own loop (uniqueSlugStartIndex: 1 — the same first-duplicate-gets-"-1"
// behavior as the GFM @id_counter), pinned by inline-slug-dedup.
// (Ruby's \p{Word} = letters/marks/numbers/connector-punctuation; the JS
// class [\p{L}\p{M}\p{N}\p{Pc}] matches it on the corpus — all corpus
// headers are ASCII. Exotic differences: Ruby downcase leaves Roman
// numerals, JS toLowerCase maps them.)
const NON_WORD_RE = /[^\p{L}\p{M}\p{N}\p{Pc}\- \t]/gu;

function kramdownGfmSlugify(text) {
  return String(text)
    .toLowerCase()
    .replace(NON_WORD_RE, "")
    .replace(/[ \t]/g, "-");
}

// K2 — the heading text the slug is built from. kramdown-parser-gfm 1.1.0
// rebuilds a header's raw_text from its inline children (kramdown 2.5.2
// parser/kramdown.rb:194 calls update_raw_text for headers — the GFM
// parser sets auto_id_stripping; gfm.rb:77): text and code-span values,
// entities decoded to their characters, smart quotes/typographic symbols
// as their characters. markdown-it 14.x tokenizes entities as
// text_special tokens whose content IS the decoded character, so
// including text_special mirrors that decode step (markdown-it-anchor
// 9.2.1's default getTokensText joins only text + code_inline and would
// drop entities). The smart-quote/typographic forms only exist once K3
// lands (Task 5b); the corpus headers are ASCII.
function kramdownHeaderRawText(children) {
  return children
    .filter(
      (t) =>
        t.type === "text" ||
        t.type === "text_special" ||
        t.type === "code_inline"
    )
    .map((t) => t.content)
    .join("");
}

// K5 — raw inline tag forms in paragraph context. kramdown re-serializes
// parsed span HTML tags, emitting void (per HTML4: br, img, ...) elements
// with " />" (kramdown 2.5.2 converter/html.rb convert_raw/ format_span —
// goldens: "<br>"/"<br/>"/"<br />" all become "<br />", single-line
// "<img ...>" gains " />"). markdown-it 14.3.3 passes html_inline token
// content through verbatim (renderer.mjs default_rules.html_inline), so
// the tag text is rewritten here: br/img opening tags get their close
// normalized to " />". Attribute re-joining (multi-line tags, whitespace
// runs, entity escaping in values, valueless attrs) is K10/Task 8 —
// deliberately NOT done here; a multi-line <img> keeps its inner layout
// and simply gains the void close. <hr> forms are block-classified in
// both parsers and deferred to Tasks 6-8.
const VOID_INLINE_TAG_RE = /^<(br|img)(?=[\s/>])/i;
const TAG_CLOSE_RE = /\s*\/?\s*>$/;

function renderHtmlInline(tokens, idx) {
  const content = tokens[idx].content;
  if (VOID_INLINE_TAG_RE.test(content)) {
    return content.replace(TAG_CLOSE_RE, " />");
  }
  return content;
}

// K1 — blank-only source. kramdown 2.5.2 converts every blank-only
// document (the real corpus form is the 0-byte source; whitespace-only
// collapses to it through Jekyll's front-matter reader) to exactly one
// "\n" (verified against the 80 blank pairs' expected files —
// e.g. test/fixtures/markdown/news/newsletters/_posts/
// 2000-07-01-Nome-News-Issue-1.md/expected.html is 1 byte). markdown-it
// renders blank input as "" — so render() is overridden to return "\n"
// for /^\s*$/ sources. Pinned by inline-blank.
const BLANK_SOURCE_RE = /^\s*$/;

function createMarkdown() {
  // xhtmlOut: true is the K13/K14 lever — probed first (Task 5a's
  // spec-mandated probe, 29 constructs): with markdown-it 14.3.3 it
  // changes exactly the hardbreak rule ("<br>\n" -> "<br />\n" — K13,
  // both the two-space and backslash trigger forms) and the
  // self-closing-token close ("image" tokens get " /" — K14, attribute
  // order src/alt/title already kramdown's). Nothing else in 5a's scope
  // moves: headers, text, entities, emphasis, links (incl. titles),
  // autolinks, soft breaks, raw HTML (html_block/html_inline content is
  // verbatim, NOT renderToken — xhtmlOut cannot touch raw tags), code,
  // lists, blockquotes, tables, comments all render identically. The one
  // other effect is markdown-it's own thematic-break token ("---" ->
  // "<hr />" instead of "<hr>") — zero corpus sources use it, and
  // kramdown's own form for "---" is likewise "<hr />", so the direction
  // is kramdown-correct regardless (K6 layout still red until Task 6).
  const md = markdownIt({ html: true, xhtmlOut: true });

  // K2 — markdown-it-anchor 9.2.1 as the auto_ids analog, reconfigured:
  //   tabIndex: false — kramdown emits no tabindex on auto-id headers
  //     (markdown-it-anchor's default tabIndex "-1" adds one; the option
  //     is camelCase tabIndex, not the spec bullet's "tabindex" — the
  //     behavior "no tabindex attribute" is what is pinned);
  //   slugify / getTokensText — kramdown-parser-gfm's algorithm (above);
  //   uniqueSlugStartIndex: 1 — the default, set explicitly for the
  //     record: first duplicate gets "-1", second "-2";
  //   permalink stays false (default — no anchor links; kramdown adds
  //   none) and level stays 1 (default — ids on every heading level,
  //   like kramdown's auto_ids).
  md.use(anchor, {
    tabIndex: false,
    slugify: kramdownGfmSlugify,
    getTokensText: kramdownHeaderRawText,
    uniqueSlugStartIndex: 1,
  });

  // K5 — the raw inline tag-form rewrite (see renderHtmlInline).
  md.renderer.rules.html_inline = renderHtmlInline;

  // K1 — the blank-only override (see BLANK_SOURCE_RE). Bound before the
  // override so it refers to markdown-it's own render.
  const renderContent = md.render.bind(md);
  md.render = function (src, env) {
    if (BLANK_SOURCE_RE.test(String(src))) {
      return "\n";
    }
    return renderContent(src, env);
  };

  return md;
}

module.exports = { createMarkdown };
