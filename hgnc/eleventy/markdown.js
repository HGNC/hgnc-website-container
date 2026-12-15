// F2b Task 5a — the kramdown-compat markdown factory.
//
// Port of Jekyll 4.4.1's markdown converter: kramdown 2.5.2 running the
// GFM parser (kramdown-parser-gfm 1.1.0 — Jekyll 4.4's default
// `input: "GFM"`, jekyll-4.4.1/lib/jekyll/configuration.rb:72), as
// reproduced by a markdown-it 14.3.3 + markdown-it-anchor 9.2.1 instance
// (the F2a pins, R6 — no new dependencies, spec F2b D-A). Pinned by
// test/markdown-inline.test.js (the Ruby-generated inline-* cases),
// test/markdown-typography.test.js (the typo-*/escape-* cases),
// test/markdown-blocks.test.js (the blocks-* cases) and
// test/markdown-rawhtml.test.js (the rawhtml-struct-* cases), and
// extended class by class (K10 raw-HTML serialization is Task 8's).
//
// The classes covered so far (Task 5a's option/renderer-level ones,
// then Task 5b's):
//   K1  blank-only source -> "\n"
//   K2  header auto-ids: kramdown-parser-gfm's slug algorithm, no
//       tabindex attribute
//   K3  smart quotes + typographic symbols — the smart_quotes.rb +
//       typographic_symbol.rb port (eleventy/kramdown-typography.js,
//       a core rule before text_join; NOT markdown-it's typographer)
//   K4  text escaping: & < > only, never " (renderer.rules.text), and
//       kramdown-parser-gfm's escaped-char set — no '%' (the escape
//       inline rule override) so '\%22' stays literal
//   K5  raw inline <br>/<img> tag forms -> the void " />" form
//   K6  block layout (eleventy/kramdown-block-layout.js: the
//       render-side takeover — "\n" per block plus one per blank-line
//       run, 2-space nesting, the trailing blank run)
//   K7  tables + the trailing inline attribute list
//       (eleventy/kramdown-block-rules.js: the table.rb port replacing
//       markdown-it's table rule, and the IAL rule; the indented
//       <table>/<thead>/<tbody> form, alignment styles and the
//       U+00A0 empty-cell fill render in kramdown-block-layout.js)
//   K8  definition lists (eleventy/kramdown-block-rules.js: the
//       project-owned deflist block rule)
//   K9  raw-HTML structure (eleventy/kramdown-rawhtml.js: kramdown's
//       block/span element classification — the html_block rule
//       replacement, the paragraph merge and the span-html escape pass)
//   K13 markdown hard breaks -> "<br />\n"  (xhtmlOut)
//   K14 markdown image syntax -> "<img src alt title />"  (xhtmlOut)
// The raw <hr> tag forms are STILL DEFERRED to Task 8: a raw <hr> line
// is a K9 raw block now (handled by eleventy/kramdown-rawhtml.js with
// the tag text passing through verbatim), but kramdown's " />" void
// serialization of them is K10's business, as is raw-tag attribute
// re-joining/normalization (Task 6's K6 work covers only markdown-it's
// own thematic-break token "---", which no corpus source uses).
//
// The instance is shared with .eleventy.js's createCategories(...) (the
// Jekyll excerpt rule re-renders the excerpt head through the same
// pipeline — Jekyll's converter of record, eleventy/jekyll-data.js).

const markdownIt = require("markdown-it");
const anchor = require("markdown-it-anchor");

// K3 — the smart-quote/typographic-symbol port (see
// eleventy/kramdown-typography.js).
const { applyKramdownTypography } = require("./kramdown-typography");
// K7/K8 — the project-owned block rules: the table.rb port, the
// trailing inline attribute list and the definition list (see
// eleventy/kramdown-block-rules.js).
const { installKramdownBlockRules } = require("./kramdown-block-rules");
// K6 — the kramdown block-layout renderer over markdown-it's own token
// stream (see eleventy/kramdown-block-layout.js).
const { renderKramdownDocument } = require("./kramdown-block-layout");
// K9 — kramdown's raw-HTML block/span classification (see
// eleventy/kramdown-rawhtml.js).
const { escapeKramdownText, installKramdownRawHtml } = require("./kramdown-rawhtml");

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
// both parsers and still deferred to Tasks 7-8 (raw block HTML is
// emitted verbatim until K9/K10 land; Task 6 K6 layout covers only
// markdown-it's own thematic-break token).
const VOID_INLINE_TAG_RE = /^<(br|img)(?=[\s/>])/i;
const TAG_CLOSE_RE = /\s*\/?\s*>$/;

function renderHtmlInline(tokens, idx) {
  const token = tokens[idx];
  // K9 — kramdown's span context (parser/kramdown/html.rb
  // parse_span_html): a block-element start tag or an unmatched close
  // tag mid-paragraph is added as TEXT (escaped &<> only, the K4 set).
  // The kramdown_span_html core rule in eleventy/kramdown-rawhtml.js
  // pairs the paragraph's html_inline tokens and annotates the
  // offenders; this renderer performs the escape. Pinned by
  // rawhtml-struct-span-escape / rawhtml-struct-stray-close.
  if (token.meta && token.meta.kramdownEscape) {
    return escapeKramdownText(token.content);
  }
  if (VOID_INLINE_TAG_RE.test(token.content)) {
    return token.content.replace(TAG_CLOSE_RE, " />");
  }
  return token.content;
}

// K4 — kramdown's text escaping. kramdown 2.5.2's converter
// (converter/html.rb convert_text) runs text through
// utils/html.rb escape_html(str, :text), whose set is <, > and & ONLY —
// a quotation mark is never escaped as text (:attribute, used for
// attribute values, is the only escaping that includes it). markdown-it
// 14.3.3's default_rules.text (renderer.mjs:98) runs every text
// character through common/utils.mjs escapeHtml, whose set is
// [&<>"] — a literal '"' (a backslash-escaped \" or a decoded
// &quot;) would come out as &quot;. Every path a text character takes
// to the output ends in this rule — plain text, the entity rule's
// decoded characters (entity.mjs text_special tokens become text in
// core text_join) and the escape rule's unescaped characters alike —
// so overriding it restores the parity on all of them at once.
// Entities are unaffected: &nbsp; arrives as the U+00A0 character and
// is not re-escaped, &lt; arrives as '<' and re-escapes to &lt;,
// &amp; as '&' to &amp;. Attribute values (link/image hrefs, titles)
// keep markdown-it's own escapeHtml — kramdown escapes '"' there too
// (escape_html :attribute), already parity, pinned by escape-link-amp.
// Pinned by escape-amp-bare/escape-entity/escape-lt-space/
// escape-quote-literal.
const TEXT_ESCAPE_TEST_RE = /[&<>]/;
const TEXT_ESCAPE_REPLACE_RE = /[&<>]/g;
const TEXT_ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;" };

function renderText(tokens, idx) {
  const content = tokens[idx].content;
  if (!TEXT_ESCAPE_TEST_RE.test(content)) {
    return content;
  }
  return content.replace(TEXT_ESCAPE_REPLACE_RE, (ch) => TEXT_ESCAPES[ch]);
}

// K4 — kramdown's escaped-char set. Jekyll 4.4.1 runs the GFM parser, so
// the set of record is kramdown-parser-gfm 1.1.0's ESCAPED_CHARS_GFM
// (parser/gfm.rb:190) — kramdown 2.5.2's own ESCAPED_CHARS
// (escaped_chars.rb) plus '~' — and it does NOT include '%': '\%' is
// not an escape, the backslash stays literal ('\%22' stays '\%22'; the
// single real occurrence, help/rest source line 136, sits inside a
// <dd> raw-HTML context where neither parser applies). markdown-it
// 14.3.3's escape rule (rules_inline/escape.mjs) uses a wider set that
// does include '%' (also ^ ? ; , / & @), so '\%22' would lose its
// backslash. The rule is replaced wholesale via
// md.inline.ruler.at("escape", ...) with escape.mjs's own algorithm
// and kramdown's set: the hard '\'+'\n' break and the '\'+' '
// literal-backslash form are markdown-it plumbing kept as-is (kramdown
// GFM produces the same <br /> through its update_elements pass,
// gfm.rb:52), and a backslash before a character OUTSIDE kramdown's
// set now returns false so the parser's single-character fallback
// takes '\' and the character as plain pending text — kramdown's getch
// path — which also keeps a following quote's one-character-back
// dispatch ('a\%' + quote behaves like '%' did). Pinned by
// escape-percent-escape.
const KRAMDOWN_ESCAPE_CHARS = "\\.*_+`<>()[]{}#!:|\"'$=-~";
const KRAMDOWN_ESCAPE_SET = new Set(KRAMDOWN_ESCAPE_CHARS.split(""));

// markdown-it's isSpace (common/utils.mjs) — the escape rule's
// whitespace check.
function isSpace(code) {
  switch (code) {
    case 0x09:
    case 0x0a:
    case 0x0b:
    case 0x0c:
    case 0x0d:
    case 0x20:
      return true;
    default:
      return false;
  }
}

// Port of markdown-it 14.3.3's rules_inline/escape.mjs with
// KRAMDOWN_ESCAPE_SET in place of its ESCAPED set (the set is this
// rule's only divergence — see the K4 comment above).
function kramdownEscape(state, silent) {
  const pos = state.pos;
  const max = state.posMax;

  if (state.src.charCodeAt(pos) !== 0x5c /* \ */) {
    return false;
  }
  const next = pos + 1;

  // '\' at the end of the inline block: no escape — the parser fallback
  // emits the literal backslash, as kramdown's getch does.
  if (next >= max) {
    return false;
  }

  const ch1 = state.src.charCodeAt(next);

  // '\' + '\n' -> hard break — markdown-it's own handling, kept as-is.
  if (ch1 === 0x0a /* \n */) {
    if (!silent) {
      state.push("hardbreak", "br", 0);
    }
    let p = next + 1;
    while (p < max && isSpace(state.src.charCodeAt(p))) {
      p += 1;
    }
    state.pos = p;
    return true;
  }

  // '\' before a space is a literal backslash. Don't consume the space,
  // so a trailing two-space hard line break is still detected by the
  // newline rule (markdown-it plumbing, unchanged).
  if (ch1 === 0x20 /* space */) {
    if (!silent) {
      const token = state.push("text_special", "", 0);
      token.content = "\\";
      token.markup = "\\";
      token.info = "escape";
    }
    state.pos = next;
    return true;
  }

  const ch = state.src[next];

  // Inside kramdown's set: the escape applies, the backslash is dropped
  // and the character becomes finished text (never re-scanned for
  // quotes — kramdown's parse_escaped_chars add_text).
  if (KRAMDOWN_ESCAPE_SET.has(ch)) {
    if (!silent) {
      const token = state.push("text_special", "", 0);
      token.content = ch;
      token.markup = "\\" + ch;
      token.info = "escape";
    }
    state.pos = next + 1;
    return true;
  }

  // Outside kramdown's set ('\%', '\^', '\?' ...): no escape — return
  // false so the parser fallback takes '\' as pending text and the
  // character after it joins the same text token.
  return false;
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
  // is kramdown-correct regardless (now rendered by the K6 layout
  // renderer with kramdown exact form).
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

  // K3 — the smart-quote/typographic-symbol core rule (see
  // eleventy/kramdown-typography.js). before("text_join"): escaped
  // chars and entities are still text_special tokens there (kramdown
  // never re-scans them for quotes), and markdown-it-anchor — pushed
  // last, after text_join — reads the header text after this rewrite,
  // so header ids are built from the curly-quote characters the way
  // kramdown's update_raw_text does.
  md.core.ruler.before(
    "text_join",
    "kramdown_typography",
    applyKramdownTypography
  );

  // K4 — kramdown's escaped-char set in the escape rule (see
  // kramdownEscape).
  md.inline.ruler.at("escape", kramdownEscape);

  // K4 — text escaping: & < > only, never " (see renderText).
  md.renderer.rules.text = renderText;

  // K6/K7/K8 — the project-owned block rules (see
  // eleventy/kramdown-block-rules.js): the table.rb port replaces
  // markdown-it's table rule, and the deflist/IAL rules are added
  // before the paragraph rule in kramdown's own parser order.
  installKramdownBlockRules(md);

  // K9 — the raw-HTML structure: kramdown's block/span classification
  // replaces markdown-it's own html_block rule (with its terminator
  // registrations kept), plus the paragraph-merge and span-html
  // annotation core passes (see eleventy/kramdown-rawhtml.js).
  installKramdownRawHtml(md);

  // K1 + K6 — the render override. The blank-only check stays first
  // (see BLANK_SOURCE_RE); everything else is serialized from
  // markdown-it's own parse() token stream by the kramdown block-layout
  // renderer (eleventy/kramdown-block-layout.js), which delegates
  // inline content to this instance's renderer rules.
  md.render = function (src, env) {
    if (BLANK_SOURCE_RE.test(String(src))) {
      return "\n";
    }
    return renderKramdownDocument(md, String(src), env || {});
  };

  return md;
}

module.exports = { createMarkdown };
