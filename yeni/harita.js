/* Pharos · Deniz haritası ana sayfası (sıfırdan)
   Fikir: uygulamanın tamamı bir deniz haritası. Kelime rotasının 7 durağı birer ada, bölümler kıyıdaki limanlar,
   gemin ilerledikçe rotayı çiziyor, zayıf kelimelerin Fırtına adasının üstünde bulut olarak birikiyor,
   gökyüzü gerçek saate göre gece ya da gündüz. Veri ortak.js'ten (KA.*) gelir. */
(function(){
'use strict';
const $=s=>document.querySelector(s);
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const W=1600,H=1000;
const P={x:'<path d="M6 6l12 12M18 6 6 18"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',flame:'<path d="M12 3c3 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-5 3-7 1 2 2 3 3 3 0-3-1-5 0-7z"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',check:'<path d="m5 12 5 5 9-10"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',sound:'<path d="M11 5 6 9H3v6h3l5 4zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>',moon:'<path d="M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',book:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',ship:'<path d="M3 17h18l-3 4H6zM12 3v12M12 4l6 9h-6M12 6 7 13h5"/>'};
const ic=(k,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]||''}</svg>`;

/* ---------- harita verisi ---------- */
const ST=[ // yedi durak = yedi ada (x, y, yarıçap)
  {n:'Liman',d:'Kelimeyi örnek cümlesiyle tanı, ne kadar emin olduğunu söyle.',x:230,y:800,r:78,c:'#0f9488',art:'liman'},
  {n:'Pusula',d:'Anlamı verilen kelimeyi altı yön arasından bul.',x:470,y:640,r:66,c:'#e8a317',art:'pusula'},
  {n:'Dürbün',d:'Dört şıktan doğru anlamı seç.',x:690,y:830,r:70,c:'#2b8ae2',art:'durbun'},
  {n:'Seyir Defteri',d:'Türkçesini gör, İngilizcesini deftere yaz.',x:905,y:620,r:72,c:'#b7793f',art:'defter'},
  {n:'Fırtına',d:'En zayıf kelimelerin dalga dalga gelir. Üç canın var.',x:1110,y:820,r:74,c:'#5b5bd6',art:'firtina'},
  {n:'Sinyal',d:'Kelimelerin geçtiği mesajları çöz.',x:1300,y:585,r:64,c:'#8e4ec6',art:'sinyal'},
  {n:'Fener',d:'Paragrafı oku, Türkçe özetle, feneri yak.',x:1440,y:330,r:84,c:'#e5484d',art:'fener'}
];
const COAST=[ // kıyı limanları = bölümler
  {n:'Okuma Kampı',h:'/kamp.html',x:150,y:205,ic:'book'},
  {n:'Sınav Odası',h:'/sinav.html',x:395,y:150,ic:'target'},
  {n:'Deneme',h:'/deneme.html',x:610,y:215,ic:'target'},
  {n:'Dergi',h:'/haber.html',x:820,y:160,ic:'book'},
  {n:'Dinle',h:'/dinle.html',x:1015,y:205,ic:'sound'},
  {n:'Konuş',h:'/konus.html',x:1190,y:150,ic:'sound'},
  {n:'Sözlük',h:'/sozluk.html',x:1340,y:120,ic:'book'},
  {n:'Oyun Salonu',h:'/oyunlar.html',x:240,y:420,ic:'ship',isle:true}
];

/* ---------- tohumlu rastgele + yumuşak ada kıyısı ---------- */
const rng=seed=>()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};
function blob(cx,cy,r,seed,k=1,n=11){const R=rng(seed),pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,rr=r*k*(0.78+R()*0.4);pts.push([cx+Math.cos(a)*rr*1.18,cy+Math.sin(a)*rr*0.86])}
  let d='';for(let i=0;i<n;i++){const p0=pts[(i-1+n)%n],p1=pts[i],p2=pts[(i+1)%n],p3=pts[(i+2)%n];if(!i)d+=`M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`;
    const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];d+=`C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`}return d+'Z'}
function route(a,b,bend){const mx=(a.x+b.x)/2,my=(a.y+b.y)/2,dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy);const cx=mx-dy/l*bend,cy=my+dx/l*bend;return `M${a.x} ${a.y} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x} ${b.y}`}

/* ---------- ada üstü çizimler (yuvarlak, basit şekiller) ---------- */
const ART={
  liman:c=>`<rect x="-46" y="8" width="56" height="8" rx="4" fill="#8a5a33"/><rect x="-40" y="16" width="4" height="12" rx="2" fill="#6b4426"/><rect x="-20" y="16" width="4" height="12" rx="2" fill="#6b4426"/><rect x="0" y="16" width="4" height="12" rx="2" fill="#6b4426"/>
    <path d="M14 -6 h28 l-4 12 h-20z" fill="#f8fafc"/><rect x="20" y="-26" width="16" height="20" rx="3" fill="${c}"/><path d="M18 -26 h20 l-10 -10z" fill="#e5484d"/>`,
  pusula:c=>`<circle r="26" fill="#fff8e6" stroke="${c}" stroke-width="4"/><path d="M0 -22 L6 0 L0 22 L-6 0Z" fill="${c}"/><path d="M-22 0 L0 -5 L22 0 L0 5Z" fill="#c9a24a"/><circle r="4" fill="#0b2e2b"/>`,
  durbun:c=>`<rect x="-14" y="-34" width="28" height="50" rx="6" fill="#f1e6d0"/><rect x="-18" y="-42" width="36" height="12" rx="5" fill="${c}"/><circle cx="-6" cy="-12" r="5" fill="${c}"/><circle cx="7" cy="-12" r="5" fill="${c}"/>`,
  defter:c=>`<path d="M-30 -18 q15 -8 30 0 q15 -8 30 0 v30 q-15 -8 -30 0 q-15 -8 -30 0z" fill="#fffaf0" stroke="${c}" stroke-width="3" stroke-linejoin="round"/><path d="M0 -18 v30" stroke="${c}" stroke-width="3"/><path d="M-22 -6 h14M-22 2 h12M8 -6 h14M8 2 h10" stroke="#c9b48c" stroke-width="2.5" stroke-linecap="round"/>`,
  firtina:c=>`<path d="M-30 10 q-4 -26 18 -30 q8 -14 26 -6 q22 -2 22 18 q8 10 -4 18 h-58 q-10 0 -4 0z" fill="#5f6b8a"/><path d="M-2 22 l-8 16 h10 l-6 14" fill="none" stroke="#fde047" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  sinyal:c=>`<path d="M0 24 L-12 24 L0 -30 L12 24Z" fill="none" stroke="#5b6b7a" stroke-width="4" stroke-linejoin="round"/><path d="M-7 2 h14M-4 -12 h8" stroke="#5b6b7a" stroke-width="3"/><circle cy="-32" r="5" fill="${c}"/><path d="M14 -44 a20 20 0 0 1 0 24M20 -52 a32 32 0 0 1 0 40M-14 -44 a20 20 0 0 0 0 24M-20 -52 a32 32 0 0 0 0 40" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`,
  fener:c=>`<g class="fbeam"><path d="M0 -62 L240 -110 L240 -14Z" fill="url(#beam)"/><path d="M0 -62 L-240 -110 L-240 -14Z" fill="url(#beam)" opacity=".6"/></g><circle cy="-62" r="26" fill="url(#halo)"/>
    <path d="M-16 30 L-10 -48 h20 L16 30Z" fill="#f8fafc" stroke="#0b2e2b" stroke-width="3" stroke-linejoin="round"/><path d="M-13.5 6 h27 l1 12 h-29Z M-11.6 -22 h23.2 l.8 11 h-24.8Z" fill="#e5484d"/>
    <rect x="-14" y="-52" width="28" height="7" rx="3.5" fill="#0b2e2b"/><rect x="-9" y="-70" width="18" height="18" rx="5" fill="#0b2e2b"/><rect x="-5.5" y="-66.5" width="11" height="11" rx="3" fill="#ffd45a"/><path d="M-12 -70 h24 l-12 -12z" fill="#f8fafc" stroke="#0b2e2b" stroke-width="3" stroke-linejoin="round"/>`
};
const ship=`<g class="shipb"><path d="M-26 6 h52 l-10 14 h-32z" fill="#8a5a33" stroke="#0b2e2b" stroke-width="3" stroke-linejoin="round"/><path d="M0 4 V-44" stroke="#0b2e2b" stroke-width="3.5" stroke-linecap="round"/><path d="M3 -42 L28 0 H3Z" fill="#fff" stroke="#0b2e2b" stroke-width="3" stroke-linejoin="round"/><path d="M-3 -34 L-22 0 H-3Z" fill="#f5a623" stroke="#0b2e2b" stroke-width="3" stroke-linejoin="round"/><path d="M0 -44 l12 4 -12 4z" fill="#e5484d"/></g>`;

/* ---------- çizim ---------- */
let SEL=null,DATA=null;
function load(){
  const packs=KA.listPacks().map(KA.normPack);if(!packs.length)return null;
  const cur=packs.find(p=>p.id===KA.activeId())||packs[0];const bx=x=>cur.prog.box[x.en]||1;
  const st=cur.prog.steps,nx=(()=>{const i=st.findIndex(v=>!v);return i<0?0:i})(),meta=KA.meta(),day=KA.dayLog();
  const tot=cur.items.length,learned=cur.items.filter(x=>bx(x)>=3).length,weak=cur.items.filter(x=>bx(x)===1&&cur.prog.box[x.en]).length;
  return {packs,cur,st,nx,meta,day,tot,learned,weak,streak:KA.streak(meta),xp:KA.totalXp(),acc:meta.tot?Math.round(meta.ok/meta.tot*100):null};
}
function mapSvg(D){
  const hr=new Date().getHours(),night=hr<7||hr>=19;document.body.classList.toggle('night',night);
  const st=D?D.st:[0,0,0,0,0,0,0],nx=D?D.nx:0;
  const contours=ST.map((s,i)=>[1.9,1.55,1.28].map((k,j)=>`<path d="${blob(s.x,s.y,s.r,31+i*7,k)}" class="ct ct${j}"/>`).join('')).join('');
  const grid=[...Array(15)].map((_,i)=>`<path d="M${(i+1)*100} 0 V${H}" class="gl"/>`).join('')+[...Array(9)].map((_,i)=>`<path d="M0 ${(i+1)*100} H${W}" class="gl"/>`).join('')
    +[...Array(15)].map((_,i)=>`<text x="${(i+1)*100+4}" y="${H-8}" class="gt">${28+i*0.1|0}°${String((i*6)%60).padStart(2,'0')}′</text>`).join('');
  const routes=ST.slice(0,-1).map((s,i)=>`<path d="${route(s,ST[i+1],i%2?60:-60)}" class="rt ${st[i]?'done':''}"/>`).join('');
  const isles=ST.map((s,i)=>{const ok=!!st[i],isN=i===nx&&!ok;
    return `<g class="isle ${ok?'ok':''} ${isN?'nx':''}" data-isle="${i}" tabindex="0" role="button" aria-label="${s.n}${ok?', tamamlandı':isN?', sıradaki durak':''}" style="--c:${s.c}">
      <path d="${blob(s.x,s.y,s.r,31+i*7,1.08)}" class="shoal"/><path d="${blob(s.x,s.y,s.r,31+i*7,1)}" class="land"/><path d="${blob(s.x,s.y-6,s.r*.72,57+i*5,1)}" class="hill"/>
      <g transform="translate(${s.x} ${s.y-6})">${ART[s.art](s.c)}</g>
      ${ok?`<g transform="translate(${s.x+s.r*.7} ${s.y-s.r*.55})"><path d="M0 0 V-34" stroke="#0b2e2b" stroke-width="3"/><path d="M0 -34 h22 l-6 7 6 7 h-22z" fill="${s.c}"/></g>`:''}
      <g transform="translate(${s.x} ${s.y+s.r*.95+26})"><rect x="${-(s.n.length*6.3+34)}" y="-17" width="${s.n.length*12.6+68}" height="34" rx="17" class="tagbg"/><circle cx="${-(s.n.length*6.3+16)}" cy="0" r="10" fill="${ok?'#1f9d55':isN?'#f5a623':s.c}"/><text x="${-(s.n.length*6.3+16)}" y="5" class="tagn">${ok?'✓':i+1}</text><text x="${-(s.n.length*6.3)+6}" y="6" class="tagt">${s.n}</text></g>
    </g>`}).join('');
  const sh=ST[nx],shx=sh.x-sh.r*1.55,shy=sh.y+sh.r*.15;
  const storm=D&&D.weak?`<g class="storm" style="opacity:${Math.min(1,.35+D.weak/20).toFixed(2)}"><g transform="translate(${ST[4].x-40} ${ST[4].y-150})"><path d="M0 30 q-4 -28 22 -32 q10 -18 34 -8 q30 -4 30 22 q14 10 -2 22 h-80 q-8 -4 -4 -4z" class="cloud"/><path d="M30 40 l-8 18 h12 l-8 18" class="bolt"/></g><g transform="translate(${ST[4].x+60} ${ST[4].y-110}) scale(.7)"><path d="M0 30 q-4 -28 22 -32 q10 -18 34 -8 q30 -4 30 22 q14 10 -2 22 h-80 q-8 -4 -4 -4z" class="cloud"/></g></g>`:'';
  const coastD=`M0 0 H${W} V160 C1500 150 1460 90 1380 70 C1300 50 1250 120 1180 140 C1100 165 1060 110 990 120 C900 135 880 190 800 185 C720 180 690 120 600 130 C520 140 500 210 420 200 C340 190 330 120 250 130 C170 140 140 230 60 240 C30 244 10 230 0 225 Z`;
  const coast=`<path d="${coastD}" class="mainland"/><path d="${coastD}" class="coastline"/>
    <path d="${blob(COAST[7].x,COAST[7].y,62,99,1)}" class="land small"/>
    ${COAST.map((c,i)=>`<a href="${c.h}" class="port" data-port="${i}"><g transform="translate(${c.x} ${c.y})"><circle r="17" class="pin"/><g transform="translate(-10 -10) scale(.84)" class="pini">${P[c.ic].replace(/<path/g,'<path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"').replace(/<rect/g,'<rect fill="none" stroke="currentColor" stroke-width="2.4"').replace(/<circle/g,'<circle fill="none" stroke="currentColor" stroke-width="2.4"')}</g><text y="38" class="portt">${c.n}</text></g></a>`).join('')}
    <g transform="translate(70 70)" class="town"><path d="M0 40 v-24 l14 -12 14 12 v24z M34 40 v-30 l12 -10 12 10 v30z M64 40 v-18 l10 -8 10 8 v18z" /></g>`;
  const rose=`<g transform="translate(${W-120} ${H-140})" class="rose"><circle r="62" class="r1"/><circle r="46" class="r2"/>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M0 ${a%90?-40:-60} L6 0 L0 ${a%90?40:60} L-6 0Z" transform="rotate(${a})" class="${a%90?'rp2':'rp'}"/>`).join('')}<text y="-70" class="rn">K</text></g>`;
  const stars=night?[...Array(60)].map((_,i)=>{const R=rng(7+i);return `<circle cx="${(R()*W).toFixed(0)}" cy="${(R()*H).toFixed(0)}" r="${(R()*1.6+.4).toFixed(1)}" class="star" style="animation-delay:${(R()*4).toFixed(1)}s"/>`}).join(''):'';
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Kelime rotası haritası">
    <defs><radialGradient id="halo"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></radialGradient>
      <linearGradient id="beam" x1="0" x2="1"><stop offset="0" stop-color="#ffe08a" stop-opacity="${night?.75:.45}"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></linearGradient>
      <pattern id="wv" width="60" height="22" patternUnits="userSpaceOnUse"><path d="M0 12 q15 -8 30 0 t30 0" fill="none" class="wvp"/></pattern></defs>
    <rect width="${W}" height="${H}" class="sea"/><rect width="${W}" height="${H}" fill="url(#wv)" class="seaw"/>${stars}${grid}${contours}${coast}${routes}${storm}${isles}
    <g transform="translate(${shx} ${shy})" class="shipg">${ship}</g>${rose}</svg>`;
}

/* ---------- üst çubuk ve alt panel ---------- */
const TRD=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'],TRM=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const greet=()=>{const h=new Date().getHours();return h<6?'İyi geceler':h<12?'Günaydın':h<18?'İyi günler':'İyi akşamlar'};
function hud(D){
  const ex=KA.examDays?KA.examDays():null,now=new Date();
  $('#hud').innerHTML=`<div class="h-l"><a class="logo" href="/yeni/"><img src="/favicon.svg" alt="" width="30" height="30"><span>Pharos</span></a><div class="h-g"><b>${greet()}</b><small>${TRD[now.getDay()]}, ${now.getDate()} ${TRM[now.getMonth()]}</small></div></div>
   <div class="h-r">${D?`<span class="chip streak ${D.streak?'':'off'}">${ic('flame')}<b>${D.streak}</b><span class="cl">gün seri</span></span>`:''}${ex!=null&&ex>=0?`<button class="chip exam" data-exam>${ic('cal')}<b>${ex}</b><span class="cl">gün · BUEPT</span></button>`:`<button class="chip" data-exam>${ic('cal')}<span>Sınav tarihi</span></button>`}<button class="chip sq" data-menu aria-label="Bölümler">${ic('menu')}</button></div>`;
}
function plan(D){const d=D.day;return [
  {t:'Kelime tekrarı',s:`${ST[D.nx].n} · 20 XP`,ok:d.kelime>=20,h:`/ders.html?m=${D.nx}`},
  {t:'Bir metin oku',s:'Okuma Kampı ya da Dergi',ok:d.okuma>0,h:'/kamp.html'},
  {t:'Biraz konuş',s:'Konuşma Koçu ya da dinleme',ok:d.konus>0,h:'/konus.html'}]}
function sheet(D){
  const el=$('#sheet');
  if(!D){el.innerHTML=`<div class="sh-in"><span class="lab">Seyir başlamadı</span><h2>Önce bir kelime listesi ekle</h2><p class="muted">Listeni ekleyince yedi adalık rotan haritada belirir.</p><a class="btn cta lg" href="/index.html?liste=1">Liste oluştur ${ic('arrow')}</a></div>`;return}
  if(SEL!=null){const s=ST[SEL],ok=!!D.st[SEL],isN=SEL===D.nx&&!ok;
    el.innerHTML=`<div class="sh-in isle-card" style="--c:${s.c}"><button class="sh-x" data-close aria-label="Kapat">${ic('x')}</button><span class="lab">${SEL+1}. ada ${ok?'· tamamlandı':isN?'· sıradaki durak':''}</span><h2>${s.n}</h2><p>${s.d}</p>
      <div class="sh-row"><a class="btn cta lg" href="/ders.html?m=${SEL}">${ok?'Tekrar seyret':'Bu adaya git'} ${ic('arrow')}</a></div></div>`;return}
  const p=plan(D),done=p.filter(x=>x.ok).length,nI=p.findIndex(x=>!x.ok),n=p[nI<0?0:nI];
  el.innerHTML=`<div class="sh-in"><div class="sh-hd"><div><span class="lab">Bugünkü seyir · ${done}/3</span><h2>${done===3?'Fener yandı':done?'Işık güçleniyor':'Feneri yak'}</h2></div><div class="sh-dots">${p.map(x=>`<i class="${x.ok?'on':''}"></i>`).join('')}</div></div><button class="sh-tog" data-tog>${el.classList.contains('open')?'Planı gizle ▴':'Bugünün planı ▾'}</button>
    <ol class="legs">${p.map((x,i)=>`<li><a class="leg ${x.ok?'ok':''} ${i===nI?'cur':''}" href="${x.h}"><span class="lg-n">${x.ok?ic('check'):i+1}</span><span><b>${x.t}</b><small>${x.ok?'Tamamlandı':x.s}</small></span></a></li>`).join('')}</ol>
    <a class="btn cta lg w" href="${done===3?`/ders.html?m=${D.nx}`:n.h}">${done===3?`${ST[D.nx].n} adasına git`:`Başla · ${n.t}`} ${ic('arrow')}</a>
    <div class="sh-stats"><span><b>${D.learned}</b>/${D.tot} kelime</span><span><b>${D.acc==null?'—':'%'+D.acc}</b> isabet</span><span><b>${D.xp}</b> XP</span>${D.weak?`<button class="sh-storm" data-isle="4">${D.weak} zayıf kelime fırtınada</button>`:''}</div></div>`;
}
function menu(){const all=[['/yeni/','Harita'],...COAST.map(c=>[c.h,c.n]),['/index.html?liste=1','Yeni liste'],['/?yeni=0','Eski tasarım']];
  const m=$('#menu');m.innerHTML=`<div class="mn-in"><button class="sh-x" data-close-menu aria-label="Kapat">${ic('x')}</button><span class="lab">Kıyıdaki limanlar</span><nav>${all.map(([h,t])=>`<a href="${h}">${t}</a>`).join('')}</nav>
  <button class="chip" data-mode>${ic(document.documentElement.dataset.mode==='dark'?'sun':'moon')}<span>${document.documentElement.dataset.mode==='dark'?'Açık':'Koyu'} görünüm</span></button>
  ${DATA&&DATA.packs.length>1?`<span class="lab" style="margin-top:14px">Rotaların</span>${DATA.packs.map(p=>`<button class="pk ${p.id===DATA.cur.id?'on':''}" data-pack="${esc(p.id)}">${esc(p.name)}</button>`).join('')}`:''}</div>`;m.hidden=false}

function render(){
  DATA=load();hud(DATA);$('#map').innerHTML=mapSvg(DATA);sheet(DATA);
  requestAnimationFrame(center);
}
/* ---------- sürükleyerek gezinme ---------- */
const box=$('#sea');let drag=null,moved=false;
function center(){const s=ST[DATA?DATA.nx:0],svg=$('#map svg');if(!svg)return;const k=svg.clientWidth/W;
  const sh=$('#sheet .sh-in'),wide=innerWidth>=900,sw=wide&&sh?sh.offsetWidth+20:0,shH=!wide&&sh?sh.offsetHeight:0;
  box.scrollTo({left:Math.max(0,s.x*k-(sw+(box.clientWidth-sw)/2)),top:Math.max(0,s.y*k-(box.clientHeight-shH)/2+20),behavior:'instant'})}
box.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;drag={x:e.clientX,y:e.clientY,l:box.scrollLeft,t:box.scrollTop};moved=false});
addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>5){moved=true;box.classList.add('grab')}box.scrollLeft=drag.l-dx;box.scrollTop=drag.t-dy});
addEventListener('pointerup',()=>{drag=null;box.classList.remove('grab')});

document.addEventListener('click',e=>{
  if(moved&&e.target.closest('#sea')){e.preventDefault();moved=false;return}
  const is=e.target.closest('[data-isle]');if(is){SEL=+is.dataset.isle;sheet(DATA);document.querySelectorAll('.isle').forEach(g=>g.classList.toggle('sel',+g.dataset.isle===SEL));return}
  if(e.target.closest('[data-tog]')){$('#sheet').classList.toggle('open');sheet(DATA);return}
  if(e.target.closest('[data-close]')){SEL=null;sheet(DATA);document.querySelectorAll('.isle.sel').forEach(g=>g.classList.remove('sel'));return}
  if(e.target.closest('[data-exam]')){KA.examModal&&KA.examModal();return}
  if(e.target.closest('[data-menu]')){menu();return}
  if(e.target.closest('[data-close-menu]')||e.target.id==='menu'){$('#menu').hidden=true;return}
  if(e.target.closest('[data-mode]')){const d=document.documentElement.dataset.mode==='dark';KA.mode(d?'light':'dark');menu();return}
  const pk=e.target.closest('[data-pack]');if(pk){KA.activeId(pk.dataset.pack);$('#menu').hidden=true;SEL=null;render();return}
});
document.addEventListener('keydown',e=>{const g=e.target.closest&&e.target.closest('.isle');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();g.dispatchEvent(new MouseEvent('click',{bubbles:true}))}if(e.key==='Escape'){$('#menu').hidden=true;if(SEL!=null){SEL=null;sheet(DATA)}}});
addEventListener('ka-exam',()=>hud(DATA));
addEventListener('resize',()=>requestAnimationFrame(center));
KA.onPulled=()=>{render()};
render();
})();
