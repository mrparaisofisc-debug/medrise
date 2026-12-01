"""Gera a landing estática dentro de index.html (entre <!--PRE--> e <!--/PRE-->).

Rode sempre que mudar a landing no app.js:
    python3 tools/prerender.py
Precisa de: pip install playwright && python3 -m playwright install chromium
"""
import asyncio, http.server, re, threading, functools, pathlib, hashlib
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
IDX = ROOT / "index.html"

class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

def serve():
    h = functools.partial(Q, directory=str(ROOT))
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv

async def main():
    # esvazia a landing antiga antes, senão o app reaproveita a versão pronta e nada muda
    s0 = IDX.read_text(encoding="utf-8")
    IDX.write_text(re.sub(r"<!--PRE-->.*?<!--/PRE-->", "<!--PRE--><!--/PRE-->", s0, count=1, flags=re.S), encoding="utf-8")
    srv = serve(); port = srv.server_address[1]
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 390, "height": 844})
        await pg.route(re.compile(r"facebook|jsdelivr"), lambda r: r.abort())
        await pg.goto(f"http://127.0.0.1:{port}/")
        await pg.wait_for_function("document.querySelector('#root .lp-nav')", timeout=30000)
        html = await pg.evaluate("""()=>{const r=document.getElementById('root').cloneNode(true);
            r.querySelectorAll('.lp-reveal,.in').forEach(e=>e.classList.remove('lp-reveal','in'));
            return r.innerHTML.replace(/<!--\\/?PRE-->/g,'');}""")
        await b.close()
    srv.shutdown()
    s = IDX.read_text(encoding="utf-8")
    v = hashlib.md5((ROOT / "app.js").read_bytes()).hexdigest()[:10]
    s = re.sub(r"app\.js\?v=[0-9a-f]+", "app.js?v=" + v, s)
    s = re.sub(r"<!--PRE-->.*?<!--/PRE-->", lambda m: "<!--PRE-->" + html + "<!--/PRE-->", s, count=1, flags=re.S)
    IDX.write_text(s, encoding="utf-8")
    print("landing pré-renderizada:", len(html) // 1024, "KB")

asyncio.run(main())
