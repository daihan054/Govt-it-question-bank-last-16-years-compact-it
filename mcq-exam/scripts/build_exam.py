#!/usr/bin/env python3
"""Build an exam JSON from the MCQ answer bank.

Usage:  python scripts/build_exam.py configs/<exam-id>.json

Reads  ../all-previous-year-answer/mcq-answers/*.md
Writes exams/<id>.json and refreshes exams/index.json.
Questions already used in other exams in exams/ are skipped (unless
"allow_reuse": true in the config), so every new exam is fresh.
"""
import hashlib, json, math, random, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BANK = ROOT.parent / "all-previous-year-answer" / "mcq-answers"
LABELS = [("a", "b", "c", "d"), ("ক", "খ", "গ", "ঘ")]
OPT = re.compile(r"^\s*\(?([a-dA-Dকখগঘ])[\).]\s*(.*?)\s*$")
START = re.compile(r"^(\d+)\.\s+(.*)$")
BAD = re.compile(r"(figure|diagram|image|picture|চিত্র|ছবি|!\[|\\[a-zA-Z]|\$)", re.I)


def unesc(s):
    return re.sub(r"\\([^\w\s])", r"\1", s)


def parse_file(path):
    out, sub, fence, cur = [], "", False, None
    lines = path.read_text(encoding="utf-8").split("\n")

    def flush():
        if cur:
            q = build(cur["lines"], path.stem, cur["sub"])
            if q:
                out.append(q)

    for l in lines:
        if l.lstrip().startswith("```"):
            fence = not fence
        if not fence and l.startswith("## "):
            flush(); cur = None
            sub = re.sub(r"\s*\(\d+\)$", "", l[3:].strip())
            continue
        if not fence and l.startswith("### "):
            flush(); cur = None
            continue
        m = None if fence else START.match(l)
        if m:
            flush()
            cur = {"lines": [l], "sub": sub}
        elif cur is not None:
            cur["lines"].append(l)
    flush()
    return out


def build(lines, topic, sub):
    if "off-topic" in sub.lower() or "misplaced" in sub.lower():
        return None
    first = START.match(lines[0]).group(2)
    tag = ""
    m = re.search(r"\s\*\[(.*)\]\*\s*$", first)
    if m:
        tag, first = m.group(1), first[: m.start()]
    title = first.strip()
    if title.startswith("**"):
        title = title[2:]
    if title.endswith("**"):
        title = title[:-2]
    body = lines[1:]
    ai = next((i for i, l in enumerate(body) if re.match(r"^\s*answer:", l)), None)
    if ai is None:
        return None
    pre = body[:ai]
    while pre and not pre[-1].strip():
        pre.pop()
    if len(pre) < 4:
        return None
    opts = [OPT.match(l) for l in pre[-4:]]
    if not all(opts) or tuple(o.group(1).lower() for o in opts) not in LABELS:
        return None
    qlines = [l[3:] if l.startswith("   ") else l for l in pre[:-4]]
    text = "\n".join([unesc(title)] + [unesc(l) if not l.startswith("```") else l for l in qlines]).strip()
    ans = re.match(r"^\s*answer:\s*([a-dA-Dকখগঘ])\b", body[ai])
    if not ans:
        return None
    letter = ans.group(1).lower()
    idx = next(i for i, g in enumerate(LABELS) if letter in g)
    idx = LABELS[idx].index(letter)
    expl = ""
    for l in body[ai + 1:]:
        if l.strip().startswith("explanation:"):
            expl = l.split(":", 1)[1].strip()
            break
    options = [unesc(o.group(2)) for o in opts]
    full = text + " " + " ".join(options)
    if BAD.search(full) or any(not o for o in options) or len(set(options)) < 4:
        return None
    norm = re.sub(r"[\W_]+", "", text.lower())
    expl = re.sub(r"\\(cup|cap)", lambda m: {"cup": "∪", "cap": "∩"}[m.group(1)], expl).replace("$", "")
    qid = hashlib.sha1((topic + "|" + norm).encode()).hexdigest()[:10]
    return {"id": qid, "topic": topic, "subtopic": sub, "text": text, "options": options,
            "answer": idx, "explanation": unesc(expl), "source": tag, "_norm": norm}


def weight(q):
    s = q["source"]
    w = 1.0
    if "Bangladesh Bank" in s: w += 3
    if "ET: DU" in s or "DU" in s.split("(ET:")[-1]: w += 2
    m = re.findall(r"20(\d\d)", s)
    if m and int(m[-1]) >= 22: w += 1
    return w


def used_ids(current):
    ids = set()
    for p in (ROOT / "exams").glob("*.json"):
        if p.name == "index.json" or p.stem == current:
            continue
        ids |= {q["id"] for q in json.loads(p.read_text(encoding="utf-8"))["questions"]}
    return ids


def sample(pool, k, rng):
    """Weighted sample without replacement (Efraimidis-Spirakis keys).
    Keys depend only on the question id and seed, so removing a question
    from the pool only promotes the next candidate; the rest stay put."""
    subs = {}
    for q in pool:
        subs[q["subtopic"]] = subs.get(q["subtopic"], 0) + 1
    def key(q):
        r = random.Random("%s|%s" % (rng, q["id"])).random() or 1e-12
        return r ** (1.0 / (weight(q) / math.sqrt(subs[q["subtopic"]])))
    return sorted(pool, key=key, reverse=True)[:k]


def main(cfg_path):
    cfg = json.loads(Path(cfg_path).read_text(encoding="utf-8"))
    skip = set() if cfg.get("allow_reuse") else used_ids(cfg["id"])
    skip |= set(cfg.get("exclude_ids", []))
    pinned = set(cfg.get("pinned_ids", []))   # reviewed-good questions kept as they are
    seen, questions, sections = set(), [], []
    for sec in cfg["sections"]:
        picked = []
        for topic, k in sec["quota"].items():
            allq = [q for q in parse_file(BANK / (topic + ".md")) if q["id"] not in skip]
            pins = [q for q in allq if q["id"] in pinned and q["_norm"] not in seen]
            pool = [q for q in allq if q["id"] not in pinned and q["_norm"] not in seen]
            got = pins + sample(pool, k - len(pins), "%s|%s" % (cfg.get("seed", 1), topic))
            if len(got) < k:
                print("WARN %s: wanted %d, got %d" % (topic, k, len(got)))
            for q in got:
                seen.add(q["_norm"])
            picked += got
        random.Random("%s|%s|order" % (cfg.get("seed", 1), sec["id"])).shuffle(picked)
        for q in picked:
            q = {k: v for k, v in q.items() if k != "_norm"}
            q["section"] = sec["id"]
            questions.append(q)
        sections.append({"id": sec["id"], "name": sec["name"], "count": len(picked)})
    for i, q in enumerate(questions, 1):
        q["n"] = i
    exam = {"id": cfg["id"], "title": cfg["title"], "post": cfg.get("post", ""),
            "duration_min": cfg["duration_min"], "marks": cfg["marks"],
            "sections": sections, "total": len(questions), "questions": questions}
    out = ROOT / "exams" / (cfg["id"] + ".json")
    out.write_text(json.dumps(exam, ensure_ascii=False, indent=1), encoding="utf-8")
    index = []
    for p in sorted((ROOT / "exams").glob("*.json")):
        if p.name == "index.json":
            continue
        e = json.loads(p.read_text(encoding="utf-8"))
        index.append({"id": e["id"], "title": e["title"], "post": e.get("post", ""),
                      "duration_min": e["duration_min"], "total": e["total"], "marks": e["marks"],
                      "sections": e["sections"]})
    (ROOT / "exams" / "index.json").write_text(json.dumps(index, ensure_ascii=False, indent=1), encoding="utf-8")
    print("wrote", out, len(questions), "questions")


if __name__ == "__main__":
    main(sys.argv[1])
