"""Hakee oman kaupan (happyangler.com) tuotteet ja hinnat kokoelmittain
Shopifyn julkisesta products.json-rajapinnasta.
Tallentaa tiedoston data/tuotteet.json:
  tuotteet: {id: {n nimi, b merkki, h handle, p hinta, ap ennen-hinta, s saatavilla, sku, ean, img}}
  kokoelmat: {kokoelman handle: [tuote-id, ...]}"""
import json, os, sys, time, urllib.request, urllib.error

BASE = "https://happyangler.com/fi"
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
      "Accept": "application/json", "Cookie": "localization=FI; cart_currency=EUR"}


def get(url):
    for i in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r:
                return json.loads(r.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            if e.code == 404:
                return None
            time.sleep(10 * (i + 1) if e.code == 429 else 3 * (i + 1))
        except Exception:
            time.sleep(3 * (i + 1))
    print("haku epäonnistui:", url, file=sys.stderr)
    return None


def num(v):
    try:
        return round(float(v), 2) if v not in (None, "") else None
    except ValueError:
        return None


# Tarkistus: näkyykö hinta suomalaiselle asiakkaalle samana (ALV) evästeellä ja ilman
tark = {}
for nimi, hdr in [("FI-eväste", UA), ("ei evästettä", {k: v for k, v in UA.items() if k != "Cookie"})]:
    for u in ["/products/garmin-livescope-2-lvs44-liveanturi.js", "/products.json?limit=1"]:
        try:
            with urllib.request.urlopen(urllib.request.Request(BASE + u, headers=hdr), timeout=40) as r:
                d = json.loads(r.read().decode("utf-8"))
            if "products" in d:
                d = d["products"][0]
            v = (d.get("variants") or [{}])[0]
            tark[nimi + " " + u] = {"nimi": d.get("title"), "price": v.get("price"), "compare": v.get("compare_at_price")}
        except Exception as e:
            tark[nimi + " " + u] = str(e)
json.dump(tark, open("data/hintatarkistus.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)

kok = json.load(open("data/kokoelmat.json", encoding="utf-8"))["kokoelmat"]
tuotteet, kokoelmat, virheet = {}, {}, 0
for c in kok:
    if not c.get("tuotteita"):
        continue
    ids, page = [], 1
    while page < 40:
        d = get(f"{BASE}/collections/{c['handle']}/products.json?limit=250&page={page}")
        if d is None:
            virheet += 1
            break
        ps = d.get("products") or []
        if not ps:
            break
        for p in ps:
            pid = str(p["id"])
            ids.append(pid)
            if pid in tuotteet:
                continue
            vs = p.get("variants") or [{}]
            hinnat = [num(v.get("price")) for v in vs if num(v.get("price")) is not None]
            ennen = [num(v.get("compare_at_price")) for v in vs if num(v.get("compare_at_price"))]
            img = (p.get("images") or [{}])[0].get("src")
            t = {"n": p["title"].strip(), "b": p.get("vendor") or "", "h": p["handle"],
                 "p": min(hinnat) if hinnat else None,
                 "s": any(v.get("available") for v in vs)}
            if len(set(hinnat)) > 1:
                t["pmax"] = max(hinnat)
            if ennen and hinnat and max(ennen) > min(hinnat):
                t["ap"] = max(ennen)
            sku, ean = vs[0].get("sku"), vs[0].get("barcode")
            if sku:
                t["sku"] = sku
            if ean:
                t["ean"] = ean
            if img:
                t["img"] = img + ("&" if "?" in img else "?") + "width=120"
            tuotteet[pid] = t
        if len(ps) < 250:
            break
        page += 1
        time.sleep(0.4)
    kokoelmat[c["handle"]] = ids
    time.sleep(0.4)

if len(tuotteet) < 50:
    raise SystemExit(f"liian vähän tuotteita ({len(tuotteet)}), ei tallenneta")
path = "data/tuotteet.json"
if os.path.exists(path):
    old = json.load(open(path, encoding="utf-8"))
    if old.get("tuotteet") == tuotteet and old.get("kokoelmat") == kokoelmat:
        print("ei muutoksia")
        sys.exit(0)
out = {"haettu": time.strftime("%Y-%m-%d"), "lahde": BASE, "tuotteet": tuotteet, "kokoelmat": kokoelmat}
json.dump(out, open(path, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print(len(tuotteet), "tuotetta,", len(kokoelmat), "kokoelmaa, epäonnistuneita hakuja", virheet,
      "EAN-koodeja", sum(1 for t in tuotteet.values() if "ean" in t))
