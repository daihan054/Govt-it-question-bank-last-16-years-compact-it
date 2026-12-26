#!/usr/bin/env python3
"""Check the new site's data (scripts/build_next_data.py) against bank.py / notes.py / serve.py.

    python live-it-mcq-website/scripts/check_next_data.py [data_dir] [--strict] [--no-site]

data_dir defaults to live-it-mcq-website/public/data; it is built into a temporary folder first when missing.
Checks: every MCQ and written question (ids, fields, order), every explanation and answer, the index counts,
notes / suggestions / viva / saved exams / jobs (MCQ and written), and every /repo/ image: it has a size in images.json and the
site build (build_next.py copy_images, which puts the images under <site>/repo/) copies it.
An image that is referenced but missing from the repo is a content problem; it is listed as a warning,
and fails the check only with --strict. --no-site skips the image copy check. Exits 1 on any failure.
"""
import json, re, subprocess, sys, tempfile
from pathlib import Path
from urllib.parse import unquote

HERE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE / "scripts"))
import bank, notes, serve  # noqa: E402

ARGS = [a for a in sys.argv[1:] if not a.startswith("--")]
STRICT, NO_SITE = "--strict" in sys.argv, "--no-site" in sys.argv
FAILS, WARNS = [], []


def fail(msg):
    FAILS.append(msg)


def same(label, got, want):
    if got != want:
        fail("%s differs" % label)
        return False
    return True


def load(data, rel):
    try:
        return json.loads((data / rel).read_text(encoding="utf-8"))
    except (OSError, ValueError) as e:
        fail("%s: %s" % (rel, e))
        return None


def check(data):
    from build_next_data import NAMES, GENERAL, SOURCES, REPO_REF, repo_image, job_key, exam_names, NOT_EXAM
    questions, written = bank.load(), bank.load_written()
    index, ids = load(data, "index.json"), load(data, "ids.json")
    if index is None or ids is None:
        return 0, 0, 0

    # MCQ: per-topic files hold bank.py's questions minus the explanation, with hasExpl, in bank order
    topics = sorted({q["topic"] for q in questions})
    files = {t: load(data, "mcq/%s.json" % t) or [] for t in topics}
    expl = {t: (load(data, "explanations/%s.json" % t) if (data / "explanations" / (t + ".json")).is_file() else {}) or {}
            for t in topics}
    extra = sorted(p.stem for p in (data / "mcq").glob("*.json") if p.stem not in files)
    if extra:
        fail("mcq/ has files for unknown topics: %s" % extra)
    got_ids = [q["id"] for t in topics for q in files[t]]
    same("MCQ count (%d in data, %d in bank)" % (len(got_ids), len(questions)), len(got_ids), len(questions))
    same("MCQ id set", set(got_ids), {q["id"] for q in questions})
    same("MCQ ids are unique", len(set(got_ids)), len(got_ids))
    by_topic = {}
    for q in questions:
        slim = {k: v for k, v in q.items() if k != "explanation"}
        if q["explanation"]:
            slim["hasExpl"] = 1
        by_topic.setdefault(q["topic"], []).append(slim)
    for t in topics:
        if files[t] != by_topic[t]:
            bad = next((a["id"] for a, b in zip(files[t], by_topic[t]) if a != b), t)
            fail("mcq/%s.json differs from bank.py (first: %s)" % (t, bad))
        want = {q["id"]: q["explanation"] for q in questions if q["topic"] == t and q["explanation"]}
        if expl[t] != want:
            fail("explanations/%s.json: %d missing, %d extra, %d changed" % (
                t, len(set(want) - set(expl[t])), len(set(expl[t]) - set(want)),
                sum(1 for k in want if k in expl[t] and expl[t][k] != want[k])))
    rebuilt = []
    for topic, source in index["mcq"]["order"]:
        rebuilt += [q["id"] for q in files.get(topic, []) if q["source"] == source]
    same("bank order rebuilt from index.mcq.order", rebuilt, [q["id"] for q in questions])
    same("ids.json mcq", [[i, ids["topics"][t], SOURCES[s]] for i, t, s in ids["mcq"]],
         [[q["id"], q["topic"], q["source"]] for q in questions])

    # index counts
    same("index.sources", index["sources"], SOURCES)
    same("index.mcq.count", index["mcq"]["count"], len(questions))
    counts, firsts = {}, {}
    for at, q in enumerate(questions):
        k = (q["topic"], q["sub"], SOURCES.index(q["source"]))
        g = q["answer"] is not None and len(q["options"]) > 1
        c = counts.setdefault(k, [0, 0, 0])
        c[0] += 1; c[1] += g; c[2] += g and not q.get("conflict")
        firsts.setdefault(k, at)
    seen = set()
    for t in index["mcq"]["topics"]:
        same("index name of %s" % t["topic"], (t["name"], t["general"]), (NAMES.get(t["topic"], t["topic"]), t["topic"] in GENERAL))
        for s in t["subs"]:
            for k in range(len(SOURCES)):
                key = (t["topic"], s["sub"], k)
                if key in counts:
                    seen.add(key)
                same("index counts of %s / %s" % key[:2], [s["n"][k], s["g"][k], s["e"][k], s["at"][k]],
                     counts.get(key, [0, 0, 0]) + [firsts.get(key, -1)])
    same("index covers every topic / subtopic", seen, set(counts))
    same("index.mcq.topics order", [t["topic"] for t in index["mcq"]["topics"]], list(dict.fromkeys(q["topic"] for q in questions)))

    # written
    wtopics = sorted({w["topic"] for w in written})
    wfiles = {t: load(data, "written/%s.json" % t) or [] for t in wtopics}
    answers = {t: load(data, "answers/%s.json" % t) or {} for t in wtopics}
    got = [w["id"] for t in wtopics for w in wfiles[t]]
    same("written count (%d in data, %d in bank)" % (len(got), len(written)), len(got), len(written))
    same("written id set", set(got), {w["id"] for w in written})
    for t in wtopics:
        want = [{k: v for k, v in w.items() if k != "answer"} for w in written if w["topic"] == t]
        same("written/%s.json" % t, wfiles[t], want)
        same("answers/%s.json" % t, answers[t], {w["id"]: w["answer"] for w in written if w["topic"] == t})
    same("ids.json written", [[i, ids["topics"][t]] for i, t in ids["written"]], [[w["id"], w["topic"]] for w in written])
    same("index.written.count", index["written"]["count"], len(written))
    same("index.written.repeat", index["written"]["repeat"], sum(w["asked"] > 1 for w in written))
    wc = {}
    for w in written:
        wc.setdefault(w["topic"], {}).setdefault(w["sub"], 0)
        wc[w["topic"]][w["sub"]] += 1
    same("index.written.topics", [(t["topic"], t["n"], [(s["sub"], s["n"]) for s in t["subs"]]) for t in index["written"]["topics"]],
         [(t, sum(s.values()), list(s.items())) for t, s in wc.items()])

    # search, jobs, exams
    search = load(data, "search.json") or {"mcq": [], "written": []}
    same("search.json mcq", search["mcq"], [[q["id"], q["topic"], q["source"], q["q"] + " " + " ".join(q["options"])] for q in questions])
    same("search.json written", search["written"], [[w["id"], w["topic"], w["q"]] for w in written])
    got_jobs = load(data, "jobs.json") or []
    want = {}
    for kind, items in (("ids", questions), ("w", written)):
        for it in items:
            for raw in it["exams"]:
                for name in exam_names(raw):
                    got = want.setdefault(job_key(name), {"ids": [], "w": [], "names": set()})
                    got["names"].add(name)
                    if it["id"] not in got[kind]:
                        got[kind].append(it["id"])
    same("jobs.json rows", {job_key(r["name"]): {"ids": r["ids"], "w": r["w"], "names": {r["name"], *r.get("aka", [])}} for r in got_jobs}, want)
    same("jobs.json names are unique", len({r["name"] for r in got_jobs}), len(got_jobs))
    same("jobs.json rows are distinct exams", len({job_key(r["name"]) for r in got_jobs}), len(got_jobs))
    if any(not r["ids"] and not r["w"] for r in got_jobs):
        fail("jobs.json has a row with no questions")
    if any(NOT_EXAM.search(r["name"]) for r in got_jobs):
        fail("jobs.json has a row that is not an exam")
    pool = {}
    for q in questions:
        if q["answer"] is not None and len(q["options"]) > 1:
            pool.setdefault(q["topic"], {}).setdefault(q["sub"], [[], []])[["previous", "practice"].index(q["source"])].append(q["id"])
    same("pool.json", load(data, "pool.json"), pool)
    same("pool.json counts = index g counts",
         {(t["topic"], s["sub"]): s["g"] for t in index["mcq"]["topics"] for s in t["subs"] if sum(s["g"])},
         {(t, s): [len(v[0]), len(v[1])] for t, subs in pool.items() for s, v in subs.items()})
    exams = serve.saved_exams()
    same("exams.json", load(data, "exams.json"), exams)
    same("index.exams", index["exams"], exams)

    # hand-note, suggestions, viva
    hn = notes.load_handnotes()
    same("index.handnotes", [(g["id"], g["title"], g.get("intro"), [(d["id"], d["topic"], d["title"]) for d in g["docs"]])
                             for g in index["handnotes"]],
         [(g["id"], g["title"], g.get("intro"), [(d["id"], d["topic"], d["title"]) for d in g["docs"]]) for g in hn])
    for g in hn:
        for d in g["docs"]:
            same("handnotes/%s.json" % d["id"], load(data, "handnotes/%s.json" % d["id"]), dict(d, group=g["id"]))
    sg = notes.load_suggestions()
    same("index.suggestions", index["suggestions"],
         [{"id": j["id"], "title": j["title"], "docCount": len(j["docs"]), "imageCount": len(j["images"])} for j in sg])
    for j in sg:
        same("suggestions/%s.json" % j["id"], load(data, "suggestions/%s.json" % j["id"]), j)
    vv = notes.load_viva()
    same("index.viva", index["viva"], {"intro": vv["intro"], "items": [{"id": v["id"], "title": v["title"]} for v in vv["items"]]})
    for v in vv["items"]:
        same("viva/%s.json" % v["id"], load(data, "viva/%s.json" % v["id"]), v)

    # images
    sizes = load(data, "images.json") or {}
    refs = set()
    for p in data.rglob("*.json"):
        refs |= set(REPO_REF.findall(p.read_text(encoding="utf-8")))
    wanted = set()
    for ref in sorted(refs):
        rel = unquote(ref.split("#", 1)[0].split("?", 1)[0])
        if Path(rel).suffix.lower() not in serve.IMAGES:
            continue
        if repo_image(ref) is None:
            (fail if STRICT else WARNS.append)("image referenced but not in the repo: %s" % rel)
            continue
        wanted.add(rel)
        size = sizes.get(rel)
        if not (isinstance(size, list) and len(size) == 2 and all(isinstance(x, int) and x > 0 for x in size)):
            fail("no size in images.json: %s" % rel)
    if set(sizes) - wanted:
        fail("images.json has %d paths nothing references" % len(set(sizes) - wanted))
    if not NO_SITE:
        from build_next import copy_images
        with tempfile.TemporaryDirectory() as tmp:
            site = Path(tmp) / "site"
            copy_images(data, site)
            lost = sorted(rel for rel in wanted if not (site / "repo" / rel).is_file())
            for rel in lost:
                fail("the site build does not copy %s" % rel)
    return len(questions), len(written), len(wanted)


def main():
    data = Path(ARGS[0]).resolve() if ARGS else HERE / "public" / "data"
    with tempfile.TemporaryDirectory() as tmp:
        if not (data / "index.json").is_file():
            data = Path(tmp) / "data"
            subprocess.run([sys.executable, str(HERE / "scripts" / "build_next_data.py"), str(data)], check=True,
                           stdout=subprocess.DEVNULL)
        stats = check(data)
    for w in WARNS:
        print("WARN", w)
    for f in FAILS:
        print("FAIL", f)
    if FAILS:
        sys.exit("%d check(s) failed" % len(FAILS))
    print("next data OK: %d MCQ, %d written, %d images%s (%s)" % (stats + (
        ", %d warning(s)" % len(WARNS) if WARNS else "", data)))


if __name__ == "__main__":
    main()
