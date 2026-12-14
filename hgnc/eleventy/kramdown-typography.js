// F2b Task 5b — K3: the kramdown smart-quote and typographic-symbol port.
//
// Port of kramdown 2.5.2's parser/kramdown/smart_quotes.rb (the
// RubyPants-derived SQ_RULES quote-direction algorithm: opening/closing
// decided by the PRECEDING character when it is still unconsumed text,
// otherwise by what FOLLOWS the quote) and parser/kramdown/
// typographic_symbol.rb ('---' -> em dash, '--' -> en dash, '...' ->
// ellipsis), as a markdown-it 14.3.3 core rule. NOT markdown-it's own
// typographer option (rules_core/replacements.mjs + smartquotes.mjs):
// that machinery converts '(c)' and '+-' and applies different dash and
// quote boundaries — the pm oracle drive of 2026-12-14 [Confirmed]
// kramdown leaves them literal (spec F2b, pinned by typo-literal-markers).
//
// The rule runs as md.core.ruler.before("text_join", ...) and rewrites
// the content of every `text` token of every inline block. That
// insertion point is load-bearing three ways:
//   - escaped chars ('\*' — kramdown-parser-gfm 1.1.0's
//     escaped_chars_gfm) and entities ('&nbsp;') are text_special
//     tokens; kramdown's parse loop adds both as FINISHED text that the
//     span scan never revisits, so they must not be re-scanned here —
//     before text_join they are still their own token type and are
//     skipped, after text_join they would be indistinguishable from
//     plain text;
//   - markdown-it-anchor's core rule is pushed last (after text_join)
//     and reads the header text after this rewrite, so header ids are
//     built from the curly-quote characters exactly like kramdown's
//     update_raw_text (kramdown 2.5.2 parser/kramdown.rb:194 via the GFM
//     parser's auto_id_stripping) — '## Leber's rule' -> id="lebers-rule";
//   - fragments_join (the inline rule2 chain) has already merged the
//     plain-text runs, so a text token's content is one contiguous
//     verbatim source slice.
//
// Dispatch semantics (smart_quotes.rb scans SQ_RULES with a regex
// anchored at the dispatch position; kramdown's parse_spans puts that
// position ONE character before the quote whenever that character is
// still unconsumed text — the union lookahead [^\\]?["'] stops there —
// and AT the quote when the preceding character was consumed by an
// earlier parser: an emphasis delimiter, a code span, raw HTML, an
// entity, an escape, a typographic symbol or an earlier smart quote):
//   - a quote at content index i > 0 whose preceding character is plain
//     text dispatches ONE-BEFORE — the rules carrying a leading group
//     ((\s?), (\s), SQ_CLOSE, (.?)) see that preceding character;
//   - a quote at index 0 (a text token only starts after a token push,
//     i.e. after a consumed element) or directly after a consumed
//     typographic symbol or quote dispatches AT the quote — only the
//     pure-lookahead rules (1, 2, 8) and the catch-alls (9, 10) can
//     fire, exactly as in kramdown. markdown-it's single-character
//     fallback accumulates its unconsumed terminators ('%', '+', '>'...)
//     into the same pending text, so quotes next to them keep the
//     one-before dispatch kramdown gives them ('5%' sure' -> 5%' sure').
//
// Lookaheads that reach past the end of a text token (rules 1, 2, 5, 6
// and 8 read up to three characters after the quote) are evaluated
// against a "raw tail" rebuilt from the following sibling tokens' raw
// source forms, because kramdown scans the raw source string while
// markdown-it has already tokenized it.
//
// Pinned by test/markdown-typography.test.js (the Ruby-generated
// typo-*/escape-* cases; the inline-* cases of Task 5a pin that this
// rule leaves ASCII-only text untouched).

// typographic_symbol.rb TYPOGRAPHIC_SYMS, ordered as its joined regex
// (--- before -- so an em dash is never eaten as two en dashes). The
// '<<'/'>>' guillemet forms are deliberately NOT ported: the markdown
// corpus carries zero '<<' and a single '>>' (help/custom-downloads
// source line 210, inside an indented raw-HTML line — K6/K9, where
// kramdown's span parsers never run); should a real pair ever need
// them, they carry into Task 8's residual list rather than this module.
const TYPOGRAPHIC_SYMS = [
  ["---", "\u2014"], // em dash
  ["--", "\u2013"], // en dash
  ["...", "\u2026"], // ellipsis
];

const LSQUO = "\u2018";
const RSQUO = "\u2019";
const LDQUO = "\u201C";
const RDQUO = "\u201D";

// SQ_SUBSTS (smart_quotes.rb): lquote1/2 + rquote1/2 resolve through the
// actually matched quote character; the decade and double-set rules emit
// their symbol directly.
function openQuote(quoteChar) {
  return quoteChar === "'" ? LSQUO : LDQUO;
}

function closeQuote(quoteChar) {
  return quoteChar === "'" ? RSQUO : RDQUO;
}

// smart_quotes.rb SQ_RULES, in order, ported 1:1 as anchored regexes.
// The subject is the source from the dispatch position on: subject[0]
// is the PRECEDING character for a one-before dispatch, or the quote
// itself for an at-quote dispatch — the group-carrying rules (3-7,
// 9-10) therefore work unchanged in both modes, and the quote-leading
// rules (1, 2, 8) match only at at-quote dispatch, exactly like
// kramdown's anchored StringScanner#scan. Ruby's \s and \w are
// ASCII-only, so they are spelled out as classes ([ \t\r\n\f\v],
// \w) rather than JS \s (which would also match a decoded U+00A0 and
// flip rule 6/8 decisions kramdown leaves alone).
const SQ_PUNCT_CLASS = "[!\"#$%&'()*+,\\-./:;<=>?@\\[\\\\\\]\\^_`{|}~]";
// kramdown's SQ_CLOSE class verbatim: anything but " \t\r\n\\[{(-" (its
// class carries no \f\v, so neither does this one).
const SQ_CLOSE_CLASS = "[^ \\t\\r\\n\\\\\\[{(\\-]";

const SQ_RULES = [
  // 1. (/("|')(?=[_*]{1,2}\S)/, [:lquote1]) — an opening quote before
  //    emphasis markers.
  [/^["'](?=[_*]{1,2}\S)/, (match) => [openQuote(match[0][0]), 1]],
  // 2. (/("|')(?=#{SQ_PUNCT}(?!\.\.)\B)/, [:rquote1]) — an ambiguous
  //    quote followed by punctuation takes the CLOSING form (the
  //    '"-- Select --"' leading quote).
  [
    new RegExp('^(["\'])(?=' + SQ_PUNCT_CLASS + "(?!\\.\\.)\\B)"),
    (match) => [closeQuote(match[1]), 1],
  ],
  // 3. (/(\s?)"'(?=\w)/, [1, :ldquo, :lsquo]) — the double-set-of-quotes
  //    special case: '"quoted' opens both.
  [
    /^([ \t\r\n\f\v]?)"'(?=\w)/,
    (match, prefixLen) => [LDQUO + LSQUO, match[0].length - prefixLen],
  ],
  // 4. (/(\s?)'"(?=\w)/, [1, :lsquo, :ldquo])
  [
    /^([ \t\r\n\f\v]?)'"(?=\w)/,
    (match, prefixLen) => [LSQUO + LDQUO, match[0].length - prefixLen],
  ],
  // 5. (/(\s?)'(?=\d\ds)/, [1, :rsquo]) — the decade abbreviation '80s.
  [
    /^([ \t\r\n\f\v]?)'(?=\d\ds)/,
    (match, prefixLen) => [RSQUO, match[0].length - prefixLen],
  ],
  // 6. (/(\s)('|")(?=\w)/, [1, :lquote2]) — an opening quote after
  //    whitespace.
  [
    /^([ \t\r\n\f\v])(["'])(?=\w)/,
    (match) => [openQuote(match[2]), 1],
  ],
  // 7. (/(#{SQ_CLOSE})('|")/, [1, :rquote2]) — a closing quote after any
  //    character but whitespace and the openers " \t\r\n\\[{(-". At
  //    at-quote dispatch (a quote directly followed by another quote)
  //    group 1 is the dispatched quote itself and stays literal text.
  [
    new RegExp("^(" + SQ_CLOSE_CLASS + ')(["\'])'),
    (match, prefixLen) =>
      prefixLen === 0
        ? [match[1] + closeQuote(match[2]), 2]
        : [closeQuote(match[2]), 1],
  ],
  // 8. (/("|')(?=\s|s\b|$)/, [:rquote1]) — a quote before whitespace, a
  //    possessive/trailing "s" or the end of the source. The $ branch
  //    is exact: the subject ends right after the quote only when no
  //    sibling token follows, i.e. the quote ends the inline source.
  [/^["'](?=[ \t\r\n\f\v]|s\b|$)/, (match) => [closeQuote(match[0][0]), 1]],
  // 9. (/((.?)'/m, [1, :lsquo]) — any remaining single quote opens.
  [/^([\s\S]?)'/, (match, prefixLen) => [LSQUO, match[0].length - prefixLen]],
  // 10. (/(.?)"'/m, [1, :ldquo]) — any remaining double quote opens.
  [/^([\s\S]?)"/, (match, prefixLen) => [LDQUO, match[0].length - prefixLen]],
];

// The raw source a token stands for, for lookaheads crossing a token
// boundary. Text tokens are verbatim slices; text_special carries its
// raw form in markup ('&amp;', '\*'); code spans are fence + code;
// raw HTML is verbatim; breaks start with whitespace in every raw form
// they have ('  \n', '\\\n', '\n'), which every smart-quote rule treats
// the same; links/images are rebuilt from their fixed leading chars
// because their markup attribute is empty in markdown-it 14.3.3.
function rawSourceOf(token) {
  switch (token.type) {
    case "text":
      return token.content;
    case "text_special":
      return token.markup;
    case "code_inline":
      return (token.markup || "`") + token.content;
    case "html_inline":
      return token.content;
    case "softbreak":
    case "hardbreak":
      return "\n";
    case "image":
      return "![" + (token.content || "");
    case "link_open":
      return "[";
    case "link_close":
      return "]";
    default:
      return token.markup || "";
  }
}

// Up to three raw characters following the text token at index
// tokenIdx — the deepest any SQ_RULES lookahead reaches.
function rawTailOf(children, tokenIdx) {
  let tail = "";
  for (let j = tokenIdx + 1; j < children.length && tail.length < 3; j++) {
    tail += rawSourceOf(children[j]);
  }
  return tail.slice(0, 3);
}

// Rewrite one text token's content. Returns the content unchanged for
// text without quotes or dash/dot runs (the corpus's ASCII-only
// paragraphs), so the rule is a no-op where kramdown also converts
// nothing.
function transformTextContent(content, tail) {
  // Nothing the rules below can match (a lone '-' or '.' never forms a
  // symbol): kramdown converts nothing either, return the text as-is.
  if (
    content.indexOf("'") < 0 &&
    content.indexOf('"') < 0 &&
    content.indexOf("--") < 0 &&
    content.indexOf("...") < 0
  ) {
    return content;
  }
  let out = "";
  let i = 0;
  // Whether the character at i-1 was consumed by a rule below — the
  // next quote then dispatches AT itself, as kramdown's scan does.
  let prevConsumed = false;
  while (i < content.length) {
    const ch = content[i];
    // typographic_symbol.rb: tried at this position; the smart-quotes
    // start regex never checks at a '-'/'.' position so the symbol rule
    // owns these (the alternation order emulates TYPOGRAPHIC_SYMS_RE:
    // '---' before '--').
    if (ch === "-" || ch === ".") {
      let matched = false;
      for (const [sym, replacement] of TYPOGRAPHIC_SYMS) {
        if (content.startsWith(sym, i)) {
          out += replacement;
          i += sym.length;
          prevConsumed = true;
          matched = true;
          break;
        }
      }
      if (matched) {
        continue;
      }
    }
    if (ch !== "'" && ch !== '"') {
      out += ch;
      i += 1;
      prevConsumed = false;
      continue;
    }
    // smart_quotes.rb: SQ_RULES scanned at the dispatch position.
    const oneBefore = i > 0 && !prevConsumed;
    const prefixLen = oneBefore ? 1 : 0;
    const subject = content.slice(i - prefixLen) + tail;
    let matched = false;
    for (const [rule, act] of SQ_RULES) {
      const match = rule.exec(subject);
      if (match) {
        const [emission, consumed] = act(match, prefixLen);
        out += emission;
        i += consumed;
        prevConsumed = true;
        matched = true;
        break;
      }
    }
    if (!matched) {
      // Unreachable — rules 9/10 match every quote at every dispatch
      // position — but never loop forever if a port bug appears.
      out += ch;
      i += 1;
      prevConsumed = false;
    }
  }
  return out;
}

// The core rule: md.core.ruler.before("text_join", "kramdown_typography",
// applyKramdownTypography). Walks every inline block's children; image
// alt tokens (image.children) are deliberately NOT visited — kramdown
// keeps the alt attribute raw (probed: '![a'b](u)' renders
// alt="a'b"), and markdown-it renders the alt from those children.
function applyKramdownTypography(state) {
  for (const block of state.tokens) {
    if (block.type !== "inline" || !block.children) {
      continue;
    }
    for (let j = 0; j < block.children.length; j++) {
      const token = block.children[j];
      if (token.type === "text") {
        token.content = transformTextContent(
          token.content,
          rawTailOf(block.children, j)
        );
      }
    }
  }
}

module.exports = { applyKramdownTypography };
