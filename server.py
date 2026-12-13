#!/usr/bin/env python3
"""Local dev server for Szczyrk interactive map prototype v2.
Serves static files and proxies /api/szczyrkowski/* to laravel.szczyrkowski.pl
(falling back to language-specific local snapshots in ./data/ when offline).
"""
import http.server
import os
import urllib.parse
import urllib.request

PORT = 8765
ROOT = os.path.dirname(os.path.abspath(__file__))


def fallback_file(base_path, lang):
    kind = "lanovky" if "lanovky" in base_path else "zjazdovky"
    if lang in ("en", "sk"):
        candidate = os.path.join(ROOT, "data", f"{kind}_{lang}.html")
        if os.path.exists(candidate):
            return candidate
    return os.path.join(ROOT, "data", f"{kind}.html")


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def do_GET(self):
        parsed = urllib.parse.urlsplit(self.path)
        base_path = parsed.path
        if base_path in ("/api/szczyrkowski/lanovky", "/api/szczyrkowski/snehove-zjazdovky"):
            qs = urllib.parse.parse_qs(parsed.query)
            lang = (qs.get("lang", ["pl"])[0] or "pl").lower()
            target = f"https://laravel.szczyrkowski.pl{base_path}?lang={urllib.parse.quote(lang)}"
            try:
                req = urllib.request.Request(target, headers={"User-Agent": "Mozilla/5.0"})
                with urllib.request.urlopen(req, timeout=5) as resp:
                    body = resp.read()
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("X-Data-Source", "live-api")
                self.end_headers()
                self.wfile.write(body)
                return
            except Exception:
                fb = fallback_file(base_path, lang)
                with open(fb, "rb") as f:
                    body = f.read()
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("X-Data-Source", "local-snapshot")
                self.end_headers()
                self.wfile.write(body)
                return
        super().do_GET()


if __name__ == "__main__":
    print(f"Szczyrk Interactive Map Prototype v2: http://localhost:{PORT}")
    http.server.ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
