// F2b Task 6 — the kramdown block-layout renderer (K6) and the K7/K8
// block-level rendering forms.
//
// kramdown 2.5.2's converter (lib/kramdown/converter/html.rb) lays out
// blocks very differently from markdown-it 14.3.3's renderer.mjs: every
// block element is emitted as `indent spaces + <tag>…</tag> + "\n"` (or
// format_as_indented_block_html: a "\n" after the start tag and the
// indent before the end tag), children are indented by @indent = 2
// spaces per nesting level, and every blank-line run between blocks
// becomes ONE extra "\n" (its :blank elements — parser/kramdown/
// blank_line.rb BLANK_LINE runs merge into a single element, so any run
// length emits exactly one newline). markdown-it emits no container
// indentation at all and no blank lines between blocks, so the whole
// block-level rendering is taken over here: markdown-it's own parse()
// produces the token stream (all block/inline rules — table, lists,
// blockquotes, the project-owned deflist/IAL rules from
// eleventy/kramdown-block-rules.js, the K2 anchors, the K3/K4/K5/K13/K14
// inline rules), and this module serializes that stream with kramdown's
// layout. Inline content is still rendered by markdown-it's own
// md.renderer.renderInline (renderer.mjs), which carries the existing
// renderer-rule overrides (text/html_inline/hardbreak) — only the BLOCK
// layout is kramdown's.
//
// Layout rules ported (converter/html.rb, verified against the
// Ruby-generated goldens):
//   - convert_p / convert_header: format_as_block_html — one line per
//     paragraph/heading, trailing "\n".
//   - convert_blockquote / convert_ul / convert_ol / convert_dl /
//     convert_table / convert_thead / convert_tbody / convert_tr:
//     format_as_indented_block_html — "<tag>\n", children at indent+2,
//     indent + "</tag>\n".
//   - convert_li (aliased to convert_dd): a tight item (kramdown's
//     transparent :p — markdown-it's hidden paragraph, whose inline
//     token is attached directly to the item node here) renders on one
//     line; a tight item carrying more children joins its inline
//     content and the first child with "\n" (list.rb appends "\n" to
//     the transparent paragraph's text value when the item has more
//     children) and closes at the item's own indent; a loose item
//     renders "<li>\n" + children at indent+2 + indent + "</li>\n".
//   - convert_dt: format_as_block_html — one line.
//   - convert_td/convert_th: format_as_block_html with the alignment
//     style and the U+00A0 empty-cell fill (see renderTable).
//   - convert_hr / convert_codeblock: kramdown's exact forms.
//   - blank runs: root-level, blockquote-level and item-content
//     siblings get one "\n" per blank-line run, computed from the token
//     maps (markdown-it records the source line span of every block
//     token); the document's trailing blank run appends one "\n".
//     Leading blank runs: correction of record (Task 8, pinned by the
//     real-pair news/announcements/index.md — its post-Liquid source
//     begins with a blank line, reached through the Liquid-rendered
//     listing page) — kramdown's parse loop runs its :blank_line parser
//     at the very start of the root too (parser/kramdown.rb:146 `until
//     @src.eos?` with :blank_line first in @block_parsers, blank_line.
//     rb's runs merging), so a leading blank-line run becomes one :blank
//     = one "\n" (oracle: "\n\n<h2>T</h2>\n\ntext\n\n" →
//     "\n<h2>T</h2>\n\n<p>text</p>\n\n"). The rule mirrors the
//     trailing one: all source lines before the first block's map start
//     must be blank (a consumed non-blank leading line — an IAL line —
//     suppresses it, matching kramdown which only blanks blank lines).
//     Jekyll's document reader still strips them for .md files — only
//     the content-markdown path reaches this rule.
//   - List items, dl terms/definitions and table parts swallow the
//     blank lines around them (kramdown's list/dl/table parsers consume
//     the blanks, popping the item-trailing ones — list.rb
//     it_children.pop), so no gap is emitted between those children and
//     none after an item's last block.
//
// Raw HTML blocks (html_block) carry their kramdown serialization in
// token.meta, produced by Task 7's K9 rule (eleventy/kramdown-rawhtml.js:
// the html_block replacement) and rendered by its renderRawHtmlBlock —
// kramdown's convert_html_element/convert_xml_comment layout with the
// raw body text escaped &<> (script/style bodies verbatim) and the tag
// text passing through verbatim; the attribute re-serialization is
// K10/Task 8. Fenced code is out of scope (zero corpus sources) and
// keeps markdown-it's own fence rule.

const INDENT = 2;

// K9 — the raw-HTML block serializer (see eleventy/kramdown-rawhtml.js).
const { renderRawHtmlBlock } = require("./kramdown-rawhtml");

// kramdown's html_attributes (utils/html.rb): ` name="value"` in
// insertion order, values escaped with escape_html(:attribute) —
// & < > " (NOT ' — markdown-it's renderAttrs escapes it as &#39;), a
// nil value and a whitespace-only id are dropped entirely. The
// entity-reference passthrough of kramdown's :attribute set is K10's
// business (Task 8); no corpus attribute value contains an entity.
const ATTR_ESCAPE_RE = /[&<>"]/g;
const ATTR_ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };

function renderAttrs(token) {
  if (!token.attrs || token.attrs.length === 0) {
    return "";
  }
  let out = "";
  for (const attr of token.attrs) {
    const name = attr[0];
    const value = attr[1];
    if (value === null || value === undefined) {
      continue;
    }
    const strValue = String(value);
    if (name === "id" && strValue.trim() === "") {
      continue;
    }
    out +=
      " " +
      name +
      '="' +
      strValue.replace(ATTR_ESCAPE_RE, (ch) => ATTR_ESCAPES[ch]) +
      '"';
  }
  return out;
}

// The block token tree. Opening tokens become nodes (children = the
// nodes opened inside them), the `inline` token that follows a block
// open attaches as node.inline, and nesting-0 leaf tokens (hr,
// code_block, fence, html_block) become childless nodes; closing tokens
// just pop the stack. Hidden paragraph tokens are skipped without
// pushing a node, so a tight list item's paragraph content attaches as
// the item node's own inline token — exactly kramdown's transparent-:p
// tree shape (a hidden paragraph_close is skipped too, keeping the
// stack balanced).
function buildTree(tokens) {
  const root = { token: null, inline: null, children: [] };
  const stack = [root];
  for (const token of tokens) {
    if (token.type === "inline") {
      stack[stack.length - 1].inline = token;
      continue;
    }
    if (token.hidden) {
      continue;
    }
    if (token.nesting === -1) {
      stack.pop();
      continue;
    }
    const node = { token, inline: null, children: [] };
    stack[stack.length - 1].children.push(node);
    if (token.nesting === 1) {
      stack.push(node);
    }
  }
  return root;
}

function nodeStart(node) {
  return node.token.map ? node.token.map[0] : null;
}

function nodeEnd(node) {
  return node.token.map ? node.token.map[1] : null;
}

// effectiveEnd — the line after the node's last CONTENT line. markdown-
// it's list rule records the trailing blank line of a list inside the
// bullet_list/ordered_list/list_item maps (list.mjs eats it), which
// would swallow the blank-run gap that kramdown emits after the list;
// the content end recurses into the last child (a tight item's
// transparent paragraph is the attached inline token, whose map is the
// item content's true span).
function effectiveEnd(node) {
  if (node.children.length > 0) {
    return effectiveEnd(node.children[node.children.length - 1]);
  }
  if (node.inline && node.inline.map) {
    return node.inline.map[1];
  }
  return nodeEnd(node);
}

// renderSiblings — kramdown's element concatenation for a run of
// sibling blocks: one "\n" per blank-line run between them (and after
// the last when the container's own span leaves a gap — kramdown's
// trailing :blank inside a blockquote, or the document's trailing run).
// gapMode "blocks" applies it; "none" (list items, dl children, table
// parts) renders back-to-back — kramdown's list/dl/table parsers
// consume the blank lines around those children. containerStart/
// containerEnd are the enclosing block's map span (null = no leading/
// trailing gap check: item content never emits one — kramdown pops
// item-trailing blanks).
function renderSiblings(nodes, indent, ctx, gapMode, containerStart, containerEnd) {
  let out = "";
  let prevEnd = gapMode === "blocks" ? containerStart : null;
  for (const node of nodes) {
    const start = nodeStart(node);
    if (
      gapMode === "blocks" &&
      prevEnd !== null &&
      start !== null &&
      start > prevEnd
    ) {
      out += "\n";
    }
    out += renderNode(node, indent, ctx);
    const end = effectiveEnd(node);
    if (end !== null) {
      prevEnd = end;
    }
  }
  if (
    gapMode === "blocks" &&
    containerEnd !== null &&
    prevEnd !== null &&
    containerEnd > prevEnd
  ) {
    out += "\n";
  }
  return out;
}

// renderInlineContent — markdown-it's own inline rendering (renderer.mjs
// renderInline), which applies the K3/K4/K5/K13/K14 renderer-rule
// overrides. An absent inline token renders as "".
function renderInlineContent(node, ctx) {
  if (!node.inline) {
    return "";
  }
  return ctx.md.renderer.renderInline(
    node.inline.children,
    ctx.md.options,
    ctx.env
  );
}

// renderSingleOrBlocks — kramdown's convert_li/convert_dd shape for a
// container whose first child may be a transparent paragraph (the
// inline token attached directly to the node): one line when the
// content is inline-only; inline + "\n" + blocks at indent+2 (list.rb's
// appended newline) when a tight item carries more children; "<tag>\n"
// + blocks at indent+2 + indent + "</tag>\n" for real block content.
// Item content emits between-gaps only (kramdown pops the trailing
// blank of an item), so containerEnd is null for both block forms.
function renderSingleOrBlocks(node, indent, ctx) {
  const sp = " ".repeat(indent);
  const open = "<" + node.token.tag + renderAttrs(node.token) + ">";
  const close = "</" + node.token.tag + ">";
  if (node.children.length === 0) {
    return sp + open + renderInlineContent(node, ctx) + close + "\n";
  }
  if (node.inline) {
    return (
      sp +
      open +
      renderInlineContent(node, ctx) +
      "\n" +
      renderSiblings(node.children, indent + INDENT, ctx, "blocks", null, null) +
      sp +
      close +
      "\n"
    );
  }
  return (
    sp +
    open +
    "\n" +
    renderSiblings(
      node.children,
      indent + INDENT,
      ctx,
      "blocks",
      nodeStart(node),
      null
    ) +
    sp +
    close +
    "\n"
  );
}

// The table renderer (K7) — kramdown's indented <table>/<thead>/<tbody>
// form (convert_table and its thead/tbody/tfoot/tr aliases are all
// format_as_indented_block_html, convert_td/convert_th are
// format_as_block_html):
//   <table>
//     <thead>
//       <tr>
//         <th>…
// Alignment styles are set by the block rule in kramdown's own
// `text-align: left` spelling (converter/html.rb convert_td builds
// "text-align: #{alignment}"), and an EMPTY cell renders as U+00A0 —
// convert_td's `res.empty? ? entity_to_str(ENTITY_NBSP) : res`: under
// Jekyll the document is UTF-8, so entity_output :as_char emits the
// character (the download-page goldens carry literal U+00A0 bytes).
const NBSP = "\u00a0";

function renderTable(node, indent, ctx) {
  const sp = " ".repeat(indent);
  let out = sp + "<" + node.token.tag + renderAttrs(node.token) + ">\n";
  for (const section of node.children) {
    const spSection = " ".repeat(indent + INDENT);
    out += spSection + "<" + section.token.tag + ">\n";
    for (const row of section.children) {
      const spRow = " ".repeat(indent + 2 * INDENT);
      out += spRow + "<" + row.token.tag + ">\n";
      for (const cell of row.children) {
        const spCell = " ".repeat(indent + 3 * INDENT);
        let content = renderInlineContent(cell, ctx);
        if (content === "") {
          content = NBSP;
        }
        out +=
          spCell +
          "<" +
          cell.token.tag +
          renderAttrs(cell.token) +
          ">" +
          content +
          "</" +
          cell.token.tag +
          ">\n";
      }
      out += spRow + "</" + row.token.tag + ">\n";
    }
    out += spSection + "</" + section.token.tag + ">\n";
  }
  out += sp + "</" + node.token.tag + ">\n";
  return out;
}

function renderNode(node, indent, ctx) {
  const token = node.token;
  const tag = token.tag;
  const sp = " ".repeat(indent);
  switch (token.type) {
    // convert_p / convert_header: format_as_block_html.
    case "paragraph_open":
    case "heading_open":
      return (
        sp +
        "<" +
        tag +
        renderAttrs(token) +
        ">" +
        renderInlineContent(node, ctx) +
        "</" +
        tag +
        ">\n"
      );
    // convert_blockquote: format_as_indented_block_html, blank-run gaps
    // between the quoted blocks (the ">"-only lines become empty lines
    // in the output — the help/hcop form) and a trailing blank run
    // before </blockquote> (" > a\n> " keeps one).
    case "blockquote_open":
      return (
        sp +
        "<" +
        tag +
        renderAttrs(token) +
        ">\n" +
        renderSiblings(
          node.children,
          indent + INDENT,
          ctx,
          "blocks",
          nodeStart(node),
          nodeEnd(node)
        ) +
        sp +
        "</" +
        tag +
        ">\n"
      );
    // convert_ul / convert_ol / convert_dl: format_as_indented_block_html.
    // List items and dl children swallow their separating blank lines.
    case "bullet_list_open":
    case "ordered_list_open":
    case "dl_open":
      return (
        sp +
        "<" +
        tag +
        renderAttrs(token) +
        ">\n" +
        renderSiblings(node.children, indent + INDENT, ctx, "none", null, null) +
        sp +
        "</" +
        tag +
        ">\n"
      );
    // convert_li (and convert_dd through the same shape).
    case "list_item_open":
    case "dd_open":
      return renderSingleOrBlocks(node, indent, ctx);
    // convert_dt: format_as_block_html — one line.
    case "dt_open":
      return (
        sp +
        "<" +
        tag +
        renderAttrs(token) +
        ">" +
        renderInlineContent(node, ctx) +
        "</" +
        tag +
        ">\n"
      );
    // convert_table and its thead/tbody/tfoot/tr aliases (K7).
    case "table_open":
      return renderTable(node, indent, ctx);
    // convert_hr: "#{' ' * indent}<hr#{attrs} />" — markdown-it's
    // xhtmlOut form is byte-identical.
    case "hr":
      return sp + "<" + tag + renderAttrs(token) + " />\n";
    // markdown-it's own rule (kramdown's convert_codeblock byte-equals
    // it for plain content), prefixed with kramdown's indent.
    case "code_block":
      return sp + ctx.md.renderer.rules.code_block([token], 0, ctx.md.options, ctx.env, ctx.md.renderer);
    // Out of scope (zero corpus sources): keep markdown-it's own form.
    case "fence":
      return sp + ctx.md.renderer.rules.fence([token], 0, ctx.md.options, ctx.env, ctx.md.renderer);
    // K9 (Task 7): raw block HTML — kramdown's raw-element serialization
    // (convert_html_element / convert_xml_comment), built by the
    // kramdown_rawhtml_block rule into token.meta (K10's attribute
    // re-serialization stays deferred to Task 8).
    case "html_block":
      return renderRawHtmlBlock(token, indent);
    default:
      // Unknown block-level tokens (future rules) fall back to
      // markdown-it's own token renderer so this layer never silently
      // drops content.
      return ctx.md.renderer.render([token], ctx.md.options, ctx.env);
  }
}

// The document renderer: parse once with markdown-it, serialize the
// token tree with kramdown's layout, then apply the document's
// trailing blank-run rule from the source lines (see below).
function renderKramdownDocument(md, src, env) {
  const tokens = md.parse(src, env);
  const root = buildTree(tokens);
  const ctx = { md, env };

  // Drop the final-newline artifact ("" after the last "\n"); if the
  // source does not end with a newline, a whitespace-only last line is
  // not a kramdown blank either (BLANK_LINE requires the "\n").
  let lines = src.split("\n");
  if (lines.length > 0 && lines[lines.length - 1] === "") {
    lines.pop();
  } else if (lines.length > 0 && /^\s*$/.test(lines[lines.length - 1])) {
    lines.pop();
  }

  // The leading blank run (the correction of record — see the module
  // header): one "\n" when every source line before the first block's
  // map start is blank (kramdown's :blank at the root start; a consumed
  // non-blank leading line — an IAL line — suppresses it, mirroring
  // kramdown). The trailing run is a scan of the source lines after the
  // last block's content end — one "\n" if any of them is blank:
  // consumed-but-silent lines (a trailing IAL attached to the last
  // block) are NOT blanks, and kramdown merges any run of real blanks
  // into one :blank element (a final whitespace-only line without its
  // newline is not a blank — BLANK_LINE needs the "\n").
  let out = renderSiblings(root.children, 0, ctx, "blocks", null, null);
  const firstNode = root.children[0];
  if (
    firstNode &&
    nodeStart(firstNode) !== null &&
    nodeStart(firstNode) > 0 &&
    lines.slice(0, nodeStart(firstNode)).every((line) => /^\s*$/.test(line))
  ) {
    out = "\n" + out;
  }
  const lastNode = root.children[root.children.length - 1];
  if (lastNode) {
    const end = effectiveEnd(lastNode);
    if (end !== null && lines.slice(end).some((line) => /^\s*$/.test(line))) {
      out += "\n";
    }
  }
  return out;
}

module.exports = { renderKramdownDocument };
