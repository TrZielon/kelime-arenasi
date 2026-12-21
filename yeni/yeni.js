/* Pharos · yeni tasarım (önizleme) · ana sayfa
   Veri katmanı ortak.js'ten (KA.*) gelir; bu dosya yalnızca arayüzü baştan çizer. */
(function(){
'use strict';
const $=s=>document.querySelector(s);
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- simgeler (Lucide çizgisi) ---------- */
const P={
  home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  book:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  exam:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="m9 12 2 2 4-4"/>',
  mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4"/>',
  dict:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  game:'<rect x="2" y="6" width="20" height="12" rx="6"/><path d="M7 10v4M5 12h4M15.5 11.5h.01M18 13h.01"/>',
  check:'<path d="m5 12 5 5 9-10"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  flame:'<path d="M12 3c3 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-5 3-7 1 2 2 3 3 3 0-3-1-5 0-7z"/>',
  bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  sound:'<path d="M11 5 6 9H3v6h3l5 4zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon:'<path d="M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  /* yedi durak */
  anchor:'<circle cx="12" cy="5" r="2"/><path d="M12 7v14M5 12H3a9 9 0 0 0 18 0h-2M8 11h8"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  binoc:'<circle cx="6.5" cy="15.5" r="3.5"/><circle cx="17.5" cy="15.5" r="3.5"/><path d="M10 15.5h4M5 12l2-7h3v10M19 12l-2-7h-3v10"/>',
  pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  storm:'<path d="M17 18a5 5 0 1 0-1-9.9A6 6 0 1 0 6 16"/><path d="m11 13-2 4h4l-2 4"/>',
  radio:'<circle cx="12" cy="12" r="2"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>',
  light:'<path d="M9 22h6M10 22l1-12h2l1 12M8 10h8M9 10V7h6v3M12 4V2M5 6 3 5M19 6l2-1"/>'
};
const ic=(k,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]||''}</svg>`;

/* ---------- gezinme ---------- */
const NAV=[['/yeni/','Bugün','home',1],['/kamp.html','Okuma','book'],['/sinav.html','Sınav','exam'],['/dinle.html','Dinle & Konuş','mic'],['/sozluk.html','Sözlük','dict'],['/oyunlar.html','Oyunlar','game']];
$('#nav').innerHTML=NAV.map(([h,t,i,on])=>`<a href="${h}" class="${on?'on':''}" ${on?'aria-current="page"':''}>${ic(i)}<span>${t}</span></a>`).join('');
$('#tabs').innerHTML=NAV.filter((_,i)=>i!==2).map(([h,t,i,on])=>`<a href="${h}" class="${on?'on':''}">${ic(i)}<span>${t.split(' ')[0]}</span></a>`).join('');
const modeBtn=$('#modeBtn');
const drawMode=()=>{const d=document.documentElement.dataset.mode==='dark';modeBtn.innerHTML=ic(d?'sun':'moon')+(d?'Açık görünüm':'Koyu görünüm')};
modeBtn.onclick=()=>{const d=document.documentElement.dataset.mode==='dark';KA.mode(d?'light':'dark');drawMode()};drawMode();

/* ---------- duraklar ---------- */
const MODES=[
  ['Liman','anchor','Kelimeyi örnek cümlesiyle gör, ne kadar emin olduğunu söyle.'],
  ['Pusula','compass','Anlamı verilen kelimeyi bul.'],
  ['Dürbün','binoc','Dört şıktan doğru anlamı seç.'],
  ['Seyir Defteri','pen','Türkçesini gör, İngilizcesini yaz.'],
  ['Fırtına','storm','En zayıf kelimelerin dalga dalga gelir.'],
  ['Sinyal','radio','Kelimelerin geçtiği mesajları çöz.'],
  ['Fener','light','Paragrafı oku, özetle, feneri yak.']
];
const MIN=[6,5,5,7,8,7,10];
const COL=['#0f9488','#e8a317','#2b8ae2','#b7793f','#5b5bd6','#8e4ec6','#e5484d'];
const openMode=i=>`/ders.html?m=${i}`;

/* ---------- yardımcılar ---------- */
const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const TRD=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'],TRM=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const greet=()=>{const h=new Date().getHours();return h<6?'İyi geceler':h<12?'Günaydın':h<18?'İyi günler':'İyi akşamlar'};
const ring=(pct,size,stroke,cls)=>{const r=(size-stroke)/2,c=2*Math.PI*r;return `<svg class="ring ${cls||''}" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke-width="${stroke}" class="tr"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke-width="${stroke}" stroke-linecap="round" class="fg" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c*(1-Math.max(0,Math.min(1,pct)))).toFixed(1)}" transform="rotate(-90 ${size/2} ${size/2})"/></svg>`};

/* ---------- fener sahnesi: ışık, bugünkü ilerlemeyle güçlenir ---------- */
const scene=lit=>`<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs><radialGradient id="gl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></radialGradient>
  <linearGradient id="bm" x1="0" x2="1"><stop offset="0" stop-color="#ffe08a" stop-opacity="${(.25+lit*.55).toFixed(2)}"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></linearGradient></defs>
  <g fill="#ffffff" opacity=".7"><circle cx="40" cy="40" r="1.6"/><circle cx="110" cy="26" r="1.2"/><circle cx="330" cy="34" r="1.4"/><circle cx="370" cy="80" r="1.1"/><circle cx="70" cy="90" r="1"/></g>
  <g class="beamrot" style="transform-origin:236px 86px"><path d="M236 86 L420 40 L420 132 Z" fill="url(#bm)"/><path d="M236 86 L40 46 L40 126 Z" fill="url(#bm)" opacity=".5"/></g>
  <circle class="lamp" cx="236" cy="86" r="${(28+lit*26).toFixed(0)}" fill="url(#gl)" opacity="${(.45+lit*.5).toFixed(2)}"/>
  <path d="M214 236 L222 104 h28 l8 132 Z" fill="#f8fafc"/><path d="M219 190 h34 l1.6 22 h-37.2 Z M221.5 144 h29 l1.4 20 h-31.8 Z" fill="#e5484d"/>
  <rect x="218" y="96" width="36" height="10" rx="5" fill="#0b2e2b"/><rect x="224" y="70" width="24" height="26" rx="6" fill="#0b2e2b"/><rect x="228" y="74" width="16" height="18" rx="4" fill="${lit>0?'#ffd45a':'#9fb7b3'}"/><path d="M220 70 h32 l-16 -16 Z" fill="#f8fafc"/>
</svg>`;

/* ---------- çizim ---------- */
function render(){
  const packs=KA.listPacks().map(KA.normPack),now=new Date();
  const dateLine=`${TRD[now.getDay()]}, ${now.getDate()} ${TRM[now.getMonth()]}`;
  const exD=KA.examDays?KA.examDays():null;
  const examChip=exD!=null&&exD>=0?`<button class="chip exam" data-exam>${ic('cal')}<b>${exD}</b> gün · BUEPT</button>`:`<button class="chip" data-exam>${ic('cal')}Sınav tarihini ekle</button>`;
  const st0=KA.streak(KA.meta()),streakChip=`<span class="chip streak ${st0?'':'off'}" title="Günlük seri">${ic('flame')}<b>${st0}</b> gün seri</span>`;

  if(!packs.length){
    $('#main').innerHTML=`<header class="hd"><p class="date">${dateLine}</p><div class="hd-row"><h1>${greet()}</h1><div class="chips">${streakChip}${examChip}</div></div></header>
    <section class="card empty"><div class="em-ic">${ic('plus')}</div><h2>İlk kelime listeni ekle</h2><p>Kelimeleri yapıştır ya da PDF, Word veya fotoğraf yükle. Anlamlar, örnek cümleler ve paragraflar senin listen için hazırlanır.</p><div class="row"><a class="btn primary" href="/index.html?liste=1">Liste oluştur ${ic('arrow')}</a></div></section>`;
    $('#side').innerHTML='';return;
  }
  const aid=KA.activeId(),cur=packs.find(p=>p.id===aid)||packs[0];
  const bx=x=>cur.prog.box[x.en]||1,st=cur.prog.steps,meta=KA.meta(),day=KA.dayLog();
  const nx=(()=>{const i=st.findIndex(v=>!v);return i<0?0:i})();
  const tot=cur.items.length,learned=cur.items.filter(x=>bx(x)>=3).length,acc=meta.tot?Math.round(meta.ok/meta.tot*100):null;
  const streak=KA.streak(meta),xp=KA.totalXp();

  /* bugünün planı */
  const plan=[
    {t:'Kelime tekrarı',s:`${MODES[nx][0]} · 20 XP topla`,ok:day.kelime>=20,pr:Math.min(1,(day.kelime||0)/20),h:openMode(nx),i:MODES[nx][1],m:MIN[nx]},
    {t:'Bir metin oku',s:'Okuma Kampı ya da Dergi',ok:day.okuma>0,pr:day.okuma>0?1:0,h:'/kamp.html',i:'book',m:8},
    {t:'Biraz konuş',s:'Konuşma Koçu ya da dinleme',ok:day.konus>0,pr:day.konus>0?1:0,h:'/konus.html',i:'mic',m:4}
  ];
  const done=plan.filter(x=>x.ok).length,nextI=plan.findIndex(x=>!x.ok),next=plan[nextI<0?0:nextI];
  const leftMin=plan.filter(x=>!x.ok).reduce((a,x)=>a+x.m,0);

  const title=done===3?'Fener yandı':done?'Işık güçleniyor':'Feneri yak';
  const hero=`<section class="hero"><div class="h-art">${scene(done/3)}</div><div class="h-tx"><span class="lab">Bugünkü rota · ${done}/3</span><h2>${title}</h2>
    <p>${done===3?`Bugünün üç adımı bitti. İstersen rotada ilerle: sıradaki durak ${MODES[nx][0]}.`:`Sıradaki: ${next.t}. ${next.s}, yaklaşık ${next.m} dakika.`}</p>
    <div class="h-steps">${plan.map(x=>`<i class="${x.ok?'on':''}"></i>`).join('')}</div>
    <a class="btn cta lg" href="${done===3?openMode(nx):next.h}">${done===3?MODES[nx][0]+' durağına geç':'Başla · '+next.t} ${ic('arrow')}</a></div></section>`;

  const planHtml=`<section class="card plan"><div class="card-hd"><h3>Bugünün planı</h3><span class="muted">${done}/3 · ${leftMin?`${leftMin} dk kaldı`:'bitti'}</span></div>
    <ol class="steps">${plan.map((x,i)=>`<li><a class="step ${x.ok?'ok':''} ${i===nextI?'cur':''}" href="${x.h}"><span class="box">${x.ok?ic('check'):ic(x.i)}</span><span class="st-tx"><b>${x.t}</b><small>${x.ok?'Tamamlandı':x.s}</small></span><span class="bar"><i style="width:${Math.round(x.pr*100)}%"></i></span><span class="min">${x.m} dk</span></a></li>`).join('')}</ol></section>`;

  /* rota: konuşma balonu yolu (Speak) */
  const path=`<section class="card route"><div class="card-hd"><h3>Kelime rotası</h3><span class="muted">${esc(cur.name)}</span></div>
    <ol class="path">${MODES.map(([n,k,d],i)=>{const ok=!!st[i],isN=i===nx&&!ok;return `<li class="${ok?'ok':''} ${isN?'nx':''}"><a href="${openMode(i)}"><span class="node" style="--c:${COL[i]}">${ok?ic('check'):ic(k)}</span><span class="p-tx"><b>${n}</b><small>${isN?'Sıradaki durak · ':''}${d}</small></span>${isN?`<span class="go">Başla</span>`:ok?'<span class="tag ok">Bitti</span>':''}</a></li>`}).join('')}</ol></section>`;

  /* çalış */
  const work=[['/kamp.html','book','Okuma Kampı','Cümle yerleştirme, vaka, ana fikir'],['/sinav.html','exam','Sınav Odası','PDF sınavını yükle ve çöz'],['/deneme.html','target','Deneme sınavı','Süreli, tam reading'],['/haber.html','book','Dergi','Gündem ve araştırma yazıları'],['/dinle.html','sound','Dinleme','Dikte, ders salonu, sohbet'],['/konus.html','mic','Konuşma Koçu','IELTS tarzı konuşma'],['/sozluk.html','dict','Sözlük','Kelimeyi bağlamıyla öğren'],['/oyunlar.html','game','Oyun Salonu','19 oyun']];
  const WC=['#0f9488','#e5484d','#e8a317','#2b8ae2','#8e4ec6','#db2777','#1f9d55','#5b5bd6'];
  const workHtml=`<section class="work"><div class="sec-hd"><h3>Çalış</h3></div><div class="wgrid">${work.map(([h,i,t,s],k)=>`<a class="witem" style="--c:${WC[k]}" href="${h}"><span class="wi">${ic(i)}</span><span><b>${t}</b><small>${s}</small></span></a>`).join('')}</div></section>`;

  $('#main').innerHTML=`<header class="hd"><p class="date">${dateLine}</p><div class="hd-row"><h1>${greet()}</h1><div class="chips">${streakChip}${examChip}</div></div></header>${hero}<div class="cols">${planHtml}${path}</div>${workHtml}`;

  /* yan panel */
  const set=new Set(meta.days||[]),mon=new Date(now);mon.setDate(now.getDate()-((now.getDay()+6)%7));
  const week=['P','S','Ç','P','C','C','P'].map((n,i)=>{const d=new Date(mon);d.setDate(mon.getDate()+i);const k=dk(d);return `<span class="${set.has(k)?'on':''} ${k===dk(now)?'today':''}" title="${k}">${n}</span>`}).join('');
  const pool=cur.items.filter(x=>x.tr),w=pool.length?pool[(now.getFullYear()*372+now.getMonth()*31+now.getDate())%pool.length]:null;
  const exCard=exD!=null&&exD>=0
    ?`<section class="card ex"><span class="lab">BUEPT reading</span><div class="ex-n"><b>${exD}</b><span>gün kaldı</span></div><div class="ex-bar"><i style="width:${Math.max(4,Math.min(100,100-exD/30*100))}%"></i></div><button class="link" data-exam>Tarihi değiştir</button></section>`
    :`<section class="card ex"><span class="lab">Sınav tarihin</span><p class="muted">Tarihini eklersen geri sayımı ve günlük planı ona göre gösteririm.</p><button class="btn sm" data-exam>${ic('cal')}Tarih ekle</button></section>`;
  $('#side').innerHTML=`${exCard}
    <section class="card prog"><div class="card-hd"><h3>İlerleme</h3></div>
      <div class="pg-main">${ring(tot?learned/tot:0,76,8)}<div><b class="big">${learned}<span>/${tot}</span></b><small class="muted">kelime öğrenildi</small></div></div>
      <dl class="kv"><div><dt>${ic('flame')}Seri</dt><dd>${streak} gün</dd></div><div><dt>${ic('bolt')}XP</dt><dd>${xp}</dd></div><div><dt>${ic('target')}İsabet</dt><dd>${acc==null?'—':'%'+acc}</dd></div></dl>
      <div class="week">${week}</div></section>
    ${w?`<section class="card wod"><span class="lab">Günün kelimesi</span><div class="wd-row"><b>${esc(w.en)}</b><button class="icb" data-say="${esc(w.en)}" aria-label="Dinle">${ic('sound')}</button></div><p>${esc(w.tr)}</p>${w.s?`<blockquote>${esc(w.s)}</blockquote>`:''}</section>`:''}
    <section class="card lists"><div class="card-hd"><h3>Listelerin</h3><a class="link" href="/index.html?liste=1">Yeni</a></div>${packs.slice(0,5).map(p=>{const n=p.items.length,l=p.items.filter(x=>(p.prog.box[x.en]||1)>=3).length;return `<button class="li ${p.id===cur.id?'on':''}" data-pack="${esc(p.id)}"><span><b>${esc(p.name)}</b><small>${n} kelime · ${l} öğrenildi</small></span><span class="mini"><i style="width:${n?l/n*100:0}%"></i></span></button>`}).join('')}</section>`;
}

document.addEventListener('click',e=>{
  if(e.target.closest('[data-exam]')){KA.examModal&&KA.examModal();return}
  const p=e.target.closest('[data-pack]');if(p){KA.activeId(p.dataset.pack);render();return}
  const s=e.target.closest('[data-say]');if(s&&KA.speak){KA.speak(s.dataset.say);return}
});
addEventListener('ka-exam',render);
KA.onPulled=()=>{render()};
render();
})();
