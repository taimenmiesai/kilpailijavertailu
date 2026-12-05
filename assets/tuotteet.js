/* Hintavertailu > Tuotteet kokoelmittain.
   Oman kaupan tuotteet: data/tuotteet.json (kuukausiajo). Kokoelmavalikko: valitut
   kokoelmat (localStorage kv-kokoelmat-v1, oletuksena kaupan valikon kokoelmat).
   Kilpailijahinnat: data/kilpailijahinnat.json. Ensisijaisesti EAN-koodeilla haetut
   hinnat (eanhinnat, tuote-id:n mukaan), muuten käsin kerätyt hinnat nimen/EANin mukaan. */
(function () {
  var body = document.getElementById('tu-body');
  if (!body) return;
  var $ = function (id) { return document.getElementById(id); };
  var KAUPAT = ['ruoto', 'kurre', 'soder', 'baits', 'motonet'];
  var EH = {}, kaikki = [], SIVU = 50, nayta = SIVU, T = null, K = null, KH = [], POIS = null, match = {};

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function eur(v) { return v == null ? '' : v.toLocaleString('fi-FI', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €'; }
  function valitut() {
    try { var s = JSON.parse(localStorage.getItem('kv-kokoelmat-v1')); if (s && s.valitut) return s.valitut; } catch (e) {}
    return K.kokoelmat.filter(function (c) { return c.valikossa; }).map(function (c) { return c.handle; });
  }
  function pvm(s) { return s ? s.split('-').reverse().map(Number).join('.') : ''; }
  function vertaa(t) {
    var n = (t.b + ' ' + t.n).toLowerCase();
    var koodi = t.ean || (/^\d{12,14}$/.test(t.sku || '') ? t.sku : null);
    if (koodi) for (var j = 0; j < KH.length; j++) {
      if (KH[j].ean && KH[j].ean.indexOf(koodi) > -1) return KH[j];
    }
    if (POIS && POIS.test(n)) return null;
    for (var i = 0; i < KH.length; i++) {
      if (KH[i].re.every(function (r) { return r.test(n); })) return KH[i];
    }
    return null;
  }

  function render() {
    var h = $('tu-kok').value, q = $('tu-haku').value.trim().toLowerCase(), vain = $('tu-vainverr').checked;
    var ids = h === '*' ? kaikki : (T.kokoelmat[h] || []);
    var rows = ids.map(function (id) { return T.tuotteet[id]; }).filter(function (t) {
      if (!t) return false;
      if (vain && !match[t.h]) return false;
      return !q || (t.n + ' ' + t.b + ' ' + (t.sku || '') + ' ' + (t.ean || '')).toLowerCase().indexOf(q) > -1;
    });
    rows.sort(function (a, b) { return (match[b.h] ? 1 : 0) - (match[a.h] ? 1 : 0) || a.n.localeCompare(b.n, 'fi'); });
    var nv = rows.filter(function (t) { return match[t.h]; }).length;
    $('tu-count').innerHTML = '<b>' + rows.length + '</b> tuotetta, joista <b>' + nv + '</b> kilpailijahinnalla';
    body.innerHTML = rows.slice(0, nayta).map(function (t) {
      var m = match[t.h], hinnat = { ha: t.p };
      if (m) KAUPAT.forEach(function (k) { if (m.hinnat[k] != null) hinnat[k] = m.hinnat[k]; });
      var vals = Object.keys(hinnat).map(function (k) { return hinnat[k]; }).filter(function (v) { return v != null; });
      var min = m && vals.length > 1 ? Math.min.apply(null, vals) : null;
      function cell(k, v, extra) {
        if (v == null) return '<td class="num na">' + (m ? (m.ean ? 'ei löytynyt' : 'ei valikoimassa') : '–') + '</td>';
        var cls = 'num' + (min != null && v === min ? ' best' : '');
        var diff = min != null && v > min ? '<span class="diff">+' + eur(v - min).replace(',00', '') + '</span>' : '';
        var al = m && m.alkaen && m.alkaen.indexOf(k) > -1 ? 'alk. ' : '';
        var en = m && m.ennen && m.ennen[k] ? '<span class="diff">ennen ' + eur(m.ennen[k]) + '</span>' : '';
        return '<td class="' + cls + '">' + (extra || '') + al + eur(v) + diff + en + '</td>';
      }
      var ha = '';
      if (t.ap) ha = '<span class="diff">ennen ' + eur(t.ap) + '</span>';
      var haCell = cell('ha', t.p, t.pmax ? 'alk. ' : '').replace('</td>', ha + '</td>');
      return '<tr>' +
        '<td><div class="prod">' + (t.img ? '<img src="' + esc(t.img) + '" alt="" width="56" height="56" loading="lazy">' : '<span class="noimg"></span>') +
        '<div><a class="pname" href="' + esc(T.lahde + '/products/' + t.h) + '" target="_blank" rel="noopener">' + esc(t.n) + '</a>' +
        '<span class="pmeta">' + esc([t.b, /^\d{12,14}$/.test(t.sku || '') ? 'EAN ' + t.sku : t.sku, t.ean ? 'EAN ' + t.ean : ''].filter(Boolean).join(' · ')) + '</span>' +
        (m ? '<span class="pmeta">Verrattu: ' + esc(m.nimi) + '</span>' : '') + '</div></div></td>' +
        haCell + KAUPAT.map(function (k) { return cell(k, m ? m.hinnat[k] : null); }).join('') + '</tr>';
    }).join('') || '<tr><td colspan="6" class="na">Ei tuotteita.</td></tr>';
    $('tu-lisaa').hidden = rows.length <= nayta;
  }

  Promise.all(['data/tuotteet.json', 'data/kokoelmat.json', 'data/kilpailijahinnat.json'].map(function (u) {
    return fetch(u).then(function (r) { if (!r.ok) throw new Error(u); return r.json(); });
  })).then(function (d) {
    T = d[0]; K = d[1];
    if (d[2].pois && d[2].pois.length) POIS = new RegExp(d[2].pois.join('|'), 'i');
    KH = d[2].tuotteet.map(function (p) { p.re = p.tunniste.map(function (s) { return new RegExp(s, 'i'); }); return p; });
    EH = d[2].eanhinnat || {};
    Object.keys(T.tuotteet).forEach(function (id) {
      var t = T.tuotteet[id], e = EH[id], m = null;
      if (e) {
        m = { nimi: 'sama EAN-koodi, hinnat ' + pvm(d[2].eanhinnat_paivitetty), hinnat: {}, alkaen: [], ennen: {}, ean: true };
        KAUPAT.forEach(function (k) { if (e[k]) { m.hinnat[k] = e[k].p; if (e[k].alk) m.alkaen.push(k); if (e[k].ennen) m.ennen[k] = e[k].ennen; } });
      } else m = vertaa(t);
      if (m) match[t.h] = m;
    });
    var nimi = {}; K.kokoelmat.forEach(function (c) { nimi[c.handle] = c.nimi; });
    var kok = valitut().filter(function (h) { return T.kokoelmat[h] && T.kokoelmat[h].length; })
      .sort(function (a, b) { return nimi[a].localeCompare(nimi[b], 'fi'); });
    var seen = {};
    kok.forEach(function (h) { T.kokoelmat[h].forEach(function (id) { if (!seen[id]) { seen[id] = 1; kaikki.push(id); } }); });
    $('tu-kok').innerHTML = '<option value="*">Kaikki valitut kokoelmat (' + kaikki.length + ')</option>' + kok.map(function (h) { return '<option value="' + esc(h) + '">' + esc(nimi[h]) + ' (' + T.kokoelmat[h].length + ')</option>'; }).join('');
    try { var last = localStorage.getItem('kv-tuotteet-kok'); if (last && (last === '*' || kok.indexOf(last) > -1)) $('tu-kok').value = last; } catch (e) {}
    var pv = T.haettu.split('-');
    $('tu-meta').textContent = kok.length + ' valittua kokoelmaa, ' + Object.keys(T.tuotteet).length + ' tuotetta. Happy Anglerin hinnat haettu ' + (+pv[2]) + '.' + (+pv[1]) + '.' + pv[0] + ', kilpailijahinnat ' + pvm(d[2].eanhinnat_paivitetty || d[2].paivitetty) + '.';
    render();
  }).catch(function () {
    $('tu-meta').textContent = 'Tuotetietoja ei saatu ladattua.';
  });
  $('tu-kok').addEventListener('change', function () { nayta = SIVU; try { localStorage.setItem('kv-tuotteet-kok', this.value); } catch (e) {} render(); });
  $('tu-haku').addEventListener('input', function () { nayta = SIVU; render(); });
  $('tu-vainverr').addEventListener('change', function () { nayta = SIVU; render(); });
  $('tu-lisaa').addEventListener('click', function () { nayta += SIVU; render(); });
})();
