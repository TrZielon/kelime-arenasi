/* Pharos · AKIŞ (tasarım prototipi)
   Araştırmadan çıkan fikir: gençler için çalışmayı, zaten alışkın oldukları dikey kaydırma (Reels/TikTok) formatına taşımak.
   Her kart tek bir mikro görev (10-30 sn). Kararsızlık yok: aç, kaydır, öğren. Kelime seçimi zayıf ve az görülen kelimelere öncelik verir.
   İlerleme eski ekranlarla aynı yere yazılır: prog.box, prog.xp, meta (seri, isabet), günlük kayıt. */
(function(){
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const P={flame:'<path d="M12 3c3 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-5 3-7 1 2 2 3 3 3 0-3-1-5 0-7z"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',up:'<path d="M12 19V5M6 11l6-6 6 6"/>',sound:'<path d="M11 5 6 9H3v6h3l5 4zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',check:'<path d="m5 12 5 5 9-10"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',redo:'<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',dl:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',phone:'<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'};
const ic=(k,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]||''}</svg>`;
const LH=`<svg viewBox="0 0 60 90" class="lh" aria-hidden="true"><path d="M18 86 L22 30 h16 l4 56Z" fill="#fff" stroke="#0b0b0b" stroke-width="3" stroke-linejoin="round"/><path d="M20 64 h20 l1 10 h-22Z M21.4 44 h17.2 l.7 9 h-18.6Z" fill="#ff6b5b"/><rect x="19" y="24" width="22" height="7" rx="3.5" fill="#0b0b0b"/><rect x="23" y="8" width="14" height="16" rx="4" fill="#0b0b0b"/><rect x="26" y="11" width="8" height="10" rx="2.5" fill="#ffd23f"/><path d="M20 8 h20 l-10 -7Z" fill="#fff" stroke="#0b0b0b" stroke-width="3" stroke-linejoin="round"/></svg>`;

/* ---------- veri ---------- */
const packs=KA.listPacks().map(KA.normPack);
let cur=packs.find(p=>p.id===KA.activeId())||packs[0]||null;
const bx=x=>cur.prog.box[x.en]||1;
let PREP=false;
const save=now=>!PREP&&cur&&KA.savePack(cur,now);
function addXp(n){cur.prog.xp=(cur.prog.xp||0)+n;KA.markDay();KA.logDay(n,'kelime');save()}
function tally(ok){const m=KA.meta();m.tot=(m.tot||0)+1;if(ok)m.ok=(m.ok||0)+1;KA.saveMeta(m)}
const tr1=x=>String(x.tr||'').split(/[,;]/)[0].trim();
const norm=t=>String(t||'').toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9' -]/g,' ').replace(/\s+/g,' ').trim();
const lev=(a,b)=>{const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]};
const hl=(s,w)=>{const f=(KA.forms(w)[0]||w);const re=new RegExp('('+f.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').split(' ').map(p=>p.slice(0,Math.max(3,p.length-2))+'\\w*').join('\\s+')+')','i');return esc(s).replace(re,'<mark>$1</mark>')};
const pool=()=>cur?cur.items.filter(x=>x.en&&x.tr):[];

/* BUEPT okuma taktikleri (Pharos'un kendi içeriği) */
const TIPS=[
  ['Çeldirici tuzağı','Şıkta metindeki kelimenin aynısı geçiyorsa dikkat: sınav çoğu zaman doğru cevabı başka kelimelerle (paraphrase) yazar, aynı kelimeyi taşıyan şık genellikle tuzaktır.'],
  ['Önce soru, sonra metin','Paragrafı okumadan önce soruyu oku. Ne aradığını bilerek okumak süreni ciddi kısaltır.'],
  ['"However" kapıdır','However, but, yet, in contrast gibi bağlaçlardan sonra gelen cümle yazarın asıl fikrini taşır. Ana fikir sorularında oraya bak.'],
  ['Zamir avı','it, they, this gibi sözcüklerin neyi gösterdiğini sorduklarında cevap neredeyse her zaman hemen önceki cümlededir.'],
  ['Yazarın tutumu','"Seems", "may", "arguably" gibi kelimeler yazarın temkinli olduğunu gösterir. Kesin yargı içeren şıklar bu durumda genelde yanlıştır.'],
  ['Kısa cevapta kelime sınırı','"No more than three words" diyorsa dördüncü kelime puanı götürür. Cevabı metinden aynen al, ekleme yapma.'],
  ['Bilmediğin kelime','Cümlenin geri kalanından anlamı tahmin et: zıtlık mı (but), sebep mi (because), örnek mi (such as)? İşaret kelimeler anlamı ele verir.'],
  ['Süre planı','Bir soruda 90 saniyeden fazla takıldıysan işaretle ve geç. Kolay sorular aynı puanı getirir.']
];

/* ---------- akış üretimi ---------- */
let seq=0,answered=0,okCount=0,xpGain=0,tipI=Math.floor(Math.random()*TIPS.length),lastMilestone=0;
const seen=new Set();
function pickWords(n){const p=pool().filter(x=>!seen.has(x.en));const src=p.length>=n?p:pool();
  const score=x=>bx(x)*10+(cur.prog.box[x.en]?0:-3)+Math.random()*6; // zayıf ve hiç görülmemişler önce
  return [...src].sort((a,b)=>score(a)-score(b)).slice(0,n)}
function distract(x,key,n){const want=norm(key(x)),out=[],s=new Set([want]);for(const y of shuf(pool())){const v=key(y);if(!v||s.has(norm(v)))continue;s.add(norm(v));out.push(v);if(out.length>=n)break}return out}
function batch(){
  const ws=pickWords(6);ws.forEach(w=>seen.add(w.en));const out=[];
  const kinds=['flip','mcq','type','mcq_en','flip','sig'];
  ws.forEach((x,i)=>{let k=kinds[(seq+i)%kinds.length];if(k==='sig'&&!(x.s&&x.st&&x.d&&x.d.length>=3))k='mcq';out.push({k,x})});
  const g=(cur.groups||[]).filter(g=>g.text);if(g.length&&seq%2===0)out.splice(3,0,{k:'para',g:g[(seq/2|0)%g.length]});
  out.splice(2,0,{k:'tip',t:TIPS[tipI++%TIPS.length]});
  const weak=pool().filter(x=>bx(x)===1&&cur.prog.box[x.en]);if(weak.length>=4&&seq%3===1)out.push({k:'storm',w:weak.slice(0,6)});
  seq++;return out;
}

/* ---------- kart çizimi ---------- */
const TRD=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
function cardHtml(c,id){
  const x=c.x;
  if(c.k==='intro'){const ex=KA.examDays?KA.examDays():null,d=KA.dayLog(),g=Math.min(1,(d.kelime||0)/20),st=KA.streak(KA.meta()),h=new Date().getHours();
    return `<section class="card c-intro" data-id="${id}"><div class="in">
      <div class="stk s-date">${TRD[new Date().getDay()]}</div>
      <h1>${h<12?'Günaydın.':h<18?'Selam.':'İyi akşamlar.'}<br><span>Bugün biraz<br>kaydıralım mı?</span></h1>
      <div class="intro-row">
        ${ex!=null&&ex>=0?`<button class="stk s-exam" data-exam><b>${ex}</b><span>gün<br>sınava</span></button>`:`<button class="stk s-exam" data-exam><span>Sınav<br>tarihin?</span></button>`}
        <div class="stk s-streak">${ic('flame')}<b>${st}</b><span>gün seri</span></div>
      </div>
      <div class="goal"><div class="goal-t"><span>Günlük hedef</span><b>${Math.min(20,d.kelime||0)}/20 XP</b></div><div class="goal-b"><i style="width:${g*100}%"></i></div></div>
      ${(()=>{try{if((JSON.parse(localStorage.getItem('ka_seviye'))||[]).length)return ''}catch(e){}return `<a class="miss lv" href="/akis/seviye/"><b>Seviyeni ölç →</b><span>Dinleme, okuma, yazma · 45 dk · sana özel öneriler</span></a>`})()}
      ${(()=>{const m=missingOf(cur);return m.tr+m.s+m.g?`<button class="miss" data-prep><b>Listen yarım kalmış · Tamamla →</b><span>${[m.tr&&m.tr+' anlam',m.s&&m.s+' cümle',m.g&&m.g+' kelimenin paragrafı'].filter(Boolean).join(', ')} eksik</span></button>`:''})()}
      <div class="ifoot"><div class="swipe">${ic('up')}<span>Yukarı kaydır, ilk kart geliyor</span></div><div class="lhwrap">${LH}</div></div></div></section>`}
  if(c.k==='flip')return `<section class="card c-flip" data-id="${id}"><div class="in">
      <div class="lab">Kelime · biliyor musun?</div>
      <div class="flip" data-flip><div class="fr"><h2 class="big">${esc(x.en)}</h2>${x.s?`<p class="ctx">${hl(x.s,x.en)}</p>`:''}<span class="hint">Dokun, anlamını gör</span></div>
      <div class="bk"><h2 class="mid">${esc(x.tr)}</h2>${x.st?`<p class="ctx tr">${esc(x.st)}</p>`:''}</div></div>
      <div class="acts" data-acts hidden><button class="pill no" data-rate="0">Bilmiyordum</button><button class="pill yes" data-rate="2">Biliyordum</button></div>
      <button class="say" data-say="${esc(x.en)}" aria-label="Sesli dinle">${ic('sound')}</button></div></section>`;
  if(c.k==='mcq'||c.k==='mcq_en'){const en=c.k==='mcq_en';const o=en?shuf([x.en,...distract(x,y=>y.en,3)]):shuf([tr1(x),...distract(x,tr1,3)]);c.o=o;c.a=o.indexOf(en?x.en:tr1(x));
    return `<section class="card ${en?'c-mcqen':'c-mcq'}" data-id="${id}"><div class="in">
      <div class="lab">${en?'Bu anlamın İngilizcesi?':'Bu kelime ne demek?'}</div>
      <h2 class="big">${esc(en?x.tr:x.en)}</h2>${!en&&x.s?`<p class="ctx">${hl(x.s,x.en)}</p>`:''}
      <div class="opts">${o.map((v,i)=>`<button class="opt" data-opt="${i}"><span>${esc(v)}</span></button>`).join('')}</div>
      <p class="fb" data-fb></p></div></section>`}
  if(c.k==='type')return `<section class="card c-type" data-id="${id}"><div class="in">
      <div class="lab">Yaz · İngilizcesi ne?</div><h2 class="big">${esc(x.tr)}</h2>${x.st?`<p class="ctx tr">${esc(x.st)}</p>`:''}
      <form class="tw" data-type><input class="ti" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="yaz…" aria-label="İngilizcesi"><button class="pill go" type="submit" aria-label="Kontrol et">${ic('arrow')}</button></form>
      <p class="fb" data-fb></p></div></section>`;
  if(c.k==='sig'){const o=shuf([x.st,...x.d.slice(0,2)]);c.o=o;c.a=o.indexOf(x.st);
    return `<section class="card c-sig" data-id="${id}"><div class="in">
      <div class="lab">Cümle · doğru çeviri hangisi?</div><blockquote class="sent">${hl(x.s,x.en)}</blockquote>
      <div class="opts small">${o.map((v,i)=>`<button class="opt" data-opt="${i}"><span>${esc(v)}</span></button>`).join('')}</div><p class="fb" data-fb></p></div></section>`}
  if(c.k==='para')return `<section class="card c-para" data-id="${id}"><div class="in">
      <div class="lab">Okuma · 1 dakika</div><article class="para">${esc(c.g.text)}</article>
      <div class="pq"><b>Bu paragrafın ana fikri ne?</b><span>Kafanda cevapla, sonra kontrol et.</span></div>
      <button class="pill dark" data-reveal>Ana fikri göster</button><div class="ana" data-ana hidden><p>${esc(c.g.ana||'')}</p><div class="acts"><button class="pill no" data-self="0">Kaçırdım</button><button class="pill yes" data-self="1">Yakaladım</button></div></div></div></section>`;
  if(c.k==='tip')return `<section class="card c-tip" data-id="${id}"><div class="in"><div class="stk s-tag">SINAV TAKTİĞİ</div><h2 class="mid">${esc(c.t[0])}</h2><p class="tipx">${esc(c.t[1])}</p><div class="swipe">${ic('up')}<span>Kaydır, devam</span></div></div></section>`;
  if(c.k==='storm')return `<section class="card c-storm" data-id="${id}"><div class="in"><div class="stk s-tag">FIRTINA UYARISI</div><h2 class="mid">${c.w.length} kelime seni zorluyor</h2>
      <div class="chips">${c.w.map((w,i)=>`<span class="stk s-word" style="--r:${(i%2?2:-2)+(i%3)}deg">${esc(w.en)}</span>`).join('')}</div>
      <p class="tipx">Bunları üç canla, karışık sorularla bir kez çöz. 3 dakika sürer.</p><a class="pill yes" href="/ders.html?m=4">Fırtınaya gir ${ic('arrow')}</a></div></section>`;
  if(c.k==='mile'){const pct=c.n?Math.round(c.ok/c.n*100):0;
    return `<section class="card c-mile" data-id="${id}"><div class="in"><div class="stk s-tag">${c.n} KART BİTTİ</div><h2 class="big">%${pct}</h2><p class="tipx">isabet · +${c.xp} XP · ${pct>=80?'Fener ışığı güçlendi.':pct>=60?'İyi gidiyorsun, devam.':'Zorlandığın kelimeler yine gelecek.'}</p>
      <div class="lhwrap sm">${LH}</div><div class="swipe">${ic('up')}<span>Devam et ya da bugünlük bu kadar</span></div></div></section>`}
  return '';
}

/* ---------- akışı yönet ---------- */
const CARDS=[];
function append(list){const f=$('#feed');list.forEach(c=>{const id=CARDS.length;CARDS.push(c);f.insertAdjacentHTML('beforeend',cardHtml(c,id))})}
function more(){if(!cur||!pool().length)return;append(batch())}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const id=+e.target.dataset.id;e.target.classList.add('seen');
  if(id>=CARDS.length-3)more();updateRight(id)}),{root:$('#feed'),threshold:.6});
const mo=new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>n.nodeType===1&&n.classList.contains('card')&&io.observe(n))));
mo.observe($('#feed'),{childList:true});

function next(card,delay){setTimeout(()=>{const n=card.nextElementSibling;if(n)n.scrollIntoView({behavior:'smooth'})},delay)}
function done(ok,x,xp,card){answered++;if(ok){okCount++;xpGain+=xp}
  if(answered-lastMilestone>=8&&card){const c={k:'mile',n:answered-lastMilestone,ok:okCount,xp:xpGain};lastMilestone=answered;okCount=0;xpGain=0;const id=CARDS.length;CARDS.push(c);card.insertAdjacentHTML('afterend',cardHtml(c,id))}
  updateTop()}
function grade(x,ok){tally(ok);if(ok){cur.prog.box[x.en]=Math.min(5,bx(x)+1);addXp(1)}else cur.prog.box[x.en]=1;save()}

document.addEventListener('click',e=>{
  const card=e.target.closest('.card');
  const s=e.target.closest('[data-say]');if(s){KA.speak&&KA.speak(s.dataset.say);return}
  if(e.target.closest('[data-exam]')){$('#sheet').hidden=true;KA.examModal&&KA.examModal();return}
  const fl=e.target.closest('[data-flip]');if(fl&&!fl.classList.contains('on')){fl.classList.add('on');card.querySelector('[data-acts]').hidden=false;const c=CARDS[+card.dataset.id];KA.speak&&KA.speak(c.x.en);return}
  const r=e.target.closest('[data-rate]');if(r&&!card.classList.contains('done')){const c=CARDS[+card.dataset.id],k=+r.dataset.rate;card.classList.add('done',k?'ok':'bad');tally(k>0);
    if(k){cur.prog.box[c.x.en]=Math.min(5,bx(c.x)+2);addXp(2)}else cur.prog.box[c.x.en]=1;save();
    card.querySelector('[data-acts]').innerHTML=`<span class="stk s-stamp ${k?'ok':'bad'}">${k?'+2 KAT':'TEKRAR GELECEK'}</span>`;KA.sfx&&(k?KA.sfx.ok():KA.sfx.bad());done(!!k,c.x,2,card);next(card,650);return}
  const o=e.target.closest('[data-opt]');if(o&&!card.classList.contains('done')){const c=CARDS[+card.dataset.id],i=+o.dataset.opt,ok=i===c.a;card.classList.add('done',ok?'ok':'bad');
    card.querySelectorAll('[data-opt]').forEach((b,k)=>{b.disabled=true;if(k===c.a)b.classList.add('is-right');else if(k===i)b.classList.add('is-wrong')});
    grade(c.x,ok);KA.sfx&&(ok?KA.sfx.ok():KA.sfx.bad());
    card.querySelector('[data-fb]').innerHTML=ok?`<span class="stk s-stamp ok">DOĞRU · +1</span>`:`<span class="stk s-stamp bad">DOĞRUSU YEŞİL OLAN</span><small>${esc(c.x.en)} = ${esc(c.x.tr)}</small>`;
    done(ok,c.x,1,card);next(card,ok?750:1900);return}
  if(e.target.closest('[data-reveal]')){card.querySelector('[data-ana]').hidden=false;e.target.closest('[data-reveal]').remove();return}
  const sf=e.target.closest('[data-self]');if(sf&&!card.classList.contains('done')){const ok=sf.dataset.self==='1';card.classList.add('done',ok?'ok':'bad');tally(ok);if(ok)addXp(3);KA.logDay(1,'okuma');sf.parentElement.innerHTML=`<span class="stk s-stamp ${ok?'ok':'bad'}">${ok?'+3 XP':'Bir sonrakinde'}</span>`;done(ok,null,3,card);next(card,700);return}
  const tb=e.target.closest('[data-tab]');if(tb){openSheet(tb.dataset.tab);return}
  if(e.target.id==='sheet'||e.target.closest('[data-close]')){$('#sheet').hidden=true;return}
  if(e.target.closest('[data-prep]')){runPrep(false);return}
  if(e.target.closest('#kaAcc')){$('#sheet').hidden=true;return}
  {const g=e.target.closest('[data-gor]');if(g){const k=g.dataset.gor;try{localStorage.setItem('ka_gorunum',k)}catch(x){}const dk=k==='koyu'||(k==='oto'&&matchMedia('(prefers-color-scheme: dark)').matches);if(dk)document.documentElement.dataset.tema='koyu';else delete document.documentElement.dataset.tema;g.parentNode.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===g));return}}
  if(e.target.closest('[data-ai]')){$('#sheet').hidden=true;KA.aiWizard&&KA.aiWizard('');return}
  if(e.target.closest('[data-pwa]')){$('#sheet').hidden=true;if(window._pwa){window._pwa.prompt();window._pwa=null;return}KA.modal(`<span class="eyebrow">Telefonuna ekle</span><h2 style="margin:6px 0 12px">Uygulama gibi kullan</h2><p><b>iPhone (Safari):</b> Alttaki Paylaş düğmesine dokun, <b>Ana Ekrana Ekle</b>'yi seç.</p><p><b>Android (Chrome):</b> Sağ üstteki ⋮ menüsünden <b>Ana ekrana ekle</b>'yi seç.</p>`);return}
  if(e.target.closest('[data-export]')&&cur){const b=new Blob([JSON.stringify(cur,null,1)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=(cur.name||'liste').replace(/[^\wçğıöşüÇĞİÖŞÜ -]/g,'')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);return}
  if(e.target.closest('[data-reset]')&&cur){if(!confirm('“'+cur.name+'” listesindeki bütün ilerleme sıfırlansın mı? Kelimeler ve cümleler silinmez.'))return;cur.prog={box:{},steps:[0,0,0,0,0,0,0],xp:0,mdone:[],cdone:[]};(cur.groups||[]).forEach(g=>{g.ok=false;g.last=null});KA.savePack(cur,true);location.reload();return}
  if(e.target.closest('[data-del]')&&cur){if(!confirm('“'+cur.name+'” listesi tamamen silinsin mi? Bu geri alınamaz.'))return;KA.deletePack(cur.id);KA.activeId('');location.reload();return}
  if(e.target.closest('[data-sample]')){sample(e.target.closest('[data-sample]'));return}
  const pk=e.target.closest('[data-pack]');if(pk){KA.activeId(pk.dataset.pack);location.reload();return}
});
document.addEventListener('submit',e=>{const f=e.target.closest('[data-type]');if(!f)return;e.preventDefault();const card=f.closest('.card');if(card.classList.contains('done'))return;
  const c=CARDS[+card.dataset.id],inp=f.querySelector('input'),v=norm(inp.value);if(!v)return;const forms=KA.forms(c.x.en).map(norm);
  const ok=forms.includes(v)||(v.length>=5&&forms.some(t=>lev(t,v)<=1));
  if(!ok&&!c.tried){c.tried=1;const t=forms[0]||'';card.querySelector('[data-fb]').innerHTML=`<span class="stk s-stamp hint">İPUCU: ${esc(t[0])}${'·'.repeat(Math.max(0,t.length-2))}${esc(t.slice(-1))}</span>`;inp.select();inp.classList.add('shake');setTimeout(()=>inp.classList.remove('shake'),400);return}
  card.classList.add('done',ok?'ok':'bad');inp.disabled=true;grade(c.x,ok);if(ok)addXp(1);
  card.querySelector('[data-fb]').innerHTML=ok?`<span class="stk s-stamp ok">DOĞRU · +2</span>`:`<span class="stk s-stamp bad">DOĞRUSU: ${esc(c.x.en)}</span>`;
  KA.sfx&&(ok?KA.sfx.ok():KA.sfx.bad());done(ok,c.x,2,card);inp.blur();next(card,ok?800:1800)});
document.addEventListener('keydown',e=>{if(e.target.matches('input,textarea'))return;const f=$('#feed');
  if(e.key==='ArrowDown'||e.key==='j'){e.preventDefault();f.scrollBy({top:f.clientHeight,behavior:'smooth'})}
  if(e.key==='ArrowUp'||e.key==='k'){e.preventDefault();f.scrollBy({top:-f.clientHeight,behavior:'smooth'})}
  if(e.key===' '){const c=[...$$('.card')].find(el=>{const r=el.getBoundingClientRect();return r.top>=-10&&r.top<innerHeight/2});const fl=c&&c.querySelector('[data-flip]:not(.on)');if(fl){e.preventDefault();fl.click()}}
  const n=+e.key;if(n>=1&&n<=4){const c=[...$$('.card')].find(el=>{const r=el.getBoundingClientRect();return Math.abs(r.top)<innerHeight/3});const b=c&&c.querySelectorAll('[data-opt]')[n-1];b&&b.click()}});

/* ---------- üst çubuk, sayfalar, yan paneller ---------- */
const ST=['Liman','Pusula','Dürbün','Seyir Defteri','Fırtına','Sinyal','Fener'];
const SEC=[['/akis/seviye/','Seviye testi','Dinleme, okuma, yazma · 45 dk'],['/akis/kamp/','Okuma Kampı','7 okuma soru tipi'],['/akis/sinav/','Sınav','Deneme oluştur ya da PDF sınavını çöz'],['/akis/dergi/','Dergi','Gündem ve araştırma yazıları'],['/akis/dinle/','Dinle & Konuş','Dikte, ders salonu, konuşma koçu'],['/akis/sozluk/','Sözlük','Bağlamıyla öğren'],['/akis/oyunlar/','Oyun Salonu','Hikâyeli ve hızlı oyunlar']];
function updateTop(){const st=KA.streak(KA.meta()),ex=KA.examDays?KA.examDays():null;
  $('#top').innerHTML=`<a class="logo" href="/akis/" aria-label="Pharos"><img src="/favicon.svg?v=2" alt="" width="34" height="34"></a>
  <nav class="tabs"><button class="on">Akış</button><button data-tab="rota">Rota</button></nav>
  <div class="tr">${ex!=null&&ex>=0?`<button class="mini exam" data-exam aria-label="Sınava ${ex} gün">${ex}g</button>`:''}<span class="mini fire" aria-label="${st} gün seri">${ic('flame')}${st}</span><button class="mini me" data-tab="ben" aria-label="Hesap ve ayarlar">${ic('user')}</button></div>`}
function openSheet(k){const s=$('#sheet');let h='';
  if(k==='rota'){const steps=cur?cur.prog.steps:[];const nx=steps.findIndex(v=>!v);
    h=`<div class="sh"><button class="x" data-close>${ic('x')}</button><div class="lab">Kelime rotası · ${cur?esc(cur.name):''}</div><h2>7 durak</h2><ol class="rl">${ST.map((n,i)=>`<li><a href="/ders.html?m=${i}" class="${steps[i]?'ok':i===nx?'nx':''}"><b>${i+1}</b><span>${n}</span><em>${steps[i]?'bitti':i===nx?'sıradaki':''}</em></a></li>`).join('')}</ol>
    <div class="lab" style="margin-top:18px">Listelerin</div>${packs.map(p=>`<button class="pk ${cur&&p.id===cur.id?'on':''}" data-pack="${esc(p.id)}">${esc(p.name)}<small>${p.items.length} kelime</small></button>`).join('')}<button class="pk add" data-tab="yeni">+ Yeni liste oluştur</button></div>`}
  else if(k==='yeni'){newSheet();return}
  else if(k==='ben'){const ai=KA.aiLeft?KA.aiLeft():null,ex=KA.examDays?KA.examDays():null;
    h=`<div class="sh"><button class="x" data-close>${ic('x')}</button><div class="lab">Sen</div><h2>Hesap ve ayarlar</h2><div class="set">
      <button id="kaAcc" class="row" data-close-after><i>${ic('user')}</i><span><b>Hesabım</b><small>Google ile giriş · ilerlemen bütün cihazlarında aynı kalır</small></span></button>
      <div class="row gorunum"><i><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></i><span><b>Görünüm</b><small>Koyu mod gece gözü yormaz</small></span><span class="gseg" role="group" aria-label="Görünüm">${[['acik','Açık'],['koyu','Koyu'],['oto','Sistem']].map(([k,t])=>`<button type="button" data-gor="${k}" class="${(localStorage.getItem('ka_gorunum')||'acik')===k?'on':''}">${t}</button>`).join('')}</span></div>
      <button class="row" data-ai><i>${ic('spark')}</i><span><b>Yapay zekâ</b><small>${ai!=null?'Bugün '+ai+' ücretsiz hakkın kaldı · ':''}kendi bağlantını ekle</small></span></button>
      <a class="row" href="/akis/seviye/"><i>${ic('bolt')}</i><span><b>Seviye testi</b><small>${(()=>{try{const h=JSON.parse(localStorage.getItem('ka_seviye'))||[];return h[0]?'Son sonuç: %'+h[0].total+' · '+h[0].lvl:'Dinleme, okuma, yazma · 45 dk'}catch(e){return ''}})()}</small></span></a>
      <button class="row" data-exam><i>${ic('cal')}</i><span><b>Sınav tarihi</b><small>${ex!=null&&ex>=0?ex+' gün kaldı':'Henüz eklenmedi'}</small></span></button>
      <button class="row" data-pwa><i>${ic('phone')}</i><span><b>Telefonuna ekle</b><small>Uygulama gibi tam ekran açılır</small></span></button>
    </div>${cur?`<div class="lab" style="margin-top:18px">Etkin liste · ${esc(cur.name)}</div><div class="set">
      <button class="row" data-export><i>${ic('dl')}</i><span><b>Listeyi dışa aktar</b><small>${cur.items.length} kelime · .json dosyası</small></span></button>
      <button class="row warn" data-reset><i>${ic('redo')}</i><span><b>İlerlemeyi sıfırla</b><small>Kelimeler kalır, katlar ve duraklar sıfırlanır</small></span></button>
      <button class="row bad" data-del><i>${ic('trash')}</i><span><b>Listeyi sil</b><small>Geri alınamaz</small></span></button></div>`:''}
    <a class="old" href="/gizlilik.html">Gizlilik politikası</a></div>`}
  else h=`<div class="sh"><button class="x" data-close>${ic('x')}</button><div class="lab">Bölümler</div><h2>Derinleş</h2><div class="sg">${SEC.map(([u,t,d])=>`<a href="${u}"><b>${t}</b><span>${d}</span></a>`).join('')}</div></div>`;
  s.innerHTML=h;s.hidden=false}
function updateRight(){if(innerWidth<1100)return;const m=KA.meta(),d=KA.dayLog(),tot=pool().length,l=cur?cur.items.filter(x=>bx(x)>=3).length:0;
  $('#right').innerHTML=`<div class="panel"><div class="lab">Bugün</div><div class="kv"><div><b>${Math.min(20,d.kelime||0)}</b><span>/20 XP</span></div><div><b>${answered}</b><span>kart</span></div><div><b>${m.tot?Math.round(m.ok/m.tot*100):0}%</b><span>isabet</span></div></div>
   <div class="lab" style="margin-top:18px">Liste</div><p class="pn">${cur?esc(cur.name):''}</p><div class="bar"><i style="width:${tot?l/tot*100:0}%"></i></div><small>${l}/${tot} kelime öğrenildi</small>
   <div class="keys"><span><kbd>↓</kbd> sonraki</span><span><kbd>1-4</kbd> şık</span><span><kbd>boşluk</kbd> çevir</span></div></div>`}
function left(){const ST2=['Liman','Pusula','Dürbün','Seyir Defteri','Fırtına','Sinyal','Fener'],steps=cur?cur.prog.steps:[];$('#left').innerHTML=`<nav class="panel lnav" aria-label="Bölümler"><a class="brand" href="/akis/"><img src="/favicon.svg?v=2" width="40" height="40" alt=""><b>Pharos</b></a>
  <div class="lab">Rota</div>${ST2.map((n,i)=>`<a href="/ders.html?m=${i}" class="${steps[i]?'ok':''}"><em>${i+1}</em>${n}</a>`).join('')}
  <div class="lab">Bölümler</div>${SEC.map(([u,t])=>`<a href="${u}">${t}</a>`).join('')}</nav>`}


/* ---------- yeni liste ve hazırlama ----------
   Liste okuma (fotoğraf, PDF, Word) ve yapay zekâyla hazırlama motoru eski sayfada; aynı motoru görünmez bir çerçevede çalıştırıyoruz.
   Böylece hiçbir şey iki kez yazılmıyor, ama kullanıcı hep yeni tasarımda kalıyor. */
let MW=null;
function motor(){if(MW)return MW;MW=new Promise((ok,no)=>{const f=document.createElement('iframe');f.src='/index.html?yeni=0&motor=1';f.setAttribute('aria-hidden','true');f.tabIndex=-1;
  f.style.cssText='position:fixed;width:1px;height:1px;left:-9999px;top:0;border:0;opacity:0;pointer-events:none';
  let n=0;const t=setInterval(()=>{const w=f.contentWindow;try{if(w&&w.KA_MOTOR){clearInterval(t);ok(w.KA_MOTOR)}}catch(e){}if(++n>150){clearInterval(t);MW=null;f.remove();no(new Error('motor'))}},100);
  document.body.appendChild(f)});return MW}
const E=(m,n)=>m[n];
function missingOf(p){const cov=new Set((p.groups||[]).filter(g=>g.text).flatMap(g=>g.w||[]));return {tr:p.items.filter(x=>!x.tr).length,s:p.items.filter(x=>x.tr&&!x.s).length,g:p.items.filter(x=>x.tr&&!cov.has(x.en)).length}}
async function sample(b){b.disabled=true;b.textContent='Yükleniyor…';try{const w=await motor();const p=E(w,'mkPack')('def','Akademik Örnek Liste',E(w,'parse')(E(w,'DEF')));KA.savePack(p,true);KA.activeId('def');location.reload()}catch(e){b.disabled=false;b.textContent='Tekrar dene';KA.toast&&KA.toast('Liste yüklenemedi, internetini kontrol edip tekrar dene.')}}
function newSheet(){const s=$('#sheet');motor().catch(()=>{});
  s.innerHTML=`<div class="sh nw" role="dialog" aria-label="Yeni liste"><button class="x" data-close aria-label="Kapat">${ic('x')}</button><div class="lab">Yeni kelime listesi</div><h2>Kelimelerini getir</h2>
   <input class="fld" id="pn" placeholder="Liste adı · ör. Hafta 3 okuma" maxlength="60">
   <div class="drops"><label class="drop d1"><input type="file" id="pc" accept="image/*" capture="environment" hidden><b>Fotoğraf çek</b><span>Defter, kitap, tablo</span></label>
   <label class="drop d2"><input type="file" id="pf" accept=".pdf,.docx,.txt,image/*" multiple hidden><b>Dosya yükle</b><span>PDF, Word, .txt, görsel</span></label></div>
   <div class="pfs" id="pfs" aria-live="polite"></div>
   <textarea class="fld ta" id="pw" placeholder="ya da buraya yaz / yapıştır&#10;&#10;surveillance - gözetim&#10;legitimacy : meşruluk&#10;hinder"></textarea>
   <p class="note">Sadece İngilizcesi yeterli. Anlamlar, örnek cümleler ve paragraflar liste oluşunca hazırlanır.</p>
   <button class="pill yes wide" id="mk">Listeyi oluştur ${ic('arrow')}</button></div>`;
  s.hidden=false;const el=s.querySelector('.sh');
  const imp=async fs=>{fs=[...fs].filter(Boolean);if(!fs.length)return;const out=el.querySelector('#pfs');out.innerHTML='<span class="ka-spin"></span> Okunuyor…';
    try{const w=await motor();await E(w,'importFiles')(fs,el)}catch(e){out.textContent='Dosya okunamadı. Kelimeleri kutuya yapıştırmayı dene.'}};
  el.querySelector('#pf').onchange=e=>{imp(e.target.files);e.target.value=''};el.querySelector('#pc').onchange=e=>{imp(e.target.files);e.target.value=''};
  el.querySelector('#mk').onclick=async()=>{const b=el.querySelector('#mk'),out=el.querySelector('#pfs');b.disabled=true;
    try{const w=await motor();const words=E(w,'parse')(el.querySelector('#pw').value);
      if(!words.length){out.textContent='Önce en az bir kelime ekle.';b.disabled=false;return}
      const p=E(w,'mkPack')('p'+Date.now().toString(36),(el.querySelector('#pn').value||'').trim()||'Yeni liste',words);
      if(el._meta)p.items.forEach(x=>{const m=el._meta[x.en.toLowerCase()];if(m){if(m.grp)x.grp=m.grp;if(m.syn&&m.syn.length)x.syn=m.syn.slice()}});
      if(!KA.savePack(p,true)||!KA.getPack(p.id)){out.textContent='Liste kaydedilemedi: tarayıcı hafızası dolu. Eski bir listeyi silip tekrar dene.';b.disabled=false;return}
      KA.activeId(p.id);s.hidden=true;runPrep(true)}
    catch(e){out.textContent='Bir sorun oldu, tekrar dene.';b.disabled=false}}}
async function runPrep(fresh){PREP=true;const id=KA.activeId();
  const f=$('#feed');f.innerHTML=`<section class="card c-prep"><div class="in"><div class="stk s-date">Hazırlanıyor</div><h1>Listen<br><span>hazırlanıyor.</span></h1>
    <div class="pbars" id="pbars"></div><p class="tipx" id="ptx">Anlamlar, akademik örnek cümleler ve okuma paragrafları yazılıyor. Bu sayfayı açık tut; bitince akış kendiliğinden başlar.</p><div class="lhwrap">${LH}</div></div></section>`;
  const tick=()=>{const p=KA.getPack(id);if(!p)return;const n=KA.normPack(p),m=missingOf(n),t=n.items.length||1;
    const row=(l,v)=>`<div class="pb"><div><span>${l}</span><b>${Math.round(v*100)}%</b></div><i><u style="width:${v*100}%"></u></i></div>`;
    $('#pbars').innerHTML=row('Anlamlar',1-m.tr/t)+row('Örnek cümleler',1-m.s/t)+row('Paragraflar',1-m.g/t)};
  tick();const iv=setInterval(tick,1200);
  try{const w=await motor();w.renderHome();const p=w.cur();
    if(fresh){try{await w.runAudit(p)}catch(e){}try{w.slashSplit(p);await w.smPass(p)}catch(e){}}
    await w.prepare()}catch(e){}
  clearInterval(iv);tick();const p=KA.getPack(id),m=p?missingOf(KA.normPack(p)):{tr:0,s:0,g:0};
  if(m.tr+m.s>0&&$('#ptx'))$('#ptx').textContent='Bazı içerikler hazırlanamadı. Yine de başlayabilirsin; eksikleri sonra tamamlarsın.';
  setTimeout(()=>location.reload(),m.tr+m.s>0?2500:600)}

addEventListener('beforeinstallprompt',e=>{e.preventDefault();window._pwa=e});
try{localStorage.setItem('ka_akis','1')}catch(e){}
window.KA_openSheet=openSheet;
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(['rota','bolum','ben','daha'].includes(h)){openSheet(h==='daha'?'bolum':h);history.replaceState(null,'',location.pathname)}});
/* ---------- başlat ---------- */
updateTop();left();
if(!cur||!pool().length){$('#feed').innerHTML=`<section class="card c-intro"><div class="in"><div class="stk s-date">Başlangıç</div><h1>Akışın boş.<br><span>Önce kelimelerini getir.</span></h1><p class="tipx" style="opacity:.85">Kelimeleri yaz, yapıştır ya da listenin fotoğrafını çek. Anlamlar, örnek cümleler ve paragraflar senin için hazırlanır.</p><div class="estk"><button class="pill yes" data-tab="yeni">Kendi listeni oluştur ${ic('arrow')}</button><button class="pill" data-sample>Örnek akademik liste</button></div><div class="lhwrap">${LH}</div></div></section>`}
else{append([{k:'intro'}]);more();more();if(/[?&]hazirla=1/.test(location.search)){history.replaceState(null,'',location.pathname);const m=missingOf(cur);if(m.tr+m.s+m.g)runPrep(false)}}
{const h=location.hash.slice(1);if(['rota','bolum','ben','daha'].includes(h)){setTimeout(()=>openSheet(h==='daha'?'bolum':h),50);history.replaceState(null,'',location.pathname)}}
updateRight();addEventListener('ka-exam',()=>{updateTop()});
})();
