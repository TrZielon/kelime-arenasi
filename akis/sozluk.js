/* Pharos · AKIŞ · Sözlük — arama ve içerik üretimi eski sözlükle aynı; arayüz Akış diliyle sıfırdan */
(function(){
'use strict';
const {$,esc}=KA;const ic=KA.ic;const HOME='/akis/';
let DIR='auto',SEQ=0,LAST=null,LANG=KA.store.raw('ka_dict_lang','tr')==='en'?'en':'tr',DEFW='',DEFPEND='';
const CACHE=KA.store.get('ka_dict',{})||{};
const saveCache=()=>{const k=Object.keys(CACHE);if(k.length>300)k.sort((a,b)=>CACHE[a].t-CACHE[b].t).slice(0,k.length-250).forEach(x=>delete CACHE[x]);KA.store.set('ka_dict',CACHE)};
let REC=KA.store.get('ka_dict_rec',[])||[];
const SYS=`Sen BUEPT düzeyindeki öğrenciler için İngilizce-Türkçe bağlam sözlüğü yazarısın. Girdide bir kelime ya da kalıp ve arama yönü var. Doğru, güncel ve doğal dil kullan; uydurma anlam ya da örnek yazma.
YALNIZCA geçerli JSON döndür:
{"yon":"en-tr" ya da "tr-en","kelime":"aranan ifadenin sözlük biçimi","ipa":"İngilizce kelimenin IPA okunuşu (TR→EN aramada en yaygın karşılığın okunuşu)","tur":"isim / fiil / sıfat / zarf / kalıp","anlamlar":[{"karsilik":"hedef dildeki karşılık","tur":"kelime türü","not":"hangi bağlamda kullanıldığını anlatan kısa Türkçe açıklama"}],"ornekler":[{"en":"İngilizce cümle","tr":"doğal Türkçe çevirisi","en_vurgu":"İngilizce cümlede kelimenin geçtiği biçim, birebir","tr_vurgu":"Türkçe cümlede karşılığın geçtiği biçim, birebir"}],"es":["İngilizce eş anlamlılar"],"zit":["İngilizce zıt anlamlılar"],"kaliplar":[{"en":"sık kullanılan İngilizce kalıp ya da eşdizimlilik","tr":"Türkçesi"}],"aile":[{"en":"aynı kökten kelime","tur":"tür","tr":"Türkçesi"}]}
Sayılar: anlamlar 2-6 (en yaygından aza), ornekler 7 (farklı anlamları ve akademik, haber ve günlük kullanımı kapsasın, 10-24 kelime), es en fazla 6, zit en fazla 4, kaliplar 3-6, aile en fazla 5. Yoksa boş dizi. Arama yanlış yazılmışsa doğru biçimini "kelime" alanına yaz.`;
const trChars=/[çğıöşüÇĞİÖŞÜ]/;
function guessDir(q){if(DIR!=='auto')return DIR;if(trChars.test(q))return 'tr';const s=KA.findWord&&KA.findWord(q.toLowerCase());if(s)return 'en';return /^[a-z' -]+$/i.test(q)?'en':'tr'}
function mark(text,needle){const t=esc(text||'');if(!needle)return t;const n=esc(needle).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');try{return t.replace(new RegExp(n,'i'),m=>`<mark>${m}</mark>`)}catch(e){return t}}
function drawRec(){$('#rec').innerHTML=REC.length?'<span class="rl">Son aramalar</span>'+REC.slice(0,8).map(r=>`<button data-q="${esc(r)}">${esc(r)}</button>`).join(''):''}
function skeleton(q){$('#out').innerHTML=`<div class="res in"><section class="wcard"><h2 class="hw">${esc(q)}</h2><p class="wait"><span class="ka-spin"></span> Anlamlar ve örnek cümleler hazırlanıyor…</p>${'<div class="skel"></div>'.repeat(6)}</section></div>`}
async function search(raw,dirOverride){
  const q=String(raw||'').trim().replace(/\s+/g,' ');if(!q)return;
  $('#q').value=q;const dir=dirOverride||guessDir(q),key=dir+':'+q.toLowerCase();
  REC=[q,...REC.filter(x=>x.toLowerCase()!==q.toLowerCase())].slice(0,20);KA.store.set('ka_dict_rec',REC);drawRec();
  try{history.replaceState(null,'','#'+encodeURIComponent(q))}catch(e){}
  const my=++SEQ;
  if(CACHE[key])return render(CACHE[key].d,q);
  skeleton(q);
  const r=await KA.askJ(SYS,`ARAMA: ${q}\nYÖN: ${dir==='tr'?'Türkçe → İngilizce':'İngilizce → Türkçe'}`,{tier:'quick',ms:45000});
  if(my!==SEQ)return;
  const d=r.json;
  if(!d||!Array.isArray(d.anlamlar)||!d.anlamlar.length){$('#out').innerHTML=`<div class="empty in"><span class="stk s-bad">Bulunamadı</span><h2>Sonuç getirilemedi.</h2><p>${esc(r.err||'Bu ifade için anlam bulunamadı.')}</p><button class="pill yes" data-retry="${esc(q)}">Tekrar dene</button></div>`;return}
  d.yon=d.yon||(dir==='tr'?'tr-en':'en-tr');
  CACHE[key]={d,t:Date.now()};saveCache();render(d,q);
}
function render(d,q){
  LAST=d;const en=d.yon!=='tr-en',head=d.kelime||q,enWord=en?head:((d.anlamlar[0]||{}).karsilik||'');
  const L=(a,n)=>(Array.isArray(a)?a:[]).filter(Boolean).slice(0,n);
  const inList=enWord&&KA.findWord&&KA.findWord(String(enWord).toLowerCase());
  $('#out').innerHTML=`<div class="res in"><section class="wcard">
    <div class="wtop"><span class="stk s-dir">${en?'EN → TR':'TR → EN'}</span>${d.tur?`<span class="stk s-pos">${esc(d.tur)}</span>`:''}</div>
    <h2 class="hw">${esc(head)}</h2>${d.ipa?`<div class="ipa">/${esc(String(d.ipa).replace(/^\/|\/$/g,''))}/</div>`:''}
    <div class="acts"><button class="pill" data-say="${esc(enWord)}">${ic('sound')}Dinle</button>${enWord?(inList?`<span class="pill ghost">Listende var</span>`:`<button class="pill yes" data-add>${ic('plus')}Bilmediklerime ekle</button>`):''}</div>
    ${enWord?`<div class="lang" role="tablist" aria-label="Açıklama dili"><button type="button" role="tab" data-lang="tr" class="${LANG==='tr'?'on':''}">Türkçe anlamlar</button><button type="button" role="tab" data-lang="en" class="${LANG==='en'?'on':''}">İngilizce açıklama</button></div>`:''}
    <div id="defs" class="defs" ${LANG==='en'&&enWord?'':'hidden'}></div>
    <div class="senses" id="trs" ${LANG==='en'&&enWord?'hidden':''}>${L(d.anlamlar,6).map((s,i)=>`<div class="sense" style="--r:${i%2?.5:-.5}deg"><span class="n">${i+1}</span><div><b>${esc(s.karsilik||'')}</b>${s.tur?`<span class="tg">${esc(s.tur)}</span>`:''}${s.not?`<span class="nt">${esc(s.not)}</span>`:''}</div>${!en&&s.karsilik?`<button class="say" data-say="${esc(s.karsilik)}" aria-label="Dinle">${ic('sound')}</button>`:''}</div>`).join('')}</div>
  </section>
  ${L(d.ornekler,8).length?`<section class="blk"><h3>Bağlam içinde</h3><div class="exs">${L(d.ornekler,8).map(o=>`<div class="ex"><div class="en">${mark(o.en,o.en_vurgu)}<button class="say sm" data-say="${esc(o.en)}" aria-label="Cümleyi dinle">${ic('sound')}</button></div><div class="tr">${mark(o.tr,o.tr_vurgu)}</div></div>`).join('')}</div></section>`:''}
  <div class="side">
    ${L(d.es,6).length?`<section class="blk b-syn"><h3>Eş anlamlılar</h3><div class="chips">${L(d.es,6).map((w,i)=>`<button class="stk" style="--r:${(i%2?2:-2)}deg" data-q="${esc(w)}" data-d="en">${esc(w)}</button>`).join('')}</div></section>`:''}
    ${L(d.zit,4).length?`<section class="blk b-ant"><h3>Zıt anlamlılar</h3><div class="chips">${L(d.zit,4).map((w,i)=>`<button class="stk" style="--r:${(i%2?-2:2)}deg" data-q="${esc(w)}" data-d="en">${esc(w)}</button>`).join('')}</div></section>`:''}
    ${L(d.kaliplar,6).length?`<section class="blk b-kal"><h3>Kalıplar</h3>${L(d.kaliplar,6).map(k=>`<div class="kal"><b>${esc(k.en)}</b><span>${esc(k.tr)}</span></div>`).join('')}</section>`:''}
    ${L(d.aile,5).length?`<section class="blk b-fam"><h3>Kelime ailesi</h3>${L(d.aile,5).map(k=>`<a class="kal" href="#" data-q="${esc(k.en)}" data-d="en"><b>${esc(k.en)} <small>${esc(k.tur||'')}</small></b><span>${esc(k.tr||'')}</span></a>`).join('')}</section>`:''}
  </div></div>`;
  DEFPEND=enWord||'';if(enWord&&LANG==='en')loadDefs(enWord);
}
const DEFSYS=`Sen öğrenci sözlükleri için sade İngilizce tanımlar yazan bir sözlük yazarısın. Tanımları kendi cümlelerinle yaz; hiçbir sözlükten alıntı yapma. Verilen İngilizce kelime ya da kalıp için öğrencinin anlayacağı sade İngilizceyle tanımlar yaz. Her anlam için CEFR düzeyi ve 1-2 doğal örnek cümle ver. Uydurma anlam yazma.
YALNIZCA geçerli JSON döndür: {"entries":[{"hw":"kelime","pos":"noun / verb / adjective / adverb / phrasal verb / idiom","ipa":"IPA","senses":[{"gw":"KISA ANLAM BAŞLIĞI (büyük harf, İngilizce)","lvl":"A1-C2","def":"English definition","ex":["example sentence"]}]}]}
Anlam sayısı 2-6, en yaygından aza.`;
async function loadDefs(w){
  const box=$('#defs');if(!box)return;
  const k='def2:'+w.toLowerCase().trim();DEFW=w;
  if(CACHE[k])return drawDefs(CACHE[k].d,w);
  box.innerHTML=`<p class="wait"><span class="ka-spin"></span> İngilizce açıklamalar yazılıyor…</p>${'<div class="skel"></div>'.repeat(3)}`;
  let d=null;
  if(!d){const r=await KA.askJ(DEFSYS,'KELİME: '+w,{tier:'quick',ms:30000});if(r.json&&Array.isArray(r.json.entries)&&r.json.entries.length)d={src:'ai',entries:r.json.entries}}
  if(DEFW!==w||!$('#defs'))return;
  if(!d){$('#defs').innerHTML=`<p class="wait">İngilizce açıklama şu an yazılamadı. <a href="#" data-defre="${esc(w)}">Tekrar dene</a></p>`;return}
  CACHE[k]={d,t:Date.now()};saveCache();drawDefs(d,w);
}
function drawDefs(d,w){
  const box=$('#defs');if(!box)return;
  const src='Açıklamalar yapay zekâ tarafından yazıldı; nadiren hata olabilir.';
  let n=0;
  box.innerHTML=(d.entries||[]).slice(0,5).map(e=>`<div class="dent"><h4><b>${esc(e.hw||w)}</b>${e.pos?`<i>${esc(e.pos)}</i>`:''}${e.ipa?`<span class="ipa">/${esc(String(e.ipa).replace(/^\/|\/$/g,''))}/</span>`:''}</h4>${(e.senses||[]).slice(0,10).map(s=>`<div class="dsn"><span class="n">${++n}</span><div class="df">${s.lvl?`<span class="lv">${esc(s.lvl)}</span>`:''}${s.gw?`<span class="gw">${esc(String(s.gw).toUpperCase())}</span>`:''}${KA.tokens(s.def||'')}</div>${(s.ex||[]).length?`<ul>${s.ex.slice(0,3).map(x=>`<li>${KA.tokens(x)}<button class="say" data-say="${esc(x)}" aria-label="Örneği dinle">${ic('sound')}</button></li>`).join('')}</ul>`:''}</div>`).join('')}</div>`).join('')+`<p class="dsrc">${src} Açıklamadaki bir kelimeye dokunarak onu da arayabilirsin.</p>`;
}
$('#sic').innerHTML=ic('search');
$('#sf').onsubmit=e=>{e.preventDefault();search($('#q').value)};
document.addEventListener('click',e=>{
  const t=e.target;
  const lg=t.closest('[data-lang]');if(lg){LANG=lg.dataset.lang;KA.store.set('ka_dict_lang',LANG);document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('on',b===lg));const a=$('#defs'),b=$('#trs');if(a)a.hidden=LANG!=='en';if(b)b.hidden=LANG==='en';if(LANG==='en'&&DEFPEND&&DEFW!==DEFPEND)loadDefs(DEFPEND);return}
  const dr0=t.closest('[data-defre]');if(dr0){e.preventDefault();DEFW='';loadDefs(dr0.dataset.defre);return}
  const tk=t.closest('#defs .tk');if(tk){search(tk.dataset.w,'en');scrollTo({top:0,behavior:'smooth'});return}
  const dr=t.closest('[data-dir]');if(dr){DIR=dr.dataset.dir;document.querySelectorAll('[data-dir]').forEach(b=>b.classList.toggle('on',b===dr));return}
  const q=t.closest('[data-q]');if(q){e.preventDefault();search(q.dataset.q,q.dataset.d);scrollTo({top:0,behavior:'smooth'});return}
  const tk2=t.closest('.ex .tk');if(tk2){KA.lookup(tk2.dataset.w,{anchor:tk2});return}
  const rt=t.closest('[data-retry]');if(rt){search(rt.dataset.retry);return}
  if(t.closest('[data-add]')&&LAST){const btn=t.closest('[data-add]');const en=LAST.yon!=='tr-en',w=en?(LAST.kelime||$('#q').value):(LAST.anlamlar[0]||{}).karsilik,tr=en?LAST.anlamlar.slice(0,2).map(s=>s.karsilik).join(', '):(LAST.kelime||$('#q').value);
    const ex=(LAST.ornekler||[])[0]||{};const r=KA.addUnknown(w,tr,{s:ex.en||'',st:ex.tr||'',syn:(LAST.es||[]).slice(0,4)});KA.toast(r==='var'?'Bu kelime zaten listende.':r?'“Bilmediklerim” listesine eklendi.':'Eklenemedi.');if(r)btn.outerHTML='<span class="pill ghost">Eklendi</span>';return}
  const s=t.closest('[data-say]');if(s&&s.dataset.say)KA.speak(s.dataset.say);
});
$('#top').innerHTML=`<a class="lx" href="${HOME}" aria-label="Akışa dön"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></a><span class="stk s-title">Sözlük</span><span></span>`;drawRec();
const h=decodeURIComponent(location.hash.slice(1)||'');
if(h)search(h);else $('#out').innerHTML=`<div class="empty start in"><h2>BUEPT'te sık çıkanlarla başla</h2><div class="chips big">${['undermine','account for','albeit','prevalent','in terms of','consequently','gözetim'].map((w,i)=>`<button class="stk" style="--r:${[-3,2,-1,3,-2,1,-3][i]}deg" data-q="${w}">${w}</button>`).join('')}</div></div>`;
setTimeout(()=>{if(!h)$('#q').focus()},100);
})();
