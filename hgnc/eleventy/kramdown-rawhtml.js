// F2b Task 7 — K9: kramdown's raw-HTML block/span classification, as a
// project-owned markdown-it 14.3.3 extension (spec F2b D-A: no third-party
// plugin, no new dependency).
//
// Jekyll 4.4.1's effective kramdown options (configuration.rb:71-72 + gem
// defaults) are input: "GFM", hard_wrap: false, parse_block_html=false,
// parse_span_html=true. parse_block_html=false is the load-bearing one
// (kramdown 2.5.2 parser/kramdown/html.rb:33, handle_kramdown_html_tag):
// EVERY block-level HTML element gets the :raw content model — block
// content is NOT parsed as markdown (the Task-7 correction of record: the
// "block-element content is parsed as markdown" clause is false for this
// site; only a markdown="1|block|span" attribute would enable it, and 0
// of the 181 corpus sources use it, so it is not ported).
//
// This module replaces markdown-it's own html_block rule
// (rules_block/html_block.mjs — 7 CommonMark block types; its type 6
// swallows every line up to a blank line, which is the about/pjm
// divergence, and its type 7 turns a lone open tag on its own line into
// verbatim block HTML) with kramdown's classification, and adds two core
// passes:
//   kramdown_rawhtml_block (block rule, ruler.at("html_block"))
//     A line starting (up to 3 spaces — kramdown's OPT_SPACE) with a tag
//     whose name is NOT in kramdown's HTML_SPAN_ELEMENTS opens a
//     block-level element: known block tags (div, p, ul, table, pre,
//     h2 …) AND unknown/custom tags (<bucket-list …>). The element runs
//     to its matching close tag — same line or any later line, blank
//     lines inside are literal content, no close tag runs to EOF and is
//     auto-closed. Content is raw: text escaped &<> only (converter/html.rb
//     convert_text), nested tag text passes through verbatim (the
//     attribute re-serialization is K10/Task 8), unmatched close tags
//     inside the body are escaped as text (parser/kramdown/html.rb:175).
//     script/style bodies are verbatim, NOT escaped (handle_html_start_
//     tag's handle_raw_html_tag branch, parser/html.rb:96), and the line
//     terminator after their close tag becomes a :blank — one extra
//     "\n" — because handle_body=false skips the TRAILING_WHITESPACE scan
//     (pinned by rawhtml-struct-script-verbatim). After the close tag
//     the rest of the line is parsed fresh: a non-whitespace tail becomes
//     a paragraph (kramdown's mid-line PARAGRAPH_START). A block comment
//     <!-- … --> is verbatim + "\n". A close-tag line at block level is
//     NOT a block (parse_block_html returns false outside a matching
//     element) — it is paragraph content. In silent mode the rule answers
//     kramdown's LAZY_END (parser/kramdown/paragraph.rb:22 +
//     kramdown-parser-gfm 1.1.0 gfm.rb:193 PARAGRAPH_END_GFM): a line
//     starting with <name or </name where name is outside
//     HTML_SPAN_ELEMENTS ∪ {script} ends the paragraph; a comment, a
//     script line or a span tag does not.
//   kramdown_para_merge (core rule, before "inline")
//     kramdown's parse_paragraph (paragraph.rb:44) appends a paragraph
//     started directly after another paragraph — no blank line between —
//     to the preceding :p. markdown-it only produces such a pair when a
//     stray close-tag (or malformed-tag) line ends the paragraph and then
//     parses as a paragraph itself, so the merge is scoped to map-contiguous
//     triples; the "\n" joiner lets markdown-it's inline parser produce
//     kramdown's softbreak/hardbreak forms. (Trailing two-space hard-break
//     joiners are lost to markdown-it's paragraph asciiTrim — a documented
//     limitation, no corpus occurrence.)
//   kramdown_span_html (core rule, before "text_join")
//     kramdown's span context (parse_span_html, parser/kramdown/html.rb:96):
//     a block-element tag mid-paragraph is escaped as text, and an
//     unmatched close tag too (HTML_TAG_CLOSE_RE branch); a matched pair
//     re-serializes verbatim. The pass pairs html_inline tokens with a
//     per-paragraph stack (kramdown pairs via each span element's
//     stop_re) and annotates the offenders, which renderHtmlInline in
//     eleventy/markdown.js then escapes with the K4 set.
//
// The block token carries its serialization in token.meta —
// { kind: "raw"|"script"|"comment", open, body, close, blankAfter } —
// consumed by renderRawHtmlBlock (called from kramdown-block-layout.js's
// renderNode): kramdown's convert_html_element/convert_xml_comment layout
// (converter/html.rb:212/239) — indent + open + body + close + "\n"
// (one extra "\n" for the script :blank), comment: indent + text + "\n".
// Nested elements inside a raw parent carry no indent and no trailing
// newline (the @stack checks in convert_html_element), so the body is a
// flat string. Pinned by test/markdown-rawhtml.test.js (the
// rawhtml-struct-* cases).
//
// Out of scope, documented divergences (zero corpus usage; a future
// content edit that uses them goes red in the Task-8 parity test):
//   - <? … ?> processing instructions and <!DOCTYPE> declarations at
//     block level (kramdown's HTML_BLOCK_START does not match them
//     either — they become escaped paragraph text — but the tail/block
//     interaction here is coarser).
//   - a multi-line <pre>/<script> close-tag position beyond the
//     container end, script/style nested inside a raw block (their
//     bodies would be verbatim in kramdown via handle_raw_html_tag but
//     are escaped here), CDATA sections, and markdown="…" attributes.
//   - the 4+-space-indented forms stay markdown-it code blocks, as in
//     kramdown (the OPT_SPACE guard).

// kramdown 2.5.2 parser/html.rb:60-70 — the element tables of record.
const HTML_SPAN_ELEMENTS = [
  "a", "abbr", "acronym", "b", "big", "bdo", "br", "button", "cite",
  "code", "del", "dfn", "em", "i", "img", "input", "ins", "kbd", "label",
  "mark", "option", "q", "rb", "rbc", "rp", "rt", "rtc", "ruby", "samp",
  "select", "small", "span", "strong", "sub", "sup", "time", "tt", "u",
  "var",
];
const HTML_BLOCK_ELEMENTS = [
  "address", "article", "aside", "applet", "body", "blockquote",
  "caption", "col", "colgroup", "dd", "div", "dl", "dt", "fieldset",
  "figcaption", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6",
  "header", "hgroup", "hr", "html", "head", "iframe", "legend", "menu",
  "li", "main", "map", "nav", "ol", "optgroup", "p", "pre", "section",
  "summary", "table", "tbody", "td", "th", "thead", "tfoot", "tr", "ul",
];
// parser/html.rb:67 — HTML_ELEMENTS_WITHOUT_BODY (void elements).
const HTML_ELEMENTS_WITHOUT_BODY = [
  "area", "base", "br", "col", "command", "embed", "hr", "img", "input",
  "keygen", "link", "meta", "param", "source", "track", "wbr",
];
// HTML_ELEMENT (parser/html.rb:69): span + block + without-body + the
// content-model keys — known-ness decides tag-name downcasing and
// case-insensitive close-tag matching (kramdown compares
// HTML_ELEMENT[name] ? @src[1].downcase : @src[1]).
const HTML_CONTENT_MODEL_KEYS = [
  "address", "applet", "article", "aside", "blockquote", "body", "dd",
  "details", "div", "dl", "fieldset", "figure", "figcaption", "footer",
  "form", "header", "hgroup", "iframe", "li", "main", "map", "menu",
  "nav", "noscript", "object", "section", "summary", "td",
  "a", "abbr", "acronym", "b", "bdo", "big", "button", "cite", "caption",
  "del", "dfn", "dt", "em", "h1", "h2", "h3", "h4", "h5", "h6", "i",
  "ins", "label", "legend", "optgroup", "p", "q", "rb", "rbc", "rp",
  "rt", "rtc", "ruby", "select", "small", "span", "strong", "sub", "sup",
  "th", "tt",
  "script", "style", "math", "option", "textarea", "pre", "code", "kbd",
  "samp", "var",
  "colgroup", "table", "tbody", "thead", "tfoot", "tr", "ul", "ol",
];
const SPAN_ELEMENTS = new Set(HTML_SPAN_ELEMENTS);
const BLOCK_ELEMENTS = new Set(HTML_BLOCK_ELEMENTS);
const WITHOUT_BODY = new Set(HTML_ELEMENTS_WITHOUT_BODY);
const KNOWN_ELEMENTS = new Set(
  HTML_SPAN_ELEMENTS
    .concat(HTML_BLOCK_ELEMENTS)
    .concat(HTML_ELEMENTS_WITHOUT_BODY)
    .concat(HTML_CONTENT_MODEL_KEYS)
);
// LAZY_END_HTML_SPAN_ELEMENTS = HTML_SPAN_ELEMENTS + %w[script]
// (parser/kramdown/paragraph.rb:20).
const LAZY_SPAN_ELEMENTS = new Set(HTML_SPAN_ELEMENTS.concat(["script"]));

// The tag-name approximation of REXML's UNAME_STR that both element
// tables and HTML_TAG_RE key on.
const TAG_NAME_SOURCE = "[A-Za-z_:][A-Za-z0-9_.:-]*";
const TAG_NAME_RE = new RegExp("^" + TAG_NAME_SOURCE);
const CLOSE_TAG_RE = new RegExp("^<\\/(" + TAG_NAME_SOURCE + ")\\s*>");
const LAZY_TAG_RE = new RegExp("^<\\/?(" + TAG_NAME_SOURCE + ")");

// The raw-text escaping of kramdown's convert_text (converter/html.rb:81
// → utils/html.rb:69 escape_html(str, :text)): < and > always, & unless
// it begins an entity-like reference — ESCAPE_TEXT_RE is
// Regexp.union(REXML REFERENCE_RE, /<|>|&/), so the reference
// alternative wins and passes through unchanged (the about/
// hgnc-collaborations golden's raw <td>&nbsp;</td> cells). REFERENCE_RE
// (rexml/parsers/baseparser.rb): &name; with a REXML name, &#123; or
// &#x1F; — every other & escapes. Pinned by rawhtml-struct-raw-escape.
const TEXT_ESCAPE_RE = /&(?:[\w:][\-\w\.:]*;|#\d+;|#x[0-9a-fA-F]+;)|[<>&]/g;

function escapeKramdownText(str) {
  if (!/[&<>]/.test(str)) {
    return str;
  }
  return str.replace(TEXT_ESCAPE_RE, (m) => {
    if (m === "<") {
      return "&lt;";
    }
    if (m === ">") {
      return "&gt;";
    }
    if (m === "&") {
      return "&amp;";
    }
    return m;
  });
}

// K10 — kramdown's raw-HTML tag re-serialization (Task 8). kramdown
// re-serializes every tag it PARSES — a raw block's own open/close
// tags, the nested tags inside a raw body (parser/html.rb:151
// parse_raw_html → handle_html_start_tag → :115 parse_html_attributes)
// and the span-context tags in paragraphs (parser/kramdown/html.rb:102
// parse_span_html) — through converter/html.rb:212 convert_html_element
// + utils/html.rb:47 html_attributes, so the tag text never reaches
// the output verbatim. The rules of record (oracle-driven, pinned by
// test/markdown-parity.test.js's rawhtml-ser-* cases):
//   - attributes join onto one line: whitespace between attributes
//     (spaces, tabs, newlines, blank runs — kramdown's regexes are /m)
//     collapses to single spaces, none before ">"; a newline INSIDE a
//     quoted value is kept;
//   - values escape with escape_html(:attribute) (utils/html.rb:61
//     ESCAPE_ATTRIBUTE_RE = REXML REFERENCE_RE ∪ /[<>&"]/): & < > "
//     (never '), with an & that begins an entity reference passing
//     through (entities are NOT decoded in values — unlike text);
//   - valueless attributes → name="" (parse_html_attributes'
//     `val || quoted_val || ""`), unquoted values → quoted, single
//     quotes → double, duplicate attributes → last wins with the first
//     occurrence's position (Ruby Hash assignment), a whitespace-only
//     id dropped (html_attributes' `k == 'id' && v.strip.empty?`);
//   - tag and attribute names lowercased for KNOWN elements
//     (HTML_ELEMENT — handle_html_start_tag's `name.downcase! if
//     HTML_ELEMENT[name.downcase]` + parse_html_attributes'
//     in_html_tag), unknown tags keep their spelling entirely;
//     attribute VALUES always keep their case;
//   - void elements (HTML_ELEMENTS_WITHOUT_BODY) emit " />" in BOTH
//     contexts; a self-closed NON-void tag emits " />" in a raw block
//     (is_closed && content_model :raw) but <x></x> in span context
//     (res.empty? && void — the span branch of convert_html_element);
//   - close tags re-emit </name> with the normalized element name.
// NOT ported (documented divergences, zero corpus usage — a future
// content edit using them goes red in the Task-8 parity test): the
// markdown="…" attribute is deleted by kramdown before output
// (el.attr.delete('markdown'), handle_kramdown_html_tag + :122); the
// parse_span_html newline-in-value gsub (attrs.each_value
// {gsub!(/\n+/,' ')} — multi-line tags cannot reach markdown-it's
// line-bound html_inline tokenizer anyway, so the raw-block keep-rule
// is the only reachable half).

// The :attribute escaper (utils/html.rb:53-62 + escape_html): the
// entity-reference alternative of the union wins and passes through,
// everything else in [<>&"] escapes (REXML REFERENCE_RE =
// /&(?:([\w:][\-\w\.:]*);|#\d+;|#x[0-9a-fA-F]+;)/ — ASCII \w).
const ATTR_VALUE_ESCAPE_RE =
  /&(?:[\w:][\-\w\.:]*;|#\d+;|#x[0-9a-fA-F]+;)|[<>&"]/g;

function escapeAttributeValue(str) {
  if (!/[&<>"]/.test(str)) {
    return str;
  }
  return str.replace(ATTR_VALUE_ESCAPE_RE, (m) => {
    if (m === "<") {
      return "&lt;";
    }
    if (m === ">") {
      return "&gt;";
    }
    if (m === "&") {
      return "&amp;";
    }
    if (m === '"') {
      return "&quot;";
    }
    return m;
  });
}

// kramdown's element-name normalization: known → lowercase (the
// HTML_ELEMENT check), unknown → verbatim spelling.
function normalizeElementName(name) {
  const lower = name.toLowerCase();
  return KNOWN_ELEMENTS.has(lower) ? lower : name;
}

// The unquoted-attribute-value class — kramdown's \p{Word}+ branch in
// HTML_TAG_RE/HTML_ATTRIBUTE_RE (Ruby \p{Word} =
// Letter|Mark|Number|Connector_Punctuation).
const UNQUOTED_VALUE_RE = /^[\p{L}\p{M}\p{N}\p{Pc}]+/u;

// serializeStartTag — re-serialize a start tag's source text (from "<"
// to ">") the way kramdown emits it. spanContext picks
// convert_html_element's branch: the span branch's " />" is void-only
// (a self-closed non-void emits <x></x> — an empty :span element is
// `>#{res}</#{el.value}>`), the raw-block branch's " />" fires for
// is_closed (self-closed OR void — handle_html_start_tag closes void
// elements). Returns null when the text does not re-parse as a tag
// (the caller keeps its fallback — the scanner that admitted the tag
// should never produce this).
function serializeStartTag(tagText, spanContext) {
  const nameMatch = TAG_NAME_RE.exec(tagText.slice(1, 82));
  if (!nameMatch) {
    return null;
  }
  const name = nameMatch[0];
  const lower = name.toLowerCase();
  const known = KNOWN_ELEMENTS.has(lower);
  const outName = known ? lower : name;
  const isVoid = WITHOUT_BODY.has(lower);
  let i = 1 + name.length;
  let selfClosed = false;
  // Ruby Hash semantics: a duplicate re-assignment keeps the FIRST
  // insertion position and the LAST value (Map#set matches both).
  const attrs = new Map();
  const setAttr = (attrName, value) => {
    attrs.set(known ? attrName.toLowerCase() : attrName, value);
  };
  for (;;) {
    while (i < tagText.length && isWhitespaceChar(tagText[i])) {
      i += 1;
    }
    if (i >= tagText.length) {
      return null;
    }
    const ch = tagText[i];
    if (ch === ">") {
      break;
    }
    if (ch === "/") {
      if (selfClosed) {
        return null;
      }
      selfClosed = true;
      i += 1;
      continue;
    }
    const attrName = TAG_NAME_RE.exec(tagText.slice(i, i + 64));
    if (!attrName) {
      return null;
    }
    i += attrName[0].length;
    let j = i;
    while (j < tagText.length && isWhitespaceChar(tagText[j])) {
      j += 1;
    }
    if (tagText[j] !== "=") {
      // Valueless attribute → name="" (parse_html_attributes'
      // `val || quoted_val || ""`).
      setAttr(attrName[0], "");
      continue;
    }
    j += 1;
    while (j < tagText.length && isWhitespaceChar(tagText[j])) {
      j += 1;
    }
    const quote = tagText[j];
    if (quote === '"' || quote === "'") {
      const close = tagText.indexOf(quote, j + 1);
      if (close === -1) {
        return null;
      }
      setAttr(attrName[0], tagText.slice(j + 1, close));
      i = close + 1;
    } else {
      const run = UNQUOTED_VALUE_RE.exec(tagText.slice(j));
      if (!run) {
        return null;
      }
      setAttr(attrName[0], run[0]);
      i = j + run[0].length;
    }
  }
  // html_attributes (converter/html.rb:47): ` name="value"` in
  // insertion order, a whitespace-only id dropped entirely.
  let out = "<" + outName;
  for (const [attrName, value] of attrs) {
    if (attrName === "id" && value.trim() === "") {
      continue;
    }
    out += " " + attrName + '="' + escapeAttributeValue(value) + '"';
  }
  if (spanContext) {
    return isVoid
      ? out + " />"
      : selfClosed
        ? out + "></" + outName + ">"
        : out + ">";
  }
  return selfClosed || isVoid ? out + " />" : out + ">";
}

// serializeCloseTag — a close tag re-emits as </name> with the
// normalized element name (convert_html_element always closes with the
// element's own value, never the close tag's raw text — whitespace
// before ">" and casing vanish for known elements).
function serializeCloseTag(tagText) {
  const closeMatch = CLOSE_TAG_RE.exec(tagText);
  if (!closeMatch) {
    return null;
  }
  return "</" + normalizeElementName(closeMatch[1]) + ">";
}

function isWhitespaceChar(ch) {
  return (
    ch === " " ||
    ch === "\t" ||
    ch === "\n" ||
    ch === "\r" ||
    ch === "\f" ||
    ch === "\v"
  );
}

// getLine — the line content with the full leading indent/container
// marker stripped (the same slicing every markdown-it block rule uses
// for its FIRST line: bMarks + tShift … eMarks).
function getLine(state, line) {
  return state.src.slice(
    state.bMarks[line] + state.tShift[line],
    state.eMarks[line]
  );
}

// rawLine — markdown-it's own getLines slicing (state_block.mjs:166) for
// the CONTINUATION lines of a raw block: skip up to `indent` columns
// (state.blkIndent — the container marker) but keep the line's own
// leading whitespace, which is raw content (kramdown's parse_raw_html
// scans the source without any line processing — the about/
// confidentiality <ol>'s two-space-indented <li> lines keep their
// indent in the golden).
function rawLine(state, line, indent) {
  const start = state.bMarks[line];
  const last = state.eMarks[line];
  let first = start;
  let lineIndent = 0;
  while (first < last && lineIndent < indent) {
    const ch = state.src.charCodeAt(first);
    if (ch === 0x09 || ch === 0x20) {
      lineIndent +=
        ch === 0x09
          ? 4 - (lineIndent + state.bsCount[line]) % 4
          : 1;
    } else if (first - start < state.tShift[line]) {
      // Patched tShift-masked characters (blockquote markers, list
      // markers) count as one column each.
      lineIndent += 1;
    } else {
      break;
    }
    first += 1;
  }
  return state.src.slice(first, last);
}

// scanOpenTag — kramdown's HTML_TAG_RE (parser/html.rb:30):
// <name attr="v" …> with optional attribute values (quoted or bare) and
// an optional self-closing slash. Whitespace between attributes may span
// newlines (multi-line tags). Returns { name, end, selfClosed } or null
// when the text does not parse as a tag (kramdown then treats the "<" as
// text).
function scanOpenTag(text, pos) {
  const nameMatch = TAG_NAME_RE.exec(text.slice(pos + 1, pos + 81));
  if (!nameMatch) {
    return null;
  }
  const name = nameMatch[0];
  let i = pos + 1 + name.length;
  let selfClosed = false;
  for (;;) {
    while (i < text.length && isWhitespaceChar(text[i])) {
      i += 1;
    }
    if (i >= text.length) {
      return null;
    }
    const ch = text[i];
    if (ch === ">") {
      return { name, end: i + 1, selfClosed };
    }
    if (ch === "/") {
      if (selfClosed) {
        return null;
      }
      selfClosed = true;
      i += 1;
      continue;
    }
    const attrName = TAG_NAME_RE.exec(text.slice(i, i + 64));
    if (!attrName) {
      return null;
    }
    i += attrName[0].length;
    let j = i;
    while (j < text.length && isWhitespaceChar(text[j])) {
      j += 1;
    }
    if (text[j] !== "=") {
      continue;
    }
    j += 1;
    while (j < text.length && isWhitespaceChar(text[j])) {
      j += 1;
    }
    const quote = text[j];
    if (quote === '"' || quote === "'") {
      const close = text.indexOf(quote, j + 1);
      if (close === -1) {
        return null;
      }
      i = close + 1;
    } else {
      let k = j;
      while (
        k < text.length &&
        !isWhitespaceChar(text[k]) &&
        text[k] !== ">" &&
        text[k] !== "/"
      ) {
        k += 1;
      }
      if (k === j) {
        return null;
      }
      i = k;
    }
  }
}

// kramdown's close-tag matching: case-insensitive for known element
// names, exact for unknown ones (parse_raw_html's HTML_ELEMENT check).
function closeMatchesName(openName, closeName) {
  const openLower = openName.toLowerCase();
  if (KNOWN_ELEMENTS.has(openLower)) {
    return openLower === closeName.toLowerCase();
  }
  return openName === closeName;
}

// parseRawElement — the parse_raw_html port (parser/kramdown/html.rb:151
// + handle_html_start_tag recursion): walks the body from `from` to the
// matching close tag of `name`, escaping text (&<>), passing tag text
// through verbatim, tracking a stack of open names so that only the
// top-matching close tag closes (an unmatched close becomes escaped
// text — kramdown's add_text(@src.matched) warning branch), and
// auto-closing whatever is still open at the end (the converter emits
// "</name>" for unclosed elements). Returns { body, close, end, found }:
// body is the SERIALIZED inner text, close the matched close-tag text
// ("" when auto-closed — the auto-closes are already inside body), end
// the offset just past the close tag.
function parseRawElement(text, name, from) {
  const stack = [{ name }];
  let out = "";
  let i = from;
  while (i < text.length) {
    const lt = text.indexOf("<", i);
    if (lt === -1) {
      out += escapeKramdownText(text.slice(i));
      break;
    }
    out += escapeKramdownText(text.slice(i, lt));
    const rest = text.slice(lt, lt + 10);
    if (rest.startsWith("<!--")) {
      const close = text.indexOf("-->", lt + 2);
      if (close !== -1) {
        // convert_xml_comment inside a raw parent: verbatim, no indent,
        // no trailing newline.
        out += text.slice(lt, close + 3);
        i = close + 3;
        continue;
      }
      out += escapeKramdownText("<");
      i = lt + 1;
      continue;
    }
    if (rest.startsWith("<?")) {
      const close = text.indexOf("?>", lt + 2);
      if (close !== -1) {
        out += text.slice(lt, close + 2);
        i = close + 2;
        continue;
      }
      out += escapeKramdownText("<");
      i = lt + 1;
      continue;
    }
    if (rest.startsWith("<![CDATA[")) {
      const close = text.indexOf("]]>", lt + 9);
      if (close !== -1) {
        out += escapeKramdownText(text.slice(lt, close + 3));
        i = close + 3;
        continue;
      }
      out += escapeKramdownText("<");
      i = lt + 1;
      continue;
    }
    if (text[lt + 1] === "/") {
      const closeMatch = CLOSE_TAG_RE.exec(text.slice(lt, lt + 128));
      if (closeMatch) {
        const top = stack[stack.length - 1];
        if (top && closeMatchesName(top.name, closeMatch[1])) {
          stack.pop();
          i = lt + closeMatch[0].length;
          if (stack.length === 0) {
            // The target element's own close tag is returned separately
            // (the layout serializer emits open + body + close) — K10:
            // re-serialized as </name> (normalizeElementName).
            return {
              body: out,
              close: serializeCloseTag(closeMatch[0]) || closeMatch[0],
              end: i,
              found: true,
            };
          }
          out += serializeCloseTag(closeMatch[0]) || closeMatch[0];
          continue;
        }
        out += escapeKramdownText(closeMatch[0]);
        i = lt + closeMatch[0].length;
        continue;
      }
      out += escapeKramdownText("<");
      i = lt + 1;
      continue;
    }
    const open = scanOpenTag(text, lt);
    if (open) {
      // K10 — the nested start tag is re-serialized (one line,
      // normalized attributes, void/self-closed " />").
      const rawTag = text.slice(lt, open.end);
      out += serializeStartTag(rawTag, false) || rawTag;
      i = open.end;
      const openLower = open.name.toLowerCase();
      if (openLower === "script" || openLower === "style") {
        // handle_html_start_tag's script/style branch: the body is RAW
        // (not escaped) up to </name\s*> (case-insensitive), then the
        // close tag — K10: the close re-emits as </name>.
        const closeRe = new RegExp(
          "<\\/" + openLower + "\\s*>",
          "i"
        );
        const restText = text.slice(i);
        const m = closeRe.exec(restText);
        if (m) {
          out +=
            restText.slice(0, m.index) +
            (serializeCloseTag(m[0]) || m[0]);
          i += m.index + m[0].length;
        } else {
          out +=
            restText + "</" + normalizeElementName(open.name) + ">";
          i = text.length;
        }
        continue;
      }
      if (!open.selfClosed && !WITHOUT_BODY.has(openLower)) {
        stack.push({ name: open.name });
      }
      continue;
    }
    out += escapeKramdownText("<");
    i = lt + 1;
  }
  // EOF: auto-close every still-open element (innermost first) — the
  // converter emits "</name>" for unclosed html elements (K10: with the
  // normalized name).
  while (stack.length > 0) {
    const el = stack.pop();
    out += "</" + normalizeElementName(el.name) + ">";
  }
  return { body: out, close: "", end: text.length, found: false };
}

// The script/style raw-body scan at the TOP level (handle_raw_html_tag,
// parser/html.rb:128): scan_until(/(?=<\/name\s*>)/mi) — body verbatim —
// then the close tag. Same shape as the nested branch of parseRawElement.
function parseScriptBody(text, open) {
  const lname = open.name.toLowerCase();
  const closeRe = new RegExp("<\\/" + lname + "\\s*>", "i");
  const m = closeRe.exec(text.slice(open.end));
  if (m) {
    return {
      body: text.slice(open.end, open.end + m.index),
      close: serializeCloseTag(m[0]) || m[0],
      end: open.end + m.index + m[0].length,
      found: true,
    };
  }
  return {
    body: text.slice(open.end) + "</" + normalizeElementName(open.name) + ">",
    close: "",
    end: text.length,
    found: false,
  };
}

// renderRawHtmlBlock — the layout serializer for the html_block token
// (called from kramdown-block-layout.js). convert_html_element
// (converter/html.rb:212) for a block-category element outside a raw
// parent: indent + "<tag attrs>" + inner + "</tag>" + "\n" (raw content
// model, non-empty inner: ">#{res}</#{el.value}>"); convert_xml_comment
// (converter/html.rb:239): indent + el.value + "\n". blankAfter carries
// kramdown's script/style/void :blank (one extra "\n") — the line
// terminator after the close tag that handle_body never scans away
// (void: never scanned at all — the element is closed at the tag).
function renderRawHtmlBlock(token, indent) {
  const meta = token.meta;
  if (!meta || !meta.kind) {
    // Defensive: an html_block token without this rule's meta (none
    // exists today) falls back to the verbatim passthrough.
    return token.content;
  }
  const sp = " ".repeat(indent);
  if (meta.kind === "comment") {
    return sp + meta.text + "\n";
  }
  return (
    sp +
    meta.open +
    meta.body +
    meta.close +
    "\n" +
    (meta.blankAfter ? "\n" : "")
  );
}

// lineHasTerminator — whether the line's own "\n" exists in the source
// (markdown-it's lineMax counts real lines; a source ending with "\n"
// carries its last line's terminator after eMarks[lineMax-1]).
function lineHasTerminator(state, line) {
  const from = state.eMarks[line];
  const to =
    line + 1 < state.bMarks.length
      ? state.bMarks[line + 1]
      : state.src.length;
  for (let p = from; p < to; p++) {
    if (state.src.charCodeAt(p) === 10 /* \n */) {
      return true;
    }
  }
  return false;
}

// kramdown_rawhtml_block — the html_block replacement (see the module
// header). Line indices are absolute markdown-it lines; the scan text is
// the container's lines joined with "\n" separators plus the last line's
// own terminator when the source has one — the bytes kramdown's scanner
// sees after the container markers are stripped.
function kramdownRawHtmlBlock(state, startLine, endLine, silent) {
  // markdown-it's own guard: an indent of 4+ spaces is a code block —
  // kramdown's OPT_SPACE is 0-3.
  if (state.sCount[startLine] - state.blkIndent >= 4) {
    return false;
  }
  if (!state.md.options.html) {
    return false;
  }
  const first = getLine(state, startLine);
  if (first.charCodeAt(0) !== 0x3c /* < */) {
    return false;
  }

  if (silent) {
    // LAZY_END (paragraph.rb:22-24): a line starting with <name or
    // </name outside HTML_SPAN_ELEMENTS ∪ {script} ends the paragraph.
    // Comments (<!--), <? …> and span tags do not.
    const m = LAZY_TAG_RE.exec(first);
    if (!m) {
      return false;
    }
    return !LAZY_SPAN_ELEMENTS.has(m[1].toLowerCase());
  }

  // Build the scan text and the per-line offsets. The separator-only
  // join reproduces the source bytes: each separator is the preceding
  // line's terminator, and the last line's own terminator is appended
  // below when the source has one (markdown-it's lineMax counts real
  // lines — there is no phantom line after a final "\n").
  const offsets = [];
  const slices = [];
  let scanText = "";
  for (let line = startLine; line < endLine; line++) {
    if (line > startLine) {
      scanText += "\n";
    }
    offsets.push(scanText.length);
    // The first line: the leading indent is kramdown's OPT_SPACE —
    // consumed by HTML_BLOCK_START. The continuation lines: only the
    // container marker is stripped (rawLine).
    const content =
      line === startLine ? getLine(state, line) : rawLine(state, line, state.blkIndent);
    slices.push(content);
    scanText += content;
  }
  // The last line's own terminator is part of the scan text: kramdown's
  // scanner consumes the whole source when the element runs to the
  // container end (final "\n" included). The tail computation below
  // stops at the line's CONTENT end, so a close tag before it is
  // unaffected.
  if (endLine > startLine && lineHasTerminator(state, endLine - 1)) {
    scanText += "\n";
  } else if (
    endLine === state.lineMax &&
    endLine > startLine &&
    state.eMarks[endLine - 1] === state.src.length
  ) {
    // K10/EOF phantom terminator — kramdown's adapt_source (parser/
    // base.rb:97-104) chomps the source and re-appends exactly one
    // "\n", so its scanner ALWAYS has a terminator. markdown-it's line
    // accounting has none after a terminator-less last line, so a raw
    // element that runs to a terminator-less document end must still
    // see one more "\n" of body text (the virtual-gene-nomenclature-
    // workshop tail: "</table></div>" at EOF auto-closes a <p> whose
    // body ends "\n" — "</div>\n</p>", not "</div></p>"). Scoped to
    // the document end: a container's last line is not the source end.
    scanText += "\n";
  }

  const lineOf = (pos) => {
    let lo = 0;
    let hi = offsets.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (offsets[mid] <= pos) {
        lo = mid;
      } else {
        hi = mid - 1;
      }
    }
    return startLine + lo;
  };

  // A block comment (parse_block_html's HTML_COMMENT_RE branch): the
  // first "-->" ends it; verbatim + "\n"; the next line is a new block.
  if (scanText.startsWith("<!--")) {
    const close = scanText.indexOf("-->", 2);
    if (close === -1) {
      // kramdown: the comment regex fails, the tag regexes too — the
      // "<" is paragraph text.
      return false;
    }
    const endPos = close + 3;
    const commentText = scanText.slice(0, endPos);
    return emitBlock(state, startLine, endLine, scanText, offsets, slices, lineOf, {
      kind: "comment",
      text: commentText,
      rawSpan: commentText,
    });
  }

  // A close tag at line start: parse_block_html's close branch only
  // matches inside the open element (throw :stop_block_parsing) — at
  // block level it returns false and the line becomes paragraph content
  // (escaped in span context, merged with a preceding paragraph).
  if (scanText[1] === "/") {
    return false;
  }

  const open = scanOpenTag(scanText, 0);
  if (!open) {
    return false;
  }
  const openLower = open.name.toLowerCase();
  // A span-element tag at line start is paragraph content — the pinned
  // about/pjm shape (<p>…</p> newline <a …>): kramdown wraps it in <p>,
  // markdown-it's type-7 html block would pass it through verbatim.
  if (SPAN_ELEMENTS.has(openLower)) {
    return false;
  }

  const openText = scanText.slice(0, open.end);
  // K10 — the block's own start tag is re-serialized (converter/
  // html.rb:212: is_closed — self-closed OR void — with the raw
  // content model emits " />"; a multi-line tag joins onto one line).
  const serializedOpen = serializeStartTag(openText, false) || openText;
  if (openLower === "script" || openLower === "style") {
    const parsed = parseScriptBody(scanText, open);
    return emitBlock(state, startLine, endLine, scanText, offsets, slices, lineOf, {
      kind: "script",
      open: serializedOpen,
      body: parsed.body,
      close: parsed.close,
      endPos: parsed.end,
      scriptClose: true,
      rawSpan: scanText.slice(0, parsed.end),
    });
  }
  if (open.selfClosed || WITHOUT_BODY.has(openLower)) {
    // is_closed at the tag itself: no body; kramdown re-serializes the
    // close as " />" (convert_html_element's is_closed && :raw branch)
    // and — same as script/style — never scans the line terminator
    // away (handle_kramdown_html_tag runs its TRAILING_WHITESPACE scan
    // only inside handle_body), so the terminator becomes a :blank
    // that merges with any following blank run. kramdown's
    // adapt_source (parser/base.rb:103) always ends the source with
    // "\n", so the blank appears at EOF too — the rawhtml-ser-hr-block
    // / -hr-block-eof / -void-block-meta pins.
    return emitBlock(state, startLine, endLine, scanText, offsets, slices, lineOf, {
      kind: "raw",
      open: serializedOpen,
      body: "",
      close: "",
      endPos: open.end,
      voidClose: true,
      rawSpan: openText,
    });
  }
  const parsed = parseRawElement(scanText, open.name, open.end);
  return emitBlock(state, startLine, endLine, scanText, offsets, slices, lineOf, {
    kind: "raw",
    open: serializedOpen,
    body: parsed.body,
    close: parsed.close,
    endPos: parsed.end,
    rawSpan: scanText.slice(0, parsed.end),
  });
}

// emitBlock — shared tail of the three non-silent branches: compute the
// close-tag line, the same-line tail (kramdown parses it fresh as a
// paragraph — PARAGRAPH_START matches mid-line in StringScanner), the
// script :blank flag, push the html_block token (+ the tail paragraph),
// advance state.line.
function emitBlock(state, startLine, endLine, scanText, offsets, slices, lineOf, spec) {
  const endPos = spec.endPos !== undefined ? spec.endPos : spec.rawSpan.length;
  let closeLine;
  if (endPos >= scanText.length) {
    // No close tag found: the element runs to the container end and is
    // auto-closed (the auto-close tags are already in the body).
    closeLine = endLine - 1;
  } else {
    closeLine = lineOf(Math.max(0, endPos - 1));
  }
  // The end of the close-tag line's CONTENT (the appended terminator of
  // the last line is beyond it): the tail is what follows the close tag
  // on that line only.
  const rel = closeLine - startLine;
  const lineEnd = offsets[rel] + slices[rel].length;
  const tail = scanText.slice(Math.min(endPos, lineEnd), lineEnd);

  // kramdown's script/style/void :blank (see the module header + the
  // voidClose branch above): the line terminator after the close tag is
  // NOT scanned away, so it becomes a blank-line element — one extra
  // "\n" — unless a real blank line follows (blank runs merge into one
  // :blank, which the layout renderer's gap logic then emits). The
  // Task-7 hasTerminator gate is dropped: kramdown's adapt_source
  // (parser/base.rb:97-104) chomps and re-appends "\n" so its scanner
  // ALWAYS has a terminator — EOF is terminated too.
  let blankAfter = false;
  if ((spec.scriptClose || spec.voidClose) && tail.trim() === "") {
    const realBlankFollows =
      closeLine + 1 < state.lineMax && state.isEmpty(closeLine + 1);
    blankAfter = !realBlankFollows;
  }

  const nextLine = closeLine + 1;
  const token = state.push("html_block", "", 0);
  token.map = [startLine, nextLine];
  token.content = spec.rawSpan;
  token.meta =
    spec.kind === "comment"
      ? { kind: "comment", text: spec.text }
      : {
          kind: spec.kind,
          open: spec.open,
          body: spec.body,
          close: spec.close,
          blankAfter,
        };

  // The same-line tail is parsed fresh (kramdown's PARAGRAPH_START at
  // the mid-line scanner position): rstrip! + lstrip! → a trimmed
  // paragraph. A whitespace-only tail is kramdown's TRAILING_WHITESPACE
  // scan (consumed, no paragraph).
  const tailText = tail.trim();
  if (tailText !== "") {
    const tokenPara = state.push("paragraph_open", "p", 1);
    tokenPara.map = [closeLine, nextLine];
    const tokenInline = state.push("inline", "", 0);
    tokenInline.content = tailText;
    tokenInline.map = [closeLine, nextLine];
    tokenInline.children = [];
    state.push("paragraph_close", "p", -1);
  }

  state.line = nextLine;
  return true;
}

// kramdown_para_merge — see the module header. Runs before the "inline"
// core rule so the merged content is parsed as one inline stream.
function mergeAdjacentParagraphs(state) {
  const tokens = state.tokens;
  let i = 3;
  while (i < tokens.length) {
    if (
      tokens[i].type === "paragraph_open" &&
      tokens[i - 3].type === "paragraph_open" &&
      tokens[i - 2].type === "inline" &&
      tokens[i - 1].type === "paragraph_close" &&
      tokens[i + 1] &&
      tokens[i + 1].type === "inline" &&
      tokens[i + 2] &&
      tokens[i + 2].type === "paragraph_close" &&
      Array.isArray(tokens[i - 3].map) &&
      Array.isArray(tokens[i].map) &&
      tokens[i].map[0] === tokens[i - 3].map[1]
    ) {
      tokens[i - 2].content += "\n" + tokens[i + 1].content;
      tokens[i - 3].map[1] = tokens[i].map[1];
      tokens[i - 2].map[1] = tokens[i + 1].map[1];
      tokens.splice(i, 3);
      continue;
    }
    i += 1;
  }
}

// kramdown_span_html — see the module header. Annotates html_inline
// tokens kramdown would escape as text (block-element start tags and
// unmatched close tags in span context); renderHtmlInline in
// eleventy/markdown.js performs the escape.
function annotateSpanHtml(state) {
  for (const blockToken of state.tokens) {
    if (blockToken.type !== "inline" || !blockToken.children) {
      continue;
    }
    const stack = [];
    for (const t of blockToken.children) {
      if (t.type !== "html_inline") {
        continue;
      }
      const content = t.content;
      if (content.startsWith("<!--")) {
        // An xml_comment in span context is verbatim (parse_span_html's
        // HTML_COMMENT_RE branch).
        continue;
      }
      if (content[1] === "/") {
        const closeMatch = CLOSE_TAG_RE.exec(content);
        if (closeMatch) {
          const top = stack[stack.length - 1];
          if (top && closeMatchesName(top, closeMatch[1])) {
            stack.pop();
          } else {
            t.meta = { kramdownEscape: true };
          }
        }
        continue;
      }
      const nameMatch = TAG_NAME_RE.exec(content.slice(1, 65));
      if (!nameMatch) {
        continue;
      }
      const lname = nameMatch[0].toLowerCase();
      if (BLOCK_ELEMENTS.has(lname)) {
        // parse_span_html's HTML_BLOCK_ELEMENTS warning branch:
        // add_text(result) — the tag text is escaped.
        t.meta = { kramdownEscape: true };
        continue;
      }
      if (!/\/\s*>$/.test(content) && !WITHOUT_BODY.has(lname)) {
        stack.push(nameMatch[0]);
      }
    }
  }
}

function installKramdownRawHtml(md) {
  // Replace markdown-it's own html_block rule, keeping its terminator
  // registrations (markdown-it's own alt chain for html_block).
  md.block.ruler.at("html_block", kramdownRawHtmlBlock, {
    alt: ["paragraph", "reference", "blockquote"],
  });
  md.core.ruler.before("inline", "kramdown_para_merge", mergeAdjacentParagraphs);
  md.core.ruler.before("text_join", "kramdown_span_html", annotateSpanHtml);
}

module.exports = {
  escapeKramdownText,
  escapeAttributeValue,
  serializeCloseTag,
  serializeStartTag,
  installKramdownRawHtml,
  renderRawHtmlBlock,
};
