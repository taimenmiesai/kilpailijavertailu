// Kampanja-arkiston kalenteri
(function(){
  var WHO={oma:{n:'Omat',c:'var(--oma)'},ruoto:{n:'Ruoto',c:'var(--ruoto)'},kurre:{n:'Kurre',c:'var(--kurre)'},soder:{n:'Söder',c:'var(--soder)'},baits:{n:'Baits',c:'var(--baits)'},motonet:{n:'Motonet',c:'var(--motonet)'}};
  // real: true = kerätty kilpailijan etusivulta (obs = havaintopäivät); false = omien kampanjoiden esimerkki
  var C=[
    {who:'ruoto',s:'2026-09-01',e:'2026-09-30',t:"Garmin-karttakorttikampanja",ch:'Etusivu',real:true,obs:"26.11. ja 4.12.",f:{"Lähde": "Etusivun alatunnisteen linkki ”Garmin karttakorttikampanja 1.–30.9.2026”", "Kesto": "1.–30.9.2026"}},
    {who:'ruoto',s:'2026-11-01',e:'2026-11-30',t:"Black Friday -hinnat nyt Ruodossa",ch:'Etusivu',real:true,obs:"26.11.",f:{"Otsikko": "”Black Friday -hinnat nyt Ruodossa”", "Kesto": "Koko marraskuu (”marraskuun aikana”). Osio poistunut 4.12.", "Alennus": "Ei prosentteja etusivulla", "Keinot": "Niukkuus (”vain rajattu erä”), 30 päivän hintatakuu"}},
    {who:'ruoto',s:'2026-11-26',e:'2026-12-03',t:"Livescope 2 – ennakkovaraus",ch:'Etusivu',real:true,obs:"26.11.",f:{"Otsikko": "”Garmin Livescope 2 – uutuudet nyt ennakkovarattavissa”", "Hinnat": "LVS44 2 199 €, LVS42HD 2 299 €"}},
    {who:'ruoto',s:'2026-12-04',e:'2026-12-31',t:"Livescope 2 – nyt myynnissä",ch:'Etusivu',real:true,obs:"4.12.",f:{"Otsikko": "”Garmin Livescope 2 – uutuudet nyt myynnissä”", "Hinnat": "LVS44 2 229 €, LVS42HD 2 239 €", "Kesto": "Havaittu 4.12., loppu ei tiedossa"}},
    {who:'ruoto',s:'2026-12-04',e:'2026-12-24',t:"Joululahjat",ch:'Etusivu',real:true,obs:"4.12.",f:{"Keinot": "JOULULAHJAT ensimmäisenä päävalikossa", "Kesto": "Havaittu 4.12., loppu arvio (jouluaatto)"}},
    {who:'kurre',s:'2026-11-23',e:'2026-11-30',t:"Black Friday 2026",ch:'Etusivu',real:true,obs:"26.11.",f:{"Otsikko": "”Black Friday 2026 | 23.11–30.11”", "Alennus": "ALE −15…−50 %, 499 tuotetta", "Tuotteet": "Painopiste vaatteissa: Fjällräven, Westin, Svartzonker"}},
    {who:'kurre',s:'2026-12-04',e:'2026-12-31',t:"Fjällräven talvivaatteet",ch:'Etusivu',real:true,obs:"4.12.",f:{"Otsikko": "”Fjällräven talvivaatteet – pysy lämpimänä tyylillä”", "Kesto": "Havaittu 4.12., loppu ei tiedossa", "Alennus": "Ei alennusta herossa"}},
    {who:'kurre',s:'2026-11-26',e:'2026-12-24',t:"Lahjaksi-valikko",ch:'Etusivu',real:true,obs:"26.11. ja 4.12.",f:{"Keinot": "Lahjaksi omana päävalikon kohtana", "Kesto": "Loppu arvio (jouluaatto)"}},
    {who:'soder',s:'2026-11-26',e:'2026-12-08',t:"Black Week",ch:'Etusivu',real:true,obs:"26.11. ja 4.12.",f:{"Otsikko": "”Black Week”", "Kesto": "Käynnissä 26.11. ja yhä 4.12. Tuotekorttien laskuri näytti molempina päivinä 4 päivää, joten loppu on arvio.", "Alennus": "Kategoriat −15…−30 %", "Keinot": "Lähtölaskurit, yliviivatut ennen-hinnat, Superdeals"}},
    {who:'soder',s:'2026-11-26',e:'2026-11-26',t:"Deal of the Day: Strike Pro Guppie",ch:'Etusivu',real:true,obs:"26.11.",f:{"Tarjous": "Strike Pro Guppie 13,5 cm 15,90 € (Ruoto 21,99 €, Kurre 23,90 €)"}},
    {who:'soder',s:'2026-12-04',e:'2026-12-04',t:"Deal of the Day: OGP Seatrout Box",ch:'Etusivu',real:true,obs:"4.12.",f:{"Tarjous": "OGP Seatrout Anglers Surprise Box 18,90 € (ennen 46,90 €, −60 %)"}},
    {who:'soder',s:'2026-11-26',e:'2026-12-17',t:"Garmin Holiday Deals",ch:'Etusivu',real:true,obs:"26.11. ja 4.12.",f:{"Tuotteet": "GPSMAP 923 1 279 € (ennen 1 549 €). Echomap UHD2 92sv 26.11. 989 €, 4.12. 1 089 €.", "Kesto": "Laskuri näytti 13 päivää sekä 26.11. että 4.12., joten loppu on arvio."}},
    {who:'soder',s:'2026-12-04',e:'2026-12-19',t:"Mega Deal",ch:'Etusivu',real:true,obs:"4.12.",f:{"Keinot": "”Mega Deal!” -laskurit 15–16 päivää, mm. Westin Ricky The Roach Limited Edition alk. 11,90 € (ennen 23,90 €)"}},
    {who:'baits',s:'2026-12-04',e:'2026-12-24',t:"Lahjakortti joululahjaksi",ch:'Etusivu',real:true,obs:"4.12.",f:{"Otsikko": "”Anna valinnanvaraa lahjaksi – Baits.fi-lahjakortilla saaja valitsee itse suosikkinsa!”", "Kesto": "Havaittu 4.12., loppu arvio"}},
    {who:'baits',s:'2026-12-04',e:'2026-12-31',t:"Väinö Ice Lodge -pilkkiteltat",ch:'Etusivu',real:true,obs:"4.12.",f:{"Hinnat": "Malli 600 749 €, malli 800 799 €", "Kesto": "Havaittu 4.12., loppu ei tiedossa"}},
    {who:'baits',s:'2026-12-04',e:'2026-12-31',t:"Pro-vakuumipussit: 5 kpl = −25 %",ch:'Etusivu',real:true,obs:"4.12.",f:{"Alennus": "Osta vähintään 5 kpl = −25 %", "Kesto": "Havaittu 4.12., loppu ei tiedossa"}},
    {who:'baits',s:'2026-12-04',e:'2026-12-31',t:"Robota RV1 rahtivapaasti",ch:'Etusivu',real:true,obs:"4.12.",f:{"Tarjous": "Robota RV1 -kenttävannesaha 3 490 €, toimitus 0 € koko Suomeen", "Kesto": "Havaittu 4.12., loppu ei tiedossa"}},
    {who:'baits',s:'2026-12-04',e:'2026-12-31',t:"Pilkkiteltta erikoishintaan",ch:'Etusivu',real:true,obs:"4.12.",f:{"Tarjous": "Scandinavian Tackle Orange 1 -pilkkiteltta 109 € (ennen 169 €, −36 %)", "Kesto": "Havaittu 4.12., loppu ei tiedossa"}},
    {who:'oma',s:'2026-09-14',e:'2026-09-27',t:'Oma: Syksyn petokalaviikot',ch:'Verkkokauppa',real:false,f:{'Alennus':'−20 % vieheistä','Tuotteet':'Hauki- ja kuhavieheet'}},
    {who:'oma',s:'2026-11-24',e:'2026-11-30',t:'Oma: Black Friday',ch:'Verkkokauppa',real:false,f:{'Alennus':'−15…−40 %','Tuotteet':'Kelat, luotaimet, vaatteet'}},
    {who:'oma',s:'2026-11-27',e:'2026-11-27',t:'Oma uutiskirje: Black Friday',ch:'Sähköposti',real:false,f:{'Aiherivi':'”Black Friday alkoi – parhaat tarjoukset kalastajalle”'}},
    {who:'oma',s:'2026-12-01',e:'2026-12-24',t:'Oma: Joulukalenteri',ch:'Verkkokauppa',real:false,f:{'Alennus':'Päivän luukku, vaihtuva tarjous','Tuotteet':'Joka päivä eri tuote'}},
    {who:'oma',s:'2025-11-27',e:'2025-12-01',t:'Oma: Black Friday 2025',ch:'Verkkokauppa',real:false,f:{'Alennus':'−15…−30 %'}},
    {who:'oma',s:'2025-12-01',e:'2025-12-24',t:'Oma: Joulukalenteri 2025',ch:'Verkkokauppa',real:false,f:{}},
    {who:'oma',s:'2026-01-05',e:'2026-01-25',t:"Oma: Alennusmyynti",ch:'Verkkokauppa',real:false,f:{"Alennus": "−30…−60 %", "Tuotteet": "Vaatteet ja edellisen kauden kelat"}},
    {who:'oma',s:'2026-02-09',e:'2026-02-22',t:"Oma: Pilkkiviikot",ch:'Verkkokauppa',real:false,f:{"Alennus": "−15 % pilkkitarvikkeista"}},
    {who:'oma',s:'2026-03-16',e:'2026-03-29',t:"Oma: Kevään perhokalastus",ch:'Verkkokauppa',real:false,f:{"Alennus": "−20 % perhoista"}},
    {who:'oma',s:'2026-04-27',e:'2026-05-10',t:"Oma: Veneilijän kevät",ch:'Verkkokauppa',real:false,f:{"Alennus": "−15 % veneilytarvikkeista"}},
    {who:'oma',s:'2026-06-15',e:'2026-06-28',t:"Oma: Juhannus",ch:'Verkkokauppa',real:false,f:{"Alennus": "−20 % mökkikalastukseen"}},
    {who:'oma',s:'2026-06-18',e:'2026-06-18',t:"Oma uutiskirje: Juhannuksen kalavinkit",ch:'Sähköposti',real:false,f:{"Aiherivi": "”Juhannuksen 5 varmaa kalapaikkaa”"}},
    {who:'oma',s:'2026-07-13',e:'2026-08-02',t:"Oma: Kesäale",ch:'Verkkokauppa',real:false,f:{"Alennus": "−20…−50 %"}},
    {who:'oma',s:'2026-10-12',e:'2026-10-25',t:"Oma: Luotainviikot",ch:'Verkkokauppa',real:false,f:{"Alennus": "−10 % luotaimista, ilmainen asennusohje"}},
    {who:'oma',s:'2025-03-17',e:'2025-03-30',t:"Oma: Kevään perhokalastus 2025",ch:'Verkkokauppa',real:false,f:{"Alennus": "−15 % perhoista"}},
    {who:'oma',s:'2025-06-16',e:'2025-06-29',t:"Oma: Juhannus 2025",ch:'Verkkokauppa',real:false,f:{"Alennus": "−15 %"}},
    {who:'oma',s:'2025-07-14',e:'2025-08-03',t:"Oma: Kesäale 2025",ch:'Verkkokauppa',real:false,f:{"Alennus": "−20…−40 %"}},
    {who:'oma',s:'2025-10-13',e:'2025-10-26',t:"Oma: Luotainviikot 2025",ch:'Verkkokauppa',real:false,f:{}}
  ];
  C.forEach(function(c,i){c.id=i;});
  var DAY=864e5, TODAY=Date.UTC(2026,11,4);
  function P(d){var a=d.split('-');return Date.UTC(+a[0],+a[1]-1,+a[2]);}
  function F(t){var d=new Date(t);return d.getUTCDate()+'.'+(d.getUTCMonth()+1)+'.'+d.getUTCFullYear();}
  function shiftY(t,y){var d=new Date(t);return Date.UTC(d.getUTCFullYear()+y,d.getUTCMonth(),d.getUTCDate());}
  var $=function(id){return document.getElementById(id);};
  var sel=null;

  function active(){var o={};document.querySelectorAll('.calctl input[data-who]').forEach(function(x){o[x.dataset.who]=x.checked;});return o;}

  function buildCal(from,to,title){
    var n=Math.round((to-from)/DAY)+1, on=active();
    var root=document.createElement('div');root.className='calwrap';
    var cal=document.createElement('div');cal.className='cal';cal.style.setProperty('--n',n);cal.style.setProperty('--minw',(96+n*16)+'px');
    root.appendChild(cal);
    var tt=document.createElement('div');tt.className='cal-title';tt.textContent=title;cal.appendChild(tt);
    var head=document.createElement('div');head.className='cal-head';head.innerHTML='<div></div>';
    var days=document.createElement('div');days.className='days';
    for(var i=0;i<n;i++){var t=from+i*DAY,d=new Date(t),el=document.createElement('div'),dow=d.getUTCDay();
      if(dow===0||dow===6)el.className='wknd';
      if(d.getUTCDate()===1||i===0){el.className+=' mstart';el.innerHTML=d.getUTCDate()+'<br>'+['tammi','helmi','maalis','huhti','touko','kesä','heinä','elo','syys','loka','marras','joulu'][d.getUTCMonth()];}
      else el.textContent=d.getUTCDate();
      days.appendChild(el);}
    head.appendChild(days);cal.appendChild(head);
    var any=false;
    Object.keys(WHO).forEach(function(w){
      if(!on[w])return; any=true;
      var lane=document.createElement('div');lane.className='cal-lane';
      lane.innerHTML='<div class="lname"><span class="dot" style="background:'+WHO[w].c+';margin:5px 0 0"></span>'+WHO[w].n+'</div>';
      var tr=document.createElement('div');tr.className='track';
      var items=C.filter(function(c){return c.who===w&&P(c.e)>=from&&P(c.s)<=to;}).sort(function(a,b){return P(a.s)-P(b.s);});
      var rows=[];
      items.forEach(function(c){
        var s=Math.max(P(c.s),from),e=Math.min(P(c.e),to),r=0;
        while(rows[r]!==undefined&&rows[r]>=s)r++; rows[r]=e;
        var b=document.createElement('button');b.type='button';
        b.className='cal-bar'+(c.real?'':' demo')+(c.ch==='Sähköposti'?' mail':'')+(sel===c.id?' sel':'');
        b.style.setProperty('--c',WHO[w].c);
        b.style.left=((s-from)/DAY/n*100)+'%';b.style.width='calc('+(((e-s)/DAY+1)/n*100)+'% - 2px)';
        b.style.top=(8+r*24)+'px';
        b.textContent=(c.ch==='Sähköposti'?'✉ ':'')+c.t;
        b.title=c.t+' ('+F(P(c.s))+'–'+F(P(c.e))+')'+(c.real?'':' – esimerkki');
        b.setAttribute('aria-label',WHO[w].n+': '+b.title);
        b.addEventListener('click',function(){show(c);});
        tr.appendChild(b);
      });
      tr.style.minHeight=(16+Math.max(1,rows.length)*24)+'px';
      if(TODAY>=from&&TODAY<=to){var td=document.createElement('div');td.className='cal-today';td.style.left=((TODAY-from)/DAY/n*100+0.5/n*100)+'%';tr.appendChild(td);}
      lane.appendChild(tr);cal.appendChild(lane);
    });
    if(!any){var em=document.createElement('div');em.className='calempty';em.textContent='Valitse vähintään yksi kilpailija tai omat kampanjat.';cal.appendChild(em);}
    return root;
  }

  function show(c){
    sel=c.id;var d=$('c-detail');d.hidden=false;d.style.setProperty('--c',WHO[c.who].c);
    var f=Object.assign({'Kilpailija':WHO[c.who].n,'Kanava':c.ch,'Ajankohta':F(P(c.s))+(c.s!==c.e?' – '+F(P(c.e)):'')},c.f);
    d.innerHTML='<span class="badge '+(c.real?'real">Kerätty '+c.obs:'demo">Esimerkki')+'</span><h4>'+c.t+'</h4><dl>'+Object.keys(f).map(function(k){return '<dt>'+k+'</dt><dd>'+f[k]+'</dd>';}).join('')+'</dl>';
    render(true);
  }

  function days(w,from,to){var set={},cnt=0;C.forEach(function(c){if(c.who!==w||c.ch==='Sähköposti')return;var s=Math.max(P(c.s),from),e=Math.min(P(c.e),to);for(var t=s;t<=e;t+=DAY)set[t]=1;});for(var k in set)cnt++;return cnt;}
  function count(w,from,to){return C.filter(function(c){return c.who===w&&P(c.e)>=from&&P(c.s)<=to;}).length;}

  function render(keepDetail){
    var from=P($('c-from').value),to=P($('c-to').value);
    if(!(from<=to)){$('c-cals').innerHTML='<div class="calempty">Alkupäivän pitää olla ennen loppupäivää.</div>';return;}
    var box=$('c-cals');box.innerHTML='';
    box.appendChild(buildCal(from,to,F(from)+' – '+F(to)));
    var cmp=$('c-cmp').checked;
    if(cmp){var pf=shiftY(from,-1),pt=shiftY(to,-1);box.appendChild(buildCal(pf,pt,'Edellinen vuosi: '+F(pf)+' – '+F(pt)));}
    var tf=(TODAY>=from&&TODAY<=to)?(TODAY-from)/(to-from+DAY):0;
    var wraps=box.querySelectorAll('.calwrap');
    wraps.forEach(function(wr){if(wr.scrollWidth>wr.clientWidth&&tf>0){var c=wr.firstChild;wr.scrollLeft=Math.max(0,96+tf*(c.scrollWidth-96)-wr.clientWidth/2);}
      wr.addEventListener('scroll',function(){wraps.forEach(function(o){if(o!==wr&&Math.abs(o.scrollLeft-wr.scrollLeft)>1)o.scrollLeft=wr.scrollLeft;});});});
    $('c-cmpwrap').hidden=!cmp;
    if(cmp){var on=active(),pf2=shiftY(from,-1),pt2=shiftY(to,-1);
      var h='<thead><tr><th></th><th class="num">Kampanjoita '+new Date(from).getUTCFullYear()+'</th><th class="num">Kampanjapäiviä</th><th class="num">Kampanjoita '+new Date(pf2).getUTCFullYear()+'</th><th class="num">Kampanjapäiviä</th><th class="num">Muutos (pv)</th></tr></thead><tbody>';
      Object.keys(WHO).forEach(function(w){if(!on[w])return;var a=days(w,from,to),b=days(w,pf2,pt2),dd=a-b;
        h+='<tr><td><span class="dot" style="background:'+WHO[w].c+'"></span>'+WHO[w].n+'</td><td class="num">'+count(w,from,to)+'</td><td class="num">'+a+'</td><td class="num">'+count(w,pf2,pt2)+'</td><td class="num">'+b+'</td><td class="num">'+(dd>0?'+':'')+dd+'</td></tr>';});
      $('c-cmptable').innerHTML=h+'</tbody>';}
    if(!keepDetail&&sel!==null){var c=C[sel];if(!(P(c.e)>=from&&P(c.s)<=to)||!active()[c.who]){sel=null;$('c-detail').hidden=true;}}
  }

  $('c-preset').addEventListener('change',function(){var v=this.value;if(v==='custom')return;var a=v.split('|');$('c-from').value=a[0];$('c-to').value=a[1];render();});
  ['c-from','c-to'].forEach(function(id){$(id).addEventListener('change',function(){$('c-preset').value='custom';render();});});
  $('c-cmp').addEventListener('change',function(){render();});
  document.querySelectorAll('.calctl input[data-who]').forEach(function(x){x.addEventListener('change',function(){render();});});
  function view(cal){$('arch-cal').hidden=!cal;$('arch-list').hidden=cal;$('v-cal').setAttribute('aria-pressed',cal);$('v-list').setAttribute('aria-pressed',!cal);}
  $('v-cal').addEventListener('click',function(){view(true);});
  $('v-list').addEventListener('click',function(){view(false);});
  render();
})();
