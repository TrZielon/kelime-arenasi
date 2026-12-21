/* Pharos · AKIŞ · Okuma Kampı
   Soru üretimi (BUEPT üslup profili, istemler, doğrulama) eski kamp sayfasıyla aynı; arayüz Akış diliyle sıfırdan. */
(()=>{
const {esc,shuf}=KA;const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let DEMO=null,VK=null,G=null,BAR=null;
const ROUND=8;
const BK='ka_kamp';const best=()=>{try{return JSON.parse(localStorage.getItem(BK))||{}}catch(e){return {}}};
const MODES={
 yer:{n:'Cümle Yerleştir',d:'BUEPT tarzı özgün bir paragraftan bir cümle çıkarıldı. Bağlaçlara ve zamirlere bakarak doğru boşluğu bul.',g:'#0f766e',i:'pen',k:'Her denemede en az bir tane çıkan soru tipi'},
 vaka:{n:'Vaka Dosyası',d:'Kavramı yeni bir duruma uygula: bu olay hangi türe, hangi kurama örnek?',g:'#b45309',i:'flag',k:'Kavram uygulama soruları'},
 ana:{n:'Ana Fikir Avı',d:'Paragrafı oku, ana fikri seç. Tuzaklar: dar bir detay, çarpıtılmış bir genelleme, konu dışı bir fikir.',g:'#6d28d9',i:'search',k:'"What is the writer\'s main point?" soruları'}
};
/* 20 Boğaziçi deneme sınavından çıkarılan mantık: içerik kopyalanmaz, yalnızca yapı uygulanır */
const STYLE=`BUEPT ÜSLUP PROFİLİ (20 gerçek Boğaziçi deneme sınavının analizinden; o metinleri KOPYALAMA, yalnızca mantığını uygula):
- Konu havuzu: psikoloji deneyleri ve kuramları, sosyoloji ve toplumsal hareketler, medya ve ikna, etik/felsefe/hukuk, teknoloji ve yapay zekâ, tarih ve ekonomi, sağlık ve beslenme tarihi, eğitim ve okuma, sinema ve kültür, bilim ve sözde bilim.
- Paragraf mantığı: konu cümlesi → kavram tanımı ("X refers to") → çalışma ya da düşünür (emin değilsen "one study", "researchers") → somut örnek → karşı görüş ya da sınırlama → değerlendirme.
- Cümle mantığı: although/while/despite, however/nevertheless, as a result/therefore, for example, in other words, this/such + isim gönderimleri, hedging (may, tend to, is likely to), far less X than Y, It was only after ... that.
- Dil: C1 akademik ama anlaşılır; uydurma istatistik ve gerçek kişiler hakkında yanlış bilgi yok.`;
const YER_SYS=`Sen BUEPT okuma sınavı için soru yazan deneyimli bir sınav yazarısın. Öğrencinin kelimeleriyle 6 ÖZGÜN akademik paragraf yaz ve her birinden cümle yerleştirme sorusu hazırla.
${STYLE}
Kurallar: her paragraf farklı bir konudan, 5-7 cümle, 90-140 kelime; öğrencinin kelimelerinden her paragrafta 1-3 tanesini doğal biçimde kullan, hepsini en az bir kez kullan. Her paragrafta ilk cümle OLMAYAN bir "çıkarılacak cümle" seç: yeri tek ve net olsun; ya kendisi bağlaç/zamirle önceki cümleye bağlansın (However, For example, As a result, In other words, This/Such + isim) ya da sonraki cümle ona gönderme yapsın. Başka bir yere de uyabilecek cümle seçme.
YALNIZCA JSON: {"items":[{"title":"İngilizce kısa başlık","ss":["cümle 1","cümle 2","..."],"k":çıkarılacak cümlenin sırası (0'dan; en az 1),"why":"Türkçe 1-2 cümle: hangi bağlaç ya da gönderme cümleyi oraya bağlıyor"}]}`;
const ANA_SYS=`Sen BUEPT okuma sınavı için soru yazan deneyimli bir sınav yazarısın. Öğrencinin kelimeleriyle 6 ÖZGÜN akademik paragraf yaz ve her biri için "ana fikir" sorusu hazırla.
${STYLE}
Kurallar: her paragraf farklı bir konudan, 90-130 kelime; öğrencinin kelimelerinden her paragrafta 1-3 tanesini kullan, hepsini en az bir kez kullan. Paragrafın ana fikri son cümlede ya da birkaç cümlenin birleşiminde olsun, ilk cümleyi aynen tekrar etmesin.
Her paragraf için 4 TÜRKÇE seçenek yaz, benzer uzunlukta:
- "ok": paragrafın tamamını kapsayan ana fikir (başka sözlerle)
- "det": paragrafta geçen DOĞRU ama dar bir detay
- "wrong": paragrafın kelimelerini kullanan ama anlamı çarpıtan seçenek (aşırı genelleme, ters ilişki, paragrafın reddettiği görüş)
- "other": konuyla ilgili görünen ama paragrafta olmayan bir fikir
YALNIZCA JSON: {"items":[{"title":"İngilizce kısa başlık","p":"paragraf","o":[{"t":"...","k":"ok"},{"t":"...","k":"det"},{"t":"...","k":"wrong"},{"t":"...","k":"other"}]}]}`;
const VAKA_SYS=`Sen BUEPT okuma sınavı için "kavramı yeni bir duruma uygula" soruları yazan deneyimli bir sınav yazarısın.
${STYLE}
2 kavram seti hazırla. Her set, sosyal bilimlerde gerçekten var olan ve iyi bilinen bir kavram ailesi olsun (ör. uyma türleri, yükleme hataları, güç türleri, ikna yolları, öğrenme türleri). Her sette 3-4 kavram ve her biri için kısa, kendi sözlerinle İngilizce tanım yaz. Sonra her set için 4 ÖZGÜN durum yaz: 3-5 cümlelik İngilizce bir olay; tam olarak bir kavrama uysun ama kavramın adı geçmesin; öğrencinin kelimelerini durumlarda kullan.
YALNIZCA JSON: {"sets":[{"src":"alan, ör. Social Psychology","t":"Türkçe set başlığı","c":[["Kavram adı","İngilizce tanım"]],"q":[{"s":"durum","a":doğru kavramın sırası,"why":"Türkçe 1-2 cümle açıklama"}]}]}`;
const inpOf=ws=>'Öğrencinin kelimeleri:\n'+ws.map(w=>w.en+(w.tr?' = '+w.tr:'')).join('\n');
const V=KA.src.V;
async function genYer(ws){return KA.src.ask(YER_SYS,inpOf(ws),j=>{const out=[];(j.items||[]).forEach(x=>{try{const ss=V.arr(x.ss,5,'cümleler').map(String).map(t=>t.trim()).filter(Boolean);const k=V.idx(x.k,ss.length,'k');if(k<1||ss.length<5)return;out.push({title:String(x.title||'Reading'),ss,k,why:String(x.why||'')})}catch(e){}});if(out.length<4)throw new Error('yeterli paragraf yok ('+out.length+')');return out},{ai:{tier:'long',ms:110000}})}
async function genAna(ws){return KA.src.ask(ANA_SYS,inpOf(ws),j=>{const out=[];(j.items||[]).forEach(x=>{try{const p=V.str(x.p,'paragraf');const o=V.arr(x.o,4,'seçenek').slice(0,4).map(z=>({t:String(z.t||'').trim(),k:['ok','det','wrong','other'].includes(z.k)?z.k:'other'})).filter(z=>z.t);if(o.length<4||o.filter(z=>z.k==='ok').length!==1)return;out.push({title:String(x.title||'Reading'),p,o})}catch(e){}});if(out.length<4)throw new Error('yeterli paragraf yok ('+out.length+')');return out},{ai:{tier:'long',ms:110000}})}
async function genVaka(ws){return KA.src.ask(VAKA_SYS,inpOf(ws),j=>{const sets=[];(j.sets||[]).forEach(st=>{try{const c=V.arr(st.c,3,'kavram').filter(x=>Array.isArray(x)&&x[0]&&x[1]).map(x=>[String(x[0]),String(x[1])]);if(c.length<3)return;const q=(st.q||[]).filter(x=>x&&x.s&&Number.isInteger(Number(x.a))&&Number(x.a)>=0&&Number(x.a)<c.length).map(x=>({s:String(x.s),a:Number(x.a),why:String(x.why||'')}));if(q.length<2)return;sets.push({src:String(st.src||'Social Science'),t:String(st.t||'Kavramlar'),c,q})}catch(e){}});if(!sets.length)throw new Error('kavram seti kurulamadı');return {sets}},{ai:{tier:'long',ms:110000}})}
const SRC={
 yer:{game:'kamp_yer',need:12,min:6,title:'özgün BUEPT tarzı paragraflar',hint:'Her paragrafta kelimelerinden 1-3 tanesi geçer.',gen:genYer,onData:d=>round(d),onDemo:()=>round(DEMO.yer)},
 ana:{game:'kamp_ana',need:12,min:6,title:'özgün BUEPT tarzı paragraflar',hint:'Her paragrafta kelimelerinden 1-3 tanesi geçer.',gen:genAna,onData:d=>round(d),onDemo:()=>round(DEMO.ana)},
 vaka:{game:'kamp_vaka',need:8,min:5,title:'yeni kavram setleri ve vakalar',hint:'Kavramlar gerçek sosyal bilim kavramları; vakalar senin kelimelerinle yazılır.',gen:genVaka,onData:d=>round(d.sets),onDemo:()=>round(VK.sets)}
};
/* ---------- Akış arayüzü ---------- */
const HOME='/akis/';
const ART={
 yer:`<svg viewBox="0 0 120 90" class="art"><rect x="6" y="8" width="108" height="74" rx="10" fill="#fff" stroke="#0b0b0b" stroke-width="3.5"/><path d="M18 24h60M18 36h84M18 48h30M18 60h84M18 72h50" stroke="#0b0b0b" stroke-width="3.5" stroke-linecap="round" opacity=".25"/><rect x="52" y="40" width="54" height="16" rx="5" fill="#ffd23f" stroke="#0b0b0b" stroke-width="3" transform="rotate(-6 79 48)"/></svg>`,
 vaka:`<svg viewBox="0 0 120 90" class="art"><path d="M8 20h36l8 8h60v54H8z" fill="#f3d99b" stroke="#0b0b0b" stroke-width="3.5" stroke-linejoin="round"/><rect x="20" y="36" width="56" height="34" rx="4" fill="#fff" stroke="#0b0b0b" stroke-width="3" transform="rotate(-5 48 53)"/><circle cx="92" cy="60" r="12" fill="#ff6b5b" stroke="#0b0b0b" stroke-width="3"/><path d="M86 60l4 4 8-8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
 ana:`<svg viewBox="0 0 120 90" class="art"><circle cx="60" cy="45" r="34" fill="#fff" stroke="#0b0b0b" stroke-width="3.5"/><circle cx="60" cy="45" r="20" fill="#ff6b5b" stroke="#0b0b0b" stroke-width="3.5"/><circle cx="60" cy="45" r="7" fill="#fff" stroke="#0b0b0b" stroke-width="3"/><path d="M60 2v18M60 70v18M16 45h18M86 45h18" stroke="#0b0b0b" stroke-width="3.5" stroke-linecap="round"/></svg>`
};
const BOAT=`<svg viewBox="0 0 40 30" class="boat" aria-hidden="true"><path d="M19 2v18M19 3l12 14H19z" fill="#fff" stroke="#0b0b0b" stroke-width="2.4" stroke-linejoin="round"/><path d="M19 6 9 17h10z" fill="#ff6b5b" stroke="#0b0b0b" stroke-width="2.4" stroke-linejoin="round"/><path d="M3 20h34l-5 8H8z" fill="#ffd23f" stroke="#0b0b0b" stroke-width="2.4" stroke-linejoin="round"/></svg>`;
const X=`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>`;
const AR=`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
const TAG={yer:'Her denemede en az bir tane',vaka:'Kavramı yeni duruma uygula',ana:'"What is the main point?"'};

async function load(){
  if(!DEMO)DEMO=await (await fetch('/kamp-ornek.json?v=1')).json();
  if(!VK)VK=await (await fetch('/kamp-vaka.json?v=1')).json();
}
function hub(){
  G=null;document.body.dataset.m='hub';if(location.hash)history.replaceState(null,'',location.pathname);const b=best();
  $('#top').innerHTML=`<a class="lx" href="${HOME}" aria-label="Akışa dön">${X}</a><span class="stk s-mode">Okuma Kampı</span><span></span>`;
  $('#bar').className='lb';$('#bar').innerHTML='';
  $('#stage').innerHTML=`<div class="hub in">
    <h1 class="hh">BUEPT'in<br><span>soru tipleri.</span></h1>
    <p class="hp">20 Boğaziçi deneme sınavından çıkarılan kalıplar. Paragraflar senin kelimelerinle sıfırdan yazılır, her tur yeni.</p>
    <div class="mcs">${Object.entries(MODES).map(([k,m],i)=>`<button class="mc mc-${k}" data-go="${k}" style="--r:${[-1,1,-.5][i]}deg">
      <span class="stk s-no">0${i+1}</span>${ART[k]}<b>${esc(m.n)}</b><p>${esc(m.d)}</p>
      <span class="mc-f"><span class="stk s-tag">${esc(TAG[k])}</span>${b[k]!=null?`<span class="stk s-best">En iyi ${esc(b[k])}</span>`:''}</span><span class="go">${AR}</span></button>`).join('')}</div>
    <h2 class="hs">Dört soru tipi daha</h2>
    <div class="more four">${[['det','Bağlam Dedektifi','Bilmediğin kelimeyi cümleden çöz'],['par','Paraphrase Avı','Doğru / Yanlış / Parçada yok'],['iz','İz Sürücü','it, they, this neyi gösteriyor?'],['fam','Kelime Ailesi','analyse, analysis, analytical…']].map(([k,n,d],i)=>`<a href="/akis/atolye/#${k}"><span class="stk s-no">0${i+4}</span><b>${n}</b><small>${d}</small></a>`).join('')}</div>
    <h2 class="hs">Daha fazla okuma</h2>
    <div class="more"><a href="/akis/sinav/"><b>Deneme sınavı</b><small>Süreli, tam reading</small></a><a href="/akis/pdf/"><b>PDF sınavını çöz</b><small>Kendi sınavını yükle</small></a><a href="/akis/dergi/"><b>Dergi</b><small>Gündem ve araştırma</small></a><a href="/oyunlar.html"><b>Oyun Salonu</b><small>Mimar, Sempozyum, Tuzak…</small></a></div>
  </div>`;
  $('#stage').scrollTop=0;
}
async function play(m){
  location.hash=m;G={m,i:0,ok:0,streak:0,miss:[],q:[]};document.body.dataset.m=m;
  top();$('#bar').className='lb';$('#bar').innerHTML='';
  $('#stage').innerHTML=`<div class="gm in"><div id="wsrc"></div><div id="stg"><div class="loading"><span class="ka-spin"></span> Hazırlanıyor…</div></div></div>`;
  try{await load()}catch(e){$('#stg').innerHTML=`<p class="err">İçerik yüklenemedi: ${esc(e.message)}</p>`;return}
  if(!G||G.m!==m)return;
  BAR=KA.src.bar('#wsrc',SRC[m]);
}
function round(data){
  if(!G)return;const m=G.m;let q;
  if(m==='vaka'){const all=[];(data||[]).forEach(st=>st.q.forEach(x=>all.push({set:st,q:x})));q=shuf(all).slice(0,ROUND)}
  else if(m==='yer')q=shuf(data||[]).slice(0,ROUND).map(x=>{const rest=x.ss.filter((v,i)=>i!==x.k),gaps=[...Array(rest.length+1).keys()].slice(1);const pick=shuf(gaps.filter(g=>g!==x.k)).slice(0,3).concat([x.k]).sort((a,b)=>a-b);return Object.assign({},x,{s:x.ss[x.k],rest,pick,a:pick.indexOf(x.k)})});
  else q=shuf(data||[]).slice(0,ROUND).map(x=>Object.assign({},x,{o:shuf(x.o)}));
  Object.assign(G,{i:0,ok:0,streak:0,miss:[],q});next();
}
function top(){
  if(!G)return;const n=G.q.length,pct=n?G.i/n*100:0;
  $('#top').innerHTML=`<a class="lx" href="#" data-a="hub" aria-label="Kampa dön">${X}</a><div class="lp"><i style="width:${pct}%"></i><span class="bt" style="left:${pct}%">${BOAT}</span></div><span class="cnt">${n?Math.min(G.i+1,n)+'/'+n:''}</span>`;
  $('#combo').innerHTML=G.streak>=3?`<span class="stk s-combo">${G.streak} seri</span>`:'';
}
function stage(h){const s=$('#stg');if(!s)return;s.innerHTML=`<div class="in">${h}</div>`;top()}
function score(ok){if(ok){G.ok++;G.streak++;KA.sfx.ok();try{KA.addXp(2)}catch(e){}}else{G.streak=0;KA.sfx.bad()}}
function fb(ok,h,body,miss){
  if(!ok&&miss)G.miss.push(miss);
  const q=$('#stg .in');q&&q.insertAdjacentHTML('afterbegin',`<span class="stamp ${ok?'ok':'bad'}">${ok?(G.streak>=3?G.streak+'x SERİ':'DOĞRU'):'YANLIŞ'}</span>`);
  $('#bar').className='lb fb '+(ok?'ok':'no');
  $('#bar').innerHTML=`<div class="lb-in col"><div class="fbm"><b>${h}</b><div class="why">${body}</div></div><button class="pill ink" data-a="next" id="nx">${G.i+1<G.q.length?'Devam':'Sonucu gör'} <kbd>Enter</kbd></button></div>`;
  top();
}
function next(){$('#bar').className='lb';$('#bar').innerHTML='';if(!G.q.length){stage('<p class="err">Bu sette soru kalmadı.</p>');return}if(G.i>=G.q.length)return end();G.lock=0;({yer:drawYer,vaka:drawVaka,ana:drawAna})[G.m]();$('#stage').scrollTo({top:0,behavior:'smooth'})}
function end(){
  const b=best();const sc=G.ok+'/'+G.q.length;if(b[G.m]==null||G.ok>parseInt(b[G.m])){b[G.m]=sc;try{localStorage.setItem(BK,JSON.stringify(b))}catch(e){}}
  if(G.ok>=G.q.length-1)KA.sfx.win();
  const pct=G.q.length?G.ok/G.q.length:0;
  $('#combo').innerHTML='';
  $('#stg').innerHTML=`<div class="done in"><span class="stk s-mode">${esc(MODES[G.m].n)}</span><div class="bigsc"><b>${G.ok}</b><span>/${G.q.length}</span></div>
    <h1>${G.ok===G.q.length?'Kusursuz tur.':pct>=.75?'Sınav seviyesindesin.':'Yanlışlarını oku, sonra yeni tur.'}</h1>
    ${G.miss.length?`<h3>Tekrar oku</h3><div class="misses">${G.miss.map((m,i)=>`<p style="--r:${i%2?.6:-.6}deg">${esc(m)}</p>`).join('')}</div>`:''}
    <p class="note">Tamamen yeni paragraflar için yukarıdan <b>Kendi kelimelerim → Yeni kelimelerle üret</b>.</p></div>`;
  $('#bar').className='lb';$('#bar').innerHTML=`<div class="lb-in"><button class="pill" data-a="hub">Kampa dön</button><button class="pill yes" data-a="again">Yeni tur</button></div>`;
  $('#stage').scrollTo({top:0,behavior:'smooth'});
}

/* ---------- 1. Cümle yerleştir ---------- */
const gapB=(l,i)=>`<button class="gap" data-gap="${i}" aria-label="Boşluk ${l}">${l}</button>`;
function drawYer(){
  const x=G.q[G.i],L='ABCD';let h='';
  x.rest.forEach((s,i)=>{if(x.pick.includes(i))h+=gapB(L[x.pick.indexOf(i)],x.pick.indexOf(i));h+=KA.tokens(s)+' '});
  if(x.pick.includes(x.rest.length))h+=gapB(L[x.pick.indexOf(x.rest.length)],x.pick.indexOf(x.rest.length));
  stage(`<div class="qk">Eksik cümle nereye gider?</div><div class="note-y"><small>EKSİK CÜMLE</small>${esc(x.s)}</div>
    <article class="sheet"><h4 lang="en">${esc(x.title)}</h4><div class="psg" id="psg">${h}</div></article><p class="tip">Harflerden birine dokun · bilmediğin kelimeye dokun, anlamı çıksın</p>`);
}
function ansYer(i){
  const x=G.q[G.i];if(G.lock)return;G.lock=1;const ok=i===x.a;score(ok);
  $$('.gap').forEach(b=>{const k=+b.dataset.gap;b.disabled=true;if(k===x.a)b.classList.add('ok');else if(k===i)b.classList.add('no')});
  const right=$(`.gap[data-gap="${x.a}"]`);if(right)right.insertAdjacentHTML('afterend',` <span class="placed">${esc(x.s)}</span>`);
  const prev=x.rest[x.k-1]||'',nx=x.rest[x.k]||'';
  fb(ok,ok?'Doğru yer!':'Doğru yer: '+'ABCD'[x.a],`${esc(x.why)}${prev?`<span class="ev">Önceki: “${esc(prev)}”</span>`:''}${nx?`<span class="ev">Sonraki: “${esc(nx)}”</span>`:''}`,ok?'':`${x.title}: ${x.s}`);
}
/* ---------- 2. Vaka dosyası ---------- */
function drawVaka(){
  const {set,q}=G.q[G.i];
  stage(`<div class="qk"><span lang="en">${esc(set.src)}</span> · ${esc(set.t)}</div>
    <div class="cards">${set.c.map(([n,d],i)=>`<div class="idx" style="--r:${[-1.2,.8,-.4,1,-.8,.5][i%6]}deg"><b>${esc(n)}</b><span lang="en">${esc(d)}</span></div>`).join('')}</div>
    <div class="folder"><span class="ftab">VAKA ${G.i+1}</span><div class="case">${KA.tokens(q.s)}</div></div>
    <p class="ask">Bu durum en iyi hangi kavramla açıklanır?</p>
    <div class="ch">${set.c.map(([n],i)=>`<button class="op" data-o="${i}" style="--d:${i*40}ms"><kbd>${i+1}</kbd><span>${esc(n)}</span></button>`).join('')}</div>`);
}
function ansVaka(i){
  const {set,q}=G.q[G.i];if(G.lock)return;G.lock=1;const ok=i===q.a;score(ok);
  $$('.op').forEach((b,k)=>{b.disabled=true;if(k===q.a)b.classList.add('is-right');else if(k===i)b.classList.add('is-wrong')});
  fb(ok,ok?'Doğru kavram!':'Doğrusu: '+esc(set.c[q.a][0]),esc(q.why),ok?'':`${set.c[q.a][0]}: ${q.s}`);
}
/* ---------- 3. Ana fikir avı ---------- */
function drawAna(){
  const x=G.q[G.i];
  stage(`<div class="qk">Paragrafın ana fikri hangisi?</div><article class="sheet aim"><h4 lang="en">${esc(x.title)}</h4><div class="psg">${KA.tokens(x.p)}</div></article>
    <div class="ch long">${x.o.map((o,i)=>`<button class="op" data-o="${i}" style="--d:${i*40}ms"><kbd>${i+1}</kbd><span>${esc(o.t)}</span></button>`).join('')}</div>`);
}
const WHY={det:'Paragrafta geçen doğru bir detay, ama çok dar: paragrafın tamamını kapsamıyor. Ana fikir bütün destekleyici cümleleri toparlamalı.',wrong:'Paragrafın kelimelerini kullanıyor ama anlamı çarpıtıyor (aşırı genelleme ya da ters ilişki). "always, only, all" gibi kesin ifadelere dikkat.',other:'Konuyla ilgili görünüyor ama paragrafta böyle bir fikir yok.'};
const TRAP={det:'DAR DETAY',wrong:'ÇARPITMA',other:'KONU DIŞI'};
function ansAna(i){
  const x=G.q[G.i];if(G.lock)return;G.lock=1;const o=x.o[i],ok=o.k==='ok';score(ok);
  const right=x.o.find(z=>z.k==='ok');
  $$('.op').forEach((b,k)=>{b.disabled=true;if(x.o[k].k==='ok')b.classList.add('is-right');else{b.insertAdjacentHTML('beforeend',`<em class="trap">${TRAP[x.o[k].k]||''}</em>`);if(k===i)b.classList.add('is-wrong')}});
  fb(ok,ok?'Ana fikri yakaladın!':'Bu bir tuzak: '+(TRAP[o.k]||'').toLocaleLowerCase('tr'),ok?'Seçtiğin cümle paragrafın tamamını kapsıyor; detaylar onu destekliyor.':esc(WHY[o.k]),ok?'':`${x.title}: ${right.t}`);
}

document.addEventListener('click',e=>{
  const t=e.target;
  const tk=t.closest('.tk');if(tk){const s=(tk.closest('.psg,.case')||tk.parentElement).textContent;KA.lookup(tk.dataset.w,{anchor:tk,context:(s.match(/[^.!?]+[.!?]*/g)||[]).find(z=>z.includes(tk.dataset.w))||''});return}
  const go=t.closest('[data-go]');if(go){play(go.dataset.go);return}
  const gp=t.closest('[data-gap]');if(gp&&G){ansYer(+gp.dataset.gap);return}
  const o=t.closest('[data-o]');if(o&&G){(G.m==='vaka'?ansVaka:ansAna)(+o.dataset.o);return}
  const a=t.closest('[data-a]');if(!a)return;e.preventDefault();
  if(a.dataset.a==='hub')hub();
  if(a.dataset.a==='next'&&G){G.i++;next()}
  if(a.dataset.a==='again'&&BAR){$('#bar').innerHTML='';BAR.apply()}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(G)hub();else location.href=HOME;return}if(!G||e.metaKey||e.ctrlKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='Enter'&&$('#nx')){e.preventDefault();G.i++;next();return}const k='1234'.indexOf(e.key);if(k>=0&&!G.lock&&G.q.length&&G.i<G.q.length){if(G.m==='yer')ansYer(k);else(G.m==='vaka'?ansVaka:ansAna)(k)}});
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(MODES[h]&&(!G||G.m!==h))play(h);else if(!h&&G)hub()});
new MutationObserver(()=>{$$('#wsrc a[href="index.html"]').forEach(a=>a.href='/akis/')}).observe(document.getElementById('stage'),{childList:true,subtree:true});
const h0=location.hash.slice(1);if(MODES[h0])play(h0);else hub();
})();
