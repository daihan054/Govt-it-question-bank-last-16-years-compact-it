# Acceptance tests (headless Chrome)

These tests open the built site (`scripts/build_next.py`) in headless Chrome at `/Govt-it-BD-question-bank-encyclopedia/`. They use `puppeteer-core` (a devDependency) with the Chrome that is already installed.

The first version of the site (`legacy/`) is no longer published. The checks that compare the two run only when a build of it is served too: set `LEGACY_DIR` to a `scripts/build_site.py` build and the test server serves it at `/Govt-it-BD-question-bank-encyclopedia/__legacy/`. CI does not set it.

| Script | File | What it checks | Fails CI |
|---|---|---|---|
| `npm run test:smoke` | `smoke.mjs` | **core** (`--core`): the root shows the shell (top bar, home, Bengali font) with no page errors or failed requests, a deep link survives a reload, `#/topic/...` becomes `/topic/...`, a missing path stays in the app and shows its "এই পাতাটা নেই" screen, and so do links of the time the site lived under `/next/` (`/next/topic/...`, `/next`). With `LEGACY_DIR`: the old app loads and every route in `routes.json` renders on it without errors. **routes** (`--routes`): every route of the old `app.js` `route()`, both directly (`/<path>`) and through an old link (`/#/<path>`). A route passes when it renders a non-empty screen that is not the "not ported yet" page, ends on the expected path, and has no page errors or failed requests to the site. With `LEGACY_DIR`, a `WARN` line means the old page's `h1` was not found on the new screen. | yes |
| `npm run test:compat` | `compat.mjs` | Progress saved by the first version is read as it is: with its `localStorage['livemcq-state-v1']` snapshots from `src/state/fixtures/` seeded, loading the site leaves the key byte for byte unchanged, and the running MCQ and written exams (`livemcq-running`, `livemcq-written-running`) are kept. With `LEGACY_DIR`, also: the old app leaves the key unchanged, its results page shows the same history before and after the site ran, and a save made by the old app survives the site loading. | yes |
| `npm run test:perf` | `perf.mjs` | Speed budget from section 9.3 of `ARCHITECTURE.md`. The JS that `index.html` loads must stay under 400 KB gzip. It also reports, without failing: the home page's first render with 4× CPU slowdown on slow 4G (Lighthouse mobile: 1.6 Mbps, 562 ms RTT) and on fast 4G (9 Mbps, 165 ms), with the old app's numbers for comparison when `LEGACY_DIR` is set, and the layout shift (CLS) caused by images on pages that have them (`--cls=path1,path2` picks the pages). | JS budget only |
| `npm run test:parity` | `parity.mjs` | Needs `LEGACY_DIR`. Takes screenshots of each route on the old app (`#/route`) and the site (`/route`) at 390 and 1200 px, light and dark, with the same seeded `localStorage`, and works out the share of pixels that differ. Writes `report.html` and `report.json` with old / new / diff images. Fonts differ on purpose, so this test only reports. | no |
| `npm run test:e2e` | | smoke (core and routes) + compat + perf | |

## Running locally

```
cd live-it-mcq-website
python3 scripts/build_next.py /tmp/site
export SITE_DIR=/tmp/site
python3 scripts/build_site.py /tmp/legacy-site           # optional: the old app, for the comparisons
export LEGACY_DIR=/tmp/legacy-site
npm run test:smoke -- --core
npm run test:smoke -- --routes --group=A          # or --route=topic,topic-sub
npm run test:compat
npm run test:perf
npm run test:parity -- --out=/tmp/parity --group=A --widths=390 --themes=light
```

- `SITE_DIR` is the built site, the folder that is served as `/Govt-it-BD-question-bank-encyclopedia/` (default: `_site` at the repo root, which is where CI builds it).
- `LEGACY_DIR` (optional) is a build of the old app, served as `/Govt-it-BD-question-bank-encyclopedia/__legacy/`.
- `PORT` (default 8775). Each test starts `server.mjs` itself unless something already answers on that port, so `npm run test:server` in a second terminal is optional.
- `CHROME_PATH` overrides the Chrome binary. By default the tests use Google Chrome on macOS, and on Linux the first of `google-chrome`, `google-chrome-stable`, `chromium` or `chromium-browser` found on the `PATH`.
- `PARITY_OUT` or `--out=` sets where the parity report goes (default `tests/out/parity/`, which git ignores).

The browser reaches the server as `http://livemcq.test:<port>` (mapped to 127.0.0.1 inside Chrome). On `localhost` the app first asks `/api/state` to find `serve.py`, but a normal host name makes it behave as it does on GitHub Pages.

## Files

- `server.mjs`: a static server that behaves like GitHub Pages: it serves `SITE_DIR` under `/Govt-it-BD-question-bank-encyclopedia/` (and `LEGACY_DIR` under its `__legacy/`), redirects a folder path without a trailing slash to the slash form, serves `x.html` for `x`, answers a missing path with the site's `404.html` and status 404, and gzips text files.
- `harness.mjs`: launching Chrome, pages that collect page errors and failed requests, `localStorage` seeding (`snapshot`, `snapshot-nodelete`, `running`, `wrunning`, `dark`), opening a route on the site or the old app and waiting until its screen settles, and the PASS / FAIL report.
- `routes.json`: one entry per route: `name`, `group` (A MCQ, B written, C content, D account), `path` (the path, which is also the old hash after `#/`), `seed`, and optionally `final` (where the app ends up after a redirect), `direct: false` (reachable only through an old link) and `parity: false` (left out of the screenshot comparison). To add a route, add one entry here.
- `fixtures/running.json`: a running MCQ exam and a running written exam, in the old site's format (`startedAt` is set to the time of seeding).

## CI

`.github/workflows/exam-site.yml` builds the site into `_site`, starts `server.mjs` on it, and then runs `npm run test:smoke -- --core`, `npm run test:compat`, `npm run test:perf` and `npm run test:smoke -- --routes`. If any of them fails, the build job fails and nothing is deployed.

Chrome is already installed on GitHub's `ubuntu-latest` runners. On Linux the tests start it with `--no-sandbox`.
