// F2b Task 3 — the tocGenerator port: port of app/_plugins/tocGenerator.rb
// (Jekyll 4.4.1's site plugin), a pure function.
//
// What the Ruby filter does, and what this reproduces byte-for-byte:
//
//   - No <h2> in the content → return the input UNCHANGED (the 111 identity
//     invocations): toc_html stays empty, the `else return html` branch —
//     the input is never re-serialized, so identity is byte-exact.
//   - Otherwise: parse the whole content (the Nokogiri 1.19.6 /
//     libxml2 2.13.9 HTML round trip, via the Task-2 layer
//     eleventy/nokogiri-html.js), set id="tocAnchor-<level>-<section>[-<n>]"
//     on every h2 and each h2's following-sibling h3s of the same parent
//     before the next h2 sibling (replacing an existing id in place),
//     build the TOC list with the Ruby's exact markup strings, parse the
//     TOC fragment and insert it before the first body child (the Ruby's
//     doc.css('body').children.before(toc_table)), and return the
//     re-serialization of the body children.
//
// The Ruby's @context.environments.first["page"]["noToc"] probe is dead
// code and is NOT ported: the key is camelCase and no source sets it (the
// 31 no_toc sources use the snake_case front-matter key, and the real
// switch is _layouts/default.html's layout-level {% if page.no_toc %}).
//
// Config of record: the Jekyll config defines none of the plugin's knobs,
// so every read falls through to the plugin's own defaults —
// minItemsToShowToc 0 (no minimum), contentsLabel "Contents", anchorPrefix
// "tocAnchor-", showToggleButton unset (nil → falsy → hide_html stays ''
// and the HIDE_HTML hide link, with its hide/show labels, is never
// emitted). Those defaults are the constants below.
//
// Pinned by test/toc-generator.test.js over the two corpora of record: the
// 141 captured real invocations (30 changed byte-identical, 111 identity)
// and the synthetic cases under test/golden/cases/toc/ whose expected
// files are the unmodified Ruby plugin's own output (captured by
// `sh test/golden/capture.sh cases`, never hand-edited).
//
// Known limitation, recorded per spec F2b ("the golden corpora of record
// define correct"): Ruby's String#gsub processes backslash escapes in a
// string replacement (\1 → capture group, \\ → backslash); no heading text
// in the corpus of record contains a backslash, so this port substitutes
// replacements verbatim. A future heading containing one diverges and goes
// red in test/toc-generator.test.js — handled then, not speculatively.

"use strict";

const { parseBodyChildren, serializeXhtmlChildren } = require("./nokogiri-html");

// The Ruby's exact template strings (app/_plugins/tocGenerator.rb). The
// TOGGLE_HTML literal spans source lines: its embedded newlines and
// indentation are part of the string and land verbatim in every page (the
// <div id="toctitle"> has mixed content, so the serializer emits it as-is).
const TOGGLE_HTML =
  '<div id="toctitle"><a role="button" href="" class="title toctoggle">\n' +
  '      <i class="far ng-scope fa-caret-square-up"></i>\n' +
  "      %1\n" +
  "    </a> %2</div>";
const TOC_CONTAINER_HTML =
  '<div id="toc-container" class="panel panel-default">' +
  '<div class="panel-heading">%1</div>' +
  '<div class="panel-body toctoggle"><ol>%2</ol></div></div>';
// create_level_html's two templates. Note the link template has no %2: the
// tocNumber argument never renders (the tocnumber span stays empty) — the
// Ruby's gsub('%2', ...) is a no-op, kept here for fidelity.
const LINK_TEMPLATE =
  '<a data-ng-anchor="#%1"><span class="tocnumber"></span> ' +
  '<span class="toctext">%3</span></a>%4';
const LI_TEMPLATE = '<li class="toc_level-%1 toc_section-%2">%3</li>';

// The plugin's config defaults (see the header): the Jekyll config of
// record sets none of the knobs.
const ANCHOR_PREFIX = "tocAnchor-";
const CONTENTS_LABEL = "Contents";
const MIN_ITEMS_TO_SHOW_TOC = 0;

// libxml2 2.13.9 parse-time quirk, probed in-container on the toolchain of
// record (Nokogiri 1.19.6): a start tag with a `name` attribute and no `id`
// gets a mirrored `id` attribute (same value, appended after the LAST
// attribute — probed: <a class="c" name="X"> → <a class="c" name="X"
// id="X">), on exactly these elements: the HTML 4 named-anchor set (a,
// applet, form, frame, iframe, img, map) plus div and p. Form-control
// names (input, button, select, textarea, object, param) and every other
// element (span, h2, li, …) are NOT mirrored; an existing id on any
// element suppresses the mirror. The corpus of record exercises this only
// via <a name="…"> (210 occurrences across the 30 changed inputs, e.g. the
// <a name="FILTER-…"> definition rows of help/biomart and the
// <a name="gd_…"> field headings of help/custom-downloads). This rule is
// missing from the Task-2 parse layer eleventy/nokogiri-html.js (outside
// this task's Files list — it stays untouched); the port reproduces the
// Ruby's observable round trip by mirroring right after the parse, before
// the TOC rewrite (result-equivalent: the mirror never lands on an h2/h3,
// so it cannot interact with the TOC's own id assignment).
const NAME_ID_MIRROR_ELEMENTS = new Set([
  "a", "applet", "div", "form", "frame", "iframe", "img", "map", "p",
]);

// Nokogiri's Node#text: the concatenation of every text node in the
// subtree, in document order (comments contribute nothing; a script/style
// element's raw text is a text node and counts).
function nodeText(node) {
  if (node.type === "text") {
    return node.text;
  }
  if (node.type === "comment") {
    return "";
  }
  let out = "";
  for (const child of node.children) {
    out += nodeText(child);
  }
  return out;
}

// Nokogiri's node["id"] = value: an existing id attribute is updated in
// place (libxml2 keeps its position in the attribute list); a missing one
// is appended at the end.
function setNodeId(node, value) {
  for (const attr of node.attrs) {
    if (attr[0] === "id") {
      attr[1] = value;
      return;
    }
  }
  node.attrs.push(["id", value]);
}

// The name→id mirror above, as a post-parse tree walk (depth-first, in
// document order — order is not observable, but the walk mirrors the parse
// it stands in for). Only the elements of the pinned set with a name and no
// id are touched.
function mirrorNameToId(nodes) {
  for (const node of nodes) {
    if (node.type !== "element") {
      continue;
    }
    let nameValue = null;
    let hasId = false;
    for (const [name, value] of node.attrs) {
      if (name === "name") {
        nameValue = value; // first occurrence wins (libxml2 keeps the first)
      } else if (name === "id") {
        hasId = true;
      }
    }
    if (nameValue !== null && !hasId && NAME_ID_MIRROR_ELEMENTS.has(node.name)) {
      node.attrs.push(["id", nameValue]);
    }
    mirrorNameToId(node.children);
  }
}

// doc.css('h2') equivalent: every h2 element in document (pre-)order, with
// the sibling array and index the h3 selection below needs.
function findH2Entries(children) {
  const entries = [];
  const walk = (nodes) => {
    nodes.forEach((node, index) => {
      if (node.type !== "element") {
        return;
      }
      if (node.name === "h2") {
        entries.push({ node, siblings: nodes, index });
      }
      walk(node.children);
    });
  };
  walk(children);
  return entries;
}

// The Ruby's h2.xpath("following-sibling::h3[count(following-sibling::h2)
// =#{ct}]"): the h3 element siblings after this h2, up to (not including)
// the next h2 element sibling of the same parent. Equivalent by counting:
// an h3 between this h2 and the next h2 sibling sees exactly ct following
// h2 siblings (all of this h2's follow it too); an h3 past the next h2
// sees strictly fewer, so it is excluded — and an h3 before the first h2
// of its parent is in no h2's following-sibling axis at all (it gets no
// id and no TOC entry).
function followingH3Siblings(siblings, index) {
  const h3s = [];
  for (let i = index + 1; i < siblings.length; i += 1) {
    const node = siblings[i];
    if (node.type !== "element") {
      continue;
    }
    if (node.name === "h2") {
      break;
    }
    if (node.name === "h3") {
      h3s.push(node);
    }
  }
  return h3s;
}

// create_level_html: the Ruby's exact gsub chain, order preserved — the
// order is observable. gsub('%3', tocText) runs BEFORE gsub('%4',
// tocInner), so a literal '%4' in heading text is substituted with the
// nested <ul> markup (a parent h2's entry) or removed (a leaf entry);
// '%1'-'%3' in heading text survive untouched because their gsubs already
// ran (pinned by the toc-cases text-percent-escapes case).
function createLevelHtml(anchorId, tocLevel, tocSection, tocNumber, tocText, tocInner) {
  const link = LINK_TEMPLATE.split("%1").join(anchorId)
    .split("%2").join(tocNumber)
    .split("%3").join(tocText)
    .split("%4").join(tocInner ? tocInner : "");
  return LI_TEMPLATE.split("%1").join(tocLevel)
    .split("%2").join(tocSection)
    .split("%3").join(link);
}

// toc_generate(inputHtml) → outputHtml — the Liquid filter body.
function tocGenerate(html) {
  // The identity fast path (the Ruby's `else return html` branch): no h2
  // element can exist unless the source spells a literal "<h2" start tag
  // (tags are never entity-encoded; the tokenizer lowercases tag names, so
  // case-insensitive matching covers every spelling). A miss therefore
  // proves the identity case and the parse can be skipped — 111 of the 141
  // invocations of record.
  if (!/<h2/i.test(html)) {
    return html;
  }

  const bodyChildren = parseBodyChildren(html);
  mirrorNameToId(bodyChildren);
  const h2Entries = findH2Entries(bodyChildren);

  let tocHtml = "";
  const tocLevel = 1;
  let tocSection = 1;
  let itemNumber = 1;

  for (const { node: h2, siblings, index } of h2Entries) {
    let levelHtml = "";
    let innerSection = 0;

    for (const h3 of followingH3Siblings(siblings, index)) {
      innerSection += 1;
      const anchorId = ANCHOR_PREFIX + tocLevel + "-" + tocSection + "-" + innerSection;
      setNodeId(h3, anchorId);
      levelHtml += createLevelHtml(
        anchorId,
        tocLevel + 1,
        tocSection + innerSection,
        itemNumber + "." + innerSection,
        nodeText(h3),
        ""
      );
    }
    if (levelHtml.length > 0) {
      levelHtml = "<ul>" + levelHtml + "</ul>";
    }
    const anchorId = ANCHOR_PREFIX + tocLevel + "-" + tocSection;
    setNodeId(h2, anchorId);

    tocHtml += createLevelHtml(
      anchorId,
      tocLevel,
      tocSection,
      itemNumber,
      nodeText(h2),
      levelHtml
    );

    tocSection += 1 + innerSection;
    itemNumber += 1;
  }

  // Every h2 appends one li, so tocHtml is non-empty exactly when an h2
  // element was found. The empty case is the pre-scan's false-positive
  // path ("<h2" appeared only inside text, a comment or script): the ids
  // were never touched, and the Ruby returns its input unchanged.
  if (tocHtml.length === 0) {
    return html;
  }

  // for convenience item_number starts from 1, so it is decremented to
  // obtain the index count (the Ruby's toc_index_count); at the config
  // default minItemsToShowToc 0 the check always passes.
  const tocIndexCount = itemNumber - 1;
  if (MIN_ITEMS_TO_SHOW_TOC <= tocIndexCount) {
    // showToggleButton unset → hide_html '' → no hide link, so TOGGLE_HTML's
    // %2 substitutes with the empty string (leaving "</a> </div>").
    const replacedToggleHtml = TOGGLE_HTML.split("%1").join(CONTENTS_LABEL)
      .split("%2").join("");
    const tocTable = TOC_CONTAINER_HTML.split("%1").join(replacedToggleHtml)
      .split("%2").join(tocHtml);

    // doc.css('body').children.before(toc_table): the TOC fragment is
    // parsed through the same Task-2 layer and its nodes inserted before
    // the first body child (Nokogiri's NodeSet#before inserts before the
    // set's first node).
    bodyChildren.unshift(...parseBodyChildren(tocTable));
  }

  // doc.css('body').children.to_xhtml(indent:3, indent_text:" ") — the
  // full libxml2 re-serialization of the (rewritten) content.
  return serializeXhtmlChildren(bodyChildren);
}

module.exports = { tocGenerate };
