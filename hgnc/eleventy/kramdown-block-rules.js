// F2b Task 6 — the project-owned kramdown block rules (K7 tables, the
// trailing inline attribute list, K8 definition lists), installed into
// the markdown-it 14.3.3 instance as block-rule extensions (spec F2b
// D-A: no third-party markdown-it plugin, no new dependency).
//
// Three rules:
//   kramdownTable  — REPLACES markdown-it's own table rule (the same
//                   lever Task 5b used for the escape rule: ruler.at).
//                   markdown-it's rule diverges from kramdown's
//                   parser/kramdown/table.rb parse_table on exactly the
//                   corpus forms: it treats the "="-row footer separator
//                   (TABLE_FSEP_LINE, "|=====|" in the 2014-01-08
//                   announcement) and the trailing IAL line as extra
//                   body rows, never requires a block boundary before
//                   the table, and pads rows to the header's column
//                   count instead of the table's maximum. The port below
//                   follows table.rb: a "-"-separator closes the
//                   preceding rows into a <thead> (first one, with the
//                   alignment) or a <tbody>, an "="-separator closes
//                   them into a <tbody> (has_footer), any line with an
//                   unescaped pipe is a row, and the table is only valid
//                   when a <tbody> exists and a block boundary (blank
//                   line, IAL line or EOF — BLOCK_BOUNDARY in
//                   parser/kramdown/block_boundary.rb) follows —
//                   otherwise the whole run stays a paragraph.
//   kramdownDeflist — K8, a new rule (the project-owned block rule the
//                   spec mandates): kramdown's
//                   parser/kramdown/list.rb parse_definition_list. Fires
//                   on a `: definition` line; the directly preceding
//                   paragraph (or paragraph + exactly one blank line)
//                   becomes the <dt> terms — one per paragraph line —
//                   and the loop collects definitions, their indented
//                   continuations (marker width stripped) and lazy
//                   continuations. A definition created after a blank
//                   line is kramdown's first_as_para: its content is a
//                   real <p>, not transparent. Trailing blank runs are
//                   left unconsumed (kramdown pops them from the item
//                   and re-emits them after the <dl> — the layout
//                   renderer's gap logic reproduces that byte-for-byte).
//                   When the paragraph is preceded by a <dl> (with only
//                   blank lines between), the new terms/definitions are
//                   merged into it — the about/guidelines
//                   blank-line-separated group form that stays one <dl>.
//   kramdownIal    — the trailing inline attribute list (K7),
//                   kramdown's parser/kramdown/extensions.rb
//                   parse_block_extensions: a `{: attrs }` line merges
//                   its attributes onto the DIRECTLY preceding block
//                   (no blank line between — otherwise kramdown stashes
//                   them for the NEXT block, @block_ial, which is out of
//                   scope: the one real usage, about/guidelines sibling
//                   2014-01-08-new-features.md, is the trailing form).
//
// All three are also paragraph terminators (alt chain "paragraph" —
// kramdown's PARAGRAPH_END/LAZY_END include the `: `-line and the IAL
// line) and table-body terminators (alt chain "blockquote" — markdown-
// it's table body loop terminates on the "blockquote" alt list, which
// is how the trailing IAL line ends the announcement table's rows).

const SEP_LINE_RE = /^[+|: \t-]*?-[+|: \t-]*?$/;
const FSEP_LINE_RE = /^[+|: \t=]*?=[+|: \t=]*?$/;
// kramdown's TABLE_HSEP_ALIGN: one alignment per "-"-run.
const ALIGN_RE = /[ \t]?(:?)-+(:?)[ \t]?/g;
// kramdown's DEFINITION_LIST_START tail: ":" then a space/tab/pipe.
const DEF_LINE_RE = /^:([\t |])/;
// kramdown's IAL_BLOCK_START: {: attrs } (not {:: ALD, not {:/
// extension), attrs without an unescaped "}".
const IAL_LINE_RE = /^\{:([^:}\/][^}]*)\}[ \t]*$/;
// Attribute-list pieces (kramdown's ALD_TYPE_*): key="value", key='value',
// .class and #id.
const ATTR_KV_RE = /(\w+)=("((?:\\.|[^"\\])*)"|'((?:\\.|[^'\\])*)')/g;
const ATTR_CLASS_RE = /\.([^\s.#]+)/g;
const ATTR_ID_RE = /#([A-Za-z][\w:-]*)/g;

function getLine(state, line) {
  return state.src.slice(state.bMarks[line] + state.tShift[line], state.eMarks[line]);
}

// kramdown's TABLE_LINE: the line starts with "|" or contains a "|"
// not preceded by a backslash.
function hasUnescapedPipe(text) {
  if (text.startsWith("|")) {
    return true;
  }
  for (let i = 1; i < text.length; i++) {
    if (text[i] === "|" && text[i - 1] !== "\\") {
      return true;
    }
  }
  return false;
}

// kramdown's alignment scan of a "-"-separator line: left/right/center/
// default per "-"-run.
function scanAlignment(sepText) {
  const aligns = [];
  let match;
  while ((match = ALIGN_RE.exec(sepText)) !== null) {
    const left = match[1] || "";
    const right = match[2] || "";
    if (left === "" && right === "") {
      aligns.push("default");
    } else if (right === "") {
      aligns.push("left");
    } else if (left === "") {
      aligns.push("right");
    } else {
      aligns.push("center");
    }
  }
  return aligns;
}

// kramdown's row split: unescaped-pipe cells with `\|` unescaped, the
// leading empty cell dropped for a leading-pipe table, the trailing
// empty cell dropped, every cell stripped.
function splitRow(text, leadingPipe) {
  const cells = [];
  let current = "";
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "|" && (i === 0 || text[i - 1] !== "\\")) {
      cells.push(current);
      current = "";
    } else if (ch === "\\" && text[i + 1] === "|") {
      current += "|";
      i++;
    } else {
      current += ch;
    }
  }
  cells.push(current);
  if (leadingPipe && cells.length && cells[0].trim() === "") {
    cells.shift();
  }
  if (cells.length && cells[cells.length - 1].trim() === "") {
    cells.pop();
  }
  return cells.map((cell) => cell.trim());
}

// kramdownTable — the table.rb port (see the header comment).
function kramdownTable(state, startLine, endLine, silent) {
  // after_block_boundary?: the line before the table must be blank (or
  // the document start). kramdown tables never interrupt a paragraph.
  if (startLine > 0 && !state.isEmpty(startLine - 1)) {
    return false;
  }
  const firstText = getLine(state, startLine);
  if (!hasUnescapedPipe(firstText)) {
    return false;
  }
  const leadingPipe = firstText.startsWith("|");

  const rows = [];
  const sections = [];
  let hasFooter = false;
  let alignment = null;
  let columns = 0;
  let line = startLine;

  const closeRows = (tag) => {
    if (rows.length === 0) {
      return;
    }
    sections.push({ tag, rows: rows.slice() });
    rows.length = 0;
  };

  while (line < endLine) {
    const text = getLine(state, line);
    if (!hasUnescapedPipe(text)) {
      break;
    }
    if (SEP_LINE_RE.test(text)) {
      if (rows.length > 0) {
        if (alignment === null && !hasFooter) {
          alignment = scanAlignment(text);
          closeRows("thead");
        } else {
          closeRows("tbody");
        }
      }
    } else if (FSEP_LINE_RE.test(text)) {
      closeRows("tbody");
      hasFooter = true;
    } else {
      const cells = splitRow(text, leadingPipe);
      columns = Math.max(columns, cells.length);
      rows.push({ line, cells });
    }
    line++;
  }

  // before_block_boundary?: blank line, IAL line or EOF must follow.
  if (line < endLine) {
    const after = getLine(state, line);
    if (!state.isEmpty(line) && !IAL_LINE_RE.test(after)) {
      return false;
    }
  }

  closeRows(hasFooter ? "tfoot" : "tbody");
  if (!sections.some((section) => section.tag === "tbody")) {
    // kramdown: "Found table without body … ignoring it" — the whole
    // run stays a paragraph (a header-only pipe run is not a table).
    return false;
  }

  // Alignment trimmed/extended to the table's column count (table.rb).
  if (alignment === null) {
    alignment = [];
  }
  if (alignment.length > columns) {
    alignment = alignment.slice(0, columns);
  } else {
    while (alignment.length < columns) {
      alignment.push("default");
    }
  }

  if (silent) {
    return true;
  }

  const tokenTable = state.push("table_open", "table", 1);
  tokenTable.map = [startLine, line];
  for (const section of sections) {
    const tokenSection = state.push(section.tag + "_open", section.tag, 1);
    tokenSection.map = [section.rows[0].line, section.rows[section.rows.length - 1].line + 1];
    for (const row of section.rows) {
      const tokenRow = state.push("tr_open", "tr", 1);
      tokenRow.map = [row.line, row.line + 1];
      const cellTag = section.tag === "thead" ? "th" : "td";
      for (let i = 0; i < columns; i++) {
        const tokenCell = state.push(cellTag + "_open", cellTag, 1);
        if (alignment[i] !== "default") {
          tokenCell.attrs = [["style", "text-align: " + alignment[i]]];
        }
        const tokenInline = state.push("inline", "", 0);
        tokenInline.content = row.cells[i] !== undefined ? row.cells[i] : "";
        tokenInline.children = [];
        state.push(cellTag + "_close", cellTag, -1);
      }
      state.push("tr_close", "tr", -1);
    }
    state.push(section.tag + "_close", section.tag, -1);
  }
  state.push("table_close", "table", -1);

  state.line = line;
  return true;
}

// The deflist trigger: the tokens must end with a paragraph whose span
// is adjacent to the `: ` line, or one blank line away (kramdown's
// children[-1]/children[-2] check — one blank exactly, since a longer
// run is a single merged :blank with value "\n\n…"). Returns the
// paragraph's [open, inline, close] token triple.
function findTriggerParagraph(tokens, startLine) {
  if (tokens.length < 3) {
    return null;
  }
  const open = tokens[tokens.length - 3];
  const inline = tokens[tokens.length - 2];
  const close = tokens[tokens.length - 1];
  if (
    open.type !== "paragraph_open" ||
    inline.type !== "inline" ||
    close.type !== "paragraph_close" ||
    open.level !== 0
  ) {
    return null;
  }
  const paraEnd = open.map ? open.map[1] : null;
  if (paraEnd === null) {
    return null;
  }
  if (paraEnd !== startLine && paraEnd + 1 !== startLine) {
    return null;
  }
  return [open, inline, close];
}

// kramdownDeflist — the parse_definition_list port (see the header
// comment).
function kramdownDeflist(state, startLine, endLine, silent) {
  const firstText = getLine(state, startLine);
  if (!DEF_LINE_RE.test(firstText)) {
    return false;
  }
  if (silent) {
    // kramdown's PARAGRAPH_END includes DEFINITION_LIST_START: a `: `
    // line always ends a paragraph, whether or not a list follows.
    return true;
  }

  const tokens = state.tokens;
  const para = findTriggerParagraph(tokens, startLine);
  if (!para) {
    return false;
  }
  const [paraOpen, paraInline, paraClose] = para;
  const terms = paraInline.content.split("\n");
  const paraStart = paraOpen.map[0];

  // The merge case: the paragraph is preceded by a dl with only blank
  // lines between (kramdown's [dl]/[dl, blank] merge branch) — the new
  // terms/definitions join that <dl>. The dl_close sits directly before
  // the paragraph triple; the dl's dl_open is found by walking back
  // over its dt/dd tokens.
  let dlOpen = null;
  if (tokens.length >= 4 && tokens[tokens.length - 4].type === "dl_close") {
    for (let i = tokens.length - 5; i >= 0; i--) {
      const candidate = tokens[i];
      if (candidate.type === "dl_open" && candidate.level === 0) {
        const gap = paraStart - candidate.map[1];
        let onlyBlanks = gap > 0;
        for (let l = candidate.map[1]; l < paraStart && onlyBlanks; l++) {
          if (!state.isEmpty(l)) {
            onlyBlanks = false;
          }
        }
        if (onlyBlanks) {
          dlOpen = candidate;
          tokens.splice(tokens.length - 4, 1); // drop the old dl_close
          // Re-open the dl for state.push's level bookkeeping: the
          // spliced dl_close had already decremented state.level, and the
          // dl_open is NOT pushed again — without this increment every
          // token after the merged dl (its own dl_close included) would
          // carry a level one too low, and the NEXT top-level paragraph
          // would fail the level-0 trigger check.
          state.level += 1;
        }
        break;
      }
      if (candidate.level === 0 && candidate.nesting === 1) {
        break; // some other top-level block — no merge
      }
    }
  }

  // Pop the paragraph triple (kramdown pops the paragraph and, for the
  // blank form, the blank).
  tokens.splice(tokens.length - 3, 3);

  // The first definition's first_as_para flag: true when the trigger
  // had a blank line between the terms and the `: ` line.
  let firstAsPara = paraOpen.map[1] + 1 === startLine;

  // The definition marker width: ":" plus the spaces after it (kramdown
  // parse_first_list_line's indentation).
  const markerTail = firstText.slice(1);
  const markerWidth = 1 + (markerTail.match(/^ */)[0].length);

  // The kramdown loop: definition lines, blank lines (consumed into the
  // current definition), indented continuations (marker width
  // stripped) and lazy continuations (only directly after a definition
  // or continuation, not after a blank).
  const items = [];
  let current = null;
  let lastIsBlank = false;
  let line = startLine;
  let lastContentLine = startLine;
  while (line < endLine) {
    const text = getLine(state, line);
    const leading = state.tShift[line];
    if (DEF_LINE_RE.test(text) && leading <= markerWidth - 1) {
      current = {
        firstLine: line,
        lines: [{ text: text.slice(markerWidth), line }],
        firstAsPara,
      };
      items.push(current);
      firstAsPara = false;
      lastIsBlank = false;
      lastContentLine = line;
      line++;
    } else if (state.isEmpty(line)) {
      if (current) {
        current.lines.push({ text: "", line });
        firstAsPara = true;
        lastIsBlank = true;
      } else {
        break;
      }
      line++;
    } else if (leading >= markerWidth) {
      // A content line: strip the marker width (kramdown's indent_re
      // is exactly /^ {markerWidth}/).
      const stripped = text.replace(new RegExp("^ {" + markerWidth + "}"), "");
      if (current) {
        current.lines.push({ text: stripped, line });
        lastIsBlank = false;
        lastContentLine = line;
      } else {
        break;
      }
      line++;
    } else if (!lastIsBlank && current) {
      // A lazy continuation line: appended verbatim.
      current.lines.push({ text, line });
      lastContentLine = line;
      line++;
    } else {
      break;
    }
  }

  // Emit the tokens. Definition content is split into paragraph runs at
  // the blank lines (kramdown parse_blocks on the item value); the
  // first run is a transparent paragraph unless first_as_para.
  const dlEnd = lastContentLine + 1;
  let dlOpenToken;
  if (dlOpen) {
    dlOpenToken = dlOpen;
    dlOpenToken.map[1] = dlEnd;
  } else {
    dlOpenToken = state.push("dl_open", "dl", 1);
    dlOpenToken.map = [paraStart, dlEnd];
  }
  for (let i = 0; i < terms.length; i++) {
    const tokenDt = state.push("dt_open", "dt", 1);
    tokenDt.map = [paraStart + i, paraStart + i + 1];
    const tokenInline = state.push("inline", "", 0);
    tokenInline.content = terms[i];
    tokenInline.children = [];
    state.push("dt_close", "dt", -1);
  }
  for (const item of items) {
    const tokenDd = state.push("dd_open", "dd", 1);
    tokenDd.map = [item.firstLine, dlEnd];
    // Paragraph runs: split at the blank lines collected mid-item.
    const runs = [];
    let run = null;
    for (const entry of item.lines) {
      if (entry.text === "") {
        run = null;
      } else {
        if (run === null) {
          run = { texts: [], firstLine: entry.line };
          runs.push(run);
        }
        run.texts.push(entry.text);
        run.lastLine = entry.line;
      }
    }
    for (let i = 0; i < runs.length; i++) {
      const transparent = i === 0 && !item.firstAsPara;
      const content = runs[i].texts.join("\n");
      if (!transparent) {
        const tokenP = state.push("paragraph_open", "p", 1);
        tokenP.map = [runs[i].firstLine, runs[i].lastLine + 1];
      }
      const tokenInline = state.push("inline", "", 0);
      tokenInline.content = content;
      tokenInline.children = [];
      if (!transparent) {
        state.push("paragraph_close", "p", -1);
      }
    }
    state.push("dd_close", "dd", -1);
  }
  state.push("dl_close", "dl", -1);

  // Leave any trailing blank run unconsumed: kramdown pops it from the
  // last definition and re-emits it after the <dl>, which the layout
  // renderer's gap logic reproduces from the maps.
  state.line = dlEnd;
  return true;
}

// parse_attribute_list (extensions.rb) — the subset the corpus uses:
// key="value" / key='value' pairs (values unescape only \} and the
// quote, per kramdown's gsub), .class (space-joined) and #id. Bare
// ALD references need ALD definitions and are out of scope.
function parseAttributeList(text) {
  const attrs = {};
  let match;
  while ((match = ATTR_KV_RE.exec(text)) !== null) {
    const rawValue = match[3] !== undefined ? match[3] : match[4];
    const quote = match[3] !== undefined ? '"' : "'";
    attrs[match[1]] = rawValue.replace(
      new RegExp("\\\\([}" + quote + "])", "g"),
      "$1"
    );
  }
  ATTR_CLASS_RE.lastIndex = 0;
  while ((match = ATTR_CLASS_RE.exec(text)) !== null) {
    attrs.class = attrs.class ? attrs.class + " " + match[1] : match[1];
  }
  ATTR_ID_RE.lastIndex = 0;
  while ((match = ATTR_ID_RE.exec(text)) !== null) {
    attrs.id = match[1];
  }
  return attrs;
}

// Merge parsed IAL attributes onto a token's attrs (kramdown's
// update_ial_with_ial: class is space-joined, other keys overwrite).
function mergeAttrs(token, attrs) {
  if (!token.attrs) {
    token.attrs = [];
  }
  for (const name of Object.keys(attrs)) {
    const index = token.attrIndex(name);
    if (index < 0) {
      token.attrs.push([name, attrs[name]]);
    } else if (name === "class" && token.attrs[index][1]) {
      token.attrs[index] = [name, token.attrs[index][1] + " " + attrs[name]];
    } else {
      token.attrs[index] = [name, attrs[name]];
    }
  }
}

// The open token of the last top-level block (the IAL attaches to the
// directly-preceding block; a nesting-0 leaf block is its own open).
function findLastBlockOpen(tokens) {
  for (let i = tokens.length - 1; i >= 0; i--) {
    const token = tokens[i];
    if (token.level !== 0) {
      continue;
    }
    if (token.nesting === 0) {
      return token;
    }
    if (token.nesting === -1) {
      for (let j = i - 1; j >= 0; j--) {
        if (tokens[j].level === 0 && tokens[j].nesting === 1) {
          return tokens[j];
        }
      }
      return null;
    }
  }
  return null;
}

// kramdownIal — the trailing IAL (see the header comment).
function kramdownIal(state, startLine, endLine, silent) {
  const text = getLine(state, startLine);
  const match = IAL_LINE_RE.exec(text);
  if (!match) {
    return false;
  }
  if (silent) {
    // kramdown's LAZY_END includes IAL_BLOCK_START: a `{: … }` line
    // ends a paragraph (and a table body, via the blockquote alt).
    return true;
  }

  const attrs = parseAttributeList(match[1]);
  const open = findLastBlockOpen(state.tokens);
  if (
    open &&
    open.map &&
    open.map[1] === startLine &&
    Object.keys(attrs).length > 0
  ) {
    mergeAttrs(open, attrs);
  }
  // A non-adjacent IAL (or one after the document start) is consumed
  // and dropped — kramdown would stash it for the next block
  // (@block_ial), which the corpus never uses; a future usage goes red
  // in the Task-8 parity test and is handled then.

  state.line = startLine + 1;
  return true;
}

function installKramdownBlockRules(md) {
  // Replace markdown-it's table rule with the kramdown port, keeping
  // its terminator registrations (paragraph/reference).
  md.block.ruler.at("table", kramdownTable, {
    alt: ["paragraph", "reference"],
  });
  // The deflist and IAL rules run before the paragraph rule, in
  // kramdown's block-parser order (definition_list, block_extensions,
  // paragraph — parser/kramdown.rb:75). Their alt chains make them
  // paragraph, reference AND table-body/lazy-line terminators: the
  // `: ` line is kramdown's DEFINITION_LIST_START and the IAL line its
  // IAL_BLOCK_START in PARAGRAPH_END/LAZY_END, and kramdown's table
  // rows all require a pipe (TABLE_LINE) so both lines end a table too.
  md.block.ruler.before("paragraph", "kramdown_deflist", kramdownDeflist, {
    alt: ["paragraph", "reference", "blockquote", "list"],
  });
  md.block.ruler.before("paragraph", "kramdown_ial", kramdownIal, {
    alt: ["paragraph", "reference", "blockquote", "list"],
  });
}

module.exports = { installKramdownBlockRules };
