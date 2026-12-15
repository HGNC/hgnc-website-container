// F2b Task 8 — K10-adjacent: kramdown's emphasis flanking treats
// U+00A0 as a regular character (the ASCII-only \s correction of
// record).
//
// kramdown 2.5.2's emphasis parser tests flanking with Ruby's \s —
// ASCII-only [ \t\r\n\f\v] — on BOTH sides (parser/kramdown/
// emphasis.rb:25's opener refusal `@src.check(/\s/)` and :36's closer
// acceptance `@src.pre_match[-1, 1] !~ /\s/`), so U+00A0 (NBSP) is
// "not whitespace" and an emphasis delimiter adjacent to it opens and
// closes normally. markdown-it 14.3.3's flanking (rules_inline/
// state_inline.mjs:92 scanDelims → common/utils.mjs:149 isWhiteSpace)
// is Unicode-aware and includes 0xA0, so the same delimiter is
// refused. The corpus hit: news/newsletters/_posts/2018-11-07-HGNC-
// Newsletter-Autumn-Winter-2018.md, where `…sequences.\u00A0**Nucleic
// Acids…**…` — kramdown closes the <strong> at the NBSP-adjacent
// delimiter (oracle: "Intro. **Title here.\u00A0**Journal Name 43.\n"
// → "<p>Intro. <strong>Title here.\u00A0</strong>Journal Name 43.</p>
// \n"; with an ASCII space there is no <strong> in either parser).
//
// The port: markdown-it's own "emphasis" tokenize rule (rules_inline/
// emphasis.mjs — the delimiter tokens + the {marker, length, token,
// end, open, close} delimiters the ruler2 postProcess consumes) is
// replaced with a copy whose scanDelims call sees the two bytes that
// decide flanking — the char before the run and the char after it —
// with an adjacent NBSP swapped for "x" (a regular letter: not
// whitespace, not punctuation — exactly kramdown's \s view of it;
// NBSP is a single UTF-16 unit so indices are stable). The swap is
// scoped to the scanDelims call on the per-parse state instance —
// nothing global is patched, and strikethrough's own scanDelims use
// is untouched (zero corpus usage — kramdown-parser-gfm's
// strikethrough has its own flanking; a future `~~\u00A0…` goes red
// in the Task-8 parity test).
//
// NOT ported (documented divergence, zero corpus usage): a delimiter
// at the very start of a paragraph — kramdown's pre_match is "" and
// Ruby's `nil !~ /\s/` is true, so a closer with nothing before it is
// accepted; markdown-it treats the line start as whitespace (refused).

// The tokenize rule — markdown-it 14.3.3's rules_inline/emphasis.mjs
// tokenize with kramdownScanDelims in place of state.scanDelims.
function kramdownEmphasisTokenize(state, silent) {
  const start = state.pos;
  const marker = state.src.charCodeAt(start);

  if (silent) {
    return false;
  }

  if (marker !== 0x5f /* _ */ && marker !== 0x2a /* * */) {
    return false;
  }

  const scanned = kramdownScanDelims(state, start, marker === 0x2a);

  for (let i = 0; i < scanned.length; i++) {
    const token = state.push("text", "", 0);
    token.content = String.fromCharCode(marker);

    state.delimiters.push({
      // Char code of the starting marker (number).
      marker,

      // Total length of these series of delimiters.
      length: scanned.length,

      // A position of the token this delimiter corresponds to.
      token: state.tokens.length - 1,

      // If this delimiter is matched as a valid opener, `end` will be
      // equal to its position, otherwise it's `-1`.
      end: -1,

      // Boolean flags that determine if this delimiter could open or
      // close an emphasis.
      open: scanned.can_open,
      close: scanned.can_close,
    });
  }

  state.pos += scanned.length;

  return true;
}

// kramdownScanDelims — markdown-it's own scanDelims (from the state's
// prototype) with an NBSP adjacent to the delimiter run presented as
// "x" for the duration of the call (see the module header). The
// delimiter run itself can never contain the NBSP (the run is a same-
// char-code scan), so only the two flanking bytes matter.
function kramdownScanDelims(state, start, canSplitWord) {
  const src = state.src;
  let swapped = null;
  let pos = start;
  while (pos < state.posMax && src.charCodeAt(pos) === src.charCodeAt(start)) {
    pos += 1;
  }
  const prevIsNbsp = start > 0 && src.charCodeAt(start - 1) === 0xa0;
  const nextIsNbsp = pos < state.posMax && src.charCodeAt(pos) === 0xa0;
  if (prevIsNbsp || nextIsNbsp) {
    swapped = src;
    if (prevIsNbsp) {
      swapped = swapped.substring(0, start - 1) + "x" + swapped.substring(start);
    }
    if (nextIsNbsp) {
      swapped = swapped.substring(0, pos) + "x" + swapped.substring(pos + 1);
    }
    state.src = swapped;
  }
  try {
    const protoScanDelims = Object.getPrototypeOf(state).scanDelims;
    if (typeof protoScanDelims === "function") {
      return protoScanDelims.call(state, start, canSplitWord);
    }
    return state.scanDelims(start, canSplitWord);
  } finally {
    if (swapped !== null) {
      state.src = src;
    }
  }
}

function installKramdownEmphasis(md) {
  // Replace the tokenize rule only — the ruler2 postProcess
  // (delimiter pairing/merging) is markdown-it's own and consumes the
  // same delimiter records the tokenize pushes.
  md.inline.ruler.at("emphasis", kramdownEmphasisTokenize);
}

module.exports = { installKramdownEmphasis };
