// Uuden kilpailijan lisäys: tallentuu tämän selaimen muistiin, pysyvä lisäys GitHub-ilmoituksella
(function(){
  var KEY='kv-lisatyt-kilpailijat', REPO='https://github.com/taimenmiesai/kilpailijavertailu/issues/new';
  var form=document.getElementById('addcomp'),err=document.getElementById('addcomp-err'),wrap=document.getElementById('added'),list=document.getElementById('addedlist');
  if(!form)return;
  function load(){try{return JSON.parse(localStorage.getItem(KEY))||[];}catch(e){return [];}}
  function save(a){try{localStorage.setItem(KEY,JSON.stringify(a));return true;}catch(e){return false;}}
  var mem=load();
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function host(u){try{return new URL(u).hostname.replace(/^www\./,'');}catch(e){return u;}}
  function issue(c){var b='Lisätään kilpailijaseurantaan uusi kilpailija.\n\nNimi: '+c.nimi+'\nOsoite: '+c.url+'\nMiksi seurataan: '+(c.huom||'-')+'\nLisätty: '+c.pvm;
    return REPO+'?title='+encodeURIComponent('Uusi kilpailija: '+c.nimi)+'&labels=kilpailija&body='+encodeURIComponent(b);}
  function render(){
    wrap.hidden=!mem.length;
    list.innerHTML=mem.map(function(c,i){return '<div class="compcard added" style="--c:var(--muted)"><h3><span class="dot" style="background:var(--muted)"></span>'+esc(c.nimi)+'</h3>'+
      '<p class="note">Lisätty '+esc(c.pvm)+' tällä selaimella. Ei vielä kuvakaappauksia eikä hintoja.</p>'+(c.huom?'<p>'+esc(c.huom)+'</p>':'')+
      '<div class="links"><a href="'+esc(c.url)+'" rel="noopener" target="_blank">'+esc(host(c.url))+' ↗</a><a href="'+esc(issue(c))+'" rel="noopener" target="_blank">Lähetä ylläpitoon ↗</a>'+
      '<button type="button" class="linkbtn" data-del="'+i+'">Poista</button></div></div>';}).join('');
  }
  list.addEventListener('click',function(e){var b=e.target.closest('[data-del]');if(!b)return;mem.splice(+b.dataset.del,1);save(mem);render();});
  form.addEventListener('submit',function(e){
    e.preventDefault();var f=new FormData(form),nimi=(f.get('nimi')||'').trim(),url=(f.get('url')||'').trim(),huom=(f.get('huom')||'').trim();
    if(url&&!/^https?:\/\//i.test(url))url='https://'+url;
    var ok=true;try{var u=new URL(url);ok=/^https?:$/.test(u.protocol)&&u.hostname.indexOf('.')>0;}catch(x){ok=false;}
    if(!nimi){err.textContent='Anna kaupan nimi.';err.hidden=false;form.nimi.focus();return;}
    if(!ok){err.textContent='Tarkista verkko-osoite, esim. https://www.esimerkki.fi/';err.hidden=false;form.url.focus();return;}
    err.hidden=true;var d=new Date(),c={nimi:nimi,url:url,huom:huom,pvm:d.getDate()+'.'+(d.getMonth()+1)+'.'+d.getFullYear()};
    mem.push(c);var stored=save(mem);form.reset();render();
    if(!stored){err.textContent='Selain ei salli tallennusta, joten lisäys katoaa, kun sivu suljetaan. Lähetä se ylläpitoon, jotta se säilyy.';err.hidden=false;}
    list.lastElementChild&&list.lastElementChild.scrollIntoView({block:'nearest'});
  });
  render();
})();
