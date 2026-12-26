#!/usr/bin/env python3
"""Build the site (the Expo app) into <site_dir>, the folder GitHub Pages publishes.

    python live-it-mcq-website/scripts/build_next.py _site

1. scripts/build_next_data.py writes the data into public/data, which the export copies to <site>/data/.
2. `expo export` writes the app into <site>.
3. Every question image the data references is copied from the repo to <site>/repo/<path>.
4. GitHub Pages has no rewrites and serves one 404.html for the whole site, and the app uses real paths
   (/topic/...), so 404.html is a copy of the app's index.html. Old #/... links are turned into paths by the app
   itself; a path the app does not have (such as the old /next/...) shows its "এই পাতাটা নেই" page.
   Before that copy, the Content-Security-Policy (CSP below) is put into index.html as a <meta> tag, because
   GitHub Pages cannot send headers. A new external source (script, iframe, image host, API) must be added to CSP.
"""
import html, re, shutil, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE / "scripts"))
SITE = Path(sys.argv[1] if len(sys.argv) > 1 else "_site").resolve()

CSP = {
    "default-src": ["'self'"],
    "script-src": ["'self'", "https://apis.google.com", "https://www.youtube.com"],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'", "data:", "https://*.googleusercontent.com"],
    "font-src": ["'self'"],
    "media-src": ["'self'", "{video}"],
    "connect-src": ["'self'", "https://identitytoolkit.googleapis.com", "https://securetoken.googleapis.com",
                    "https://firestore.googleapis.com", "https://www.googleapis.com"],
    "frame-src": ["https://{auth_domain}", "https://www.youtube.com", "https://drive.google.com"],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
}


def copy_images(data, site):
    """Copy every repo image the data in `data` references to <site>/repo/<path>; returns the paths copied."""
    import bank
    from build_next_data import REPO_REF, repo_image
    refs = set()
    for p in data.rglob("*.json"):
        refs |= set(REPO_REF.findall(p.read_text(encoding="utf-8")))
    copied = []
    for rel in sorted({r for r in map(repo_image, refs) if r}):
        dest = site / "repo" / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(bank.REPO / rel, dest)
        copied.append(rel)
    return copied


def csp_policy():
    """The CSP as one header value: {auth_domain} is the Firebase authDomain, {video} the origin of VIDEO_BASE."""
    config = (HERE / "src" / "state" / "sync" / "firebaseConfig.ts").read_text(encoding="utf-8")
    auth_domain = re.search(r"authDomain:\s*'([^']+)'", config).group(1)
    lessons = (HERE / "src" / "features" / "course" / "lessons.ts").read_text(encoding="utf-8")
    base = re.search(r"VIDEO_BASE: string = '([^']*)'", lessons).group(1)
    video = re.match(r"https?://[^/]+", base)
    parts = []
    for name, sources in CSP.items():
        values = [v.format(auth_domain=auth_domain, video=video.group(0) if video else "") for v in sources]
        parts.append(" ".join([name] + [v for v in values if v]))
    return "; ".join(parts)


def add_csp(index):
    """Put the CSP <meta> right after <meta charset> in the exported index.html, before anything it governs."""
    page = index.read_text(encoding="utf-8")
    tag = '<meta http-equiv="Content-Security-Policy" content="%s" />' % html.escape(csp_policy(), quote=False)
    page, n = re.subn(r"(<meta charset=[^>]*>)", lambda m: m.group(1) + "\n    " + tag, page, count=1)
    if n != 1:
        sys.exit("no <meta charset> in %s: cannot add the Content-Security-Policy" % index)
    index.write_text(page, encoding="utf-8")


def main():
    holds_sources = SITE in HERE.parents or SITE == HERE or (HERE in SITE.parents and SITE != HERE / "dist")
    if holds_sources or (SITE / ".git").exists():
        sys.exit("refusing to replace %s: give an output folder such as _site" % SITE)
    data = HERE / "public" / "data"
    subprocess.run([sys.executable, str(HERE / "scripts" / "build_next_data.py"), str(data)], check=True)
    if SITE.exists():
        shutil.rmtree(SITE)
    subprocess.run(["npx", "expo", "export", "-p", "web", "--output-dir", str(SITE)], cwd=HERE, check=True)
    images = copy_images(data, SITE)
    add_csp(SITE / "index.html")
    shutil.copy2(SITE / "index.html", SITE / "404.html")
    (SITE / ".nojekyll").write_text("")
    print("site -> %s (%d images)" % (SITE, len(images)))


if __name__ == "__main__":
    main()
