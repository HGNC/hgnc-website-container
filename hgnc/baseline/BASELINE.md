# Jekyll baseline of record — F1 static page-parity gate

This file is the baseline record of the F1 static page-parity gate (`server/hgnc/app/t/static_page_parity.t`). The gate walks the built `dev/` tree (and, from F1 Task 3, the built `dist/` tree) and compares every page byte-for-byte (path set + byte size + SHA-256) against the pinned manifests in this directory (`dev-pages.tsv`, and `dist-pages.tsv` from Task 3). The rows below pin the exact provenance and toolchain the pinned manifests were produced with; live divergence from them is a regeneration trigger (see the regeneration protocol at the end), never a silent re-capture. All values are recorded verbatim as-found.

## Dev baseline — captured 2026-12-08 (F1 Task 2)

| Row of record | Value (as-found) |
| --- | --- |
| Effort-tip SHA built from | `8647e0e7855d7e1d28afdb277c7ec847eb2d3fc9` — `git -C server rev-parse HEAD` at build time (branch `task-F1.2` off `eleventy-swap`) |
| Build command of record | `docker exec hgnc-webserver-dev sh -c 'cd /var/www/hgnc && gulp build-dev'` (in-container only; dev canonicals from container env `CANONICAL_BASE_URL=http://localhost:8079`) |
| Capture date | 2026-12-08 (UTC; build window ~11:37–11:40Z) |
| Manifest | `baseline/dev-pages.tsv` — 193 pages (192 `*.html` + 1 tree-root `robots.txt`), 23842 bytes, 1 `#` comment header + 193 sorted path rows; tool summary line: `wrote baseline/dev-pages.tsv: 193 pages (192 *.html, 1 robots.txt), 23842 bytes, captured from tree dev` |
| Page count as-found | 193 (expected ~192 `*.html` + `robots.txt`; floor ≥150 — as-found is above the floor) |
| Determinism outcome | byte-identical double build: second `gulp build-dev` (exit 0), scratch capture to superproject `.tmp/f1-task2-dev-determinism.tsv` (gitignored), `cmp baseline/dev-pages.tsv ../../.tmp/f1-task2-dev-determinism.tsv` silent, exit 0 |

Pre-capture state (recorded, not repaired): the on-disk `dev/` tree carried mixed build mtimes (`dev/index.html` 2026-12-04 16:18:37, `dev/robots.txt` 2026-11-10 15:44:20) — not guaranteed to be a faithful build of the effort tip. The in-container rebuild above is the act that made it one. Observation from the rebuild: Jekyll re-renders pages every build (fresh `*.html` mtimes) but does not rewrite byte-identical static copies, so `robots.txt` keeps its historical mtime across rebuilds — page bytes, not mtimes, are the parity record, and the double-build `cmp` above is the content-stability evidence.

## Toolchain of record (in-container, `hgnc-webserver-dev`)

- `docker exec hgnc-webserver-dev sh -c 'jekyll -v'` → `jekyll 4.4.1`
- `docker exec hgnc-webserver-dev sh -c 'ruby -v'` → `ruby 3.3.7 (2025-01-15 revision be31f993d7) [aarch64-linux-gnu]`
- `docker inspect --format '{{.Image}}' hgnc-webserver-dev` → `sha256:eb36693e79e315c343e8bd2e7bd97a3c95b6a1ba7be9a59425b988fc432f70a2`

Full `gem list` (verbatim):

```text
abbrev (default: 0.1.2)
addressable (2.9.2)
base64 (default: 0.2.0)
benchmark (default: 0.3.0)
bigdecimal (default: 3.1.5)
bundler (4.0.23, default: 2.5.22)
cgi (default: 0.4.1)
colorator (1.1.0)
concurrent-ruby (1.3.8)
csv (default: 3.2.8)
date (default: 3.3.4)
debug (1.9.2)
delegate (default: 0.3.1)
did_you_mean (1.6.3)
digest (default: 3.1.1)
drb (default: 2.2.0)
em-websocket (0.5.3)
english (default: 0.8.0)
erb (default: 4.0.3)
error_highlight (default: 0.6.0)
etc (default: 1.4.3)
eventmachine (1.2.7)
fcntl (default: 1.1.0)
ffi (1.17.4 aarch64-linux-gnu)
fiddle (default: 1.1.2)
fileutils (default: 1.7.2)
find (default: 0.2.0)
forwardable (default: 1.3.3)
forwardable-extended (2.6.0)
getoptlong (default: 0.2.1)
google-protobuf (4.36.2 aarch64-linux-gnu)
http_parser.rb (0.8.1)
i18n (1.15.2)
io-console (default: 0.7.1)
io-nonblock (default: 0.3.0)
io-wait (default: 0.3.1)
ipaddr (default: 1.2.6)
irb (default: 1.13.1)
jekyll (4.4.1)
jekyll-sass-converter (3.1.0)
jekyll-watch (2.2.1)
json (default: 2.7.2)
kramdown (2.5.2)
kramdown-parser-gfm (1.1.0)
liquid (4.0.4)
listen (3.10.1)
logger (default: 1.6.0)
matrix (0.4.2)
mercenary (0.4.0)
minitest (5.25.4, 5.20.0)
mutex_m (default: 0.2.0)
net-ftp (0.3.4)
net-http (default: 0.4.1)
net-imap (0.4.9.1)
net-pop (0.1.2)
net-protocol (default: 0.2.2)
net-smtp (0.4.0.1)
net-telnet (0.2.0)
nkf (default: 0.1.3)
nokogiri (1.19.6 aarch64-linux-gnu)
observer (default: 0.1.2)
open-uri (default: 0.4.1)
open3 (default: 0.2.1)
openssl (default: 3.2.0)
optparse (default: 0.4.0)
ostruct (default: 0.6.0)
pathname (default: 0.3.0)
pathutil (0.16.2)
power_assert (2.0.3)
pp (default: 0.5.0)
prettyprint (default: 0.2.0)
prime (0.1.2)
prism (default: 0.19.0)
pstore (default: 0.1.3)
psych (default: 5.1.2)
public_suffix (7.0.5)
racc (1.7.3)
rake (13.4.2, 13.2.1, 13.1.0)
rb-fsevent (0.11.2)
rb-inotify (0.11.1)
rbs (3.4.0)
rdoc (default: 6.6.3.1)
readline (default: 0.0.4)
reline (default: 0.5.10)
resolv (default: 0.3.1)
resolv-replace (default: 0.1.1)
rexml (3.4.4, 3.3.9)
rinda (default: 0.2.0)
rouge (4.7.0)
rss (0.3.1)
ruby2_keywords (default: 0.0.5)
rubygems-update (3.6.3)
safe_yaml (1.0.5)
sass-embedded (1.107.1 aarch64-linux-gnu)
sdbm (1.0.0)
securerandom (default: 0.3.1)
set (default: 1.1.0)
shellwords (default: 0.2.0)
singleton (default: 0.2.0)
stringio (default: 3.1.1)
strscan (default: 3.0.9)
syntax_suggest (default: 2.0.1)
syslog (default: 0.1.2)
tempfile (default: 0.2.1)
terminal-table (3.0.2)
test-unit (3.6.2, 3.6.1)
time (default: 0.3.0)
timeout (default: 0.4.1)
tmpdir (default: 0.2.0)
tsort (default: 0.2.0)
typeprof (0.21.9)
un (default: 0.3.0)
unicode-display_width (2.6.0)
uri (default: 0.13.1)
weakref (default: 0.1.3)
webrick (1.8.1)
xmlrpc (0.3.3)
yaml (default: 0.3.0)
zlib (default: 3.1.1)
```

## Regeneration protocol (summary)

A regeneration is its own single commit on the effort branch — `chore(baseline): regenerate Jekyll baseline (<trigger>)` — touching only `baseline/` files; the gate file is never touched by a regen. Triggers: Jekyll-side drift (live `jekyll -v` / `gem list` / container image ID diverging from this file) or content landing on the effort branch. Regen procedure: re-run the build command of record in-container (exit 0), then from `server/hgnc`: `perl baseline/capture-manifest.pl dev baseline/dev-pages.tsv --regen` (the tool refuses to overwrite without `--regen`), re-verify the double-build determinism `cmp`, and update this file's rows to the new as-found values in the same commit. A regeneration must also re-run the F2b golden capture in-container (`sh test/golden/capture.sh real`) so `test/fixtures/` and its manifest stay in lockstep with the regenerated baseline.

## R6 regeneration — robots.txt www backport (2026-12-16, Task F3.1)

| Row of record | Value (as-found) |
| --- | --- |
| Trigger | user decision (a) 2026-12-16 — the site-maps F10 R14c backport landing in the source: `app/robots.txt` written to EXACTLY the promoted `3eeeefbcd:robots.txt` bytes (49 B `Sitemap: https://genenames.org/sitemap-index.xml` → 53 B `Sitemap: https://www.genenames.org/sitemap-index.xml`, sha256 `738e05351c6153f5ddf91022d0211c87949a4de107890bc78624ce4d66ef856a`; `cmp` against `git -C server/hgnc/dist show 3eeeefbcd:robots.txt` silent) |
| Effort-tip SHA at regen | branch `task-F3.1` off `eleventy-swap`, tip `1796fd8` — as-found at regen: commit 1's `hgnc/app/robots.txt` present as a working-tree edit (the worker reports without committing; the user commits from the pm's message file); no SHA invented |
| Build of record (R6 procedure step 1) | `docker exec hgnc-webserver-dev sh -c 'cd /var/www/hgnc && gulp build-dev'` — exit 0 (`Finished 'build-dev' after 11 s`); `cmp hgnc/app/robots.txt hgnc/dev/robots.txt` silent (Eleventy passthrough, `.eleventy.js:71`); `:8079/robots.txt` = the www line; dev canonicals intact (`dev/index.html` canonical `http://localhost:8079/`); dist verified clean @ `3eeeefbcd` BEFORE the build |
| Dev regen command (R6 procedure step 2) | from `server/hgnc`: `perl baseline/capture-manifest.pl --regen dev baseline/dev-pages.tsv` — exit 0 (the writer scans `@ARGV` for `--regen` anywhere; the unmodified tool, never hand-edited) |
| Tool summary line | `wrote baseline/dev-pages.tsv: 193 pages (192 *.html, 1 robots.txt), 23842 bytes, captured from tree dev` |
| `dev-pages.tsv` sha256 before → after | `b76d8f5626a9de7408ec4ac1e8d2b5b44c354de21822ced520920ce5440fd2fb` → `0bfc3d2e6a97d72bee6812430cbfe8919a009e318be825b313d2d93d22205aa2` (23842 bytes before and after; `git -C server diff --numstat 1796fd8 -- hgnc/baseline/dev-pages.tsv` → `1\t1`) |
| One-row diff verbatim | `-robots.txt\t49\t9a850f26f27555d67b0fe7d49f0833d59bf4c65939379546745a280b4f307887` / `+robots.txt\t53\t738e05351c6153f5ddf91022d0211c87949a4de107890bc78624ce4d66ef856a` — the ONLY row that moved; 192/192 `*.html` rows byte-identical to the F2b-ship capture, so cross-build determinism is re-proven by the regen itself (no second `build-dev` was run — the task allows exactly one) |
| RED TAP tail (gate before the regen) | `prove -lv t/static_page_parity.t` exit 1: `#   Failed test 'page parity: robots.txt'` / `#     Structures begin differing at:` / `#          $got->[0] = '53'` / `#     $expected->[0] = '49'` / `# Looks like you failed 1 test of 193.` … `not ok 181 - page parity: robots.txt` … `not ok 8 - page parity: byte size and sha256 match for every page` … `Failed 1/8 subtests` / `Files=1, Tests=8` / `Result: FAIL` — red on exactly `robots.txt` (192/193 inner ok, all `*.html`) |
| GREEN TAP tail (gate after the regen) | `prove -lv t/static_page_parity.t` exit 0: `ok 8 - page parity: byte size and sha256 match for every page` / `1..8` / `ok` / `All tests successful.` / `Files=1, Tests=8` / `Result: PASS` — 8/8 top-level, 193/193 inner `ok` (192 `*.html` + `robots.txt`); full suite `prove -l t/*.t` → `Files=7, Tests=39` / `Result: PASS` |
| Golden lockstep (C-15) | `docker exec hgnc-webserver-dev sh -c 'cd /var/www/hgnc && sh test/golden/capture.sh real'` — exit 0; tail: `wrote /tmp/f2b-golden/pages.tsv: 185 pages (184 *.html, 1 robots.txt), 22996 bytes, captured from tree /tmp/f2b-golden/out` / `FAITHFUL: scratch Jekyll build == baseline/dev-pages.tsv minus the 8 gulp-copied fonts/ pages` / `markdown pairs: 181 (source.md + expected.html per converted document)` / `toc invocations: 141 input.html, 30 expected.html (changed), 111 identity (input-only)` / `manifest: 825 rows over test/fixtures/ (incl. the comment header)`; `git -C server status --porcelain -- hgnc/test/fixtures` EMPTY — byte-identical fixtures, no diff |
| Dist-manifest disposition | `dist-pages.tsv` is not row-patched; it is re-pinned whole in Task F3.2 as the NL-D1-masked Jekyll reference — F3 spec C-5/C-6; its 49 B row is stale-by-record until then; no dist build ran (R6W.4). As-found: `git -C server diff 1796fd8 -- hgnc/baseline/dist-pages.tsv` empty — byte-identical (C-16) |
| Class-(ii) note | the F1 Task-3 cross-check class (ii) (robots.txt www line, dist-repo-side only) is closed by this backport — no longer a source/production divergence: source = promoted = 53 B / `738e05351c6153f5ddf91022d0211c87949a4de107890bc78624ce4d66ef856a` |
| Capture date | 2026-12-16 (UTC) |
| Gate file untouched | `app/t/static_page_parity.t` and `baseline/capture-manifest.pl` never edited (R4) — the frozen gate observed the RED; the unmodified writer produced the GREEN |

## Dist baseline — captured 2026-12-08 (F1 Task 3)

| Row of record | Value (as-found) |
| --- | --- |
| Effort-tip SHA built from | `2a5ce8e8d7bca04c7aaa338af9b18c47763d5942` — `git -C server rev-parse HEAD` at build time (branch `task-F1.3` off `eleventy-swap`) |
| Build command of record | `docker exec hgnc-webserver-dev sh -c 'cd /var/www/hgnc && gulp build-dist'` (in-container only, no env prefix — prod canonicals `https://www.genenames.org`; the dist chain needs no `CANONICAL_BASE_URL`) |
| Capture date | 2026-12-08 (UTC; build window ~12:15–12:16Z) |
| Manifest | `baseline/dist-pages.tsv` — 193 pages (192 `*.html` + 1 tree-root `robots.txt`), 23839 bytes, 1 `#` comment header + 193 sorted path rows; tool summary line: `wrote baseline/dist-pages.tsv: 193 pages (192 *.html, 1 robots.txt), 23839 bytes, captured from tree dist` |
| Page count as-found | 193 (the same page set as the dev baseline: 192 `*.html` + `robots.txt`) |
| Dist gate self-check (env-switch reuse) | from `server/hgnc/app`: `STATIC_PAGE_PARITY_TREE=../dist STATIC_PAGE_PARITY_MANIFEST=../baseline/dist-pages.tsv prove -lv t/static_page_parity.t` — PASS, 8/8 tests, every one of the 193 pages listed passing, run ONCE against the freshly built dist tree BEFORE the dist restore (the env-switch reuse F3 will formalize) |
| Cross-check vs promoted tip | promoted-scratch manifest captured from the pre-verified-clean dist repo @ `3eeeefbcd` BEFORE the build — from `server/hgnc`: `perl baseline/capture-manifest.pl dist ../../.tmp/f1-dist-promoted.tsv` (superproject `.tmp/`, gitignored); TSV line diff against the committed manifest: page sets identical (193 pages each, 0 path-set members — no page in one manifest and not the other); byte sizes identical for every `*.html` page; only `robots.txt` differs in size (49 fresh vs 53 promoted) |
| Cross-check class (i) — cacheBust timestamps | 192 pages (every `*.html`): same byte size, different SHA-256 — the dist chain's `cacheBust` task (`gulp-cachebust`, `type: "timestamp"`, `dist/**/*.html`) embeds a 13-digit `?t=<ms>` timestamp on asset URLs, so every rebuild rewrites those positions; divergence proven confined to exactly those positions (mask-compare of every page's fresh bytes against its promoted bytes recovered from the dist repo's git object store @ `3eeeefbcd`; sample: `index.html` `?t=1796293908019` promoted vs `?t=1796732141000` fresh) |
| Cross-check class (ii) — robots.txt www line | 1 page (`robots.txt`): fresh 49 bytes = `Sitemap: https://genenames.org/sitemap-index.xml` (source `app/robots.txt`, non-www) vs promoted 53 bytes = `Sitemap: https://www.genenames.org/sitemap-index.xml` (the site-maps F10 R14c patch landed on the dist-repo side only, never the source — recorded, not normalized) |
| Cross-check beyond the two expected classes | none — 0 pages (no path-set members, no other content class) |
| Mid-task R5a red (R6W.4, expected, recorded not repaired) | while `dev/` carried prod canonicals after `build-dist` (before the `build-dev` rebuild): `prove -l t/*.t` FAIL — `t/static_canonical_header.t` (Failed test 4), `t/static_canonical_html.t` (Failed test 3; got `https://www.genenames.org/about/…` vs expected `http://localhost:8079/about/…`), `t/static_page_parity.t` (Failed test 8; 180/193 dev pages differ) |
| Dist repo restore (from the superproject root) | `git -C server/hgnc/dist reset --hard 3eeeefbcd692b874c356c6865ef9ba558f212254` + `git -C server/hgnc/dist clean -fd` (exit 0 each; the `clean` removed the Jekyll-copied `dist/t/static_page_parity.t` — the known `app/t/` build-copy quirk; the promoted tip carries no `t/` *(corrected 2026-12-16, F3: 6 `.t` files ARE tracked at `3eeeefbcd` — `git ls-tree`; the 7th is the build's transient copy)*); post-restore: HEAD `3eeeefbcd`, empty porcelain |
| Dev rebuild (R6W.4 close-out) | `docker exec hgnc-webserver-dev sh -c 'cd /var/www/hgnc && gulp build-dev'` (exit 0) — dev canonicals restored on `:8079`; full suite green again: `prove -l t/*.t` → `Files=7, Tests=39 … Result: PASS` |
| R5c count of record — group-canonical | `node scripts/r5c/group-canonical.mjs` → `== R5c group-canonical: 7/7 cases passed ==` / `== R5c group-canonical: all cases green ==` |
| R5c count of record — symbol-canonical | `node scripts/r5c/symbol-canonical.mjs` → `== R5c symbol-canonical: 12/12 cases passed ==` / `== R5c symbol-canonical: all cases green ==` |
| R5c count of record — f6-path-urls | `node scripts/r5c/f6-path-urls.mjs` → `== F6 f6-path-urls: 16/16 cases passed ==` / `== F6 f6-path-urls: all cases green ==` |
| R5c count of record — f11-genegroup-path-urls | `node scripts/r5c/f11-genegroup-path-urls.mjs` → `== F11 f11-genegroup-path-urls: 15/15 cases passed ==` / `== F11 f11-genegroup-path-urls: all cases green ==` |

Dist-baseline note: `dist-pages.tsv` pins the REGENERATED dist output (the F1 spec decision "Dist baseline = regenerated, not the promoted tip"), so the promoted tip's cacheBust timestamps and its R14c-patched `robots.txt` www-line are deliberately absent from it. Unlike the dev baseline, the dist tree is nondeterministic BY MECHANISM (`cacheBust: type "timestamp"` rewrites every `dist/**/*.html` asset URL per build) — there is deliberately no dist double-build determinism check; the promoted-tip cross-check classes above are the provenance record. F3 commissions the dist assertion (same gate, second manifest) against this baseline of record; the divergence classes are recorded, never normalized.
