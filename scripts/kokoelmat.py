"""Lukee oman kaupan (happyangler.com) kokoelmaluettelon Shopifyn julkisesta
collections.json-rajapinnasta ja tallentaa sen tiedostoon data/kokoelmat.json,
jos luettelo on muuttunut."""
import json, os, sys, time, urllib.request

BASES = ["https://happyangler.com/fi", "https://happyangler.com", "https://www.happyangler.fi"]
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
      "Accept": "application/json,text/html;q=0.9,*/*;q=0.8", "Accept-Language": "fi-FI,fi;q=0.9"}
LOG = []

def get(url):
    for i in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
                return r.read().decode("utf-8")
        except Exception as e:
            body = ""
            if hasattr(e, "read"):
                try: body = e.read()[:300].decode("utf-8", "replace")
                except Exception: pass
            LOG.append(f"{url}: {e} {body}")
            print("virhe", url, e, file=sys.stderr)
            time.sleep(3 * (i + 1))
    return None

BASE = None
for b in BASES:
    t = get(f"{b}/collections.json?limit=1")
    if t and t.lstrip().startswith("{"):
        BASE = b
        break
if not BASE:
    open("data/kokoelmat-virhe.txt", "w").write(time.strftime("%Y-%m-%d %H:%M") + "\n" + "\n".join(LOG))
    print("\n".join(LOG))
    sys.exit(0)

kok, page = [], 1
while page < 50:
    t = get(f"{BASE}/collections.json?limit=250&page={page}")
    if t is None:
        raise SystemExit("haku keskeytyi sivulla %d" % page)
    d = json.loads(t)["collections"]
    if not d:
        break
    for c in d:
        kok.append({"handle": c["handle"], "nimi": c["title"].strip(),
                    "tuotteita": c.get("products_count"),
                    "paivitetty": (c.get("updated_at") or "")[:10]})
    page += 1
kok.sort(key=lambda c: c["nimi"].lower())

# Kaupan valikossa (navigaatiossa) olevat kokoelmat: luetaan etusivun
# <header>/<nav>-osion /collections/-linkit siinä järjestyksessä kuin ne ovat.
import re
html = get(BASE + "/") or ""
m = re.search(r"<header.*?</header>", html, re.S | re.I)
navhtml = m.group(0) if m else ""
navhtml += "".join(re.findall(r"<nav.*?</nav>", html, re.S | re.I))
navhtml += "".join(re.findall(r"<(?:details|div)[^>]*(?:menu|drawer|mega)[^>]*>.*?</(?:details|div)>", html, re.S | re.I))
valikko = []
for h in re.findall(r'href="[^"]*?/collections/([a-z0-9\-]+)', navhtml):
    if h not in valikko and h != "all":
        valikko.append(h)
for c in kok:
    c["valikossa"] = c["handle"] in valikko
open("data/valikko-debug.txt", "w").write("header %d, nav-osiot %d, valikon kokoelmia %d\n%s" % (
    len(m.group(0)) if m else 0, len(navhtml), len(valikko), "\n".join(valikko)))

path = "data/kokoelmat.json"
old = json.load(open(path, encoding="utf-8")) if os.path.exists(path) else {}
oldset = {c["handle"] for c in old.get("kokoelmat", [])}
newset = {c["handle"] for c in kok}
if old.get("kokoelmat") == kok:
    print("ei muutoksia,", len(kok), "kokoelmaa")
    sys.exit(0)
json.dump({"haettu": time.strftime("%Y-%m-%d"), "lahde": BASE,
           "uudet": sorted(newset - oldset) if old else [],
           "poistuneet": sorted(oldset - newset),
           "kokoelmat": kok},
          open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
if os.path.exists("data/kokoelmat-virhe.txt"):
    os.remove("data/kokoelmat-virhe.txt")
print("päivitetty,", len(kok), "kokoelmaa")
