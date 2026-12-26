/* Pharos · AKIŞ · Dergi — mantık eski sayfayla aynı; kabuk ve görsel dil Akış */
(function(){
'use strict';
const {$,esc}=KA;const ic=KA.ic;
/* ---------- Yazı türleri ---------- */
const T={
 gundem:{n:'Gündem Dosyası',s:'Güncel bir meselenin akademik dosyası',h:['Background','Key concepts','Two perspectives','What the evidence says','Open questions'],
   rule:'TYPE "Issue file": explain a current global issue academically: background and causes, the key concepts, two well-argued perspectives, what the evidence says, and open questions. It is NOT a news report.'},
 arastirma:{n:'Araştırma Özeti',s:'Bir çalışmanın sorusu, yöntemi ve bulgusu',h:['The question','How it was studied','What was found','Limitations','Why it matters'],
   rule:'TYPE "Research brief": explain a real study or line of research: the research question, the method (participants, design), the main findings, the limitations (e.g. correlation vs causation, sample), and why it matters.'},
 kavram:{n:'Kavram Atlası',s:'Bir kavram ve bugünkü örnekleri',h:['The idea','Where it came from','Today\'s examples','Criticism','Related ideas'],
   rule:'TYPE "Concept atlas": explain one social-science concept: a clear definition, who introduced it and when, two or three present-day examples, the main criticisms or limits, and 2-3 related concepts.'}
};
const SEED={
 gundem:[['Why are cities getting hotter?','Kentsel ısı adaları ve şehir planlaması'],['Should social media have an age limit?','Gençler, platformlar ve yaş sınırı tartışması'],['AI in the classroom: tool or shortcut?','Yapay zekâ eğitimi nasıl değiştiriyor?'],['The four-day work week experiments','Daha az çalışmak verimliliği düşürür mü?'],['Microplastics inside the human body','Görünmeyen kirliliğin sağlığa etkisi'],['Ageing populations and the future of work','Yaşlanan toplumlar ekonomiyi nasıl etkiler?'],['Who controls the water? Rivers and scarcity','Su kıtlığı ve paylaşılan nehirler'],['How does fact-checking actually work?','Yanlış bilgiyle mücadelenin yöntemleri'],['Remote work and the empty city centre','Uzaktan çalışma şehirleri nasıl değiştiriyor?'],['Antibiotic resistance: a slow crisis','İlaçlar neden etkisini kaybediyor?'],['Space debris: who cleans up orbit?','Uzay çöpü ve uluslararası sorumluluk'],['Fast fashion and textile waste','Hızlı moda ve tüketim alışkanlıkları']],
 arastirma:[['Do phone bans in schools improve learning?','Okulda telefon yasağı ve başarı'],['Handwriting versus typing: which helps memory?','Elle not almanın öğrenmeye etkisi'],['Is multitasking a myth?','Aynı anda iki iş yapabilir miyiz?'],['How sleep shapes what we remember','Uyku ve hafıza ilişkisi'],['Can bilingualism protect the ageing brain?','İki dil bilmek ve beyin sağlığı'],['Does green space improve mental health?','Yeşil alanlar ve ruh sağlığı'],['The replication crisis in psychology','Bulgular neden tekrarlanamıyor?'],['Why repeated lies start to feel true','Yanıltıcı doğruluk etkisi'],['Can short bursts of exercise boost attention?','Kısa egzersiz ve dikkat'],['Does praising effort make children try harder?','Çabayı övmek ve motivasyon'],['Loneliness as a public health risk','Yalnızlığın sağlığa etkisi'],['Can small nudges change how people save?','Dürtme (nudge) ve tasarruf davranışı']],
 kavram:[['The tragedy of the commons','Ortak kaynaklar neden tükenir?'],['Cognitive dissonance','İnançlarla davranış çatışınca ne olur?'],['Opportunity cost','Her seçimin görünmeyen bedeli'],['The bystander effect','Kalabalıkta neden kimse yardım etmez?'],['Confirmation bias','Sadece duymak istediğimizi duymak'],['The Matthew effect','Avantaj neden avantaj getirir?'],['Planned obsolescence','Ürünler neden çabuk eskir?'],['Groupthink','Grup kararları neden yanılır?'],['The paradox of choice','Fazla seçenek neden mutsuz eder?'],['Soft power','Ülkeler kültürle nasıl etki kurar?'],['The Dunning-Kruger effect','Az bilen neden çok emin olur?'],['Externalities','Bedeli başkasının ödediği maliyetler']]
};
const QK={mc:'Çoktan seçmeli',tfng:'True / False / Not Given'};
let FILTER=KA.store.raw('ka_dergi_f','all');if(!['all','gundem','arastirma','kavram'].includes(FILTER))FILTER='all';
const ARTS=()=>KA.store.get('ka_dergi_art',{})||{};
const DONE=()=>KA.store.get('ka_dergi_done',{})||{};
const slug=s=>String(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60);
const idOf=(type,title)=>type+'--'+slug(title);
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dayNum=()=>Math.floor(Date.now()/864e5);
const words=a=>(a.sections||[]).reduce((n,s)=>n+(s.p||[]).join(' ').split(/\s+/).length,0);
function saveArt(a){const A=ARTS();A[a.id]=a;const ks=Object.keys(A).sort((x,y)=>(A[y].at||0)-(A[x].at||0));ks.slice(16).forEach(k=>delete A[k]);KA.store.set('ka_dergi_art',A)}

/* ---------- Bugünün seçkisi: kendi Gemini'n ya da bir tıkla; günde 1 istek ---------- */
const DAYSYS=`You are the editor of "Pharos Dergi", an English reading magazine for university students preparing for BUEPT, IELTS and TOEFL.
Use Google Search to see what is being discussed in the last few weeks in science, society, technology, education, health, environment and the economy. Avoid partisan politics, war, crime, disasters and celebrity news.
Propose 6 article ideas: 2 "gundem" (a current issue to explain academically), 2 "arastirma" (a real, recent, verifiable study or report), 2 "kavram" (a social-science concept that helps explain something in the news now).
Return ONLY JSON: {"items":[{"type":"gundem","title":"English title, max 9 words","tr":"Türkçe tek cümle: konu ne ve neden şimdi önemli","q":"English search focus, 4-10 words"}]}`;
const DAY=()=>{const d=KA.store.get('ka_dergi_day',null);return d&&d.d===today()?d:null};
function seedPick(){const out=[];['gundem','arastirma','kavram'].forEach((t,k)=>{const L=SEED[t];for(let i=0;i<2;i++){const x=L[(dayNum()*2+i+k)%L.length];out.push({type:t,title:x[0],tr:x[1]})}});return [out[0],out[2],out[4],out[1],out[3],out[5]]}
let DAYBUSY=false;
async function loadDay(){
  if(DAYBUSY||DAY()||!KA.aiCanSearch())return;
  DAYBUSY=true;list();
  const o={json:true,search:true,tier:'quality',ms:60000};let items=null;
  try{const t=await KA.ai(DAYSYS+'\n\nTODAY: '+today(),o);const j=KA.parseJSON(t);items=j&&Array.isArray(j.items)?j.items:null}catch(e){}
  DAYBUSY=false;
  items=(items||[]).filter(x=>x&&T[x.type]&&typeof x.title==='string'&&x.title.length<110).map(x=>({type:x.type,title:x.title.trim(),tr:String(x.tr||'').trim(),q:String(x.q||'').trim()})).slice(0,6);
  if(items.length>=3&&o.searched)KA.store.set('ka_dergi_day',{d:today(),items});
  else KA.store.set('ka_dergi_day',{d:today(),items:[],fail:1});
  if(!location.hash)list();
}

/* ---------- Liste ---------- */
function card(x,big){
  const id=idOf(x.type,x.title),dn=DONE()[id],has=ARTS()[id];
  return `<button class="acard tp ${x.type} ${big?'big':''}" data-open="${esc(x.type)}|${esc(x.title)}|${esc(x.q||'')}"><span class="tbadge"><i></i>${T[x.type].n}</span><h3>${esc(x.title)}</h3>${x.tr?`<p>${esc(x.tr)}</p>`:''}<span class="am"><span>${dn?`<span class="ok">✓ Okundu · ${dn.sc}/${dn.n}</span>`:has?'Hazır · okumaya devam et':'Açınca yazılır · ≈4 dk okuma'}</span>${ic('arrow')}</span></button>`;
}
function list(){
  document.title='Dergi · Pharos';KA.stopSpeak();
  const D=DAY(),own=KA.aiOwn(),can=KA.aiCanSearch();
  const fresh=D&&D.items&&D.items.length?D.items:null;
  const pool=(fresh||seedPick()).filter(x=>FILTER==='all'||x.type===FILTER);
  const dn=DONE(),A=ARTS();
  const hist=Object.values(A).sort((a,b)=>(b.at||0)-(a.at||0)).filter(a=>FILTER==='all'||a.type===FILTER);
  const more=(FILTER==='all'?Object.keys(SEED):[FILTER]).flatMap(t=>SEED[t].map(x=>({type:t,title:x[0],tr:x[1]})));
  $('#main').innerHTML=`<div class="dh"><div><h1 class="hh">Dergi.<br><span>Dünyayı oku.</span></h1><p>Gündem, yeni araştırmalar ve temel kavramlar; akademik okuma düzeyinde, sınav tipi sorularla.</p></div>
  <div class="dtabs">${[['all','Tümü'],['gundem','Gündem'],['arastirma','Araştırma'],['kavram','Kavram']].map(([k,t])=>`<button class="pill ${FILTER===k?'on':''}" data-f="${k}">${t}</button>`).join('')}</div></div>
  <div class="sech"><h2>${fresh?'Bugünün seçkisi':'Seçki'}</h2><span>${fresh?'Güncel aramayla seçildi · '+new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long'}):DAYBUSY?'<span class="ka-spin"></span> Güncel konular aranıyor…':''}</span></div>
  <div class="feat">${pool.length?pool.map((x,i)=>card(x,i===0)).join(''):'<p class="mut">Bu türde bugün konu yok.</p>'}</div>
  ${!fresh&&!DAYBUSY?`<p class="note2" style="margin:12px 2px 0">${(KA.store.get('ka_dergi_day',null)||{}).d===today()?'Güncel arama şu an kullanılamadı (servisin arama kotası dolu olabilir); seçki konu kütüphanesinden. Yazılar yine de yazılır. <a href="#" data-day>Tekrar dene</a>':!can?'Bağlı yapay zekân web araması yapamıyor; seçki sabit konu kütüphanesinden geliyor. Güncel seçki için Google Gemini bağla.':own?'Güncel konular şu an getirilemedi; konu kütüphanesinden seçildi. <a href="#" data-day>Tekrar dene</a>':'Bu seçki konu kütüphanesinden. <a href="#" data-day>Bugünün güncel konularını getir</a> (1 deneme hakkı kullanır).'}</p>`:''}
  <div class="sech"><h2>Kendi konunu seç</h2><span>İstediğin konuda yazı</span></div>
  <form class="own" id="ownf"><select id="ownt" aria-label="Yazı türü">${Object.entries(T).map(([k,v])=>`<option value="${k}" ${FILTER===k?'selected':''}>${v.n}</option>`).join('')}</select><input id="ownq" maxlength="90" placeholder="Örn. sleep and exams, inflation, the placebo effect" autocomplete="off"><button class="btn btn-p">${ic('spark')}Yaz</button></form>
  ${hist.length?`<div class="sech"><h2>Okuduklarım</h2><span>${hist.length} yazı · cihazında saklı</span></div>${hist.map(a=>{const d=dn[a.id];return `<button class="hrow tp ${a.type}" data-id="${esc(a.id)}"><span class="tbadge"><i></i>${T[a.type].n.split(' ')[0]}</span><b>${esc(a.title)}</b><small>${d?d.sc+'/'+d.n:'yarım'}</small></button>`}).join('')}`:''}
  <div class="sech"><h2>Konu kütüphanesi</h2><span>${more.length} konu</span></div>
  <div class="chipsx">${more.map(x=>`<button class="tp ${x.type} ${dn[idOf(x.type,x.title)]?'rd':''}" data-open="${x.type}|${esc(x.title)}|" title="${esc(x.tr)}">${esc(x.title)}</button>`).join('')}</div>
  <p class="note2" style="margin-top:26px">Yazılar yapay zekâ tarafından özgün olarak yazılır${can?'; güncel bilgiler Google aramasıyla bulunan kaynaklara dayanır ve her yazının altında kaynakları listelenir':''}. Yapay zekâ hata yapabilir: önemli bir bilgiyi kaynağından kontrol et.</p>`;
  $('#ownf').onsubmit=e=>{e.preventDefault();const q=$('#ownq').value.trim();if(q.length<3){$('#ownq').focus();return}open_($('#ownt').value,q.charAt(0).toUpperCase()+q.slice(1),'',true)};
}

/* ---------- Yazı üretimi: tek istek (arama + yazı + sorular + sözlükçe) ---------- */
const ART=(type,title,q,search)=>`You write for "Pharos Dergi", an English reading magazine for Turkish university prep students preparing for BUEPT, IELTS and TOEFL (level B2-C1).
Write ONE ORIGINAL article. ${T[type].rule}
TOPIC: ${title}${q?'\nFOCUS: '+q:''}
Rules:
- 480-620 words in total, academic but clear, like a university reading passage. Exactly 5 sections with these headings, in this order: ${T[type].h.map(h=>'"'+h+'"').join(', ')}. Each section has 1-2 paragraphs of 40-110 words.
- Use your own words; never copy sentences from any source.
- ${search?'Use Google Search. Base every recent fact, number, date, name and study detail on what you find, preferring sources from the last two years. Today is '+today()+'.':'You cannot search the web. Write only well-established knowledge, do not describe events after 2024, and name a study or researcher only if it is very well known.'}
- Never invent statistics, quotes, studies or people. If you are not sure about a detail, write about it in general terms.
- Neutral and balanced; no partisan opinions. The "title" may refine the topic but must stay on it (max 10 words).
Also return:
- "dek_tr": one Turkish sentence summarising the article.
- "terms": 5-6 key academic terms used in the article: {"en":"...","tr":"Turkish meaning","def":"simple English definition, max 14 words"}.
- "gloss": 14-20 other words or short phrases from the article that a B1-B2 student may not know, written EXACTLY as they appear in the text but lowercase: {"w":"...","tr":"Turkish meaning in this context","syn":["1-2 English synonyms"]}.
- "qs": exactly 8 exam-style questions in the order of the article: 5 "mc" (4 options, one correct, plausible distractors; together they test main idea, a detail, an inference, a word in context and a reference word or the writer's purpose) and 3 "tfng" (a statement; answer "T", "F" or "NG" as in IELTS; at least one NG). Each question has "kind" (one of: Ana fikir, Detay, Çıkarım, Bağlamda kelime, Gönderim, Yazarın amacı, Doğru / Yanlış / Verilmemiş), "kanit" (the exact sentence from the article that proves the answer; for NG the closest related sentence) and "why" (one Turkish sentence explaining the answer).
- "think": one open discussion question in English, like IELTS Speaking Part 3 or an essay prompt.
Return ONLY JSON: {"title":"...","dek_tr":"...","sections":[{"h":"...","p":["..."]}],"terms":[{"en":"","tr":"","def":""}],"gloss":[{"w":"","tr":"","syn":[""]}],"qs":[{"type":"mc","kind":"Ana fikir","q":"...","opts":["","","",""],"a":0,"kanit":"...","why":"..."},{"type":"tfng","kind":"Doğru / Yanlış / Verilmemiş","q":"...","a":"NG","kanit":"...","why":"..."}],"think":"..."}`;
function clean(j,type){
  if(!j||!Array.isArray(j.sections))return null;
  const S=j.sections.map(s=>({h:String(s.h||'').trim(),p:(Array.isArray(s.p)?s.p:[s.p]).map(x=>String(x||'').trim()).filter(x=>x.length>20)})).filter(s=>s.p.length);
  if(S.length<3)return null;
  const qs=(Array.isArray(j.qs)?j.qs:[]).map(q=>{
    if(!q||typeof q.q!=='string')return null;
    if(q.type==='tfng'){const a=String(q.a||'').trim().toUpperCase().replace(/^TRUE$/,'T').replace(/^FALSE$/,'F').replace(/^NOT GIVEN$/,'NG');return ['T','F','NG'].includes(a)?{type:'tfng',kind:String(q.kind||'Doğru / Yanlış / Verilmemiş'),q:q.q.trim(),a,kanit:String(q.kanit||''),why:String(q.why||'')}:null}
    const o=Array.isArray(q.opts)?q.opts.map(x=>String(x||'').trim()).filter(Boolean):[];const a=+q.a;
    return o.length>=3&&o.length<=5&&Number.isInteger(a)&&a>=0&&a<o.length&&new Set(o.map(x=>x.toLowerCase())).size===o.length?{type:'mc',kind:String(q.kind||'Detay'),q:q.q.trim(),opts:o,a,kanit:String(q.kanit||''),why:String(q.why||'')}:null}).filter(Boolean).slice(0,8);
  if(qs.length<5)return null;
  const terms=(Array.isArray(j.terms)?j.terms:[]).filter(t=>t&&t.en&&t.tr).map(t=>({en:String(t.en).trim(),tr:String(t.tr).trim(),def:String(t.def||'').trim()})).slice(0,6);
  const gloss=(Array.isArray(j.gloss)?j.gloss:[]).filter(g=>g&&g.w&&g.tr).map(g=>({w:String(g.w).toLowerCase().trim(),tr:String(g.tr).trim(),syn:(Array.isArray(g.syn)?g.syn:[]).map(x=>String(x).toLowerCase().trim()).filter(x=>/^[a-z' -]{2,28}$/.test(x)).slice(0,3)})).slice(0,24);
  return {type,title:String(j.title||'').trim(),dek:String(j.dek_tr||'').trim(),sections:S,terms,gloss,qs,think:String(j.think||'').trim()};
}
let GEN=null;
async function generate(type,title,q){
  const id=idOf(type,title);if(GEN&&GEN.id===id)return;
  const search=KA.aiCanSearch();GEN={id,step:search?0:1,err:''};drawGen(type,title);
  const tick=setTimeout(()=>{if(GEN&&GEN.id===id&&GEN.step===0){GEN.step=1;drawGen(type,title)}},9000);
  let a=null,err='';
  for(let k=0;k<2&&!a;k++){
    const o={json:true,search,tier:'quality',ms:110000};
    try{const t=await KA.ai(ART(type,title,q,search)+(k?'\nPREVIOUS ATTEMPT WAS NOT VALID JSON. Return only the JSON object.':''),o);a=clean(KA.parseJSON(t),type);
      if(a){a.id=id;a.topic=title;a.at=Date.now();a.searched=!!o.searched;a.sources=o.sources||[];a.sh=o.searchHtml||'';a.title=a.title||title}else err='Yazı eksik geldi'}
    catch(e){err=e.message;if(/hakların bitti|geçersiz|kapatılmış/.test(err))break}
  }
  clearTimeout(tick);
  if(!GEN||GEN.id!==id)return;
  if(!a){GEN.err=err||'Yazı hazırlanamadı';drawGen(type,title);return}
  GEN=null;saveArt(a);
  if(decodeURIComponent(location.hash.slice(1))===id)reader(a);
}
function drawGen(type,title){
  const g=GEN;if(!g)return;
  $('#main').innerHTML=`<article class="reader tp ${type}"><a href="#" class="btn btn-ghost btn-sm">${ic('back')}Dergi</a>
  <div class="rh"><span class="tbadge"><i></i>${T[type].n}</span><h1>${esc(title)}</h1></div>
  <section class="card gen">${g.err?`<h3 style="margin:0 0 6px">Yazı hazırlanamadı</h3><p class="mut" style="margin:0 0 16px">${esc(g.err)}</p><button class="btn btn-p" data-retry>${ic('reset')}Tekrar dene</button>`:`<span class="ka-spin"></span><div class="steps3">${KA.aiCanSearch()?`<span class="${g.step===0?'on':'done'}">${g.step?'✓ ':''}Kaynaklar aranıyor</span>`:''}<span class="${g.step===1?'on':''}">Yazı ve sorular yazılıyor</span></div><p class="mut" style="margin:6px 0 0;font-size:14px">Genelde 20-50 saniye sürer. Bu sayfadan çıkabilirsin; yazı hazır olunca burada seni bekler.</p>`}</section>
  ${g.err?'':'<div class="skl" style="width:90%"></div><div class="skl"></div><div class="skl" style="width:75%"></div>'}</article>`;
}

/* ---------- Okuyucu ---------- */
let QS=null,PL={tok:0,on:false};
const sents=p=>p.match(/[^.!?]+(?:[.!?]+["”’)]*|$)\s*/g)||[p];
const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
function reader(a){
  document.title=a.title+' · Dergi';KA.stopSpeak();PL.tok++;PL.on=false;
  const t=T[a.type]||T.gundem;let si=0;
  const G={};(a.gloss||[]).forEach(g=>G[g.w]=g);(a.terms||[]).forEach(x=>{G[x.en.toLowerCase()]=G[x.en.toLowerCase()]||{w:x.en.toLowerCase(),tr:x.tr,syn:[]}});
  const body=a.sections.map((s,k)=>`<h2><i>${k+1}</i>${esc(s.h||t.h[k]||'')}</h2>${s.p.map(p=>`<p>${sents(p).map(x=>`<span class="sn" data-s="${si++}">${KA.tokens(x)}</span>`).join('')}</p>`).join('')}`).join('');
  const dn=DONE()[a.id];
  $('#main').innerHTML=`<div class="rprog" aria-hidden="true"><i id="rpi"></i></div><article class="reader tp ${a.type}"><a href="#" class="btn btn-ghost btn-sm">${ic('back')}Dergi</a>
  <div class="rh"><span class="tbadge"><i></i>${t.n}</span><h1>${esc(a.title)}</h1>${a.dek?`<p class="dek">${esc(a.dek)}</p>`:''}
   <div class="rmeta"><span>${Math.max(2,Math.round(words(a)/170))} dk okuma</span><span>·</span><span>B2-C1</span><span>·</span>${a.searched?`<span class="src">✓ Güncel kaynaklarla yazıldı (${(a.sources||[]).length})</span>`:`<span class="nosrc">Genel bilgiyle yazıldı (web araması yok)</span>`}<span>·</span><span>${new Date(a.at).toLocaleDateString('tr-TR',{day:'numeric',month:'long'})}</span></div></div>
  <div class="rtools"><button class="btn btn-ghost btn-sm" id="play">${ic('sound')}Dinle</button><button class="btn btn-ghost btn-sm" id="fsz" aria-label="Yazı boyutu" title="Yazı boyutu">Aa <span id="fszv"></span></button><button class="btn btn-ghost btn-sm" data-goq>${ic('check')}Sorulara geç</button></div>
  <div class="rgrid"><div class="rcol"><div class="abody" id="body" lang="en">${body}</div>
  <p class="note2" style="margin-top:2px">Bir kelimeye dokun: anlamı açılır, istersen <b>Bilmediklerim</b> listene eklenir. Noktalı altı çizili kelimelerin anlamı hazır gelir.</p>
  ${(a.terms||[]).length?`<section class="terms"><h3>Anahtar kavramlar</h3><div lang="en">${a.terms.map((x,i)=>`<div class="term"><b>${esc(x.en)}</b><span>${esc(x.tr)}</span>${x.def?`<em>${esc(x.def)}</em>`:''}<button data-term="${i}" ${KA.findWord(x.en)?'disabled':''}>${KA.findWord(x.en)?'Listende':'+ Listeme'}</button></div>`).join('')}</div></section>`:''}
  </div><aside class="rside"><section class="card quiz" id="quiz"></section></aside></div>
  ${a.think?`<div class="think"><span class="qk">Tartışma sorusu · konuşma ve yazma için</span><b>${esc(a.think)}</b><p class="note2" style="margin:8px 0 0">Bu soruyu <a href="/akis/konus/">Konuşma Koçu</a>'nda sesli cevaplayabilir ya da 150 kelimelik bir paragraf yazarak çalışabilirsin.</p></div>`:''}
  ${a.searched&&(a.sources||[]).length?`<section class="card srcs"><h3>Kaynaklar</h3><ol>${a.sources.map(s=>`<li><a href="${/^https?:\/\//i.test(s.u||'')?esc(s.u):'#'}" target="_blank" rel="noopener nofollow">${esc(s.t||'kaynak')}</a></li>`).join('')}</ol>${a.sh?'<div class="gsugg" id="gsugg"></div>':''}<p class="note2" style="margin:10px 0 0">Yazı bu kaynaklardan yararlanılarak özgün olarak yazıldı; cümleler kaynaklardan alınmadı.</p></section>`:''}
  <p class="note2" style="margin-top:16px">Yapay zekâ hata yapabilir. <a href="#" data-redo>Yazıyı yeniden yaz</a></p>
  </article>`;
  // Google arama önerileri kendi stiliyle, sayfayı etkilemesin diye ayrı bir kökte
  const rp=()=>{const i=document.getElementById('rpi'),b=document.getElementById('body');if(!i||!b){removeEventListener('scroll',rp);return}const r=b.getBoundingClientRect(),h=r.height-innerHeight*.6;i.style.width=Math.max(0,Math.min(100,(-r.top+innerHeight*.25)/Math.max(1,h)*100))+'%'};addEventListener('scroll',rp,{passive:true});rp();
  const gs=$('#gsugg');if(gs&&a.sh){try{gs.attachShadow({mode:'open'}).innerHTML=a.sh}catch(e){}}
  // hazır anlamları işaretle
  document.querySelectorAll('#body .tk').forEach(el=>{if(G[el.dataset.w.toLowerCase()])el.classList.add('gl')});
  {const FS=[['K',17],['O',20],['B',23]];let fi=+(KA.store.get('ka_dergi_fs',1));if(!(fi>=0&&fi<3))fi=1;const ap=()=>{const b=$('#body');if(b)b.style.fontSize=FS[fi][1]+'px';const v=$('#fszv');if(v)v.textContent=FS[fi][0]};ap();const fb=$('#fsz');if(fb)fb.onclick=()=>{fi=(fi+1)%3;KA.store.set('ka_dergi_fs',fi);ap()}}
  QS={a,G,ans:{},i:dn&&dn.ans?Object.keys(dn.ans).length:0};if(dn&&dn.ans){QS.ans=Object.assign({},dn.ans);QS.i=Math.min(QS.i,a.qs.length)}
  drawQuiz();scrollTo(0,0);
}
function evIndex(q){
  const k=norm(q.kanit);if(!k)return -1;const kw=new Set(k.split(' ').filter(w=>w.length>3));let best=-1,bs=0;
  document.querySelectorAll('#body .sn').forEach(el=>{const t=norm(el.textContent);if(t.includes(k)||k.includes(t)&&t.length>30){bs=9;best=+el.dataset.s;return}const w=t.split(' ').filter(x=>x.length>3);const hit=w.filter(x=>kw.has(x)).length/Math.max(4,kw.size);if(hit>bs){bs=hit;best=+el.dataset.s}});
  return bs>=.5?best:-1;
}
function showEv(q,scroll){document.querySelectorAll('#body .sn.ev').forEach(e=>e.classList.remove('ev'));const i=evIndex(q);if(i<0)return false;const el=document.querySelector(`#body .sn[data-s="${i}"]`);el.classList.add('ev');if(scroll)el.scrollIntoView({behavior:'smooth',block:'center'});return true}
const TFL={T:'True',F:'False',NG:'Not Given'};
function drawQuiz(){
  const {a,ans}=QS,qs=a.qs,n=Object.keys(ans).length,ok=qs.filter((q,i)=>ans[i]===q.a).length;
  const pips=`<div class="qpips">${qs.map((q,i)=>`<i class="${ans[i]==null?(i===QS.i?'cur':''):ans[i]===q.a?'ok':'no'}"></i>`).join('')}</div>`;
  if(n===qs.length&&QS.i>=qs.length){
    $('#quiz').innerHTML=`<span class="qk">Sınav tipi sorular · sonuç</span>${pips}<div class="fstamp ${ok>=qs.length-1?'':'half'}"><b>${ok}/${qs.length}</b><span>${ok===qs.length?'Kusursuz':ok>=qs.length-2?'Çok iyi':'Tekrar bak'}</span></div>
    <p style="text-align:center;margin:0 0 14px;color:var(--ink2)">${ok===qs.length?'Metni sınav okuru gibi okudun.':'Yanlış yaptığın soruların kanıt cümlesine dön: hangi kelime seni yanılttı?'}</p>
    <div class="row" style="justify-content:center;flex-wrap:wrap;gap:8px"><button class="btn btn-ghost" data-review>${ic('list')}Cevapları gözden geçir</button><button class="btn btn-ghost" data-again>${ic('reset')}Soruları tekrarla</button><a class="btn btn-p" href="#">Dergiye dön${ic('arrow')}</a></div>`;
    return}
  const i=Math.min(QS.i,qs.length-1),q=qs[i],v=ans[i];
  const opts=q.type==='tfng'?['T','F','NG']:q.opts.map((_,k)=>k);
  $('#quiz').innerHTML=`<span class="qk">Soru ${i+1} / ${qs.length} · ${esc(q.kind||QK[q.type])}</span>${pips}<h2 lang="en">${q.type==='tfng'?'<span class="mut" style="font-size:14px;display:block;margin-bottom:4px">Bu ifade metne göre doğru mu?</span>':''}${esc(q.q)}</h2>
  <div class="qo ${q.type==='tfng'?'tf':''}" lang="en">${opts.map((k,j)=>{const cls=v==null?'':(k===q.a?'ok':(k===v?'no':''));return `<button class="${cls}" data-o="${k}" ${v!=null?'disabled':''}>${q.type==='tfng'?esc(TFL[k]):`<kbd>${'ABCDE'[j]}</kbd><span>${esc(q.opts[k])}</span>`}</button>`}).join('')}</div>
  ${v!=null?`<div class="why"><b>${v===q.a?'Doğru · +5 XP':'Doğru cevap: '+esc(q.type==='tfng'?TFL[q.a]:'ABCDE'[q.a]+') '+q.opts[q.a])}</b>${esc(q.why||'')}</div><div class="row" style="justify-content:space-between;margin-top:14px;flex-wrap:wrap;gap:8px"><button class="btn btn-ghost btn-sm" data-ev>${ic('search')}Kanıtı metinde göster</button><button class="btn btn-p" data-qn>${i===qs.length-1?'Sonucu gör':'Sıradaki soru'}${ic('arrow')}</button></div>`:`<p class="note2" style="margin:12px 0 0">Cevabı metinden bul; her doğru +5 XP.</p>`}`;
}
function answer(raw){
  const i=Math.min(QS.i,QS.a.qs.length-1),q=QS.a.qs[i];if(QS.ans[i]!=null)return;
  const v=q.type==='tfng'?raw:+raw;QS.ans[i]=v;const ok=v===q.a;ok?KA.sfx.ok():KA.sfx.bad();if(ok)KA.addXp(5);
  const d=DONE();d[QS.a.id]={sc:QS.a.qs.filter((x,k)=>QS.ans[k]===x.a).length,n:QS.a.qs.length,t:Date.now(),type:QS.a.type,title:QS.a.title,ans:QS.ans};KA.store.set('ka_dergi_done',d);
  drawQuiz();if(!ok)showEv(q,false);
}
async function play(){
  const b=$('#play');if(PL.on){PL.tok++;PL.on=false;KA.stopSpeak();document.querySelectorAll('#body .sn.say').forEach(e=>e.classList.remove('say'));b.innerHTML=ic('sound')+'Dinle';return}
  const tok=++PL.tok;PL.on=true;b.innerHTML=ic('x')+'Durdur';
  const P=[...document.querySelectorAll('#body p')];
  for(const p of P){if(tok!==PL.tok)return;const ss=p.querySelectorAll('.sn');ss.forEach(e=>e.classList.add('say'));await KA.speakP(p.textContent,.95);ss.forEach(e=>e.classList.remove('say'));}
  if(tok===PL.tok){PL.on=false;const bb=$('#play');if(bb)bb.innerHTML=ic('sound')+'Dinle'}
}

/* ---------- Yönlendirme ---------- */
function open_(type,title,q,isOwn){
  if(!T[type])return;const id=idOf(type,title);
  sessionStorage.setItem('ka_dg_q:'+id,JSON.stringify({type,title,q:q||''}));
  location.hash=id;
}
function route(){
  KA.closeLookup&&KA.closeLookup();KA.stopSpeak();PL.tok++;PL.on=false;
  const id=decodeURIComponent(location.hash.slice(1));
  if(!id){GEN=null;return list()}
  const a=ARTS()[id];if(a)return reader(a);
  let m=null;try{m=JSON.parse(sessionStorage.getItem('ka_dg_q:'+id)||'null')}catch(e){}
  if(!m){const [type,...r]=id.split('--');const all=Object.entries(SEED).flatMap(([t,L])=>L.map(x=>({type:t,title:x[0]})));m=all.find(x=>idOf(x.type,x.title)===id)||((DAY()||{}).items||[]).find(x=>idOf(x.type,x.title)===id)}
  if(!m){location.hash='';return}
  if(GEN&&GEN.id===id)return drawGen(m.type,m.title);
  generate(m.type,m.title,m.q);
}
document.addEventListener('click',e=>{
  const t=e.target;
  const tk=t.closest('#body .tk');if(tk&&QS){const w=tk.dataset.w.toLowerCase(),g=QS.G[w]||QS.G[w.replace(/(ies)$/,'y')]||QS.G[w.replace(/(es|s|ed|ing|ly)$/,'')];const s=(tk.closest('.sn')||{}).textContent||'';KA.lookup(tk.dataset.w,Object.assign({anchor:tk,context:s},g?{tr:g.tr,syn:g.syn}:{}));return}
  const f=t.closest('[data-f]');if(f){FILTER=f.dataset.f;KA.store.set('ka_dergi_f',FILTER);list();return}
  const op=t.closest('[data-open]');if(op){e.preventDefault();const [type,title,q]=op.dataset.open.split('|');open_(type,title,q);return}
  const hr=t.closest('[data-id]');if(hr){location.hash=hr.dataset.id;return}
  if(t.closest('[data-day]')){e.preventDefault();forceDay();return}
  if(t.closest('[data-retry]')){GEN=null;route();return}
  if(t.closest('[data-redo]')){e.preventDefault();if(!QS)return;const a=QS.a;const A=ARTS();delete A[a.id];KA.store.set('ka_dergi_art',A);sessionStorage.setItem('ka_dg_q:'+a.id,JSON.stringify({type:a.type,title:a.topic||a.title,q:''}));route();return}
  if(t.closest('#play')){play();return}
  if(t.closest('[data-goq]')){$('#quiz').scrollIntoView({behavior:'smooth',block:'start'});return}
  const o=t.closest('[data-o]');if(o&&QS){answer(o.dataset.o);return}
  if(t.closest('[data-qn]')){QS.i++;document.querySelectorAll('#body .sn.ev').forEach(x=>x.classList.remove('ev'));drawQuiz();if(QS.i>=QS.a.qs.length&&QS.a.qs.every((q,k)=>QS.ans[k]===q.a))KA.sfx.win&&KA.sfx.win();return}
  if(t.closest('[data-ev]')){const q=QS.a.qs[Math.min(QS.i,QS.a.qs.length-1)];if(!showEv(q,true))KA.toast('Kanıt cümlesi metinde bulunamadı.');return}
  if(t.closest('[data-again]')){QS.ans={};QS.i=0;const d=DONE();if(d[QS.a.id])delete d[QS.a.id].ans;KA.store.set('ka_dergi_done',d);drawQuiz();$('#quiz').scrollIntoView({behavior:'smooth'});return}
  if(t.closest('[data-review]')){QS.i=0;QS.rev=1;drawQuiz();return}
  const tm=t.closest('[data-term]');if(tm&&QS){const x=QS.a.terms[+tm.dataset.term];const r=KA.addUnknown(x.en,x.tr,{s:''});tm.disabled=true;tm.textContent='Listende';KA.toast(r===true?'“'+x.en+'” Bilmediklerim listesine eklendi.':'Bu kelime zaten listende.');return}
});
async function forceDay(){const d=KA.store.get('ka_dergi_day',null);if(d&&d.d===today())KA.store.del('ka_dergi_day');DAYBUSY=false;
  if(!KA.aiCanSearch()){KA.toast('Bağlı yapay zekân web araması yapamıyor.');return}
  await loadDay()}
addEventListener('hashchange',route);

route();
if(KA.aiOwn())loadDay();
})();
