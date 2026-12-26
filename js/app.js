/* Telefon/tablet: hafif mod */
const LITE=matchMedia('(max-width:900px),(hover:none) and (pointer:coarse)').matches;
document.documentElement.classList.toggle('lite',LITE);
/* ─── Veri ─── */
const MODULE_URLS={
  cad:'https://emvalis.github.io/emvalis-cad/',
  atolye:'https://emvalis.github.io/atolye/',
  mesai:'https://emvalis.github.io/fazla-mesai/',
  rotasyon:'https://emvalis.github.io/rotasyon/',
  hisseli:'https://emvalis.github.io/hisseli-satis/',
  kat:'https://emvalis.github.io/kat-irtifaki/',
  etiket:'https://emvalis.github.io/etiket/',
  ifade:'https://emvalis.github.io/ifade-tutanagi/',
  ilmuhaber:'https://emvalis.github.io/ilmuhaber/'
};

const ICONS={
  cad:'<path d="M4 20V4l16 16z"/><path d="M8 16v-3l3 3z"/><circle cx="17" cy="7" r="3"/>',
 atolye:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',
 belge:'<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 12h6M10 16h6"/>',
parsel:'<path d="M3 7l7-3 4 1.5L21 4v12l-7 4-4-1.5L3 20z"/><path d="M10 4v14.5M14 5.5V20"/><circle cx="12" cy="12" r="1.2"/>',
 kat:'<path d="M4 21V9l8-5 8 5v12M4 21h16M8 21v-5h8v5M8 12h2M14 12h2"/>',
 imar:'<path d="M9 3L3 5v16l6-2 6 2 6-2V3l-6 2z"/><path d="M9 3v16M15 5v16"/>',
 mesai:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
 rot:'<path d="M20 8a8 8 0 0 0-14-2L4 8M4 3v5h5M4 16a8 8 0 0 0 14 2l2-2M20 21v-5h-5"/>',
 hisse:'<path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
 etiket:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
 pasta:'<path d="M12 3v9h9"/><path d="M20.5 15A9 9 0 1 1 9 3.5"/>'};
function parcel(i){let s=i*9301+49297;const R=()=>(s=(s*9301+49297)%233280)/233280,n=5+i%3,p=[];for(let k=0;k<n;k++){const a=k/n*Math.PI*2+R()*.5,r=14+R()*8;p.push([35+Math.cos(a)*r*1.5,23+Math.sin(a)*r])}return `<polygon points="${p.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')}"/>`+p.map(q=>`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="1.8"/>`).join('')}
const MODS=[
 {id:'atolye',n:'Emvalis Atölye',c:'Atölye',i:'atolye',feat:true, d:'Bilgisayar programlarından Android uygulamalarına, özel ayarlardan pratik çözümlere kadar Emvalis’in geliştirdiği her şey tek bir yerde.' ,k:'atölye atolye program fikir öneri çözüm araç'},
 {id:'ilmuhaber',n:'İlmühaber',c:'Belge',i:'belge',d:'Nüfus kaydı ve özel sorgu Excel’inden, parsel bazlı gelişmiş metinle İlmühaber belgelerini oluşturun.',k:'ilmuhaber ilmühaber tapu sicil muhtar azalar kimlik tespit hata düzeltme word docx'},

  {id:'ifade',n:'İfade Tutanağı',c:'Belge',i:'belge',d:'Tanık ifade tutanaklarını tek tıkla otomatik oluşturun; beyan metnini kartlara tıklayarak hazırlayın.',k:'ifade tutanak tanık malik beyan hak sahibi ek-1 word docx'},
 {id:'hisseli',n:'Hisseli Satış Hesaplama',c:'Tapu',i:'pasta',d:'Hisseli satışlarda alıcı paylarını tam kesirle hesaplayın, Takbis için pay ve payda değerlerini alın.',k:'hisseli satış hesaplama pay payda çıkartma oran m2 alıcı satıcı takbis'},{id:'kat',n:'Kat İrtifakı',c:'Belge',i:'kat',d:'Kat irtifakı ve kat mülkiyeti işlemleri için Takbis uyumlu KİKM dosyası hazırlayın.',k:'irtifak mülkiyet takbis kikm dosya'},
 
 {id:'imar',n:'İmar',c:'İmar',i:'imar',soon:true ,d:'Maliklere ait özel sorgu dosyalarını Netcad imar modülüne yüklenecek formata dönüştürün.',k:'kadastro takbis netcad malik özel sorgu veri birleştir',
  subs:[['A — Özel Sorgu','Netcad imar modülü formatında çıktı'],['B — Takbis Kadastro Veri Birleştir','Kadastro verilerini tek tabloda toplar'],['C — Takbis İmar Veri Birleştir','İmar verilerini tek tabloda toplar']]},
 {id:'mesai',n:'Fazla Mesai',c:'Personel',i:'mesai',d:'Personel fazla mesai çizelgelerini tek tıkla hesaplayın ve raporlayın.',k:'çizelge rapor'},
 {id:'rotasyon',n:'Rotasyon',c:'Personel',i:'rot',d:'Personel rotasyonlarını kolayca planlayın ve takip edin.',k:'görev atama'},
 {id:'hisse',n:'Hisse Hatası Düzeltme',c:'Tapu',i:'hisse',soon:true,d:'Hatalı hisse (pay/payda) kayıtlarını tespit edin ve düzeltin.',k:'hata düzeltme taşınmaz pay sicil'},
 {id:'etiket',n:'Etiket',c:'Baskı',i:'etiket',d:'Arşiv belgelerinize özel etiketleri A4 veya Postek formatında basın.',k:'baskı a4 postek yazdır etiket'},
 {id:'cad',n:'Emvalis CAD',c:'Harita',i:'cad',d:'Tarayıcıda çalışan çizim programı: parsel ve harita çizimlerinizi Emvalis CAD ile hazırlayın.',k:'cad netcad çizim harita parsel koordinat kadastro'}
];
const $=s=>document.querySelector(s), ls={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},raw(k){try{return localStorage.getItem(k)}catch(e){return null}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
MODS.forEach(m=>{if(!m.subs&&!MODULE_URLS[m.id])m.soon=true}); // adresi tanımsız modül 'Yakında' olur, ölü kart kalmaz
const norm=s=>String(s).toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
const loose=s=>norm(s).replace(/(.)\1+/g,'$1');
/* ─── Tema ─── */
const root=document.documentElement,knob=$('#knob'),meta=$('#themeColorMeta');
function setTheme(t,save){root.setAttribute('data-theme',t);knob.textContent=t==='dark'?'🌙':'☀️';$('#tog').setAttribute('aria-checked',t==='dark');meta.content=t==='dark'?'#080A0F':'#E8E6DF';if(save)try{localStorage.setItem('emv',t)}catch(e){}}
function toggleTheme(){
  const next=root.dataset.theme==='dark'?'light':'dark',tg=$('#tog').getBoundingClientRect();
  const x=tg.left+tg.width/2,y=tg.top+tg.height/2,r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  const apply=()=>{setTheme(next,1);knob.classList.remove('spin');void knob.offsetWidth;knob.classList.add('spin')};
  if(!document.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches){apply();return}
  root.classList.add('theme-vt');
  const vt=document.startViewTransition(apply);
  vt.ready.then(()=>root.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+r+'px at '+x+'px '+y+'px)']},{duration:700,easing:'cubic-bezier(.65,0,.25,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{});
  vt.finished.finally(()=>root.classList.remove('theme-vt'));
}
(()=>{const s=ls.raw('emv');setTheme(s?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'))})();
$('#tog').onclick=toggleTheme;$('#tog').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggleTheme()}};

/* ─── Toast ─── */
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2200)}

/* ─── Favori / Son kullanılan ─── */
let favs=ls.get('emv_fav',[]);
let stripFirst=true;
function renderStrip(){
  const f=favs.map(id=>MODS.find(m=>m.id===id)).filter(m=>m&&!m.soon);
  const el=$('#strip');let h='';
  if(f.length)h+='<span>★ Favoriler</span>'+f.map((m,i)=>`<a style="--i:${i}" data-go="${m.id}">${m.n}</a>`).join('');
  el.innerHTML=h;el.classList.toggle('vis',!!h);el.classList.toggle('first',stripFirst);
}

$('#strip').onclick=e=>{const a=e.target.closest('[data-go]');if(a)openMod(a.dataset.go)};

/* ─── Öne çıkan Atölye kartı ─── */
function featHTML(m,href){return `<svg class="edge" aria-hidden="true"><rect x="1" y="1" rx="19" ry="19" style="width:calc(100% - 2px);height:calc(100% - 2px)" pathLength="1"/></svg><span class="shine" aria-hidden="true"></span>
  <div class="fbody"><div class="fe" aria-hidden="true"></div>
  <div class="ftxt"><div class="fbadges"><span class="fb hot">★ Öne çıkan</span><span class="fb">Atölye</span></div>
  <a class="cname" href="${href}" tabindex="-1">${m.n}</a><div class="cdesc">${m.d}</div>
  <div class="ftags"><span>Bilgisayar Programları</span><span>Android Uygulamaları</span><span>Özel Ayarlar</span><span>Çözümler</span></div>
  <span class="fcta">Atölyeye git <b>→</b></span></div></div>
  <button class="star" aria-label="Favorilere ekle">☆</button>`}
function pinFeat(){const f=grid.querySelector('.card.feat');if(f&&grid.firstElementChild!==f)grid.insertBefore(f,grid.firstElementChild)}
function buildFeatGears(){
  const host=document.querySelector('.fe');if(!host)return;
  const f=n=>n.toFixed(2),D=Math.PI/180,P=(cx,cy,r,t)=>f(cx+r*Math.cos(t))+' '+f(cy+r*Math.sin(t));
  function gear(cx,cy,N,m,rot,hole,win){
    const rp=m*N/2,ro=rp+m*.95,rr=rp-1.25*m,pit=2*Math.PI/N,bh=pit*.30,th=pit*.15;let d='';
    for(let i=0;i<N;i++){const a=rot+i*pit;
      d+=(i?'A'+f(rr)+' '+f(rr)+' 0 0 1 '+P(cx,cy,rr,a-bh):'M'+P(cx,cy,rr,a-bh));
      d+='L'+P(cx,cy,ro,a-th)+'A'+f(ro)+' '+f(ro)+' 0 0 1 '+P(cx,cy,ro,a+th)+'L'+P(cx,cy,rr,a+bh)}
    d+='A'+f(rr)+' '+f(rr)+' 0 0 1 '+P(cx,cy,rr,rot-bh)+'Z';
    const c=(x,y,r)=>`M${f(x-r)} ${f(y)}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
    d+=c(cx,cy,hole);
    if(win)for(let k=0;k<win.n;k++){const t=rot+(k+.5)*2*Math.PI/win.n;d+=c(cx+win.at*Math.cos(t),cy+win.at*Math.sin(t),win.r)}
    return{d,rp}}
  const m=3.2,A=[48.5,70.5],p1=-50*D,p2=10*D,gA=gear(A[0],A[1],18,m,p1,4.5,{n:5,at:16.5,r:5.4});
  const dB=gA.rp+m*5,dC=gA.rp+m*4,B=[A[0]+dB*Math.cos(p1),A[1]+dB*Math.sin(p1)],C=[A[0]+dC*Math.cos(p2),A[1]+dC*Math.sin(p2)];
  const gB=gear(B[0],B[1],10,m,p1+Math.PI-Math.PI/10,2.6,{n:4,at:7.6,r:2.6}),gC=gear(C[0],C[1],8,m,p2+Math.PI-Math.PI/8,2.6,null);
  const pin=(p,r)=>`<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${r}" fill="#cfd9ff"/>`;
  host.innerHTML=`<svg viewBox="0 0 120 120" aria-hidden="true"><defs>
  <linearGradient id="feA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7aa2ff"/><stop offset="1" stop-color="#a67bff"/></linearGradient>
  <linearGradient id="feB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#b9c8ff"/></linearGradient>
  <linearGradient id="feC" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6ee7ff"/><stop offset="1" stop-color="#5b8bff"/></linearGradient></defs>
  <g class="gA"><path d="${gA.d}" fill="url(#feA)" fill-rule="evenodd"/></g><g class="gB"><path d="${gB.d}" fill="url(#feB)" fill-rule="evenodd"/></g><g class="gC"><path d="${gC.d}" fill="url(#feC)" fill-rule="evenodd"/></g>${pin(A,1.9)}${pin(B,1.3)}${pin(C,1.3)}</svg>`}

/* ─── Kartlar ─── */
const grid=$('#grid');
MODS.forEach((m,idx)=>{
  const c=document.createElement('div');
  c.className='card'+(m.soon?' soon':'')+(m.feat?' feat':'');c.dataset.id=m.id;c.dataset.i=idx;c.dataset.cat=m.c;c.tabIndex=0;c.setAttribute('role','button');
  c.style.setProperty('--i',idx);
  if(m.soon)c.setAttribute('aria-disabled','true');
  const href=(!m.soon&&!m.subs)?MODULE_URLS[m.id]:'';
  c.dataset.keys=loose(m.k+' '+m.n+' '+m.c+' '+m.d+' '+(m.subs||[]).join(' ')+' emvalis');
  c.innerHTML=m.feat?featHTML(m,href):` <svg class="edge" aria-hidden="true"><rect x="1" y="1" rx="19" ry="19" style="width:calc(100% - 2px);height:calc(100% - 2px)" pathLength="1"/></svg>

  <div class="body" style="display:flex;flex-direction:column;flex:1">
  <div class="top"><div class="ico"><svg viewBox="0 0 24 24">${ICONS[m.i]}</svg></div>
  <div class="tags">${m.soon?'<span class="soon-b">Yakında</span>':''}<span class="cbadge">${m.c}${m.subs?' · '+m.subs.length+' modül':''}</span></div></div>
  ${href?`<a class="cname" href="${href}" tabindex="-1">${m.n}</a>`:`<div class="cname">${m.n}</div>`}<div class="cdesc">${m.d}</div>
  <div class="cfoot"><span class="open">Aç →</span></div></div>
  <button class="star" aria-label="Favorilere ekle">☆</button>`;
  const st=c.querySelector('.star');
  const sync=()=>{const on=favs.includes(m.id);st.textContent=on?'★':'☆';st.classList.toggle('on',on)};sync();
  st.onclick=e=>{e.stopPropagation();favs=favs.includes(m.id)?favs.filter(x=>x!==m.id):[...favs,m.id];ls.set('emv_fav',favs);sync();renderStrip()};
  c.onclick=e=>{if(e.target.closest('a'))return;openMod(m.id)};
  c.onkeydown=e=>{if(e.target!==c)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();openMod(m.id)}};
  grid.insertBefore(c,$('#noResult'));
});
buildFeatGears();
const cards=[...document.querySelectorAll('.card')];
function openMod(id){
  const m=MODS.find(x=>x.id===id);if(!m)return;
  if(m.soon){toast('Bu modül yakında aktif olacak');return}
  if(m.subs){openSubs(id);return}
  const u=MODULE_URLS[id];if(u)location.href=u;else toast('Bu modülün hedef adresi henüz tanımlanmadı');
}
function openSubs(id){
  const m=MODS.find(x=>x.id===id);
  $('#modalBox').innerHTML=`<button class="modal-close" data-close>✕</button><div class="modal-title">${m.n}</div><div class="modal-desc">Hangi alt modülü kullanmak istiyorsunuz?</div>`+m.subs.map((s,k)=>`<a href="#" class="msub" style="--k:${k}"><b>${s[0]}</b><small>${s[1]}</small></a>`).join('');
  $('#modal').classList.add('open');document.body.style.overflow='hidden';
}

/* ─── Filtre + arama ─── */
let cat='Tümü';const cats=['Tümü',...new Set(MODS.map(m=>m.c))];

let kbdIndex=-1;
function clearKbd(){cards.forEach(c=>c.classList.remove('kbd-active'))}
function applyFilter(){
  kbdIndex=-1;clearKbd();
  const q=loose($('#searchInp').value.trim()),words=q.split(/\s+/);let v=0;
  $('#searchClear').classList.toggle('vis',!!q);
  cards.forEach(c=>{const ok=(cat==='Tümü'||c.dataset.cat===cat)&&words.every(w=>c.dataset.keys.includes(w));c.classList.toggle('search-hidden',!ok);if(ok)v++});
  $('#noResult').style.display=v?'none':'block';
  const sc=$('#searchCount');sc.classList.toggle('vis',!!q);sc.textContent=q?v+' sonuç':'';
}
$('#searchInp').oninput=applyFilter;
{const q=new URLSearchParams(location.search).get('q');if(q){$('#searchInp').value=q;setTimeout(applyFilter)}}

$('#searchClear').onclick=()=>{$('#searchInp').value='';applyFilter();$('#searchInp').focus()};
const vis=()=>cards.filter(c=>!c.classList.contains('search-hidden'));

/* ─── Modallar ─── */
function closeAll(){document.querySelectorAll('.modal-scrim.open').forEach(m=>m.classList.remove('open'));document.body.style.overflow=''}
document.addEventListener('click',e=>{
  if(e.target.closest('[data-close]')||e.target.classList.contains('modal-scrim'))closeAll();
  const s=e.target.closest('.msub');if(s&&s.getAttribute('href')==='#'){e.preventDefault();toast('Bu alt modülün adresi henüz tanımlanmadı')}
});



/* ─── Klavye ─── */
document.addEventListener('keydown',e=>{

  if(e.key==='Escape'){if(document.querySelector('.modal-scrim.open')){closeAll();return}}
  const a=document.activeElement,typing=a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA');
  if(e.key==='/'&&!typing&&!document.querySelector('.modal-scrim.open')){e.preventDefault();$('#searchInp').focus();return}
  const onCard=a&&a.classList&&a.classList.contains('card'),onSearch=a&&a.id==='searchInp';
  if(!(onCard||onSearch))return;
  const v=vis();if(!v.length)return;
  const go=d=>{kbdIndex=(kbdIndex+d+v.length)%v.length;clearKbd();v[kbdIndex].classList.add('kbd-active');v[kbdIndex].focus();v[kbdIndex].scrollIntoView({block:'nearest',behavior:'smooth'})};
  if(e.key==='ArrowDown'||(e.key==='ArrowRight'&&!onSearch)){e.preventDefault();go(1)}
  else if(e.key==='ArrowUp'||(e.key==='ArrowLeft'&&!onSearch)){e.preventDefault();go(-1)}
  else if(e.key==='Enter'&&onSearch){e.preventDefault();if(kbdIndex>=0)v[kbdIndex].click();else if(v.length===1)v[0].click()}
  else if(e.key==='Escape'){clearKbd();kbdIndex=-1;$('#searchInp').focus()}
});
cards.forEach(c=>c.addEventListener('focus',()=>{const i=vis().indexOf(c);if(i>-1){kbdIndex=i;clearKbd();c.classList.add('kbd-active')}}));


/* ─── Reveal ─── */
cards.forEach(c=>c.addEventListener('animationend',ev=>{if(ev.animationName==='dropIn')c.classList.add('shown')}));
function startReveal(){
  if(document.body.classList.contains('go'))return;
  document.body.classList.add('go');
  setTimeout(()=>{stripFirst=false;$('#strip').classList.remove('first')},2000);
  setTimeout(()=>document.body.classList.add('settled'),3500);

}
setTimeout(startReveal,5000); // güvenlik

/* ─── Tilt + spotlight ─── */
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
if(fine)cards.forEach(c=>{
  if(c.classList.contains('soon'))return;
  let r,raf=0,tx=0,ty=0,cx=0,cy=0,on=0;
  const loop=()=>{cx+=(tx-cx)*.16;cy+=(ty-cy)*.16;
    c.style.transform=`perspective(900px) rotateX(${cy.toFixed(2)}deg) rotateY(${cx.toFixed(2)}deg) translate3d(0,${on?-6:0}px,0)`;
    if(!on&&Math.abs(cx)<.02&&Math.abs(cy)<.02){raf=0;c.style.transform='';c.classList.remove('tilting');return}
    raf=requestAnimationFrame(loop)};
  c.addEventListener('mouseenter',()=>{r=c.getBoundingClientRect();on=1;c.classList.add('tilting');if(!raf)raf=requestAnimationFrame(loop)});
  c.addEventListener('mousemove',e=>{if(!r)r=c.getBoundingClientRect();tx=(e.clientX-r.left-r.width/2)/r.width*10;ty=(e.clientY-r.top-r.height/2)/r.height*-8;c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')});
  c.addEventListener('mouseleave',()=>{on=0;tx=ty=0;if(!raf)raf=requestAnimationFrame(loop)});
});

/* ─── İstatistik ─── */
$('#statTotal').textContent=MODS.length+' Modül';$('#statActive').textContent=MODS.filter(m=>!m.soon).length+' Aktif';

/* ─── Daktilo ─── */
(()=>{
  const L=['Tapu ve kadastro işlemleri için hazırlanmış programlar.','Hisse hesabı, belge hazırlama ve personel çizelgeleri tek sayfada.','Tüm modüller tarayıcıdan açılır, kurulum gerektirmez.','Sık kullandığınız modülleri yıldızlayarak üste alabilirsiniz.','Kartların sırasını kendinize göre düzenleyebilirsiniz.']
  ,el=$('#typed');
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){el.textContent=L[0];return}
 let li=0,ci=0,del=0;
 (function t(){const s=L[li];if(!del){el.textContent=s.slice(0,++ci);if(ci===s.length){del=1;return void setTimeout(t,5000)}setTimeout(t,36)}else{el.textContent=s.slice(0,--ci);if(!ci){del=0;li=(li+1)%L.length}setTimeout(t,16)}})();
})();

/* ─── Kontur arka planı ─── */
(()=>{const svg=$('#contours'),W=1440,H=900;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('preserveAspectRatio','xMidYMid slice');
 const cx=W*.72,cy=H*.35;let h='';
 for(let k=1;k<=14;k++){const r=k*52;let d='';for(let a=0;a<=64;a++){const t=a/64*Math.PI*2,w=1+.16*Math.sin(t*3+k*.35)+.09*Math.cos(t*5-k*.2),x=cx+Math.cos(t)*r*1.35*w,y=cy+Math.sin(t)*r*w;d+=(a?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}
  h+=`<path d="${d}Z" style="animation-delay:${-k*.8}s;opacity:${(1-k/18).toFixed(2)}"/>`}
 const cx2=W*.12,cy2=H*.85;for(let k=1;k<=7;k++){const r=k*44;let d='';for(let a=0;a<=48;a++){const t=a/48*Math.PI*2,w=1+.14*Math.sin(t*4+k*.5),x=cx2+Math.cos(t)*r*1.2*w,y=cy2+Math.sin(t)*r*w;d+=(a?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}h+=`<path d="${d}Z" style="animation-delay:${-k}s;opacity:.7"/>`}
 svg.innerHTML=h})();

/* ─── Cetvel imleçleri ─── */
if(fine){const ret=$('#ret'),rx=$('#rmX'),ry=$('#rmY');rx.style.display=ry.style.display=ret.style.display='block';rx.style.top='60px';rx.style.left='0';ry.style.left='0';ry.style.top='0';
 let raf;
 addEventListener('mousemove',e=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;
  rx.style.transform='translateX('+e.clientX+'px)';ry.style.transform='translateY('+e.clientY+'px)';ret.style.transform='translate3d('+(e.clientX-14)+'px,'+(e.clientY-14)+'px,0)'})})}


/* ─── Diğer ─── */

renderStrip();



/* ─── Kart sıralama ─── */
const noRes=$('#noResult'),sortBtn=$('#sortBtn'),sortReset=$('#sortReset');
let dragEl=null;

// Her karta ◀ ▶ butonları
cards.forEach(c=>{
  if(c.classList.contains('feat'))return;
  const mv=document.createElement('div');mv.className='mv';
  mv.innerHTML='<button type="button" data-d="-1" aria-label="Öne al">◀</button><button type="button" data-d="1" aria-label="Sona al">▶</button>';
  mv.onclick=e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();moveCard(c,+b.dataset.d)};
  c.appendChild(mv);
});

function syncOrder(){
  pinFeat();
  const dom=[...grid.querySelectorAll('.card')];
  cards.splice(0,cards.length,...dom);          // klavye gezinmesi yeni sırayı kullansın
  ls.set('emv_order',dom.map(c=>c.dataset.id));
  updateSortUI();
}
function isCustom(){return cards.some((c,i)=>c.dataset.id!==MODS[i].id)}
function updateSortUI(){sortReset.style.display=(document.body.classList.contains('sorting')&&isCustom())?'':'none'}

function moveCard(c,d){
  if(d<0){const p=c.previousElementSibling;if(p)grid.insertBefore(c,p)}
  else{const n=c.nextElementSibling;if(n&&n!==noRes)grid.insertBefore(c,n.nextElementSibling)}
  syncOrder();c.focus({preventScroll:true});c.scrollIntoView({block:'nearest',behavior:'smooth'});
}

// Kayıtlı sırayı uygula
(()=>{
  const saved=ls.get('emv_order',null);if(!Array.isArray(saved))return;
  const rank=id=>{const i=saved.indexOf(id);return i<0?999:i};
  [...cards].sort((a,b)=>rank(a.dataset.id)-rank(b.dataset.id)).forEach(c=>grid.insertBefore(c,noRes));
  pinFeat();
  cards.splice(0,cards.length,...grid.querySelectorAll('.card'));
  cards.forEach((c,i)=>c.style.setProperty('--i',i));
})();
updateSortUI();

// Sırala modunu aç/kapat
function toggleSort(){
  const on=document.body.classList.toggle('sorting');
  sortBtn.classList.toggle('on',on);
  sortBtn.textContent=on?'✓ Bitti':'⇅ Sırala';
  cards.forEach(c=>c.draggable=on&&!c.classList.contains('feat'));
  updateSortUI();
  if(on){closeAll();toast('Kartları sürükleyin veya ◀ ▶ ile taşıyın')}
}
sortBtn.onclick=toggleSort;

// Varsayılana dön
function resetOrder(){
  MODS.forEach(m=>grid.insertBefore(grid.querySelector(`.card[data-id="${m.id}"]`),noRes));
  ls.del('emv_order');
  cards.splice(0,cards.length,...grid.querySelectorAll('.card'));
  updateSortUI();toast('Varsayılan sıralamaya dönüldü');
}
sortReset.onclick=resetOrder;

// Sürükle-bırak
grid.addEventListener('dragstart',e=>{
  const c=e.target.closest('.card');if(!c||!document.body.classList.contains('sorting'))return;
  dragEl=c;c.classList.add('dragging');e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',c.dataset.id);
});
grid.addEventListener('dragover',e=>{
  if(!dragEl)return;e.preventDefault();
  const t=e.target.closest('.card');if(!t||t===dragEl)return;
  const after=dragEl.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING;
  grid.insertBefore(dragEl,after?t.nextElementSibling:t);
});
grid.addEventListener('drop',e=>{if(dragEl)e.preventDefault()});
grid.addEventListener('dragend',()=>{if(!dragEl)return;dragEl.classList.remove('dragging');dragEl=null;syncOrder()});

// Sırala modundayken tıklama/Enter modülü açmasın
grid.addEventListener('click',e=>{if(document.body.classList.contains('sorting')&&!e.target.closest('.mv')){e.preventDefault();e.stopPropagation()}},true);
grid.addEventListener('keydown',e=>{if(document.body.classList.contains('sorting')&&(e.key==='Enter'||e.key===' '))e.stopPropagation()},true);



/* ─── Geri bildirim ─── */
const FEEDBACK_URL='https://emvalis.github.io/geri-bildirim/';
function openFeedback(){window.open(FEEDBACK_URL,'_blank','noopener')}
$('#fbBtn').onclick=openFeedback;





/* ═══ INTRO (Three.js yalnızca gerekirse yüklenir) 1 saat sonra ═══ */
(function(){
const loader=$('#introLoader');
const last=+ls.raw('emv_intro_ts')||0;
if(Date.now()-last<90*60*1000||navigator.webdriver||/bot|crawl|spider|lighthouse|pagespeed/i.test(navigator.userAgent)){loader.remove();startReveal();return}
try{localStorage.setItem('emv_intro_ts',Date.now())}catch(e){}

 document.body.style.overflow=document.documentElement.style.overflow='hidden';document.body.classList.add('intro-on');
 const g=id=>document.getElementById(id);
 const introTop=g('introTop'),introBot=g('introBottom'),logo=g('introLogo'),slogan=g('introSlogan'),coord=g('introCoord'),btn=g('introBtn'),hint=g('introHint'),pw=g('introProgressWrap'),pb=g('introProgressBar'),pt=g('introProgressText');
 const show=()=>{introTop.style.opacity=1;introTop.style.transform='none';introBot.style.opacity=1;logo.style.opacity=1;logo.style.transform='none';slogan.style.opacity=1;coord.style.opacity=1;pw.style.opacity=1;pt.style.opacity=1;btn.style.opacity=1;btn.style.transform='none';hint.style.opacity=1 };
 setTimeout(show,100);
 let exiting=false,animId,renderer;
 function leave(){
  if(exiting)return;exiting=true;

  [introTop,introBot,logo,slogan,coord,hint,btn,pw,pt].forEach(el=>{el.style.transition='opacity .4s';el.style.opacity=0});
  setTimeout(()=>{loader.style.transition='opacity .55s,transform .55s';loader.style.transform='translateY(-100%)';loader.style.opacity=0;
   setTimeout(()=>{cancelAnimationFrame(animId);renderer&&renderer.dispose();document.body.style.overflow=document.documentElement.style.overflow='';document.body.classList.remove('intro-on');startReveal();loader.remove()},600)},350);
 }
btn.onclick=leave;
setTimeout(leave,2000);
 const stages=[[0,'VERİLER OKUNUYOR'],[35,'KOORDİNATLAR HESAPLANIYOR'],[70,'PAFTALAR HAZIRLANIYOR'],[100,'HAZIR']];
 const prog=p=>{pb.style.width=p+'%';const s=[...stages].reverse().find(x=>p>=x[0]);pt.textContent=s[1]+' %'+p};
 if(matchMedia('(prefers-reduced-motion:reduce)').matches||(navigator.hardwareConcurrency||4)<=2||(navigator.deviceMemory||4)<=2){prog(100);return}
 const sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
 sc.onerror=()=>{prog(100)};
 sc.onload=()=>{
  if(exiting)return;
  const canvas=g('introCanvas');renderer=new THREE.WebGLRenderer({canvas,antialias:devicePixelRatio<2,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(innerWidth,innerHeight);renderer.setClearColor(0x07080D,1);
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(45,innerWidth/innerHeight,.1,500);camera.position.set(0,0,3.2);
  addEventListener('resize',()=>{renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()});
  scene.add(new THREE.AmbientLight(0xffffff,.15));
  const sun=new THREE.DirectionalLight(0xFDE68A,2.2);sun.position.set(5,3,5);scene.add(sun);
  const rim=new THREE.DirectionalLight(0xF59E0B,.4);rim.position.set(-4,-2,-4);scene.add(rim);
  const mgr=new THREE.LoadingManager();mgr.onProgress=(u,l,t)=>prog(Math.round(l/t*100));mgr.onLoad=()=>{prog(100);setTimeout(()=>{pw.style.opacity=0;pt.style.opacity=0},500)};
  const tl=new THREE.TextureLoader(mgr),B='https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/textures/planets/';
  const mat=new THREE.MeshPhongMaterial({map:tl.load(B+'earth_atmos_2048.jpg'),bumpMap:tl.load(B+'earth_normal_2048.jpg'),bumpScale:.04,specularMap:tl.load(B+'earth_specular_2048.jpg'),specular:new THREE.Color(0xF59E0B),shininess:18,transparent:true,opacity:0});
  const globe=new THREE.Mesh(new THREE.SphereGeometry(1,48,48),mat);globe.rotation.y=-2.7;globe.rotation.x=.45;scene.add(globe);
  const atm=new THREE.MeshPhongMaterial({color:0xF59E0B,transparent:true,opacity:0,side:THREE.BackSide});scene.add(new THREE.Mesh(new THREE.SphereGeometry(1.06,32,32),atm));
  const rings=[];[[0,0xFDE68A],[Math.PI/6,0xF59E0B],[-Math.PI/6,0xF59E0B],[Math.PI/3,0xB45309],[-Math.PI/3,0xB45309],[Math.PI/2,0xFDE68A]].forEach(([rx,c])=>{
   const m=new THREE.Mesh(new THREE.TorusGeometry(1.002,.0018,8,160),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:0,depthWrite:false}));m.rotation.x=rx;scene.add(m);rings.push(m)});
  const N=2200,sp=new Float32Array(N*3);for(let i=0;i<N*3;i++)sp[i]=(Math.random()-.5)*120;
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));
  const sm=new THREE.PointsMaterial({color:0xffffff,size:.055,transparent:true,opacity:0});scene.add(new THREE.Points(sg,sm));
  let mx=0,my=0;addEventListener('mousemove',e=>{mx=(e.clientX/innerWidth-.5)*2;my=(e.clientY/innerHeight-.5)*2});
  const eo=t=>1-Math.pow(1-t,3),lp=(a,b,t)=>a+(b-a)*t;let t0=null,fr=0;
  (function tick(ts){
   if(!t0)t0=ts;const t=(ts-t0)/1000,fi=eo(Math.min(t/1.4,1));
   mat.opacity=fi;atm.opacity=fi*.07;sm.opacity=fi*.5;rings.forEach((r,i)=>r.material.opacity=eo(Math.min(t/(1.1+i*.12),1))*(i<2?.5:.22));
   camera.position.z=lp(3.2,2.55,eo(Math.min(t/2.8,1)));
   globe.rotation.y+=.0018+mx*.0055;globe.rotation.x+=my*.0038;globe.rotation.x=Math.max(-1,Math.min(1,globe.rotation.x));
   rings.forEach(r=>r.rotation.y=globe.rotation.y*.25);
      if(++fr%6===0){let lo=((-90-globe.rotation.y*180/Math.PI)%360+540)%360-180,la=globe.rotation.x*180/Math.PI;
    coord.textContent=Math.abs(la).toFixed(2)+'°'+(la>=0?'N':'S')+' · '+Math.abs(lo).toFixed(2)+'°'+(lo>=0?'E':'W')+' · WGS 84'}
   renderer.render(scene,camera);animId=requestAnimationFrame(tick)})(performance.now());
 };
 document.head.appendChild(sc);
})();


/* ─── Intro sayacı ─── */
(function(){
const el=$('#introLeft'),T=90*60*1000;
function tick(){
  const ts=+ls.raw('emv_intro_ts')||0;
  const left=ts?T-(Date.now()-ts):0;
  const m=Math.ceil(left/60000);
  el.textContent=left>0?'Tanıtım ekranı için kalan: '+(m>=60?Math.floor(m/60)+' sa '+(m%60)+' dk':m+' dk'):'';
  el.style.pointerEvents=left>0?'auto':'none';
}
function reset(){ls.del('emv_intro_ts');el.textContent='';location.reload()}
el.setAttribute('role','button');el.setAttribute('tabindex','0');
el.title='Tıkla: sayacı sıfırla ve tanıtımı tekrar göster';
el.addEventListener('click',reset);
el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();reset()}});
tick();setInterval(tick,15000);
document.addEventListener('visibilitychange',tick);
addEventListener('focus',tick);
})();
  

/* ─── PWA: yükleme, çevrimdışı ─── */
(function(){
 if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
 const ib=$('#instBtn'),standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
 const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 let dp=null;
 const showIos=()=>{$('#modalBox').innerHTML='<button class="modal-close" data-close aria-label="Kapat">✕</button><div class="modal-title">Ana ekrana ekle</div><div class="modal-desc">Emvalis’i uygulama gibi kullanmak için:</div><ol class="steps"><li>Safari’de alttaki <b>Paylaş</b> düğmesine dokunun.</li><li><b>Ana Ekrana Ekle</b> seçeneğini seçin.</li><li><b>Ekle</b> ile onaylayın.</li></ol>';$('#modal').classList.add('open');document.body.style.overflow='hidden'};
 const install=async()=>{if(standalone){toast('Uygulama zaten yüklü');return}
  if(dp){dp.prompt();await dp.userChoice.catch(()=>{});dp=null;ib.hidden=true}else if(ios)showIos();else toast('Tarayıcı menüsünden “Uygulamayı yükle” seçeneğini kullanın')};
 const KEY='emv_inst_no',WAIT=14*864e5,phone=matchMedia('(max-width:900px) and (pointer:coarse)').matches;
 let sheet=null;
 const snooze=()=>{try{localStorage.setItem(KEY,Date.now())}catch(e){}};
 const closeSheet=()=>{sheet&&sheet.remove();sheet=null};
 const offer=()=>{
  let t=0;try{t=+localStorage.getItem(KEY)||0}catch(e){}
  if(sheet||standalone||!phone||Date.now()-t<WAIT||!(dp||ios))return;
  if(document.body.classList.contains('intro-on')||!document.body.classList.contains('go')){setTimeout(offer,1000);return}
  sheet=document.createElement('div');sheet.className='isheet';sheet.setAttribute('role','dialog');sheet.setAttribute('aria-label','Uygulamayı yükle');
  sheet.innerHTML='<img src="icons/icon-192.png" alt="" width="48" height="48"><div><b>Emvalis’i telefonuna yükle</b><span>Ana ekrandan tek dokunuşla aç.</span></div><div class="ib"><button type="button" class="btn">İptal</button><button type="button" class="btn pri">Yükle</button></div>';
  const [no,yes]=sheet.querySelectorAll('button');
  no.onclick=()=>{snooze();closeSheet()};
  yes.onclick=()=>{closeSheet();snooze();install()};
  document.body.appendChild(sheet);
 };
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;if(!standalone)ib.hidden=false;setTimeout(offer,1500)});
 if(ios)setTimeout(offer,2500);
 addEventListener('appinstalled',()=>{closeSheet();ib.hidden=true;dp=null;toast('Emvalis yüklendi')});
 if(ios&&!standalone)ib.hidden=false;
 ib.onclick=install;
 addEventListener('offline',()=>toast('Çevrimdışısınız; modüller için bağlantı gerekir'));
 addEventListener('online',()=>toast('Tekrar çevrimiçisiniz'));
 addEventListener('scroll',()=>document.body.classList.toggle('scrolled',scrollY>8),{passive:true});
})();

/* Geri tuşuyla dönünce açık pencere / kilitli kaydırma kalmasın */
addEventListener('pageshow',e=>{if(e.persisted)closeAll()});

/* ─── Görsel efektler ─── */
(()=>{
 cards.forEach(c=>{
  const r=document.createElement('i');r.className='ring';r.setAttribute('aria-hidden','true');c.appendChild(r);
  c.querySelectorAll('.ico svg>*').forEach(s=>s.setAttribute('pathLength','1'));
  c.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;const b=c.getBoundingClientRect(),w=document.createElement('i');w.className='wave';w.style.left=e.clientX-b.left+'px';w.style.top=e.clientY-b.top+'px';c.appendChild(w);setTimeout(()=>w.remove(),700)});
 });
 if('IntersectionObserver'in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('seen',e.isIntersecting)),{threshold:.45});
  cards.forEach(c=>io.observe(c));
 }
 const bar=document.createElement('i');bar.className='sbar';document.body.appendChild(bar);
 const up=()=>bar.style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')';
 addEventListener('scroll',up,{passive:true});up();
 const au=document.createElement('div');au.className='aurora';au.setAttribute('aria-hidden','true');au.innerHTML='<i></i><i></i>';document.body.prepend(au);
})();
