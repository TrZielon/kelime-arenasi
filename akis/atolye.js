/* Pharos · AKIŞ · Okuma Kampı'nın dört soru tipi (eski Atölye) — oyun mantığı aynı; sayfa ve görsel dil Akış ile sıfırdan */
(function(){
'use strict';
const {$,esc}=KA,ic=KA.ic;
const SV=(p,f)=>`<svg viewBox="0 0 24 24" fill="${f?'currentColor':'none'}" stroke="${f?'none':'currentColor'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I={
 det:SV('<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 6 6"/><path d="M8 10.5a2.5 2.5 0 0 1 2.5-2.5"/>'),
 par:SV('<path d="M4 7h7M4 11h5M13 13h7M15 17h5"/><path d="M11 7c3 0 4 2 4 6"/><path d="m13 11 2 2 2-2"/>'),
 iz:SV('<path d="M5 19c0-6 4-10 10-10"/><path d="m12 6 3 3-3 3"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="9" r="2"/>'),
 fam:SV('<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="12" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M12 7.5V15.5M12 11H5v4.5M12 11h7v4.5"/>'),
 bulb:SV('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>'),
 star:SV('<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1.1 6.3L12 17.5l-5.6 2.9 1.1-6.3L3 9.7l6.2-.9z"/>',1),
 mag:SV('<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/>'),
 badge:SV('<path d="M12 2 4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>')
};
const stars=n=>`<span class="stars">${[1,2,3].map(k=>`<svg class="${k<=n?'on':''}" viewBox="0 0 24 24" fill="currentColor"><path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1.1 6.3L12 17.5l-5.6 2.9 1.1-6.3L3 9.7l6.2-.9z"/></svg>`).join('')}</span>`;
const TABS=[
 ['det','Bağlam Dedektifi','geliştirildi',I.det,'Bilmediğin kelimeyi cümleden çözme becerisi. Yeni hâli sınavdaki doğru stratejiyi adım adım öğretiyor: önce kelimenin türünü bul (isim mi, sıfat mı?), sonra ipucu kelimeleri topla, sonra anlamı seç. Sonunda hangi ipucu türünü kullandığın gösteriliyor; bu dört tür (tanım, zıtlık, örnek, sebep-sonuç) BUEPT parçalarında sürekli tekrar ediyor.'],
 ['par','Paraphrase Avı','yeni',I.par,'Reading sorularının çoğu parçadaki cümleyi başka kelimelerle sorar. "Dropped considerably" ile "fallen sharply"nin aynı şey olduğunu göremeyen kişi doğru cevabı kaçırır. Burada önce ifadenin Doğru, Yanlış ya da Parçada Yok olduğuna karar veriyorsun, sonra parçada kanıt cümlesine dokunuyorsun. Ardından eşleşen kelimeler yan yana çıkıyor, "only" gibi tuzak kelimeler kırmızıyla işaretleniyor.'],
 ['iz','İz Sürücü','yeni',I.iz,'"What does \'this\' refer to?" BUEPT\'in klasik sorularından. Parçada bir zamir (it, they, this, which) parlıyor; sen onun yerini tuttuğu kelimeye dokunuyorsun ve aradaki bağ bir okla çiziliyor. Uzun parçalarda "kim, neyi yaptı?" takibini kaybetmemeyi öğretiyor.'],
 ['fam','Kelime Ailesi','yeni',I.fam,'Bir kelimeyi bilmek sınavda yetmiyor; analyse, analysis, analytical, analytically arasından cümleye uyanı seçmen gerekiyor. Her doğru cevap ailenin ağacına bir dal ekliyor. Cevaptan sonra cümlede seni doğru türe götüren işaret (the, very, to) yanıyor ve ek kuralı (-tion isim, -al sıfat, -ly zarf) gösteriliyor.']
];
let TAB=(location.hash.slice(1))||KA.store.raw('ka_feat2','det');if(!TABS.some(t=>t[0]===TAB))TAB='det';
function drawTabs(){
  $('#ftabs').innerHTML=TABS.map(([k,n,tag,svg])=>`<button class="ftab ${TAB===k?'on':''}" data-tab="${k}"><i>${svg}</i><div><b>${n}</b></div></button>`).join('');
  const t=TABS.find(x=>x[0]===TAB);$('#why').innerHTML=`${I.bulb}<div><b>Neden işe yarar?</b> ${esc(t[4])}</div>`;
}
/* ============ BAĞLAM DEDEKTİFİ (v2) ============ */
const CT={tanim:['Tanım','cümle kelimeyi açıklıyor'],zitlik:['Zıtlık','unlike, but, while'],ornek:['Örnek','such as, for example'],sebep:['Sebep-sonuç','so, because, as a result']};
const POS=['isim','fiil','sıfat','zarf'];
let CASES=[
 {s:'Unlike her talkative brother, Maya was quite {X} and rarely spoke in class.',x:'blorvy',real:'reticent',pos:2,posWhy:'"quite" ve "was" sonrasında gelen kelime, Maya\'yı niteleyen bir sıfattır.',clues:{Unlike:'zıtlık',talkative:'karşıtı',rarely:'tanım',spoke:'tanım'},ct:'zitlik',o:['konuşkan','az konuşan, içine kapanık','öfkeli','çalışkan'],a:1,how:'"Unlike" zıtlık sinyali: kardeşi konuşkan, Maya tersi. "rarely spoke" da bunu açıkça tarif ediyor.'},
 {s:'Clean water is {X} in the region, so families often walk for hours to find it.',x:'trembish',real:'scarce',pos:2,posWhy:'"is" sonrasında suyun durumunu anlatıyor: sıfat.',clues:{so:'sonuç',walk:'kanıt',hours:'kanıt',find:'kanıt'},ct:'sebep',o:['bol','kirli','kıt, az bulunan','ücretsiz'],a:2,how:'"so" sonuç bildirir: insanlar suyu bulmak için saatlerce yürüyorsa su az bulunuyordur.'},
 {s:'Some {X}, such as hurricanes, floods and earthquakes, can destroy a city in a few hours.',x:'glimmocks',real:'catastrophes',pos:0,posWhy:'"Some" sonrasında ve "-s" çoğul ekiyle gelmiş: isim.',clues:{such:'örnek',hurricanes:'örnek',floods:'örnek',earthquakes:'örnek',destroy:'sonuç'},ct:'ornek',o:['felaketler','binalar','bilim insanları','tatil yerleri'],a:0,how:'"such as" örnek sinyali: kasırga, sel ve deprem hepsi doğal felaket. Örneklerin ortak noktası anlamı veriyor.'},
 {s:'The museum decided to {X} the old painting, which means to repair it carefully and make it look new again.',x:'franell',real:'restore',pos:1,posWhy:'"to" sonrası yalın hâlde gelen kelime: fiil.',clues:{means:'tanım',repair:'tanım',new:'tanım',again:'tanım'},ct:'tanim',o:['satmak','onarmak, eski hâline getirmek','kopyalamak','sergilemek'],a:1,how:'"which means" doğrudan tanım verir: dikkatle onarıp yeniymiş gibi göstermek.'},
 {s:'The new law was {X} by most citizens; as a result, the government had to cancel it within a month.',x:'drovished',real:'opposed',pos:1,posWhy:'"was ... by" yapısı edilgen bir fiildir (V3).',clues:{result:'sonuç',cancel:'sonuç',had:'sonuç'},ct:'sebep',o:['desteklendi','karşı çıkıldı','unutuldu','tercüme edildi'],a:1,how:'"as a result" sonuç bildirir: hükümet yasayı iptal etmek zorunda kaldıysa halk ona karşı çıkmıştır.'}
];
let D={i:0,st:'pos',posA:null,got:[],miss:0,ans:null,hist:[],hint:false};
function dReset(){Object.assign(D,{st:'pos',posA:null,got:[],miss:0,ans:null,hint:false})}
function drawDet(){
  if(D.i>=CASES.length)return drawRank();
  const c=CASES[D.i],need=2,done=D.st==='done',solved=done&&D.ans===c.a;
  const sent=c.s.split(/(\{X\}|\s+)/).filter(x=>x!=='').map(t=>{
    if(t==='{X}')return `<span class="myst ${done?'real':''}">${esc(done?c.real:c.x)}${D.posA!=null&&D.st!=='pos'?`<small>${POS[c.pos]}</small>`:''}</span>`;
    if(/^\s+$/.test(t))return t;const m=t.match(/^([A-Za-z'-]+)(.*)$/);if(!m)return esc(t);
    const w=m[1],g=D.got.includes(w);return `<span class="cw ${g?'clue':''}" data-cw="${esc(w)}" ${g?`data-k="${esc(c.clues[w])}"`:''}>${esc(w)}</span>${esc(m[2])}`}).join('');
  const stp=[['pos','1 · Tür'],['clue','2 · İpucu'],['guess','3 · Anlam']];const order=['pos','clue','guess','done'];
  let body='';
  if(D.st==='pos')body=`<p class="task">Önce kelimenin türünü bul: <b>${esc(c.x)}</b> cümlede ne görevi görüyor?</p><div class="opts" style="grid-template-columns:repeat(4,1fr)">${POS.map((p,i)=>`<button data-pos="${i}" class="${D.posA===i&&i!==c.pos?'no':''}">${p}</button>`).join('')}</div>`;
  else if(D.st==='clue')body=`<p class="task"><span class="tag" style="margin-right:6px">${POS[c.pos]}</span>${esc(c.posWhy)}</p><div class="lens">${Array.from({length:need},(_,k)=>`<span class="slot ${D.got[k]?'got':''}">${I.mag}</span>`).join('')}<span class="mut" style="font-size:14px;font-weight:700">Anlamı ele veren ${need} kelimeye dokun.</span><button class="btn btn-ghost btn-sm" id="hint" style="margin-left:auto" ${D.hint?'disabled':''}>${ic('spark')}Büyüteç (−1 yıldız)</button></div>`;
  else if(D.st==='guess')body=`<p class="task">İpuçları toplandı. <b>${esc(c.x)}</b> ne demek?</p><div class="opts">${c.o.map((o,i)=>`<button data-do="${i}">${esc(o)}</button>`).join('')}</div>`;
  else{const st=solved?Math.max(1,3-D.miss-(D.hint?1:0)):0;
    body=`<div class="opts">${c.o.map((o,i)=>`<button disabled class="${i===c.a?'ok':i===D.ans?'no':''}">${esc(o)}</button>`).join('')}</div>
    <div class="rep"><b>${solved?'Dosya kapandı.':'Bu sefer olmadı.'}</b> Gerçek kelime <b>${esc(c.real)}</b> (${POS[c.pos]}). ${esc(c.how)}
    <div style="margin-top:10px;font-size:13px;font-weight:800;color:var(--mut)">KULLANDIĞIN İPUCU TÜRÜ</div><div class="ctypes">${Object.entries(CT).map(([k,[n,d]])=>`<div class="${k===c.ct?'on':''}"><b>${n}</b>${d}</div>`).join('')}</div>
    <div class="nx"><span>Puan: ${stars(st)}</span><div class="row" style="gap:8px"><button class="btn btn-ghost btn-sm" id="save" data-w="${esc(c.real)}" data-t="${esc(c.o[c.a])}">${ic('plus')}Listeme ekle</button><button class="btn btn-p" id="dn">${D.i<CASES.length-1?'Sıradaki dosya':'Rütbeni gör'} ${ic('arrow')}</button></div></div></div>`}
  $('#pane').innerHTML=`<section class="card box"><div class="top"><span class="eyebrow">Dosya ${D.i+1} / ${CASES.length}</span><span class="tag">${{pos:'Tür tespiti',clue:'İpucu ara',guess:'Tahmin',done:solved?'Çözüldü':'Kapandı'}[D.st]}</span></div>
   ${done?`<span class="stamp ${solved?'':'bad'}">${solved?'ÇÖZÜLDÜ':'KAÇTI'}</span>`:''}
   <div class="steps">${stp.map(([k,n])=>`<span class="${D.st===k?'on':order.indexOf(D.st)>order.indexOf(k)?'ok':''}">${n}</span>`).join('')}</div>
   <div class="csent ${D.st==='clue'?'clue-on':''}">${sent}</div>${body}</section>
   <div class="dots">${CASES.map((_,k)=>`<i class="${k<D.hist.length?(D.hist[k]?'d':'x'):k===D.i?'c':''}"></i>`).join('')}</div>`;
}
function drawRank(){
  const tot=D.hist.reduce((s,x)=>s+x,0),max=CASES.length*3;
  const r=tot>=max-2?['Başmüfettiş','Neredeyse hiç ipucu kaçırmadın.']:tot>=max/2?['Komiser','Stratejiyi oturttun, biraz daha hız.']:['Çaylak dedektif','Önce tür, sonra ipucu: sırayı koru.'];
  $('#pane').innerHTML=`<section class="card box rank"><div class="badge">${I.badge}</div><span class="eyebrow" style="margin-top:14px">Rütben</span><h2>${r[0]}</h2><p class="mut" style="margin:0">${r[1]}</p>
   <div class="mini"><span>${tot} / ${max} yıldız</span><span>${D.hist.filter(Boolean).length} / ${CASES.length} dosya çözüldü</span></div><button class="btn btn-p" id="drs">Yeni dosyalar ${ic('arrow')}</button></section>`;
}
/* ============ ORTAK PARÇA ============ */
let PS=["Many cities are now trying to bring bees back to urban areas.","Bees are essential for farming, because they carry pollen from one flower to another.","However, their numbers have fallen sharply over the last thirty years.","Scientists believe this is mainly caused by pesticides and the loss of wild flowers.","In London, for example, volunteers have placed hives on the roofs of office buildings, which gives the insects a safe place to live.","These projects are popular with the public, but some experts warn that too many hives may harm wild bee species.","They argue that cities should plant more flowers instead."];
let TITLE='Bringing bees back to the city';
/* ============ PARAPHRASE AVI ============ */
let PQ=[
 {t:'Bee <mark>populations</mark> have <mark>dropped considerably</mark> in <mark>recent decades</mark>.',a:'T',ev:2,hl:['numbers','fallen sharply','last thirty years'],pairs:[['their numbers','populations'],['fallen sharply','dropped considerably'],['the last thirty years','recent decades']],why:'Aynı bilgi, farklı kelimelerle.'},
 {t:'Pesticides are the <mark>only</mark> reason for the decline of bees.',a:'F',ev:3,hl:['mainly'],pairs:[['mainly caused by','the only reason'],['pesticides and the loss of wild flowers','pesticides']],trap:0,why:'Parça "mainly" (çoğunlukla) diyor ve ikinci bir sebep de sayıyor. "only" kesinlik bildiren tuzak kelime: parça bunu söylemiyor, tersini söylüyor.'},
 {t:'London\'s rooftop hives produce <mark>large amounts of honey</mark>.',a:'N',ev:4,hl:[],pairs:[],why:'Parça çatılardaki kovanlardan bahsediyor ama bal üretimi hakkında hiçbir şey söylemiyor. Konu tanıdık diye "Doğru" demek en yaygın hata.'},
 {t:'Some <mark>specialists</mark> think rooftop hives <mark>could be bad for</mark> <mark>other bees</mark>.',a:'T',ev:5,hl:['experts','may harm','wild bee species'],pairs:[['some experts','some specialists'],['may harm','could be bad for'],['wild bee species','other bees']],why:'Üç eşleşme var; "may" ile "could" ikisi de olasılık bildiriyor, anlam aynı.'},
 {t:'The writer believes cities should <mark>stop</mark> keeping bees <mark>completely</mark>.',a:'F',ev:6,hl:['plant more flowers instead'],pairs:[['too many hives may harm','stop completely'],['plant more flowers instead','stop keeping bees']],trap:0,why:'Uzmanlar "çok fazla kovan" zarar verebilir diyor ve çiçek ekilmesini öneriyor. Arıcılığı tamamen bırakmak gibi aşırı bir iddia yok; üstelik bu yazarın değil uzmanların görüşü.'}
];
let P={i:0,st:'tfn',pick:null,evOk:false,wrongS:-1,score:0,res:[]};
const TFN={T:['Doğru','parça aynısını söylüyor'],F:['Yanlış','parça tersini söylüyor'],N:['Parçada yok','hiç bahsedilmiyor']};
function markSent(si,hl){let s=esc(PS[si]);(hl||[]).forEach(h=>{s=s.replace(new RegExp('('+h.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','i'),'<mark>$1</mark>')});return s}
function drawPar(){
  const q=PQ[P.i];if(!q){$('#pane').innerHTML=`<section class="card box rank"><div class="badge">${I.par}</div><h2>${P.score} / ${PQ.length*2}</h2><p class="mut" style="margin:0">Her soruda karar + kanıt ayrı puanlanıyor. Sınavda ikisi birlikte doğru olmalı.</p><div class="mini">${P.res.map((r,k)=>`<span>${k+1}. ${r}</span>`).join('')}</div><button class="btn btn-p" id="prs">Baştan ${ic('arrow')}</button></section>`;return}
  const showEv=P.st==='done'||P.st==='ev';
  const psg=PS.map((s,si)=>`<span class="sn ${P.st==='done'&&q.a!=='N'&&si===q.ev?'ev':''} ${P.wrongS===si?'wrong':''}" data-sn="${si}">${P.st==='done'&&si===q.ev?markSent(si,q.hl):esc(s)}</span>`).join(' ');
  let body='';
  if(P.st==='tfn')body=`<p class="task">Bu ifade parçaya göre nedir?</p><div class="opts tfn">${Object.entries(TFN).map(([k,[n,d]])=>`<button data-tf="${k}">${n}<small>${d}</small></button>`).join('')}</div>`;
  else if(P.st==='ev')body=`<p class="task">Kararın: <b>${TFN[P.pick][0]}</b>. Şimdi parçada bunu gösteren cümleye dokun.</p>`;
  else{const ok=P.pick===q.a;
    body=`<div class="opts tfn">${Object.entries(TFN).map(([k,[n]])=>`<button disabled class="${k===q.a?'ok':k===P.pick?'no':''}">${n}</button>`).join('')}</div>
    <div class="rep"><b>${ok?'Doğru karar.':'Doğrusu: '+TFN[q.a][0]+'.'}</b> ${esc(q.why)}
    ${q.pairs.length?`<div style="margin-top:10px;font-size:13px;font-weight:800;color:var(--mut)">PARÇA ↔ SORU</div><div class="pairs">${q.pairs.map((p,k)=>`<div class="${q.trap===k?'trap':''}" style="animation-delay:${k*.12}s"><span>${esc(p[0])}</span><i>${q.trap===k?'≠':'='}</i><span>${esc(p[1])}</span></div>`).join('')}</div>`:''}
    <div class="nx"><span class="mut" style="font-weight:700">Karar ${ok?'✓':'✗'} · Kanıt ${q.a==='N'?'—':P.evOk?'✓':'✗'}</span><button class="btn btn-p" id="pn">${P.i<PQ.length-1?'Sıradaki ifade':'Sonucu gör'} ${ic('arrow')}</button></div></div>`}
  $('#pane').innerHTML=`<section class="card box"><div class="top"><span class="eyebrow">İfade ${P.i+1} / ${PQ.length}</span><span class="tag">${{tfn:'Karar ver',ev:'Kanıtı bul',done:'Sonuç'}[P.st]}</span></div>
   <div class="stmt">${q.t}</div>${body}</section>
   <section class="card box" style="margin-top:14px"><span class="eyebrow">Parça</span><h3 style="margin:4px 0 10px;font-size:19px">${TITLE}</h3><div class="psg ${P.st==='ev'?'tapsent':''}">${psg}</div></section>
   <div class="dots">${PQ.map((_,k)=>`<i class="${k<P.i?'d':k===P.i?'c':''}"></i>`).join('')}</div>`;
  if(P.st==='ev'&&innerWidth<700)setTimeout(()=>document.querySelector('.psg').scrollIntoView({behavior:'smooth',block:'center'}),150);
}
/* ============ İZ SÜRÜCÜ ============ */
let TOK=[];function mkTok(){TOK=[];PS.forEach((s,si)=>s.split(/(\s+)/).forEach(w=>{if(!w.trim())return;TOK.push({w,si})}))}mkTok();
function findT(si,phrase){const ws=phrase.split(' ');for(let i=0;i<TOK.length;i++){if(TOK[i].si!==si)continue;let ok=true;for(let j=0;j<ws.length;j++){const t=TOK[i+j];if(!t||t.w.replace(/[.,;]/g,'').toLowerCase()!==ws[j].toLowerCase()){ok=false;break}}if(ok)return ws.map((_,j)=>i+j)}return[]}
let ZQ=[
 {p:[1,'they'],r:[1,'Bees'],kind:'kişi zamiri',why:'Polen taşıyan şey arılar: "they" bir önceki özneyi, "Bees" kelimesini gösteriyor.'},
 {p:[2,'their'],r:[1,'Bees'],kind:'iyelik',why:'Sayısı düşen şey yine arılar. "their numbers" = arıların sayısı.'},
 {p:[3,'this'],r:[2,'their numbers have fallen sharply'],kind:'işaret zamiri',why:'"this" çoğu zaman tek bir kelimeyi değil, önceki cümlenin tamamını gösterir: arı sayısının hızla düşmesi.'},
 {p:[4,'which'],r:[4,'placed hives on the roofs of office buildings'],kind:'ilgi zamiri',why:'Böceklere güvenli yer sağlayan şey, çatılara kovan yerleştirilmesi. Virgülden sonraki "which" önceki eylemin tamamını gösterebilir.'},
 {p:[5,'These projects'],r:[4,'placed hives on the roofs of office buildings'],kind:'işaret + isim',why:'"These projects" yeni bir şey değil, az önce anlatılan çatı kovanı uygulamasının özet adı.'},
 {p:[6,'They'],r:[5,'some experts'],kind:'kişi zamiri',why:'Çiçek ekilmesini savunanlar, bir önceki cümlede uyaran uzmanlar. En yakın çoğul isim "hives" olsa da kovanlar bir şey savunamaz: anlam kontrolü önemli.'}
];
let Z={i:0,st:'tap',wrong:-1,miss:0,ok:0};
function drawIz(){
  const q=ZQ[Z.i];if(!q){$('#pane').innerHTML=`<section class="card box rank"><div class="badge">${I.iz}</div><h2>${Z.ok} / ${ZQ.length}</h2><p class="mut" style="margin:0">ilk denemede bulunan iz. ${Z.miss?Z.miss+' yanlış dokunuş.':'Hiç yanlış dokunuş yok.'}</p><button class="btn btn-p" id="zrs" style="margin-top:14px">Baştan ${ic('arrow')}</button></section>`;return}
  const pro=findT(q.p[0],q.p[1]),ref=findT(q.r[0],q.r[1]),done=Z.st==='done';
  const prevPro=ZQ.slice(0,Z.i).flatMap(x=>findT(x.p[0],x.p[1]));
  let html='';TOK.forEach((t,i)=>{const c=pro.includes(i)?'pro':done&&ref.includes(i)?'ref':Z.wrong===i?'wrong':prevPro.includes(i)?'done':'';html+=`<span class="tk ${c}" data-tk="${i}">${esc(t.w)}</span> `});
  $('#pane').innerHTML=`<section class="card box"><div class="top"><span class="eyebrow">İz ${Z.i+1} / ${ZQ.length}</span><span class="tag">${q.kind}</span></div>
   <div class="izq">Parlayan <span class="pw">${esc(q.p[1])}</span> neyi gösteriyor? Parçada o kelimeye dokun.</div>
   <div class="izwrap"><div class="psg iz">${html}</div><svg class="arrow" id="arw"></svg></div>
   ${done?`<div class="rep"><b>${esc(q.p[1])} → ${esc(q.r[1])}</b>. ${esc(q.why)}<div class="nx"><div class="ptypes"><span>it / they</span><span>this / that</span><span>which / who</span><span>these + isim</span></div><button class="btn btn-p" id="zn">${Z.i<ZQ.length-1?'Sıradaki iz':'Sonucu gör'} ${ic('arrow')}</button></div></div>`:''}</section>
   <div class="dots">${ZQ.map((_,k)=>`<i class="${k<Z.i?'d':k===Z.i?'c':''}"></i>`).join('')}</div>`;
  if(done)requestAnimationFrame(()=>arrow(pro,ref));
}
function arrow(pro,ref){
  const w=document.querySelector('.izwrap'),svg=$('#arw');if(!w||!svg)return;const W=w.getBoundingClientRect();
  const r=i=>document.querySelector(`[data-tk="${i}"]`).getBoundingClientRect();
  const a=r(pro[0]),b=r(ref[Math.floor(ref.length/2)]);
  const x1=a.left+a.width/2-W.left,y1=a.top-W.top,x2=b.left+b.width/2-W.left,y2=b.top-W.top;
  const lift=Math.max(28,Math.abs(x1-x2)*.25);
  svg.setAttribute('viewBox',`0 0 ${W.width} ${W.height}`);svg.setAttribute('width',W.width);svg.setAttribute('height',W.height);
  svg.innerHTML=`<path d="M${x1} ${y1} C ${x1} ${Math.min(y1,y2)-lift}, ${x2} ${Math.min(y1,y2)-lift}, ${x2} ${y2}"/><circle cx="${x2}" cy="${y2}" r="4"/>`;
}
/* ============ KELİME AİLESİ ============ */
let FAM=[
 {root:'analyse',f:[['fiil','analy','se'],['isim','analy','sis'],['sıfat','analyt','ical'],['zarf','analytical','ly']],q:[
  {s:'Students must learn to {_} a text before they answer the questions.',sig:'to',a:0,why:'"to" sonrasında fiilin yalın hâli gelir.'},
  {s:'The {_} of the results took almost two weeks.',sig:'The',a:1,why:'"The ... of" arasında isim olur. -sis, -tion, -ment isim ekleridir.'},
  {s:'She has a very {_} mind and notices every detail.',sig:'very',a:2,why:'"very" ve ardından gelen "mind" ismi: araya isim niteleyen sıfat girer. -al, -ive, -ous sıfat ekidir.'},
  {s:'He studied the problem {_} and found the mistake.',sig:'studied',a:3,why:'Fiili (studied) nasıl yaptığını anlatıyor: zarf. -ly zarf ekidir.'}]},
 {root:'decide',f:[['fiil','deci','de'],['isim','deci','sion'],['sıfat','deci','sive'],['zarf','decisive','ly']],q:[
  {s:'The team acted {_} and won the match in the first ten minutes.',sig:'acted',a:3,why:'"acted" fiilini niteliyor: nasıl davrandılar? Zarf, -ly.'},
  {s:'It was a {_} moment in the history of the country.',sig:'a',a:2,why:'"a ... moment": isimden önce sıfat gelir. -ive sıfat ekidir.'},
  {s:'Nobody could {_} which university to choose.',sig:'could',a:0,why:'"could" gibi modal fiillerden sonra fiil yalın gelir.'},
  {s:'Making a {_} quickly is not always a good idea.',sig:'a',a:1,why:'"Making a ..." sonrasında isim gelir: -sion isim eki.'}]}
];
let F={fi:0,qi:0,ans:null,got:[],ok:0};
const fword=x=>x[1]+x[2];
function drawFam(){
  const fam=FAM[F.fi];if(!fam){$('#pane').innerHTML=`<section class="card box rank"><div class="badge">${I.fam}</div><h2>${F.ok} / ${FAM.reduce((t,x)=>t+x.q.length,0)}</h2><p class="mut" style="margin:0">${FAM.length} aile tamamlandı. ${FAM===DEMO.FAM?`Kendi kelimelerinle yeni aileler için yukarıdan <b>Kendi kelimelerim</b>'i seç.`:`Yeni aileler için yukarıdaki <b>Yeni kelimelerle üret</b>'e dokun.`}</p><button class="btn btn-p" id="frs" style="margin-top:14px">Baştan ${ic('arrow')}</button></section>`;return}
  const q=fam.q[F.qi],a=F.ans,done=a!=null;
  const parts=q.s.split(/(\{_\})/);
  const sent=parts.map(p=>p==='{_}'?`<span class="gap ${done&&a===q.a?'ok':''}">${done?esc(fword(fam.f[q.a])):'?'}</span>`:p.split(/(\s+)/).map(w=>w.replace(/[.,]/g,'')===q.sig&&done?`<span class="sig">${esc(w)}</span>`:esc(w)).join('')).join('');
  $('#pane').innerHTML=`<section class="card box"><div class="top"><span class="eyebrow">Aile ${F.fi+1} / ${FAM.length} · cümle ${F.qi+1} / ${fam.q.length}</span><span class="tag">${F.got.length} / ${fam.f.length} dal</span></div>
   <div class="root" style="margin-top:12px"><span>${esc(fam.root)}</span></div>
   <div class="tree">${fam.f.map((x,i)=>`<div class="leaf2 ${F.got.includes(i)?'got':''}"><small>${x[0]}</small><b>${F.got.includes(i)?`${esc(x[1])}<u>${esc(x[2])}</u>`:'?'}</b></div>`).join('')}</div>
   <div class="fsent">${sent}</div>
   <div class="opts" style="grid-template-columns:repeat(2,1fr)">${fam.f.map((x,i)=>`<button data-fa="${i}" ${done?'disabled':''} class="${!done?'':i===q.a?'ok':i===a?'no':''}">${esc(fword(x))}<small>${x[0]}</small></button>`).join('')}</div>
   ${done?`<div class="rep"><b>${a===q.a?'Doğru.':'Doğrusu: '+esc(fword(fam.f[q.a]))+'.'}</b> ${esc(q.why)}
   <div class="sufx"><div><b>İsim</b>-tion, -sion, -sis, -ment, -ness</div><div><b>Fiil</b>-ise, -ify, -en, -ate</div><div><b>Sıfat</b>-al, -ive, -ous, -ful, -able</div><div><b>Zarf</b>-ly</div></div>
   <div class="nx"><span></span><button class="btn btn-p" id="fn">${F.qi<fam.q.length-1?'Sıradaki cümle':F.fi<FAM.length-1?'Sıradaki aile':'Sonucu gör'} ${ic('arrow')}</button></div></div>`:''}</section>`;
}

/* ============ KENDİ KELİMELERİNLE ============ */
const DEMO={CASES,PS,TITLE,PQ,ZQ,FAM};
const SV2=KA.src.V;
const toks=s=>s.split(/(\{X\}|\s+)/).filter(x=>x&&!/^\s+$/.test(x)&&x!=='{X}').map(t=>(t.match(/^([A-Za-z'-]+)/)||[])[1]).filter(Boolean);
const NONS=['blorvy','trembish','glimmock','frandle','zorpish','quemble','snarvel','plindor','druskow','vemmity','krostal','yindle'];
function nons(real,i){let n=NONS[i%NONS.length];const r=real.toLowerCase();if(/ies$/.test(r))n=n.replace(/y$/,'')+'ies';else if(/s$/.test(r)&&!/ss$/.test(r))n+='s';else if(/ed$/.test(r))n+='ed';else if(/ing$/.test(r))n+='ing';else if(/ly$/.test(r))n+='ly';return n}
const markOnly=t=>esc(t).replace(/&lt;mark&gt;/g,'<mark>').replace(/&lt;\/mark&gt;/g,'</mark>');
const clean=t=>String(t||'').replace(/[.,;:!?"“”()]/g,'').replace(/\s+/g,' ').trim();
async function genDet(ws){
  const sys=`Sen BUEPT (Boğaziçi) reading hazırlığı için içerik yazan bir İngilizce öğretmenisin. Öğrencinin kendi kelimeleriyle "Bağlam Dedektifi" soruları yaz.
Her kelime için TEK bir İngilizce cümle yaz; kelimenin yerine {X} koy. Cümlede anlamı ele veren en az 3 ipucu kelimesi olsun (zıtlık: unlike/but/while; örnek: such as; tanım; sebep-sonuç: so/because).
Sadece JSON döndür: {"cases":[{"real":"cümlede kullanılan hâli","s":"... {X} ...","pos":0-3 (0 isim,1 fiil,2 sıfat,3 zarf),"posWhy":"Türkçe, türü neden bu (cümledeki işaretlerden)","clues":{"cümledeki tek kelime":"Türkçe kısa etiket"},"ct":"tanim|zitlik|ornek|sebep","o":["4 Türkçe anlam seçeneği"],"a":doğru seçeneğin sırası 0-3,"how":"Türkçe 1-2 cümle: ipuçları anlamı nasıl veriyor"}]}
Kurallar: clues anahtarları cümlede AYNEN geçen tek kelimeler olmalı (noktalama yok). Yanlış seçenekler aynı türde ve makul olsun. Doğru cevabın yeri karışık olsun. B1-B2 akademik ton.`;
  const inp=ws.map(w=>w.en+(w.tr?' = '+w.tr:'')).join('\n');
  return KA.src.ask(sys,inp,j=>{
    const out=[];(j.cases||j||[]).forEach((c,i)=>{try{
      const sx=SV2.str(c.s,'cümle');if((sx.match(/\{X\}/g)||[]).length!==1)return;
      const tk=new Set(toks(sx));const cl={};Object.entries(c.clues||{}).forEach(([k,v])=>{const w=clean(k).split(' ')[0];if(tk.has(w)&&v)cl[w]=String(v)});
      if(Object.keys(cl).length<2)return;const o=SV2.arr(c.o,4,'seçenek').slice(0,4).map(String);const a=SV2.idx(c.a,4,'cevap');
      const real=SV2.str(c.real,'kelime');out.push({s:sx,real,x:nons(real,i),pos:SV2.idx(c.pos,4,'tür'),posWhy:String(c.posWhy||''),clues:cl,ct:CT[c.ct]?c.ct:'tanim',o,a,how:String(c.how||'')});
    }catch(e){}});
    if(out.length<Math.min(4,ws.length))throw new Error('yeterli geçerli soru yok ('+out.length+')');return out;
  });
}
async function genRead(ws){
  const sys=`Sen BUEPT (Boğaziçi) reading sınavı için içerik yazan bir İngilizce öğretmenisin. Öğrencinin kelimelerinin EN AZ 5 tanesini kullanarak 7-8 cümlelik akademik bir okuma parçası (B2) yaz, sonra iki tür soru hazırla.
Sadece JSON döndür:
{"title":"İngilizce başlık","ps":["cümle 1","cümle 2",...],
 "pq":[{"t":"parafraz ifade; parçadan farklı kelimeleri <mark>...</mark> ile işaretle","a":"T|F|N","ev":kanıt cümlesinin sırası (0'dan),"hl":["kanıt cümlesinde AYNEN geçen ifadeler"],"pairs":[["parçadaki ifade","sorudaki karşılığı"]],"trap":tuzak çiftin sırası ya da null,"why":"Türkçe açıklama"}],
 "zq":[{"p":[cümle sırası,"zamir ya da 'these + isim'"],"r":[cümle sırası,"gösterdiği kelime ya da ifade"],"kind":"kişi zamiri|iyelik|işaret zamiri|ilgi zamiri|işaret + isim","why":"Türkçe açıklama"}]}
Kurallar: pq tam 5 ifade (en az 2 T, 1-2 F, 1 N; N için hl ve pairs boş). zq 5 iz: p ve r ifadeleri ilgili cümlede AYNEN ve noktalama olmadan geçmeli; r, p ile aynı ya da daha önceki bir cümlede olmalı. Parçaya bilerek it, they, their, this, which, these + isim gibi göndermeler koy. "only/always/all" gibi kesinlik tuzakları kullan.`;
  const inp='Kelimeler:\n'+ws.map(w=>w.en+(w.tr?' = '+w.tr:'')).join('\n');
  return KA.src.ask(sys,inp,j=>{
    const ps=SV2.arr(j.ps,5,'parça').map(x=>String(x).trim()).filter(Boolean);
    const lo=ps.map(x=>x.toLowerCase());
    const pq=[];(j.pq||[]).forEach(q=>{try{const a=['T','F','N'].includes(q.a)?q.a:null;if(!a)return;let ev=a==='N'?0:SV2.idx(q.ev,ps.length,'kanıt');
      const hl=(q.hl||[]).map(String).filter(h=>h&&lo[ev].includes(h.toLowerCase()));
      const pairs=(q.pairs||[]).filter(x=>Array.isArray(x)&&x.length>=2).map(x=>[String(x[0]),String(x[1])]);
      pq.push({t:markOnly(SV2.str(q.t,'ifade')),a,ev,hl:a==='N'?[]:hl,pairs:a==='N'?[]:pairs,trap:Number.isInteger(q.trap)&&q.trap<pairs.length?q.trap:undefined,why:String(q.why||'')})}catch(e){}});
    if(pq.length<4)throw new Error('paraphrase soruları eksik');
    const save={PS,TOK};PS=ps;mkTok();
    const zq=[];(j.zq||[]).forEach(z=>{try{const p=[SV2.idx(z.p[0],ps.length),clean(z.p[1])],r=[SV2.idx(z.r[0],ps.length),clean(z.r[1])];if(r[0]>p[0])return;const a=findT(p[0],p[1]),b=findT(r[0],r[1]);if(!a.length||!b.length||a.some(x=>b.includes(x)))return;zq.push({p,r,kind:String(z.kind||'gönderme'),why:String(z.why||'')})}catch(e){}});
    PS=save.PS;TOK=save.TOK;
    if(zq.length<3)throw new Error('iz soruları eksik ('+zq.length+')');
    return {title:String(j.title||'Reading'),ps,pq,zq};
  });
}
async function genFam(ws){
  const sys=`Sen BUEPT (Boğaziçi) hazırlığı için İngilizce öğretmenisin. Öğrencinin kelimelerinden, farklı türlerde (fiil/isim/sıfat/zarf) en az 3 biçimi olan 3 kelime ailesi seç ve "Kelime Ailesi" soruları yaz.
Sadece JSON döndür: {"fam":[{"root":"kök kelime","f":[["fiil|isim|sıfat|zarf","gövde","ek"]],"q":[{"s":"İngilizce cümle, boşluk yerine {_}","sig":"cümlede AYNEN geçen ve türü ele veren tek kelime","a":f içindeki doğru biçimin sırası,"why":"Türkçe kısa açıklama"}]}]}
Kurallar: gövde+ek birleşince tam biçimi verir (ör. ["isim","analy","sis"]). f 3-4 biçim, her türden en fazla bir tane. Her biçim için bir cümle (q sayısı = f sayısı), cevaplar karışık sırada.`;
  const inp=ws.map(w=>w.en).join(', ');
  return KA.src.ask(sys,inp,j=>{
    const out=[];(j.fam||[]).forEach(fm=>{try{const f=SV2.arr(fm.f,2).filter(x=>Array.isArray(x)&&POS.includes(x[0])&&x[1]).map(x=>[x[0],String(x[1]),String(x[2]||'')]);
      if(f.length<2||new Set(f.map(x=>x[0])).size!==f.length)return;
      const q=(fm.q||[]).filter(x=>x&&typeof x.s==='string'&&x.s.includes('{_}')).map(x=>({s:x.s,sig:clean(x.sig).split(' ')[0],a:SV2.idx(x.a,f.length),why:String(x.why||'')}));
      if(q.length<2)return;out.push({root:String(fm.root||fword(f[0])),f,q})}catch(e){}});
    if(!out.length)throw new Error('kelime ailesi kurulamadı');return out;
  });
}
function useDet(d){CASES=d;D={i:0,st:'pos',posA:null,got:[],miss:0,ans:null,hist:[],hint:false};aRestore('det');if(TAB==='det')drawDet()}
function useRead(d){TITLE=d.title;PS=d.ps;PQ=d.pq;ZQ=d.zq;mkTok();P={i:0,st:'tfn',pick:null,evOk:false,wrongS:-1,score:0,res:[]};Z={i:0,st:'tap',wrong:-1,miss:0,ok:0};aRestore('par');aRestore('iz');if(TAB==='par')drawPar();if(TAB==='iz')drawIz()}
function useFam(d){FAM=d;F={fi:0,qi:0,ans:null,got:[],ok:0};aRestore('fam');if(TAB==='fam')drawFam()}
const SRC={
  det:{game:'atolye_det',need:6,min:4,title:'bağlam dosyaları',gen:genDet,onData:useDet,onDemo:()=>{if(CASES!==DEMO.CASES)useDet(DEMO.CASES)}},
  par:{game:'atolye_read',need:8,min:5,title:'bir okuma parçası ve sorular',hint:'Paraphrase Avı ile İz Sürücü aynı parçayı kullanır.',gen:genRead,onData:useRead,onDemo:()=>{if(PS!==DEMO.PS)useRead({title:DEMO.TITLE,ps:DEMO.PS,pq:DEMO.PQ,zq:DEMO.ZQ})}},
  fam:{game:'atolye_fam',need:10,min:5,title:'kelime aileleri',hint:'Türü değişebilen kelimeler seçilir.',gen:genFam,onData:useFam,onDemo:()=>{if(FAM!==DEMO.FAM)useFam(DEMO.FAM)}}
};
SRC.iz=SRC.par;
let barTab='';
function srcBar(){if(barTab===TAB)return;barTab=TAB;const old=$('#wsrc'),n=old.cloneNode(false);old.replaceWith(n);KA.src.bar(n,SRC[TAB])}

/* ============ KALDIĞIN YERDEN ============ */
const AK='ka_atolye_st';
const hid=d=>{const t=JSON.stringify(d);let h=0;for(let i=0;i<t.length;i+=7)h=(h*31+t.charCodeAt(i))|0;return t.length+':'+h};
const cid={det:()=>hid(CASES),par:()=>hid(PQ),iz:()=>hid(ZQ),fam:()=>hid(FAM)};
const stOf={det:()=>D,par:()=>P,iz:()=>Z,fam:()=>F};
function aLoad(){try{return JSON.parse(localStorage.getItem(AK))||{}}catch(e){return {}}}
function aSave(){const o=aLoad();['det','par','iz','fam'].forEach(k=>{const st=stOf[k]();const fresh=k==='det'?(st.i===0&&st.st==='pos'&&!st.hist.length):k==='par'?(st.i===0&&st.st==='tfn'&&!st.res.length):k==='iz'?(st.i===0&&st.st==='tap'&&!st.ok&&!st.miss):(st.fi===0&&st.qi===0&&st.ans==null&&!st.ok);
  if(fresh)delete o[k];else o[k]={id:cid[k](),st:JSON.parse(JSON.stringify(st)),t:Date.now()}});try{localStorage.setItem(AK,JSON.stringify(o))}catch(e){}}
function aRestore(k){const o=aLoad()[k];if(!o||o.id!==cid[k]())return;const st=o.st;
  if(k==='det')D=Object.assign(D,st);else if(k==='par')P=Object.assign(P,st);else if(k==='iz')Z=Object.assign(Z,st);else F=Object.assign(F,st)}
/* ============ OLAYLAR ============ */
function draw(){drawTabs();srcBar();({det:drawDet,par:drawPar,iz:drawIz,fam:drawFam})[TAB]()}
function conf(el){if(!el||!KA.confetti)return;const r=el.getBoundingClientRect();KA.confetti(r.left+r.width/2,r.top+r.height/2,22,Math.PI)}
document.addEventListener('click',()=>setTimeout(aSave,0));
document.addEventListener('click',e=>{
  const t=e.target,q=s=>t.closest(s);
  let b;
  if(b=q('[data-tab]')){TAB=b.dataset.tab;KA.store.set('ka_feat2',TAB);draw();window.scrollTo({top:document.querySelector('#pane').offsetTop-80,behavior:'smooth'});return}
  /* dedektif */
  if(b=q('[data-pos]')){const c=CASES[D.i],i=+b.dataset.pos;D.posA=i;if(i===c.pos){KA.sfx.ok();D.st='clue'}else{D.miss++;KA.sfx.bad()}drawDet();return}
  if(b=q('.clue-on [data-cw]')){const c=CASES[D.i],w=b.dataset.cw;if(D.got.includes(w))return;if(c.clues[w]){D.got.push(w);KA.sfx.ok();if(D.got.length>=2)D.st='guess';drawDet()}else{D.miss++;KA.sfx.bad();b.classList.remove('no');void b.offsetWidth;b.classList.add('no')}return}
  if(q('#hint')){const c=CASES[D.i];const w=Object.keys(c.clues).find(k=>!D.got.includes(k));if(w){D.hint=true;D.got.push(w);if(D.got.length>=2)D.st='guess';drawDet()}return}
  if(b=q('[data-do]')){const c=CASES[D.i];D.ans=+b.dataset.do;D.st='done';const ok=D.ans===c.a;D.hist.push(ok?Math.max(1,3-D.miss-(D.hint?1:0)):0);if(ok)KA.addXp(5,'atolye');ok?KA.sfx.ok():KA.sfx.bad();drawDet();if(ok)conf(document.querySelector('.stamp'));return}
  if(b=q('#save')){const r=KA.addUnknown(b.dataset.w,b.dataset.t);KA.toast(r==='var'?`"${b.dataset.w}" zaten listende.`:`"${b.dataset.w}" Bilmediklerim listesine eklendi.`);b.disabled=true;return}
  if(q('#dn')){D.i++;dReset();drawDet();return}
  if(q('#drs')){D.i=0;D.hist=[];dReset();drawDet();return}
  /* paraphrase */
  if(b=q('[data-tf]')){const qq=PQ[P.i];P.pick=b.dataset.tf;P.wrongS=-1;if(qq.a==='N'||P.pick==='N'){P.st='done';P.evOk=false;finishP()}else{P.st='ev'}drawPar();return}
  if(b=q('.tapsent [data-sn]')){const qq=PQ[P.i],si=+b.dataset.sn;if(si===qq.ev){P.evOk=P.wrongS<0;P.st='done';finishP();drawPar()}else{P.wrongS=si;KA.sfx.bad();drawPar()}return}
  if(q('#pn')){P.i++;P.st='tfn';P.pick=null;P.wrongS=-1;P.evOk=false;drawPar();return}
  if(q('#prs')){P={i:0,st:'tfn',pick:null,evOk:false,wrongS:-1,score:0,res:[]};drawPar();return}
  /* iz */
  if(b=q('[data-tk]')){if(Z.st==='done'||!ZQ[Z.i])return;const qq=ZQ[Z.i],i=+b.dataset.tk;if(findT(qq.p[0],qq.p[1]).includes(i))return;if(findT(qq.r[0],qq.r[1]).includes(i)){if(Z.wrong<0){Z.ok++;KA.addXp(3,'atolye')}Z.st='done';KA.sfx.ok();drawIz()}else{Z.miss++;Z.wrong=i;KA.sfx.bad();drawIz()}return}
  if(q('#zn')){Z.i++;Z.st='tap';Z.wrong=-1;drawIz();return}
  if(q('#zrs')){Z={i:0,st:'tap',wrong:-1,miss:0,ok:0};drawIz();return}
  /* aile */
  if(b=q('[data-fa]')){const qq=FAM[F.fi].q[F.qi];F.ans=+b.dataset.fa;if(F.ans===qq.a){F.ok++;KA.addXp(2,'atolye');if(!F.got.includes(qq.a))F.got.push(qq.a);KA.sfx.ok();KA.speak&&KA.speak(fword(FAM[F.fi].f[qq.a]))}else KA.sfx.bad();drawFam();if(F.got.length===FAM[F.fi].f.length&&F.ans===qq.a)conf(document.querySelector('.root span'));return}
  if(q('#fn')){F.ans=null;if(F.qi<FAM[F.fi].q.length-1)F.qi++;else{F.fi++;F.qi=0;F.got=[]}drawFam();return}
  if(q('#frs')){F={fi:0,qi:0,ans:null,got:[],ok:0};drawFam();return}
});
function finishP(){const qq=PQ[P.i],ok=P.pick===qq.a;let s=(ok?1:0)+(qq.a==='N'?(ok?1:0):(P.evOk?1:0));P.score+=s;if(s)KA.addXp(s*2,'atolye');P.res.push(s+'/2');ok?KA.sfx.ok():KA.sfx.bad()}
addEventListener('resize',()=>{if(TAB==='iz'&&Z.st==='done')drawIz()});

['det','par','iz','fam'].forEach(aRestore);
draw();
})();
/* Akış: sekme değişince adres de değişsin; kaynak çubuğundaki eski ana sayfa linki Akış'a gitsin; "neden" açıklaması dokununca açılsın */
addEventListener('hashchange',()=>location.reload());
document.addEventListener('click',e=>{const t=e.target.closest('.ftab[data-tab]');if(t)history.replaceState(null,'','#'+t.dataset.tab);const w=e.target.closest('.why');if(w)w.classList.toggle('open')});
new MutationObserver(()=>{document.querySelectorAll('#wsrc a[href="index.html"]').forEach(a=>a.href='/akis/')}).observe(document.getElementById('main'),{childList:true,subtree:true});
