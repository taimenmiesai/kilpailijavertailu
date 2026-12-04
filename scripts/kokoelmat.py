"""Lukee oman kaupan (happyangler.com) kokoelmaluettelon Shopifyn julkisesta
collections.json-rajapinnasta ja tallentaa sen tiedostoon data/kokoelmat.json,
jos luettelo on muuttunut."""
import json, os, sys, time, urllib.request

BASE = "https://happyangler.com/fi"
UA = {"User-Agent": "Mozilla/5.0 (kilpailijavertailu; kokoelmaluettelo)"}

def get(url):
    for i in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
                return r.read().decode("utf-8")
        except Exception as e:
            print("virhe", url, e, file=sys.stderr)
            time.sleep(3 * (i + 1))
    raise SystemExit("haku epäonnistui: " + url)

kok, page = [], 1
while page < 50:
    d = json.loads(get(f"{BASE}/collections.json?limit=250&page={page}"))["collections"]
    if not d:
        break
    for c in d:
        kok.append({"handle": c["handle"], "nimi": c["title"].strip(),
                    "tuotteita": c.get("products_count"),
                    "paivitetty": (c.get("updated_at") or "")[:10]})
    page += 1
kok.sort(key=lambda c: c["nimi"].lower())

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
print("päivitetty,", len(kok), "kokoelmaa")
