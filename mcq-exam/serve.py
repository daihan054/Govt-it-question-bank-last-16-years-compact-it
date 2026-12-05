#!/usr/bin/env python3
"""Local server for the MCQ exam app.  Run:  python serve.py   (Python 3, no installs)

  http://localhost:8000          -> exam list + tracker dashboard
  POST /api/results              -> saves an attempt to tracker/results/*.json
  GET  /api/results              -> returns every saved attempt
"""
import json, re, sys, threading, webbrowser
from datetime import datetime
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
RESULTS = ROOT / "tracker" / "results"
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=str(ROOT), **k)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _json(self, code, obj):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path.split("?")[0] == "/api/results":
            out = []
            for p in sorted(RESULTS.glob("*.json")):
                try:
                    d = json.loads(p.read_text(encoding="utf-8"))
                    d["file"] = p.name
                    out.append(d)
                except Exception:
                    pass
            return self._json(200, out)
        return super().do_GET()

    def do_POST(self):
        if self.path.split("?")[0] != "/api/results":
            return self._json(404, {"error": "not found"})
        try:
            n = int(self.headers.get("Content-Length", 0))
            data = json.loads(self.rfile.read(n).decode("utf-8"))
            exam = re.sub(r"[^A-Za-z0-9_-]", "", str(data["exam_id"]))[:60] or "exam"
            stamp = datetime.now().strftime("%Y-%m-%dT%H%M%S")
            RESULTS.mkdir(parents=True, exist_ok=True)
            name = "%s_%s.json" % (exam, stamp)
            (RESULTS / name).write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
            self._json(200, {"saved": name})
        except Exception as e:
            self._json(400, {"error": str(e)})

    def log_message(self, fmt, *args):
        pass


if __name__ == "__main__":
    srv = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    url = "http://localhost:%d" % PORT
    print("MCQ exam app running at %s   (Ctrl+C to stop)" % url)
    print("Results are saved in %s" % RESULTS)
    threading.Timer(0.8, lambda: webbrowser.open(url)).start()
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        print("\nstopped")
