// F2b Task 2 — the libxml2 2.13.9 / Nokogiri 1.19.6 HTML-fragment layer.
//
// Purpose-built, zero-dependency emulation (spec F2b decision D-B) of the two
// Nokogiri operations app/_plugins/tocGenerator.rb performs on every page
// content it processes:
//
//   parseBodyChildren(html) — the parse side of
//     Nokogiri::HTML(html): a tokenizer plus libxml2's auto-close table,
//     the name→id attribute mirror at start-tag parse time (the pinned
//     set below), the html/head/body routing (head-ish elements at a
//     fragment's start land in <head> and never reach body children), the
//     blank-text-node drops at html/head/body level, and the implied <p>
//     for leading body-level text. Returns the <body> element's children.
//
//   serializeXhtmlChildren(nodes) — the serialization side of
//     doc.css('body').children.to_xhtml(indent:3, indent_text:" ")
//     (Nokogiri 1.19.6's NodeSet#to_xhtml = map { node.to_xhtml } joined
//     with no separators): element-only parents get "\n" + 3 spaces x depth
//     before each element child and the end tag (comments and CDATA get the
//     "\n" but no indent — the libxml2 serializer quirk); an element with
//     any text child is emitted verbatim; script/style text becomes CDATA;
//     void elements self-close as " />"; attributes double-quoted with
//     libxml2's escapes and boolean-attribute quirk.
//
// Node representation (spec F2b Project Structure, fixed): plain objects
//   { type: "element" | "text" | "comment", name, attrs: [[name, value]],
//     children: [...] }
// with text and comment nodes carrying `text` — so the two functions can be
// tested and composed independently (Task 3's tocGenerator port parses,
// rewrites, and re-serializes through this pair).
//
// Pinned by test/nokogiri-html.test.js over the Ruby-oracle-generated
// goldens under test/fixtures/nokogiri-cases/ (82 authored cases; every
// expected byte is Nokogiri's own output — captured by
// `sh test/golden/capture.sh cases`, never hand-edited).
//
// Every rule below names the libxml2 2.13.9 / Nokogiri 1.19.6 behavior it
// stands in for; the golden corpus defines correctness (nothing here
// generalizes beyond what the site's content and the cases exercise).

"use strict";

// ---------------------------------------------------------------------------
// Data tables (the libxml2 2.13.9 HTML parser rule sets being emulated)
// ---------------------------------------------------------------------------

// The named-entity table, oracle-derived: this is exactly the set the
// in-container Nokogiri 1.19.6 / libxml2 2.13.9 decodes (253 names — the
// HTML4 252 plus apos and empty, both of which libxml2 accepts; case
// sensitive, so &NBSP; stays literal). Format: "name:hex codepoint" pairs.
const ENTITY_DATA =
  "quot:22 amp:26 apos:27 nbsp:a0 lt:3c gt:3e iexcl:a1 cent:a2 pound:a3 " +
  "curren:a4 yen:a5 brvbar:a6 sect:a7 uml:a8 copy:a9 ordf:aa laquo:ab " +
  "not:ac shy:ad reg:ae macr:af deg:b0 plusmn:b1 sup2:b2 sup3:b3 acute:b4 " +
  "micro:b5 para:b6 middot:b7 cedil:b8 sup1:b9 ordm:ba raquo:bb frac14:bc " +
  "frac12:bd frac34:be iquest:bf Agrave:c0 Aacute:c1 Acirc:c2 Atilde:c3 " +
  "Auml:c4 Aring:c5 AElig:c6 Ccedil:c7 Egrave:c8 Eacute:c9 Ecirc:ca " +
  "Euml:cb Igrave:cc Iacute:cd Icirc:ce Iuml:cf ETH:d0 Ntilde:d1 Ograve:d2 " +
  "Oacute:d3 Ocirc:d4 Otilde:d5 Ouml:d6 times:d7 Oslash:d8 Ugrave:d9 " +
  "Uacute:da Ucirc:db Uuml:dc Yacute:dd THORN:de szlig:df agrave:e0 " +
  "aacute:e1 acirc:e2 atilde:e3 auml:e4 aring:e5 aelig:e6 ccedil:e7 " +
  "egrave:e8 eacute:e9 ecirc:ea euml:eb igrave:ec iacute:ed icirc:ee " +
  "iuml:ef eth:f0 ntilde:f1 ograve:f2 oacute:f3 ocirc:f4 otilde:f5 " +
  "ouml:f6 divide:f7 oslash:f8 ugrave:f9 uacute:fa ucirc:fb uuml:fc " +
  "yacute:fd thorn:fe yuml:ff OElig:152 oelig:153 Scaron:160 scaron:161 " +
  "Yuml:178 circ:2c6 tilde:2dc ensp:2002 emsp:2003 thinsp:2009 zwnj:200c " +
  "zwj:200d lrm:200e rlm:200f ndash:2013 mdash:2014 lsquo:2018 rsquo:2019 " +
  "sbquo:201a ldquo:201c rdquo:201d bdquo:201e dagger:2020 Dagger:2021 " +
  "permil:2030 lsaquo:2039 rsaquo:203a euro:20ac fnof:192 Alpha:391 " +
  "Beta:392 Gamma:393 Delta:394 Epsilon:395 Zeta:396 Eta:397 Theta:398 " +
  "Iota:399 Kappa:39a Lambda:39b Mu:39c Nu:39d Xi:39e Omicron:39f Pi:3a0 " +
  "Rho:3a1 Sigma:3a3 Tau:3a4 Upsilon:3a5 Phi:3a6 Chi:3a7 Psi:3a8 Omega:3a9 " +
  "alpha:3b1 beta:3b2 gamma:3b3 delta:3b4 epsilon:3b5 zeta:3b6 eta:3b7 " +
  "theta:3b8 iota:3b9 kappa:3ba lambda:3bb mu:3bc nu:3bd xi:3be omicron:3bf " +
  "pi:3c0 rho:3c1 sigmaf:3c2 sigma:3c3 tau:3c4 upsilon:3c5 phi:3c6 chi:3c7 " +
  "psi:3c8 omega:3c9 thetasym:3d1 upsih:3d2 piv:3d6 bull:2022 hellip:2026 " +
  "prime:2032 Prime:2033 oline:203e frasl:2044 weierp:2118 image:2111 " +
  "real:211c trade:2122 alefsym:2135 larr:2190 uarr:2191 rarr:2192 " +
  "darr:2193 harr:2194 crarr:21b5 lArr:21d0 uArr:21d1 rArr:21d2 dArr:21d3 " +
  "hArr:21d4 forall:2200 part:2202 exist:2203 empty:2205 nabla:2207 " +
  "isin:2208 notin:2209 ni:220b prod:220f sum:2211 minus:2212 lowast:2217 " +
  "radic:221a prop:221d infin:221e ang:2220 and:2227 or:2228 cap:2229 " +
  "cup:222a int:222b there4:2234 sim:223c cong:2245 asymp:2248 ne:2260 " +
  "equiv:2261 le:2264 ge:2265 sub:2282 sup:2283 nsub:2284 sube:2286 " +
  "supe:2287 oplus:2295 otimes:2297 perp:22a5 sdot:22c5 lceil:2308 " +
  "rceil:2309 lfloor:230a rfloor:230b lang:2329 rang:232a loz:25ca " +
  "spades:2660 clubs:2663 hearts:2665 diams:2666";

const ENTITIES = (() => {
  const table = {};
  for (const pair of ENTITY_DATA.split(" ")) {
    const sep = pair.indexOf(":");
    table[pair.slice(0, sep)] = String.fromCodePoint(
      parseInt(pair.slice(sep + 1), 16)
    );
  }
  return table;
})();

// libxml2's "empty" element descriptors: no content model, self-closed as
// " <name />" by the XHTML serializer.
const VOID_ELEMENTS = new Set([
  "area", "base", "basefont", "br", "col", "frame", "hr", "img", "input",
  "isindex", "link", "meta", "param",
]);

// script/style: the HTML parser scans their content as raw text (no entity
// decoding, no tags) and the serializer emits it as CDATA.
const RAW_TEXT_ELEMENTS = new Set(["script", "style"]);

// Elements libxml2 routes into <head> while the fragment has not yet opened
// the body (a leading <script>/<style>/<meta>/<link>/<title>/<base> never
// appears in body children); after the body is open they stay in the body.
const HEAD_ELEMENTS = new Set([
  "meta", "link", "title", "base", "script", "style",
]);

// The serializer's boolean-attribute quirk: an attribute of one of these
// names with an empty value is written as name="name" (libxml2's
// htmlNodeDumpFormatOutput behavior; every other empty value stays "").
const BOOLEAN_ATTRS = new Set([
  "checked", "compact", "declare", "defer", "disabled", "ismap", "multiple",
  "nohref", "noresize", "noshade", "nowrap", "readonly", "selected",
]);

// libxml2 2.13.9 parse-time behavior, probed in-container on the toolchain
// of record (Nokogiri 1.19.6): a start tag carrying a `name` attribute and
// no `id` receives a mirrored `id` attribute (same value, appended after
// the last attribute) on exactly these elements — the HTML 4 named-anchor
// set (a, applet, form, frame, iframe, img, map) plus div and p. Form
// controls (input, button, select, textarea, object, param) and every
// other element are NOT mirrored, and an existing id on any element
// suppresses the mirror. Pinned by cases/nokogiri/name-id-mirror.in.html
// (relocated from toc-generator.js's post-parse walk, Task F2b.3b — the
// mirror belongs to the parse, where libxml2 performs it).
const NAME_ID_MIRROR_ELEMENTS = new Set([
  "a", "applet", "div", "form", "frame", "iframe", "img", "map", "p",
]);

// Start tags that close an open <p> (libxml2's implied-end rule for p;
// note thead is NOT in this set — the observed libxml2 2.13.9 quirk).
const P_CLOSERS = new Set([
  "h1", "h2", "h3", "h4", "h5", "h6", "blockquote", "pre", "dl", "table",
  "div", "ul", "ol", "p", "form", "hr", "fieldset", "address", "center",
  "li", "dt", "dd", "tr", "td", "th", "tbody", "tfoot",
]);

// Auto-close table: new start tag -> open-element names it closes while
// they are the innermost open element. Mirrors libxml2's startClose rules:
// p and li close themselves; dt closes dd and dd closes dt but neither
// closes itself (the dt/dd asymmetry); tr/td/th and tbody/tfoot close the
// table-structure elements; a closes a.
const AUTOCLOSE = {
  a: ["a"],
  li: ["li"],
  dd: ["dt"],
  dt: ["dd"],
  tr: ["tr", "td", "th"],
  td: ["td", "th"],
  th: ["td", "th"],
  tbody: ["thead", "tbody", "tfoot", "tr", "td", "th"],
  tfoot: ["thead", "tbody", "tfoot", "tr", "td", "th"],
};

const TAG_WHITESPACE = " \t\n\r\f";
// libxml2's IS_BLANK_CH (form feed is NOT blank for text-node purposes).
const BLANK_CHARS = " \t\n\r";
const INDENT = "   "; // to_xhtml(indent: 3, indent_text: " ")

// ---------------------------------------------------------------------------
// Entity decoding (char data and attribute values)
// ---------------------------------------------------------------------------

function isEntityNameChar(ch) {
  return /[a-zA-Z0-9]/.test(ch);
}

// XML 1.0 legal codepoints: libxml2 drops character references outside
// this range entirely (e.g. &#0; &#1; &#12; &#xD800; &#xFFFE; &#x110000;).
function isValidCodepoint(cp) {
  return (
    cp === 0x09 ||
    cp === 0x0a ||
    cp === 0x0d ||
    (cp >= 0x20 && cp <= 0xd7ff) ||
    (cp >= 0xe000 && cp <= 0xfffd) ||
    (cp >= 0x10000 && cp <= 0x10ffff)
  );
}

// Decode entities the way the libxml2 HTML parser does in one pass:
// - named "&name;" only when the name is in the table (case sensitive);
//   an unknown name or a missing semicolon stays literal text (and the
//   serializer then escapes the bare "&");
// - numeric references with an OPTIONAL trailing semicolon (libxml2 is
//   lenient: "&#65" decodes); invalid codepoints are dropped;
// - "&#"/"&#x" followed by no digits is consumed with nothing emitted.
function decodeEntities(text) {
  if (text.indexOf("&") === -1) {
    return text;
  }
  let out = "";
  let i = 0;
  const len = text.length;
  while (i < len) {
    const ch = text[i];
    if (ch !== "&") {
      out += ch;
      i += 1;
      continue;
    }
    if (text[i + 1] === "#") {
      let j = i + 2;
      let hex = false;
      if (text[j] === "x" || text[j] === "X") {
        hex = true;
        j += 1;
      }
      const digitsStart = j;
      while (j < len) {
        const c = text[j];
        if (hex ? /[0-9a-fA-F]/.test(c) : /[0-9]/.test(c)) {
          j += 1;
        } else {
          break;
        }
      }
      if (j > digitsStart) {
        const cp = parseInt(text.slice(digitsStart, j), hex ? 16 : 10);
        if (isValidCodepoint(cp)) {
          out += String.fromCodePoint(cp);
        }
        if (text[j] === ";") {
          j += 1;
        }
        i = j;
      } else {
        i = j; // "&#x" with no digits: consumed, nothing emitted
      }
      continue;
    }
    let j = i + 1;
    while (j < len && isEntityNameChar(text[j])) {
      j += 1;
    }
    if (j > i + 1 && text[j] === ";") {
      const decoded = ENTITIES[text.slice(i + 1, j)];
      if (decoded !== undefined) {
        out += decoded;
        i = j + 1;
        continue;
      }
    }
    out += "&"; // unknown name / no semicolon: literal ampersand
    i += 1;
  }
  return out;
}

// ---------------------------------------------------------------------------
// Tokenizer
// ---------------------------------------------------------------------------

function isTagNameStart(ch) {
  return /[a-zA-Z]/.test(ch);
}

function isNameChar(ch) {
  return /[a-zA-Z0-9:._-]/.test(ch);
}

// Does the "<" at input[pos] begin markup (vs a literal "<" in text)?
function isMarkupStart(input, pos) {
  const next = input[pos + 1];
  if (next === "!" || next === "?") {
    return true;
  }
  if (next === "/") {
    return isTagNameStart(input[pos + 2]);
  }
  return isTagNameStart(next);
}

// Raw-text scan for script/style: everything until the matching end tag
// (case-insensitive; the end tag must be followed by ">", "/" or
// whitespace so "</scripty>" does not close a script).
function scanRawText(input, from, name) {
  const len = input.length;
  const lower = input.toLowerCase();
  const needle = "</" + name.toLowerCase();
  let idx = lower.indexOf(needle, from);
  while (idx !== -1) {
    const after = idx + needle.length;
    const ch = input[after];
    if (
      ch === undefined ||
      ch === ">" ||
      ch === "/" ||
      TAG_WHITESPACE.includes(ch)
    ) {
      const gt = input.indexOf(">", after);
      return {
        content: input.slice(from, idx),
        pos: gt === -1 ? len : gt + 1,
      };
    }
    idx = lower.indexOf(needle, idx + 1);
  }
  return { content: input.slice(from), pos: len };
}

// Parse a start tag's attribute list starting at input[i] (just past the
// tag name). Returns { attrs, selfClosing, pos } positioned after ">".
function parseAttrs(input, i) {
  const len = input.length;
  const attrs = [];
  let selfClosing = false;
  while (i < len) {
    while (i < len && TAG_WHITESPACE.includes(input[i])) {
      i += 1;
    }
    if (i >= len) {
      break;
    }
    if (input[i] === ">") {
      i += 1;
      break;
    }
    if (input[i] === "/") {
      if (input[i + 1] === ">") {
        selfClosing = true;
        i += 2;
        break;
      }
      i += 1; // stray slash: tolerated
      continue;
    }
    const nameStart = i;
    while (i < len && isNameChar(input[i])) {
      i += 1;
    }
    if (i === nameStart) {
      i += 1; // not a name character: skip defensively
      continue;
    }
    const name = input.slice(nameStart, i).toLowerCase();
    let j = i;
    while (j < len && TAG_WHITESPACE.includes(input[j])) {
      j += 1;
    }
    let value = "";
    if (input[j] === "=") {
      j += 1;
      while (j < len && TAG_WHITESPACE.includes(input[j])) {
        j += 1;
      }
      if (input[j] === '"') {
        const close = input.indexOf('"', j + 1);
        value = close === -1 ? input.slice(j + 1) : input.slice(j + 1, close);
        i = close === -1 ? len : close + 1;
      } else if (input[j] === "'") {
        const close = input.indexOf("'", j + 1);
        value = close === -1 ? input.slice(j + 1) : input.slice(j + 1, close);
        i = close === -1 ? len : close + 1;
      } else {
        const valueStart = j;
        while (j < len && !TAG_WHITESPACE.includes(input[j]) && input[j] !== ">") {
          j += 1;
        }
        value = input.slice(valueStart, j);
        i = j;
      }
    } else {
      value = ""; // valueless attribute
    }
    // First occurrence wins: libxml2 keeps the first duplicate attribute.
    if (!attrs.some((pair) => pair[0] === name)) {
      attrs.push([name, decodeEntities(value)]);
    }
  }
  return { attrs, selfClosing, pos: i };
}

// The name→id mirror (NAME_ID_MIRROR_ELEMENTS above), applied where
// libxml2 applies it: while the start tag's attribute list is finalized,
// before the element enters the tree and before any auto-close. First
// occurrence wins for a duplicated name (libxml2 keeps the first); the
// mirrored id is appended after the last attribute.
function mirrorNameId(name, attrs) {
  if (!NAME_ID_MIRROR_ELEMENTS.has(name)) {
    return;
  }
  let nameValue = null;
  let hasId = false;
  for (const [attrName, value] of attrs) {
    if (attrName === "name") {
      nameValue = value;
    } else if (attrName === "id") {
      hasId = true;
    }
  }
  if (nameValue !== null && !hasId) {
    attrs.push(["id", nameValue]);
  }
}

// Tokenize the fragment. Tokens:
//   { kind: "start", name, attrs, rawText? }  (rawText present for
//       script/style — their end tag is consumed by the tokenizer)
//   { kind: "end", name }
//   { kind: "text", text }                    (entities decoded)
//   { kind: "comment", text }
function tokenize(input) {
  const tokens = [];
  const len = input.length;
  let pos = 0;
  while (pos < len) {
    if (input[pos] === "<" && isMarkupStart(input, pos)) {
      if (input.startsWith("<!--", pos)) {
        const close = input.indexOf("-->", pos + 4);
        const text =
          close === -1 ? input.slice(pos + 4) : input.slice(pos + 4, close);
        tokens.push({ kind: "comment", text });
        pos = close === -1 ? len : close + 3;
        continue;
      }
      if (input.startsWith("<!", pos) || input.startsWith("<?", pos)) {
        // Bogus markup declaration (e.g. <!DOCTYPE...>): dropped, skipped.
        const close = input.indexOf(">", pos + 2);
        pos = close === -1 ? len : close + 1;
        continue;
      }
      const isEnd = input[pos + 1] === "/";
      const nameStart = pos + (isEnd ? 2 : 1);
      let i = nameStart;
      while (i < len && isNameChar(input[i])) {
        i += 1;
      }
      const name = input.slice(nameStart, i).toLowerCase();
      if (isEnd) {
        const close = input.indexOf(">", i);
        pos = close === -1 ? len : close + 1;
        if (name !== "") {
          tokens.push({ kind: "end", name });
        }
        continue;
      }
      const { attrs, selfClosing, pos: afterTag } = parseAttrs(input, i);
      mirrorNameId(name, attrs);
      pos = afterTag;
      if (RAW_TEXT_ELEMENTS.has(name) && !selfClosing) {
        const { content, pos: afterRaw } = scanRawText(input, pos, name);
        pos = afterRaw;
        tokens.push({ kind: "start", name, attrs, rawText: content });
      } else {
        tokens.push({ kind: "start", name, attrs });
      }
      continue;
    }
    // Char data: accumulate until markup; a "<" that does not start markup
    // stays literal text (libxml2 keeps "a < b" as one text node).
    let text = "";
    let start = pos;
    let i = pos;
    for (;;) {
      const lt = input.indexOf("<", i);
      if (lt === -1) {
        text += input.slice(start);
        pos = len;
        break;
      }
      if (isMarkupStart(input, lt)) {
        text += input.slice(start, lt);
        pos = lt;
        break;
      }
      text += input.slice(start, lt + 1);
      i = lt + 1;
      start = lt + 1;
    }
    tokens.push({ kind: "text", text: decodeEntities(text) });
  }
  return tokens;
}

// ---------------------------------------------------------------------------
// Tree builder (the parse side of Nokogiri::HTML)
// ---------------------------------------------------------------------------

function isBlank(text) {
  for (const ch of text) {
    if (!BLANK_CHARS.includes(ch)) {
      return false;
    }
  }
  return true;
}

// Does a new start tag close the innermost open element? (libxml2's
// implied-end walk: it only ever closes elements listed here, and it stops
// at the first element the new tag does not close — which is why <a> inside
// <b><a> nests rather than closing the outer <a>.)
function closesCurrent(newName, currentName) {
  if (currentName === "p" && P_CLOSERS.has(newName)) {
    return true;
  }
  const closes = AUTOCLOSE[newName];
  return closes !== undefined && closes.includes(currentName);
}

function makeElement(name, attrs) {
  return { type: "element", name, attrs, children: [] };
}

// Parse an HTML fragment the way Nokogiri::HTML(html) does and return the
// <body> element's children (what .css('body').children yields).
function parseBodyChildren(html) {
  const tokens = tokenize(html);
  const body = makeElement("body", []);
  const stack = []; // empty: the fragment has not opened <body> yet (head phase)
  const current = () => stack[stack.length - 1];

  const appendText = (parent, text) => {
    const last = parent.children[parent.children.length - 1];
    if (last !== undefined && last.type === "text") {
      last.text += text; // libxml2 coalesces adjacent character data
    } else {
      parent.children.push({ type: "text", text });
    }
  };

  let inHead = true;
  let skippingTitle = false; // consuming a head-phase <title>...</title>

  for (const tok of tokens) {
    if (skippingTitle) {
      if (tok.kind === "end" && tok.name === "title") {
        skippingTitle = false;
      }
      continue; // head-phase title content never reaches body children
    }

    if (inHead) {
      if (tok.kind === "comment") {
        continue; // comments before the body opens land in <head>
      }
      if (tok.kind === "text") {
        if (isBlank(tok.text)) {
          continue; // areBlanks: blank text in head is dropped
        }
        inHead = false; // non-blank text opens the body
        stack.push(body);
        // fall through: the same token is handled at body level below
      } else if (tok.kind === "start") {
        if (HEAD_ELEMENTS.has(tok.name)) {
          if (tok.name === "title") {
            skippingTitle = true;
          }
          continue; // routed into <head>: never in body children
        }
        inHead = false;
        stack.push(body);
        // fall through
      } else {
        continue; // stray end tag before the body: dropped
      }
    }

    // Body phase.
    if (tok.kind === "text") {
      if (stack.length === 1 && body.children.length === 0) {
        // Text directly at body level with no children yet: areBlanks plus
        // the implied <p> (libxml2's htmlCheckParagraph) — a blank-only run
        // is dropped, and a non-blank run's leading blanks are stripped.
        if (isBlank(tok.text)) {
          continue;
        }
        const stripped = tok.text.replace(/^[ \t\n\r]+/, "");
        const p = makeElement("p", []);
        body.children.push(p);
        stack.push(p);
        appendText(p, stripped);
      } else {
        appendText(current(), tok.text);
      }
    } else if (tok.kind === "comment") {
      current().children.push({ type: "comment", text: tok.text });
    } else if (tok.kind === "end") {
      if (tok.name === "body" || tok.name === "html") {
        continue; // fragments never close the implied body/html
      }
      let match = -1;
      for (let i = stack.length - 1; i >= 1; i -= 1) {
        if (stack[i].name === tok.name) {
          match = i;
          break;
        }
      }
      if (match === -1) {
        continue; // stray end tag: dropped
      }
      stack.length = match; // closes the element and everything above it
    } else {
      // Start tag: the auto-close walk, then push/append.
      while (stack.length > 1 && closesCurrent(tok.name, current().name)) {
        stack.pop();
      }
      if (VOID_ELEMENTS.has(tok.name)) {
        current().children.push(makeElement(tok.name, tok.attrs));
      } else if (RAW_TEXT_ELEMENTS.has(tok.name)) {
        // Content was folded by the tokenizer; no push (its end tag is gone).
        const el = makeElement(tok.name, tok.attrs);
        if (tok.rawText !== undefined && tok.rawText !== "") {
          el.children.push({ type: "text", text: tok.rawText });
        }
        current().children.push(el);
      } else {
        const el = makeElement(tok.name, tok.attrs);
        current().children.push(el);
        stack.push(el);
      }
    }
  }
  return body.children;
}

// ---------------------------------------------------------------------------
// Serializer (the to_xhtml(indent:3, indent_text:" ") side)
// ---------------------------------------------------------------------------

// Text escaping: libxml2 escapes & < > (never quotes) and carries CR over
// as the numeric reference &#13;.
function escapeText(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\r/g, "&#13;");
}

// Attribute-value escaping: quotes are escaped, and control characters
// (tab, newline, CR) become numeric references.
function escapeAttr(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\t/g, "&#9;")
    .replace(/\n/g, "&#10;")
    .replace(/\r/g, "&#13;");
}

function serializeAttrs(node) {
  let out = "";
  for (const [name, value] of node.attrs) {
    const v =
      value === "" && BOOLEAN_ATTRS.has(name) ? name : escapeAttr(value);
    out += " " + name + '="' + v + '"';
  }
  return out;
}

function indent(depth) {
  return INDENT.repeat(depth);
}

// CDATA content: a literal "]]>" cannot appear inside a CDATA section, so
// libxml2 splits it as "]]]]><![CDATA[>".
function cdataWrap(text) {
  return "<![CDATA[" + text.replace(/\]\]>/g, "]]]]><![CDATA[>") + "]]>";
}

// Serialize one node at the given depth. format=true is the element-only
// (indented) context; format=false is the verbatim/inline context a
// mixed-content parent puts its descendants into.
function serializeNode(node, depth, format) {
  if (node.type === "text") {
    return escapeText(node.text);
  }
  if (node.type === "comment") {
    return "<!--" + node.text + "-->";
  }
  const open = "<" + node.name + serializeAttrs(node);
  if (VOID_ELEMENTS.has(node.name)) {
    return open + " />";
  }
  if (
    RAW_TEXT_ELEMENTS.has(node.name) &&
    node.children.length === 1 &&
    node.children[0].type === "text"
  ) {
    // script/style CDATA: on its own lines in format mode, inline otherwise
    // (the observed split: <div>text<script><![CDATA[var x]]></script>tail).
    const cdata = cdataWrap(node.children[0].text);
    if (format) {
      return (
        open + ">\n" + cdata + "\n" + indent(depth) + "</" + node.name + ">"
      );
    }
    return open + ">" + cdata + "</" + node.name + ">";
  }
  if (node.children.length === 0) {
    return open + "></" + node.name + ">"; // non-void empty stays open+close
  }
  if (node.children.some((child) => child.type === "text")) {
    // Mixed content: verbatim — no newlines, no indentation, ever.
    return (
      open +
      ">" +
      node.children
        .map((child) => serializeNode(child, depth + 1, false))
        .join("") +
      "</" +
      node.name +
      ">"
    );
  }
  if (format) {
    // Element-only: "\n" + 3 spaces x (depth+1) before each element child
    // and before the end tag (at the element's own depth); comments (and
    // CDATA) get the "\n" but no indent — the libxml2 serializer quirk.
    const body = node.children
      .map(
        (child) =>
          "\n" +
          (child.type === "element" ? indent(depth + 1) : "") +
          serializeNode(child, depth + 1, true)
      )
      .join("");
    return open + ">" + body + "\n" + indent(depth) + "</" + node.name + ">";
  }
  // Element-only inside a verbatim parent: still inline.
  return (
    open +
    ">" +
    node.children
      .map((child) => serializeNode(child, depth + 1, false))
      .join("") +
    "</" +
    node.name +
    ">"
  );
}

// Serialize body children exactly as NodeSet#to_xhtml(indent:3,
// indent_text:" ") does: each node serialized with the same options and the
// results joined with no separators (top-level elements get no trailing
// newline; newlines in the output come only from preserved text nodes and
// element-only indentation).
function serializeXhtmlChildren(nodes) {
  return nodes.map((node) => serializeNode(node, 0, true)).join("");
}

module.exports = { parseBodyChildren, serializeXhtmlChildren };
