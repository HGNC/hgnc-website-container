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

Dist-baseline note: `dist-pages.tsv` pins the REGENERATED dist output (the F1 spec decision "Dist baseline = regenerated, not the promoted tip"), so the promoted tip's cacheBust timestamps and its R14c-patched `robots.txt` www-line are deliberately absent from it. Unlike the dev baseline, the dist tree is nondeterministic BY MECHANISM (`cacheBust: type "timestamp"` rewrites every `dist/**/*.html` asset URL per build) — there is deliberately no dist double-build determinism check; the promoted-tip cross-check classes above are the provenance record. F3 commissions the dist assertion (same gate, second manifest) against this baseline of record; the divergence classes are recorded, never normalized. *(Appended 2026-12-16, F3 Task 2: the dist assertion of record is the NL-D1-masked env-switched invocation of this gate — STATIC_PAGE_PARITY_TREE=<NL-D1-masked scratch copy of dist/> STATIC_PAGE_PARITY_MANIFEST=../baseline/dist-pages.tsv, run from server/hgnc/app, → 8/8 — and dist-pages.tsv is now the NL-D1-masked Jekyll reference, re-pinned whole from the masked promoted tip 3eeeefbcd; see the "Dist drive — F3" section below.)*

## Dist drive — F3 (2026-12-16, Task F3.2)

| Row of record | Value (as-found) |
| --- | --- |
| Effort-tip SHA built from | `043ffbedc5d03f901c5b06e6849ab05cf350d4ab` — `git -C server rev-parse HEAD` at drive time (branch `task-F3.2`, off the post-Task-1 `eleventy-swap` tip); as-found at drive: the step-2 re-pin of `hgnc/baseline/dist-pages.tsv` was present as an uncommitted working-tree edit (the re-pin precedes the drive by design — the F3 Task-2 leg order); the worker reports without committing, the user commits from the pm's message file |
| Build command of record | `docker exec hgnc-webserver-dev sh -c 'cd /var/www/hgnc && gulp build-dist'` — in-container only, NO env prefix (C-8); exit 0, `Finished 'build-dist' after 52 s`; the FIRST drive of the F2a-swapped Eleventy chain — zero `gulpfile.js`/`.eleventy.js` code needed (C-1 held: a drive failure would have been a STOP-and-report, never a patch); in-container log `/tmp/f3-t2-build-dist.log`, `tail -n 5` verbatim: `[16:25:10] Finished 'uglifyJS' after 30 s` / `[16:25:10] Finished 'cacheBust' after 30 s` / `[16:25:10] Starting 'apacheUp'...` / `[16:25:10] Finished 'apacheUp' after 85 ms` / `[16:25:10] Finished 'build-dist' after 52 s`; `grep -ci "^Jekyll:" /tmp/f3-t2-build-dist.log` → `0` — no Jekyll log lines, the swap is complete on the dist chain too |
| Container env at drive | exactly one `CANONICAL_BASE_URL=http://localhost:8079` (env count → `1`), no `CANONICAL_BASE_URL_PROD` (env count → `0`) — the no-prefix drive is itself a negative-path exercise of the three-layer dist-inheritance firewall (C-8) |
| Capture/scratch files (superproject `.tmp/`, gitignored, host-only; never inside `server/`) | `f3-dist-promoted.tsv` (raw promoted capture, BEFORE the build — tool summary: `wrote ../../.tmp/f3-dist-promoted.tsv: 193 pages (192 *.html, 1 robots.txt), 23839 bytes, captured from tree dist`), `f3-dist-promoted-masked/` (NL-D1-masked page-only copy of the promoted tip — the re-pin source tree), `f3-dist-pages-before.tsv` (pre-re-pin manifest copy), `f3-dist-fresh.tsv` (raw fresh capture, post-build — tool summary: `wrote ../../.tmp/f3-dist-fresh.tsv: 193 pages (192 *.html, 1 robots.txt), 23839 bytes, captured from tree dist`), `f3-dist-rawdiff.txt` (promoted-vs-fresh row diff), `f3-dist-masked/` (NL-D1-masked page-only copy of the F3 build — the dist-assertion tree), `f3-dist-footprint.txt` (dist porcelain, 206 lines) |
| Raw cross-check (promoted tip `3eeeefbcd` vs the fresh F3 build) | path sets identical — 193/193 pages, `comm -3` of the sorted path columns → 0 members either way; exactly 192 differing row-pairs, every one `*.html` with path+size equal on both sides — class (i): 192 html size-equal/SHA-differ (the `cacheBust` mechanism; `diff` rc 1, 192 `^<` + 192 `^>` lines, the rawdiff's path+size sides sort-equal, 0 robots lines); class (ii) CLOSED — robots 53 = 53: both captures pin `robots.txt 53 738e05351c6153f5ddf91022d0211c87949a4de107890bc78624ce4d66ef856a`, `cmp dist/robots.txt app/robots.txt` silent; sample: `index.html` `?t=1796293908019` (promoted) vs `?t=1797438283839` (fresh F3 build) — both 13-digit; beyond the frozen classes: none (Verify 2.4 → `T2-RAW-PROFILE-OK`) |
| Raw-form invocation profile (the RED of record — a recorded profile, NOT the parity gate; C-4) | from `server/hgnc/app`: `STATIC_PAGE_PARITY_TREE=../dist STATIC_PAGE_PARITY_MANIFEST=../baseline/dist-pages.tsv prove -lv t/static_page_parity.t` → exit 1; TAP tail verbatim: `t/static_page_parity.t (Wstat: 256 Tests: 8 Failed: 1)` / `  Failed test:  8` / `  Non-zero exit status: 1` / `Files=1, Tests=8,  0 wallclock secs ( 0.02 usr  0.01 sys + 0.05 cusr  0.02 csys = 0.10 CPU)` / `Result: FAIL`; shape: `ok 7 - page set: tree and manifest name the same pages`, `not ok 8 - page parity: byte size and sha256 match for every page`, 192 inner `not ok … page parity: <path>.html`, 0 inner `ok … *.html`, `    ok 181 - page parity: robots.txt` (the re-pinned robots row holds on the real build), 192 `$got->[1]` diag lines and 0 `$got->[0]` — the SHA index only, sizes equal (sample: `#          $got->[1] = '33b17806a0014bc9e07f90192024a67d401d467fc161edd1e02713b2db24d10a'`); TAP at host `/tmp/f3-t2-raw-gate.tap` |
| NL-D1 — the normalization-list entry (PRD R5, declared in the F3 spec; user decision (A) 2026-12-16; C-5) | name NL-D1 (cacheBust timestamp mask); transform: in `dist/**/*.html` only, every match of `\?t=[0-9]{13}` → `?t=0000000000000` (13 zeros — size-neutral, so manifest sizes stay raw byte sizes; epoch-ms 0 can never be emitted by `new Date().getTime()`); scope: `?t=` tokens on `*.html` pages only (CDN/`//` URLs are never stamped — C-3); token form: exactly 13 digits (`\?t=[0-9]{13}`); applied host-side with `perl -pi -e 's/\?t=[0-9]{13}/?t=0000000000000/g'` to page-only scratch copies under the superproject `.tmp/` — never to the real `dist/` tree, never to a manifest by hand; survivor check of record (both masked trees): the `grep -rhoE '\?t=[0-9]{13}'` output filtered by `grep -vc '^?t=0000000000000$'` → 0 — 401/401 tokens masked, 0 non-masked survivors, 193/193 sizes unchanged |
| The re-pin (R6 protocol; the unmodified writer's act — never a hand edit, never a splice) | command (from `server/hgnc`): `cp baseline/dist-pages.tsv ../../.tmp/f3-dist-pages-before.tsv && perl baseline/capture-manifest.pl --regen ../../.tmp/f3-dist-promoted-masked baseline/dist-pages.tsv` — the whole file written by the unmodified tool; tool summary verbatim: `wrote baseline/dist-pages.tsv: 193 pages (192 *.html, 1 robots.txt), 23839 bytes, captured from tree ../../.tmp/f3-dist-promoted-masked`; `dist-pages.tsv` sha256 before → after: `08c67d560d855a0f120e778f4b9717edead01a9289f4616648b4659016931377` → `06a57b893e13de8a10a56ff8d68e17990c7d6f00544ee41a33c85cfb1d14bb28` (23839 bytes before and after — size-neutral); path+size invariant: the 192 `*.html` rows' path+size columns equal the before-copy on every row — only the robots row's size changes (49 → 53, sha `9a850f26f27555d67b0fe7d49f0833d59bf4c65939379546745a280b4f307887` → `738e05351c6153f5ddf91022d0211c87949a4de107890bc78624ce4d66ef856a`); `git -C server diff --numstat -- hgnc/baseline/dist-pages.tsv` → `193\t193` (193 rows move: 192 masked SHAs + the robots row); Jekyll-derived: captured from the masked promoted tip `3eeeefbcd`, ≡ the F1 Jekyll build modulo `?t=` — F1 Task 3 class (i); the pin is Jekyll-derived regardless of what the drive shows (C-6) |
| Verify 2.2 amendment of record | the spec's Verify 2.2 NL-D1 survivor check was amended 2026-12-16 (user-approved) BEFORE the re-pin ran — the original `wc -l` form counted the mask output itself (401 on the spec dry-run tree `.tmp/f3-spec-dryrun/promoted-masked`, never 0); the Verify-2.7 `grep -vc '^?t=0000000000000$'` form is of record (`.ai/specs/f3-dist-parity.md:198`, substitution `198c198`, line count 237 unchanged); Verify 2.2 as run → two `wrote … 193 pages` lines + `T2-REPIN-OK`; the only further as-run deviation (disclosed): the spec idiom's `rm -rf "$S"` scratch reset → `test ! -e "$S"` — this runtime blocks unconfirmed recursive deletes and the scratch was pre-verified absent, so the reset was a no-op (the same substitution in Verify 2.7) |
| Dist assertion — GREEN (the parity proof; the F1.3 env-switch reuse formalized) | the NL-D1 idiom over the fresh F3 build (`S=../../.tmp/f3-dist-masked`: page-only copy of `dist/` + the mask; survivor check → 0), then from `server/hgnc/app`: `STATIC_PAGE_PARITY_TREE=../../../.tmp/f3-dist-masked STATIC_PAGE_PARITY_MANIFEST=../baseline/dist-pages.tsv prove -lv t/static_page_parity.t` → exit 0; TAP tail verbatim: `ok 8 - page parity: byte size and sha256 match for every page` / `1..8` / `ok` / `All tests successful.` / `Files=1, Tests=8,  0 wallclock secs ( 0.01 usr  0.01 sys + 0.04 cusr  0.02 csys = 0.08 CPU)` / `Result: PASS` — 8/8 top-level, 193/193 inner `ok` (192 `*.html` + `robots.txt`); the inner `    ok 181 - page parity: robots.txt` re-verifies the re-pinned robots row against the built output; TAP at host `/tmp/f3-t2-masked-gate.tap` |
| cacheBust census on the fresh build | 401 `?t=` tokens across 192 `*.html` files (192/192 pages carry a 13-digit `?t=` — the E5 freshness mechanism is live on every page); 0 non-13-digit forms (the `\?t=[0-9]+` census minus the 13-digit form → 0); 122 distinct values — the values are the sanctioned nondeterminism (C-3) |
| Firewall on the artifact | 0 files matching `localhost:8079` under `dist/**/*.html` (file count → 0); `dist/index.html` canonical verbatim: `<link rel="canonical" href="https://www.genenames.org/" />` (Verify 2.8 → `T2-CACHEBUST-LIVE-FIREWALL-HOLDS`) |
| Dist footprint (deploy shape; non-page ` M` recorded, not gated) | `git -C dist status --porcelain > ../../.tmp/f3-dist-footprint.txt` → 206 lines: 0 ` D` (no tracked file dropped by the build); exactly 192 ` M *.html` (the page set); 13 non-page ` M` (minified js: `js/custom-downloads-bf.js`, `js/default-bf.js`, `js/download-files-bf.js`, `js/error-bf.js`, `js/feedback-bf.js`, `js/genegroup-bf.js`, `js/hcop-bf.js`, `js/home-bf.js`, `js/request-symbol-bf.js`, `js/search-bf.js`, `js/specialist-advisors-bf.js`, `js/symbol-checker-bf.js`, `js/symbol-report-bf.js`); `??` exactly `t/static_page_parity.t` (the known build transient — `.eleventy.js:72` passes `t/**` through; Task 3's `clean -fd` removes it); the full file verbatim below |
| `:8080` smoke (before the restore; the F3 build served) | `200 http://localhost:8080/` + `200 http://localhost:8080/news/announcements/2017/09/27/genenames-is-now-https-compliant/`; home: `<title>Home | HUGO Gene Nomenclature Committee</title>` + `<link rel="canonical" href="https://www.genenames.org/" />`; dated page: `<title>genenames.org is now HTTPS compliant | HUGO Gene Nomenclature Committee</title>` + `<link rel="canonical" href="https://www.genenames.org/news/announcements/2017/09/27/genenames-is-now-https-compliant/" />`; `curl -fsS http://localhost:8080/robots.txt` byte-equal to `app/robots.txt` (`cmp -` silent) (Verify 2.9 → `T2-SMOKE-8080-OK`; smoke log host `/tmp/f3-t2-smoke.txt`) |
| Firewall negative path (TE-P3-5 re-driven) | with the container env still carrying exactly `CANONICAL_BASE_URL=http://localhost:8079` (count 1) and no `CANONICAL_BASE_URL_PROD`: `docker exec hgnc-webserver-dev sh -c 'cd /var/www/hgnc && gulp eleventyDist'` → the `grep -m1 "rel=\"canonical\" href=\"https://www.genenames.org/\"" dev/index.html` check prints `<link rel="canonical" href="https://www.genenames.org/" />`; `localhost:8079` absent from `dev/index.html` and from every `server/hgnc/dev/**/*.html` (file count → 0) (Verify 2.10 → `T2-NEGATIVE-PATH-OK`; in-container log `/tmp/f3-t2-negpath.log`); `dev/` left prod-canonical — the R6W.4 intermediate is this task's stated end state; Task 3 owns the `build-dev` restore (no `build-dev`, no restore ran here) |
| Frozen surfaces and golden disposition | gate file untouched — `app/t/static_page_parity.t` and `baseline/capture-manifest.pl` never edited (R4; the dist assertion adds an invocation and a regenerated manifest, not a gate edit); no `gulpfile.js`/`.eleventy.js`/`eleventy/**` change (C-1); golden re-capture not applicable (no dev-baseline change — spec C-15); `mysql` untouched; nothing pushed; no restore, no `build-dev` (Task 3's acts); the dist sub-repo's recorded pointer is untouched — only its working tree is the build |

Dist footprint verbatim (`git -C dist status --porcelain`, 206 lines):

```text
 M about/confidentiality/index.html
 M about/guidelines/index.html
 M about/hgnc-collaborations/index.html
 M about/index.html
 M about/license/index.html
 M about/meetings/index.html
 M about/meetings/orthologous-transcriptome-meeting/index.html
 M about/naming-flowcharts/index.html
 M about/old-guidelines/index.html
 M about/pjm/index.html
 M about/privacy/index.html
 M about/privacy/requests-feedback/index.html
 M about/publications/index.html
 M about/sab/iac/index.html
 M about/sab/index.html
 M about/specialist-advisors/index.html
 M about/team/index.html
 M about/workshops/GNAS2009/index.html
 M about/workshops/INW/index.html
 M about/workshops/INW2/index.html
 M about/workshops/ashg-nw-gene-nomenclature-workshop/index.html
 M about/workshops/ashg01-nw-gene-nomenclature-workshop/index.html
 M about/workshops/cnv-gene-nomenclature-helsinki-workshop/index.html
 M about/workshops/hgm01-nw-gene-nomenclature-workshop/index.html
 M about/workshops/index.html
 M about/workshops/virtual-gene-nomenclature-workshop/index.html
 M contact/feedback/index.html
 M contact/index.html
 M contact/request/index.html
 M data/gene-symbol-report/index.html
 M data/genegroup/index.html
 M download/archive/index.html
 M download/archive/monthly/json/index.html
 M download/archive/monthly/tsv/index.html
 M download/archive/quarterly/json/index.html
 M download/archive/quarterly/tsv/index.html
 M download/custom/index.html
 M download/gene-groups/index.html
 M download/hcop/tsv/index.html
 M download/index.html
 M download/statistics-and-files/index.html
 M errors/404/index.html
 M errors/500/index.html
 M fonts/ebi/EBI-Chemistry/index.html
 M fonts/ebi/EBI-Conceptual/index.html
 M fonts/ebi/EBI-FileFormats/index.html
 M fonts/ebi/EBI-Functional/index.html
 M fonts/ebi/EBI-Generic/index.html
 M fonts/ebi/EBI-SocialMedia/index.html
 M fonts/ebi/EBI-Species/index.html
 M fonts/icons-available/index.html
 M help/biomart/index.html
 M help/browser/index.html
 M help/custom-downloads/index.html
 M help/faq/index.html
 M help/genegroup/index.html
 M help/hcop/index.html
 M help/index.html
 M help/multi-symbol-checker/index.html
 M help/request-symbol/index.html
 M help/rest/index.html
 M help/search/index.html
 M help/statistics-and-downloads/index.html
 M help/symbol-report/index.html
 M index.html
 M js/custom-downloads-bf.js
 M js/default-bf.js
 M js/download-files-bf.js
 M js/error-bf.js
 M js/feedback-bf.js
 M js/genegroup-bf.js
 M js/hcop-bf.js
 M js/home-bf.js
 M js/request-symbol-bf.js
 M js/search-bf.js
 M js/specialist-advisors-bf.js
 M js/symbol-checker-bf.js
 M js/symbol-report-bf.js
 M news/announcements/2011/12/09/A-variant-of-the-CYP27B1-gene-is-linked-to-multiple-sclerosis/index.html
 M news/announcements/2012/02/09/Further-success-with-RPE65-gene-therapy/index.html
 M news/announcements/2012/02/20/Circadian-control-of-TLR9-activity-affects-immune-response/index.html
 M news/announcements/2012/02/28/Rare-disease-day/index.html
 M news/announcements/2012/03/26/IFITM3-is-linked-to-influenza-virus-susceptibility/index.html
 M news/announcements/2012/05/01/ATM-methylation-status-may-help-predict-breast-cancer-cases/index.html
 M news/announcements/2012/05/09/SRGAP2-paralog-has-been-linked-to-human-brain-development/index.html
 M news/announcements/2012/05/25/KATNAL1-has-a-role-in-spermiogenesis/index.html
 M news/announcements/2012/07/06/GNL3-is-associated-with-osteoarthritis/index.html
 M news/announcements/2012/07/09/TNFRSF1A-variant-explains-failed-multiple-sclerosis-drug/index.html
 M news/announcements/2012/08/06/dcn-is-linked-to-prostate-cancer/index.html
 M news/announcements/2012/09/14/genes-influence-face-shape/index.html
 M news/announcements/2012/09/25/park2-associated-age-related-back-pain/index.html
 M news/announcements/2012/11/27/syngap1-mutation-affects-brain-development/index.html
 M news/announcements/2012/12/19/tbx18-gene-therapy-heart/index.html
 M news/announcements/2013/03/27/snx27-protein-and-down-syndrome/index.html
 M news/announcements/2013/05/22/new-slc-links/index.html
 M news/announcements/2014/01/08/new-features/index.html
 M news/announcements/2014/02/07/multiple-omim-ids/index.html
 M news/announcements/2014/03/13/new-references-section/index.html
 M news/announcements/2014/07/17/multi-homologs-per-species/index.html
 M news/announcements/2014/07/21/HCOP-v2-released/index.html
 M news/announcements/2015/01/28/new-gene-families/index.html
 M news/announcements/2015/10/30/New-results-towards-gene-therapy-from-a-dog-model-of-Duchenne-muscular-dystrophy/index.html
 M news/announcements/2016/10/12/announcing-the-Vertebrate-Gene-Nomenclature-Committee/index.html
 M news/announcements/2017/01/11/HGNC-gene-names-are-now-in-RNAcentral/index.html
 M news/announcements/2017/03/10/RNAcentral-IDs-are-now-in-genenames/index.html
 M news/announcements/2017/08/21/new-species-data-in-VGNC/index.html
 M news/announcements/2017/09/27/genenames-is-now-https-compliant/index.html
 M news/announcements/2018/05/30/new-species-data-available-in-HCOP/index.html
 M news/announcements/2018/05/30/new-website-to-be-released/index.html
 M news/announcements/2020/02/26/Alliance-of-Genomic-Resources-cross-references-now-in-REST/index.html
 M news/announcements/index.html
 M news/index.html
 M news/newsletters/2000/07/01/Nome-News-Issue-1/index.html
 M news/newsletters/2000/09/01/Nome-News-Issue-2/index.html
 M news/newsletters/2000/11/01/Nome-News-Issue-3/index.html
 M news/newsletters/2001/01/05/Nome-News-Issue-4/index.html
 M news/newsletters/2001/03/01/Nome-News-Issue-5/index.html
 M news/newsletters/2001/05/01/Nome-News-Issue-6/index.html
 M news/newsletters/2001/07/01/Nome-News-Issue-7/index.html
 M news/newsletters/2001/09/01/Nome-News-Issue-8/index.html
 M news/newsletters/2001/11/01/Nome-News-Issue-9/index.html
 M news/newsletters/2002/01/05/Nome-News-Issue-10/index.html
 M news/newsletters/2002/03/01/Nome-News-Issue-11/index.html
 M news/newsletters/2002/05/01/Nome-News-Issue-12/index.html
 M news/newsletters/2002/07/01/Nome-News-Issue-13/index.html
 M news/newsletters/2002/09/01/Nome-News-Issue-14/index.html
 M news/newsletters/2002/11/01/Nome-News-Issue-15/index.html
 M news/newsletters/2003/01/05/Nome-News-Issue-16/index.html
 M news/newsletters/2003/03/01/Nome-News-Issue-17/index.html
 M news/newsletters/2003/05/01/Nome-News-Issue-18/index.html
 M news/newsletters/2003/07/01/Nome-News-Issue-19/index.html
 M news/newsletters/2003/09/01/Nome-News-Issue-20/index.html
 M news/newsletters/2003/11/01/Nome-News-Issue-21/index.html
 M news/newsletters/2004/01/05/Nome-News-Issue-22/index.html
 M news/newsletters/2004/03/01/Nome-News-Issue-23/index.html
 M news/newsletters/2004/05/01/Nome-News-Issue-24/index.html
 M news/newsletters/2004/07/01/Nome-News-Issue-25/index.html
 M news/newsletters/2004/09/01/Nome-News-Issue-26/index.html
 M news/newsletters/2004/11/01/Nome-News-Issue-27/index.html
 M news/newsletters/2005/01/05/Nome-News-Issue-28/index.html
 M news/newsletters/2005/03/01/Nome-News-Issue-29/index.html
 M news/newsletters/2005/05/01/Nome-News-Issue-30/index.html
 M news/newsletters/2005/07/01/Nome-News-Issue-31/index.html
 M news/newsletters/2005/09/01/Nome-News-Issue-32/index.html
 M news/newsletters/2005/11/01/Nome-News-Issue-33/index.html
 M news/newsletters/2006/01/05/Nome-News-Issue-34/index.html
 M news/newsletters/2006/04/01/Nome-News-Issue-35/index.html
 M news/newsletters/2006/06/01/Nome-News-Issue-36/index.html
 M news/newsletters/2006/08/01/Nome-News-Issue-37/index.html
 M news/newsletters/2006/10/01/Nome-News-Issue-38/index.html
 M news/newsletters/2006/12/01/Nome-News-Issue-39/index.html
 M news/newsletters/2007/02/01/Nome-News-Issue-40/index.html
 M news/newsletters/2007/04/01/Nome-News-Issue-41/index.html
 M news/newsletters/2007/06/01/Nome-News-Issue-42/index.html
 M news/newsletters/2007/08/01/Nome-News-Issue-43/index.html
 M news/newsletters/2007/12/01/Nome-News-Issue-44/index.html
 M news/newsletters/2008/09/01/HGNC-Newsletter-Autumn-2008/index.html
 M news/newsletters/2008/12/01/HGNC-Newsletter-Winter-2008/index.html
 M news/newsletters/2009/04/01/HGNC-Newsletter-Spring-2009/index.html
 M news/newsletters/2009/07/01/HGNC-Newsletter-Summer-2009/index.html
 M news/newsletters/2009/10/01/HGNC-Newsletter-Autumn-2009/index.html
 M news/newsletters/2010/02/01/HGNC-Newsletter-Winter-2009-2010/index.html
 M news/newsletters/2010/04/01/HGNC-Newsletter-Spring-2010/index.html
 M news/newsletters/2010/08/01/HGNC-Newsletter-Summer-2010/index.html
 M news/newsletters/2010/11/01/HGNC-Newsletter-Autumn-2010/index.html
 M news/newsletters/2011/01/05/HGNC-Newsletter-Winter-2010-2011/index.html
 M news/newsletters/2011/05/01/HGNC-Newsletter-Spring-2011/index.html
 M news/newsletters/2011/07/01/HGNC-Newsletter-Summer-2011/index.html
 M news/newsletters/2011/11/01/HGNC-Newsletter-Autumn-2011/index.html
 M news/newsletters/2012/01/05/HGNC-Newsletter-Winter-2011-2012/index.html
 M news/newsletters/2012/04/01/HGNC-Newsletter-Spring-2012/index.html
 M news/newsletters/2012/08/01/HGNC-Newsletter-Summer-2012/index.html
 M news/newsletters/2012/10/01/HGNC-Newsletter-Autumn-2012/index.html
 M news/newsletters/2013/01/05/HGNC-Newsletter-Winter-2012-2013/index.html
 M news/newsletters/2013/05/01/HGNC-Newsletter-Spring-2013/index.html
 M news/newsletters/2013/08/01/HGNC-Newsletter-Summer-2013/index.html
 M news/newsletters/2014/02/06/HGNC-Newsletter-Winter-2013-2014/index.html
 M news/newsletters/2014/05/28/HGNC-Newsletter-Spring-2014/index.html
 M news/newsletters/2014/09/05/HGNC-Newsletter-Summer-2014/index.html
 M news/newsletters/2015/01/28/HGNC-Newsletter-Winter-2014-2015/index.html
 M news/newsletters/2015/04/24/HGNC-Newsletter-Spring-2015/index.html
 M news/newsletters/2015/07/08/HGNC-Newsletter-Summer-2015/index.html
 M news/newsletters/2015/11/27/HGNC-Newsletter-Autumn-Winter-2015/index.html
 M news/newsletters/2016/06/13/HGNC-Newsletter-Spring-Summer-2016/index.html
 M news/newsletters/2016/12/16/HGNC-Newsletter-Winter-2016/index.html
 M news/newsletters/2017/05/10/HGNC-Newsletter-Spring-2017/index.html
 M news/newsletters/2017/08/28/HGNC-Newsletter-Summer-2017/index.html
 M news/newsletters/2017/12/06/HGNC-Newsletter-Autumn-Winter-2017/index.html
 M news/newsletters/2018/05/11/HGNC-Newsletter-Spring-2018/index.html
 M news/newsletters/2018/07/13/HGNC-Newsletter-Summer-2018/index.html
 M news/newsletters/2018/11/07/HGNC-Newsletter-Autumn-Winter-2018/index.html
 M news/newsletters/current/index.html
 M news/newsletters/index.html
 M tools/hcop/index.html
 M tools/multi-symbol-checker/index.html
 M tools/search/index.html
 M useful/instructions-to-authors/index.html
 M useful/links/education/ask-a-question/index.html
 M useful/links/education/exhibitions/index.html
 M useful/links/education/genetic-disorders/index.html
 M useful/links/education/genetics-for-beginners/index.html
 M useful/links/education/index.html
 M useful/links/education/science-in-the-news/index.html
 M useful/links/index.html
 M useful/links/journals/index.html
?? t/static_page_parity.t
```

## Dist close-out — F3 (2026-12-16, Task F3.3)

| Row of record | Value (as-found) |
| --- | --- |
| Pre-restore footprint check (the "pre-verified clean" discipline, C-11; Verify 3.1 → `T3-FOOTPRINT-OK`) | `git -C server/hgnc/dist status --porcelain > .tmp/f3-dist-footprint-t3.txt` (superproject root; scratch `.tmp/`, gitignored, host-only) → 206 lines: 0 ` D` (no tracked file dropped — the deploy contract holds), `??` exactly `t/static_page_parity.t` (the known build transient), exactly 192 ` M *.html` (the page set), 13 non-page ` M` (minified js: `js/custom-downloads-bf.js`, `js/default-bf.js`, `js/download-files-bf.js`, `js/error-bf.js`, `js/feedback-bf.js`, `js/genegroup-bf.js`, `js/hcop-bf.js`, `js/home-bf.js`, `js/request-symbol-bf.js`, `js/search-bf.js`, `js/specialist-advisors-bf.js`, `js/symbol-checker-bf.js`, `js/symbol-report-bf.js`) — exactly the Task-2 footprint class (nothing beyond → the restore discards only known build products); `grep -qF 'rel="canonical" href="https://www.genenames.org/"' server/hgnc/dev/index.html` — present, `dev/` still prod-canonical, the R6W.4 intermediate in place at Task-3 start (Task 2's stated END) |
| Mid-task RED — R5a `t/static_canonical_html.t` (Verify 3.2 → `exit=1`, `T3-MIDTASK-R5A-RED-RECORDED`; the R6W.4 intermediate observed, recorded not repaired; TAP at host `/tmp/f3-t3-r5a-mid.tap`) | `prove -lv t/static_canonical_html.t` from `server/hgnc/app` → exit 1; top-level: `ok 1 - build output present and plausible (184 html files)` / `ok 2 - excluded pages carry no canonical link` / `not ok 3 - every other page carries exactly one byte-exact canonical`; TAP tail verbatim: `t/static_canonical_html.t (Wstat: 256 Tests: 3 Failed: 1)` / `  Failed test:  3` / `  Non-zero exit status: 1` / `Files=1, Tests=3,  0 wallclock secs ( 0.01 usr  0.00 sys +  0.05 cusr  0.04 csys =  0.10 CPU)` / `Result: FAIL`; inner assertions: 8 ok / 180 not ok; got/expected sample lines verbatim: `#          $got->[0] = 'https://www.genenames.org/about/confidentiality/'` vs `#     $expected->[0] = 'http://localhost:8079/about/confidentiality/'` / `#          $got->[0] = 'https://www.genenames.org/about/guidelines/'` vs `#     $expected->[0] = 'http://localhost:8079/about/guidelines/'` |
| Mid-task as-found — R5b `t/static_canonical_header.t` (pasted, not asserted; TAP at host `/tmp/f3-t3-r5b-mid.tap`) | `prove -lv t/static_canonical_header.t` → exit 1; top-level: `ok 1 - present-set: exactly one byte-exact canonical Link` / `ok 2 - normalization: /index.html and query strings drop to the clean URL` / `ok 3 - absent-set: no canonical Link regardless of status` / `not ok 4 - consistency: html and header bases agree`; TAP tail verbatim: `t/static_canonical_header.t (Wstat: 256 Tests: 4 Failed: 1)` / `  Failed test:  4` / `  Non-zero exit status: 1` / `Files=1, Tests=4,  0 wallclock secs ( 0.00 usr  0.00 sys +  0.05 cusr  0.02 csys =  0.07 CPU)` / `Result: FAIL`; inner assertions: 29 ok / 1 not ok — the one inner failure: `not ok 1 - /about/ body carries href="$base/about/" (the html canonical uses the same base as the header)` (the html head carries the prod canonical from the dist-staged build while the `:8079` vhost's `Link` header carries the dev literal — the bases disagree) |
| Mid-task as-found — dev parity gate `t/static_page_parity.t` (pasted, not asserted; TAP at host `/tmp/f3-t3-devgate-mid.tap`) | `prove -lv t/static_page_parity.t` → exit 1; `not ok 8 - page parity: byte size and sha256 match for every page` (`ok 1`–`ok 7` green, incl. `ok 7 - page set: tree and manifest name the same pages`); TAP tail verbatim: `t/static_page_parity.t (Wstat: 256 Tests: 8 Failed: 1)` / `  Failed test:  8` / `  Non-zero exit status: 1` / `Files=1, Tests=8,  0 wallclock secs ( 0.01 usr  0.01 sys +  0.05 cusr  0.02 csys =  0.09 CPU)` / `Result: FAIL`; inner page-parity: 13 ok / **180 not ok** (the exact count: 180 of 193 red; the 13 byte-matching pages are the canonical-invariant set — the excluded pages carry no canonical link, so the prod-canonical staging does not move them) |
| The restore (C-11 sanctioned destructive-git exception, from the superproject root; Verify 3.3 → `T3-RESTORED`) | `git -C server/hgnc/dist reset --hard 3eeeefbcd692b874c356c6865ef9ba558f212254 > /tmp/f3-t3-reset.txt` → verbatim: `HEAD is now at 3eeeefbcd Promote built site: F11 gene-group path URLs (path-bridge + W1/R1/R2 + W2 + canonical/title/noindex + CR-3) + build refs`; `git -C server/hgnc/dist clean -fd > /tmp/f3-t3-clean.txt` → verbatim, exactly one line: `Removing t/static_page_parity.t`; post-restore: dist porcelain empty (0 lines), `git -C server/hgnc/dist rev-parse HEAD` → `3eeeefbcd692b874c356c6865ef9ba558f212254`, `git -C server status --porcelain` empty (the ` M hgnc/dist` gone — the server tree clean on `task-F3.3` at the F3.2 tip `46dcccb`); `:8080` serves the promoted tip again: `curl -s http://localhost:8080/` → 200 + `<link rel="canonical" href="https://www.genenames.org/" />` |
| The rebuild — `gulp build-dev` (R6W.4; in-container only; restores dev canonicals) | `docker exec hgnc-webserver-dev sh -c 'cd /var/www/hgnc && gulp build-dev > /tmp/f3-t3-build-dev.log 2>&1; rc=$?; tail -n 3 /tmp/f3-t3-build-dev.log; exit $rc'` → exit 0; `tail -n 3` verbatim: `[17:33:49] Starting 'apacheUp'...` / `[17:33:49] Finished 'apacheUp' after 139 ms` / `[17:33:49] Finished 'build-dev' after 11 s` |
| End-state green — dev tree (Verify 3.4 → `T3-DEV-GREEN`) | `server/hgnc/dev/index.html` canonical verbatim: `<link rel="canonical" href="http://localhost:8079/" />`; mtime (host `stat -f '%Sm'`): `Dec 16 17:33:39 2026` — newer than the restore (`/tmp/f3-t3-reset.txt` at `Dec 16 17:33:26 2026`); R5a+R5b: `prove -lv t/static_canonical_html.t t/static_canonical_header.t` → exit 0, `Files=2, Tests=7,  1 wallclock secs ( 0.02 usr  0.01 sys +  0.08 cusr  0.03 csys =  0.14 CPU)` / `Result: PASS` — 7/7 top-level green (R5a `ok 1`–`ok 3`, R5b `ok 1`–`ok 4`); inner assertions as-found: R5a 188 inner `ok` + 3 top-level = 191, R5b 30 inner `ok` + 4 top-level = 34 (the C-17 counts of record, unmoved); dev parity gate: `prove -lv t/static_page_parity.t` → exit 0, `Files=1, Tests=8,  0 wallclock secs ( 0.00 usr  0.00 sys +  0.03 cusr  0.02 csys =  0.05 CPU)` / `Result: PASS` — 8/8 top-level, 193/193 inner `ok` (TAP tails at host `/tmp/f3-t3-r5ab.tap`, `/tmp/f3-t3-devgate.tap`) |
| Full Perl suite (count of record, C-17; TAP at host `/tmp/f3-t3-suite.tap`) | `prove -l t/*.t` from `server/hgnc/app` → exit 0; tail verbatim: `All tests successful.` / `Files=7, Tests=39,  0 wallclock secs ( 0.01 usr  0.01 sys +  0.27 cusr  0.11 csys =  0.40 CPU)` / `Result: PASS` — unmoved from the standing count of record |
| Battery — unit gate + real-pair (in-container; TAP at container `/tmp/f3-t3-unit.tap`) | `docker exec hgnc-webserver-dev sh -c 'cd /var/www/hgnc && node --test --test-reporter=tap test/'` → exit 0; summary lines verbatim: `# tests 622` / `# pass 622` / `# fail 0`; `ok … real-pair: ` inner lines → 181 — both unmoved (C-17) |
| Battery — R5c + F6 + F11 harnesses (superproject root; log host `/tmp/f3-t3-r5c.log`) | `node scripts/r5c/group-canonical.mjs` → `== R5c group-canonical: 7/7 cases passed ==`; `node scripts/r5c/symbol-canonical.mjs` → `== R5c symbol-canonical: 12/12 cases passed ==`; `node scripts/r5c/f6-path-urls.mjs` → `== F6 f6-path-urls: 16/16 cases passed ==`; `node scripts/r5c/f11-genegroup-path-urls.mjs` → `== F11 f11-genegroup-path-urls: 15/15 cases passed ==` — all four unmoved (C-17) |
| Battery — karma-canonical (log host `/tmp/f3-t3-karma.log`) | `(cd server/hgnc && FIREFOX_BIN=/Applications/Firefox.app/Contents/MacOS/firefox npx karma start karma-canonical.conf.js)` → exit 0; progress line (ANSI between count and verdict, of record): `Firefox 162.0.0 (Mac OS X 10.15.0): Executed 275 of 275 SUCCESS (0.004 secs / 0.006 secs)` — 275/275 unmoved (C-17) |
| Battery — stack-proof (log host `/tmp/f3-t3-stack.log`) | `./scripts/stack-proof.sh` from the superproject root → exit 0; tail verbatim: `== PROOF PASSED: mysql healthy + pub_hgnc; webserver 2xx + marker; prove green (host + in-container, DB-leg pins executed) ==` — `mysql` untouched throughout |
| Steady-state masked dist invocation — the standing dist assertion, 8/8 (Verify 3.5 → `T3-BATTERY-GREEN`; TAP at host `/tmp/f3-t3-steady.tap`) | the NL-D1 idiom over the RESTORED dist (from `server/hgnc`, `S=../../.tmp/f3-dist-steady-masked`: page-only copy of `dist/` + `cp dist/robots.txt` + the `perl -pi -e 's/\?t=[0-9]{13}/?t=0000000000000/g'` mask), then from `server/hgnc/app`: `STATIC_PAGE_PARITY_TREE=../../../.tmp/f3-dist-steady-masked STATIC_PAGE_PARITY_MANIFEST=../baseline/dist-pages.tsv prove -lv t/static_page_parity.t` → exit 0; TAP tail verbatim: `ok 8 - page parity: byte size and sha256 match for every page` / `1..8` / `ok` / `All tests successful.` / `Files=1, Tests=8,  1 wallclock secs ( 0.01 usr  0.00 sys +  0.04 cusr  0.02 csys =  0.07 CPU)` / `Result: PASS` — 8/8 top-level, 193/193 inner `ok` (192 `*.html` + `robots.txt`); the standing invocation is green at steady state — the restored promoted tip `3eeeefbcd` IS the NL-D1-masked Jekyll reference the Task-2 re-pin captured (Q4's "standing invocation" answer is real on the steady tree, not just the F3 build) |
| `:8079` five-page mechanical smoke (F2b Task-10 set; mechanical pass recorded — the user's eyeball at review; smoke log host `/tmp/f3-t3-smoke.txt`) | `200 http://localhost:8079/` / `200 http://localhost:8079/news/announcements/2020/02/26/Alliance-of-Genomic-Resources-cross-references-now-in-REST/` / `200 http://localhost:8079/help/faq/` / `200 http://localhost:8079/contact/feedback/` / `200 http://localhost:8079/data/gene-symbol-report/` — 5/5 (home / dated announcement / TOC help / form / report shell) |
| Verify 3.5 amendment of record (the Task-2 "Verify 2.2 amendment of record" wording is the model) | the spec idiom's `rm -rf "$S"` scratch reset was substituted with `test ! -e "$S"` in Verify 3.5's steady-state leg — this runtime blocks unconfirmed recursive deletes (the Task-2 precedent); `.tmp/f3-dist-steady-masked` was pre-verified absent (orchestrator at task launch, re-verified by the worker at task start), so the reset was a no-op; everything else in Verify 3.5 ran verbatim |
| Standing disposition (Task-3 close-out) | gate file untouched — `app/t/static_page_parity.t` and every `t/*.t` run, never edited (R4); no `gulpfile.js`/`.eleventy.js`/`eleventy/**` change (C-1); `dist-pages.tsv` untouched in Task 3 (the Task-2 NL-D1 re-pin is the pin of record — the steady-state 8/8 above proves it against the restored promoted tip); `dist/` restored clean @ `3eeeefbcd`, `dev/` rebuilt with dev canonicals; the only file edited in this task is `hgnc/baseline/BASELINE.md`; `mysql` untouched; nothing pushed; no `build-dist` ran (R6W.4 — no re-drive ordered) |
