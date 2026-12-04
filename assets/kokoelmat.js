/* Seurattavat kokoelmat: raksitettava lista Happy Anglerin kokoelmista.
   Valinnat tallentuvat selaimeen (localStorage). Oletuksena valittuina ovat
   kaupan valikossa olevat kokoelmat. */
(function () {
  var KEY = 'kv-kokoelmat-v1';
  var REPO = 'https://github.com/taimenmiesai/kilpailijavertailu';
  var list = document.getElementById('kok-list');
  if (!list) return;
  var $ = function (id) { return document.getElementById(id); };
  var all = [], st = null;

  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.valitut) return s; } catch (e) {}
    return null;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function defaults() { return all.filter(function (c) { return c.valikossa; }).map(function (c) { return c.handle; }); }
  function items() { return all.concat(st.omat); }
  function isSel(h) { return st.valitut.indexOf(h) > -1; }

  function render() {
    var q = $('kok-haku').value.trim().toLowerCase();
    var vain = $('kok-vainvalitut').checked, piilo = $('kok-piilotyhjat').checked;
    var rows = items().filter(function (c) {
      if (vain && !isSel(c.handle)) return false;
      if (piilo && c.tuotteita === 0 && !c.oma) return false;
      return !q || c.nimi.toLowerCase().indexOf(q) > -1 || c.handle.indexOf(q) > -1;
    });
    list.innerHTML = rows.length ? rows.map(function (c) {
      var id = 'k-' + c.handle;
      return '<li' + (isSel(c.handle) ? ' class="on"' : '') + '><input type="checkbox" id="' + esc(id) + '" data-h="' + esc(c.handle) + '"' + (isSel(c.handle) ? ' checked' : '') + '>' +
        '<label for="' + esc(id) + '">' + esc(c.nimi) + '</label>' +
        (c.valikossa ? '<span class="kokbadge">Valikossa</span>' : '') +
        (c.oma ? '<span class="kokbadge oma">Oma</span>' : '') +
        '<span class="kokn">' + (c.tuotteita != null ? c.tuotteita + ' tuotetta' : '') + '</span>' +
        (c.url ? '<a href="' + esc(c.url) + '" target="_blank" rel="noopener" aria-label="Avaa ' + esc(c.nimi) + ' kaupassa">↗</a>' : '') +
        (c.oma ? '<button type="button" class="linkbtn" data-del="' + esc(c.handle) + '">Poista</button>' : '') + '</li>';
    }).join('') : '<li class="empty">Ei osumia.</li>';
    $('kok-valittuja').textContent = st.valitut.length;
    var names = items().filter(function (c) { return isSel(c.handle); }).map(function (c) { return '- ' + c.nimi + ' (' + c.handle + ')'; });
    var body = 'Seurattavat kokoelmat (' + names.length + ' kpl), valittu ' + new Date().toLocaleDateString('fi-FI') + ':\n\n' + names.join('\n');
    if (body.length > 6000) body = body.slice(0, 6000) + '\n… (lista katkaistu, liitä loput käsin)';
    $('kok-laheta').href = REPO + '/issues/new?labels=kokoelmat&title=' + encodeURIComponent('Seurattavat kokoelmat') + '&body=' + encodeURIComponent(body);
  }

  list.addEventListener('change', function (e) {
    var h = e.target.getAttribute('data-h'); if (!h) return;
    st.valitut = st.valitut.filter(function (x) { return x !== h; });
    if (e.target.checked) st.valitut.push(h);
    e.target.parentNode.classList.toggle('on', e.target.checked);
    save(); $('kok-valittuja').textContent = st.valitut.length; render();
  });
  list.addEventListener('click', function (e) {
    var h = e.target.getAttribute('data-del'); if (!h) return;
    st.omat = st.omat.filter(function (c) { return c.handle !== h; });
    st.valitut = st.valitut.filter(function (x) { return x !== h; });
    save(); render();
  });
  ['kok-haku', 'kok-vainvalitut', 'kok-piilotyhjat'].forEach(function (id) {
    $(id).addEventListener(id === 'kok-haku' ? 'input' : 'change', render);
  });
  $('kok-valikko').addEventListener('click', function () {
    st.valitut = defaults().concat(st.valitut.filter(function (h) { return !all.some(function (c) { return c.handle === h; }); }));
    save(); render();
  });
  $('kok-tyhjenna').addEventListener('click', function () { st.valitut = []; save(); render(); });

  $('kok-add').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, nimi = f.nimi.value.trim(), url = f.url.value.trim(), err = $('kok-err');
    err.hidden = true;
    if (!nimi) { err.textContent = 'Anna kokoelman nimi.'; err.hidden = false; f.nimi.focus(); return; }
    if (url && !/^https?:\/\/\S+$/.test(url)) { err.textContent = 'Osoitteen pitää alkaa https://'; err.hidden = false; f.url.focus(); return; }
    var m = url.match(/\/collections\/([a-z0-9\-]+)/i);
    var h = m ? m[1].toLowerCase() : 'oma-' + nimi.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    var ex = items().filter(function (c) { return c.handle === h; })[0];
    if (ex) {
      if (!isSel(h)) st.valitut.push(h);
      err.textContent = '"' + ex.nimi + '" on jo luettelossa, ja se on nyt valittuna.'; err.hidden = false;
    } else {
      st.omat.push({ handle: h, nimi: nimi, url: url || null, oma: true, tuotteita: null });
      st.valitut.push(h); f.reset();
    }
    save(); render();
  });

  fetch('data/kokoelmat.json').then(function (r) { return r.json(); }).then(function (d) {
    all = d.kokoelmat.map(function (c) { c.url = d.lahde + '/collections/' + c.handle; return c; });
    st = load() || { valitut: defaults(), omat: [] };
    var pv = d.haettu.split('-');
    $('kok-meta').textContent = all.length + ' kokoelmaa, joista ' + defaults().length + ' on kaupan valikossa. Luettelo haettu ' + (+pv[2]) + '.' + (+pv[1]) + '.' + pv[0] + '.' + (d.uudet && d.uudet.length ? ' Uusia edellisestä hausta: ' + d.uudet.length + '.' : '');
    render();
  }).catch(function () {
    $('kok-meta').textContent = 'Kokoelmaluetteloa ei saatu ladattua. Avaa sivu verkko-osoitteen kautta, ei tiedostona.';
  });
})();
