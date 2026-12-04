// Hintavertailun hintahistoria: vain kerättyjä havaintoja
(function(){
  var ST={ruoto:{n:'Ruoto',c:'var(--ruoto)'},kurre:{n:'Kurre',c:'var(--kurre)'},soder:{n:'Söder',c:'var(--soder)'},baits:{n:'Baits',c:'var(--baits)'}};
  // [päivä, hinta] kerätty kauppojen sivuilta
  var H={"lvs44": {"ruoto": [["2026-11-26", 2199], ["2026-12-04", 2229]], "kurre": [["2026-11-26", 1949], ["2026-12-04", 2301]], "soder": [["2026-11-26", 2029], ["2026-12-04", 2029]]}, "lvs42hd": {"ruoto": [["2026-11-26", 2299], ["2026-12-04", 2239]], "kurre": [["2026-11-26", 1999], ["2026-12-04", 2406]], "soder": [["2026-11-26", 2119], ["2026-12-04", 2119]]}, "uhd2-92sv": {"ruoto": [["2026-11-26", 999.9], ["2026-12-04", 999.9]], "kurre": [["2026-11-26", 1290], ["2026-12-04", 1290]], "soder": [["2026-11-26", 989], ["2026-12-04", 1089]]}, "fuego-lt": {"ruoto": [["2026-11-26", 99.99], ["2026-12-04", 99.99]], "kurre": [["2026-11-26", 109], ["2026-12-04", 109]], "soder": [["2026-11-26", 99], ["2026-12-04", 99]], "baits": [["2026-12-04", 99]]}, "lamson-cadet": {"ruoto": [["2026-11-26", 389.9], ["2026-12-04", 389.9]], "soder": [["2026-11-26", 319.9], ["2026-12-04", 319.9]]}, "tatula-tws300": {"ruoto": [["2026-12-04", 269.9]], "soder": [["2026-12-04", 249]], "baits": [["2026-12-04", 189]]}};
  var DAY=864e5;
  function P(d){var a=d.split('-');return Date.UTC(+a[0],+a[1]-1,+a[2]);}
  function F(t){var d=new Date(t);return d.getUTCDate()+'.'+(d.getUTCMonth()+1)+'.';}
  function fmt(v){return v.toLocaleString('fi-FI',{minimumFractionDigits:v%1?2:0,maximumFractionDigits:2})+' €';}
  function chart(id){
    var data=H[id],keys=Object.keys(data),W=760,Hh=240,L=64,R=130,T=14,B=28,all=[],ds={};
    keys.forEach(function(k){data[k].forEach(function(p){all.push(p[1]);ds[p[0]]=1;});});
    var dates=Object.keys(ds).map(P).sort(),t0=dates[0],t1=dates[dates.length-1];if(t1===t0){t0-=4*DAY;t1+=4*DAY;}
    var mn=Math.min.apply(null,all),mx=Math.max.apply(null,all),pad=(mx-mn)*0.15||mx*0.05;mn=Math.max(0,mn-pad);mx=mx+pad;
    var x=function(t){return L+(t-t0)/(t1-t0)*(W-L-R);},y=function(v){return T+(mx-v)/(mx-mn)*(Hh-T-B);};
    var g='';
    for(var i=0;i<=4;i++){var v=mn+(mx-mn)*i/4,yy=y(v);g+='<line class="grid" x1="'+L+'" x2="'+(W-R)+'" y1="'+yy+'" y2="'+yy+'"/><text x="'+(L-8)+'" y="'+(yy+4)+'" text-anchor="end">'+Math.round(v).toLocaleString('fi-FI')+' €</text>';}
    dates.forEach(function(t){g+='<line class="grid" x1="'+x(t)+'" x2="'+x(t)+'" y1="'+T+'" y2="'+(Hh-B)+'"/><text x="'+x(t)+'" y="'+(Hh-8)+'" text-anchor="middle">'+F(t)+'</text>';});
    var used=[];
    keys.forEach(function(k){var s=data[k],pts=s.map(function(p){return x(P(p[0]))+','+y(p[1]);});
      if(s.length>1)g+='<polyline fill="none" stroke="'+ST[k].c+'" stroke-width="2.5" points="'+pts.join(' ')+'"/>';
      s.forEach(function(p){g+='<circle cx="'+x(P(p[0]))+'" cy="'+y(p[1])+'" r="4.5" fill="'+ST[k].c+'"><title>'+ST[k].n+' '+F(P(p[0]))+'2026: '+fmt(p[1])+'</title></circle>';});
      var last=s[s.length-1],ly=y(last[1]);used.forEach(function(u){if(Math.abs(u-ly)<14)ly=u+14;});used.push(ly);
      g+='<text class="lbl" x="'+(x(P(last[0]))+10)+'" y="'+(ly+4)+'" style="fill:'+ST[k].c+'">'+ST[k].n+' '+fmt(last[1])+'</text>';
    });
    var leg='<div class="histlegend">'+keys.map(function(k){return '<span><i style="background:'+ST[k].c+'"></i>'+ST[k].n+'</span>';}).join('')+'<span>● Kerätty havainto</span></div>';
    return leg+'<svg class="histchart" viewBox="0 0 '+W+' '+Hh+'" role="img" aria-label="Hintahistoria: kerätyt hinnat 26.11. ja 4.12.2026.">'+g+'</svg>';
  }
  document.querySelectorAll('#hinnat tr[data-pid] .histbtn').forEach(function(b){
    b.addEventListener('click',function(){
      var tr=b.closest('tr'),nx=tr.nextElementSibling,open=b.getAttribute('aria-expanded')==='true';
      if(open){if(nx&&nx.classList.contains('hist'))nx.remove();b.setAttribute('aria-expanded','false');return;}
      var h=document.createElement('tr');h.className='hist';h.innerHTML='<td colspan="6">'+chart(tr.dataset.pid)+'</td>';
      tr.after(h);b.setAttribute('aria-expanded','true');
    });
  });
})();
