/* Pharos · AKIŞ · Dinle & Konuş — mantık eski sayfayla aynı; kabuk ve görsel dil Akış */
(function(){
'use strict';
const {$,esc}=KA;const ic=KA.ic;
const I={
  ear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8.5a6 6 0 1 1 12 0c0 3-2 4.2-3 5.5-.9 1.2-.9 2.4-1.6 3.6A3 3 0 0 1 8 16"/><path d="M10 8.5a2 2 0 1 1 4 0c0 1.2-1 1.7-1.5 2.3"/></svg>',
  mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  stop:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="7" width="10" height="10" rx="2"/></svg>',
  pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></svg>',
  hash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 9h14M5 15h14M10 4 8 20M16 4l-2 16"/></svg>',
  lec:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h18v11H3zM8 21l4-6 4 6"/><path d="M7 8h6M7 11h9"/></svg>',
  vid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/></svg>',
  pairs:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h11M11 3l4 4-4 4M20 17H9M13 13l-4 4 4 4"/></svg>',
  pen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h6M14.5 4.5l5 5L9 20H4v-5z"/></svg>',
  turtle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15c0-4 3.5-7 8-7s8 3 8 7z"/><path d="M6 15l-1 3M18 15l1 3M20 13h2"/></svg>'
};
/* ---------- Hazır kelime bankası (listen yoksa) ---------- */
const BANK=[
['analyse','analiz etmek','Researchers analyse the data carefully before drawing any conclusions.'],['significant','önemli, kayda değer','There has been a significant increase in the number of online students.'],['evidence','kanıt','There is little evidence that the new method improves learning.'],['approach','yaklaşım','This approach has been criticised by several economists.'],['consequence','sonuç','Climate change will have serious consequences for coastal cities.'],['environment','çevre','Children learn faster in a supportive environment.'],['thoroughly','baştan sona, iyice','The committee thoroughly examined every proposal.'],['although','-e rağmen','Although the results were promising, the study was quite small.'],['through','içinden, aracılığıyla','Knowledge is passed on through stories and songs.'],['thought','düşünce','The idea was the result of years of careful thought.'],['determine','belirlemek','Genes partly determine how tall a person will become.'],['decline','düşüş; azalmak','The population of the village has declined since the factory closed.'],['assume','varsaymak','We cannot simply assume that all students have internet access.'],['crucial','kritik','Sleep plays a crucial role in memory.'],['phenomenon','olgu','Migration is not a new phenomenon.'],['vehicle','araç, taşıt','Electric vehicles are becoming cheaper every year.'],['whether','-ip -mediği','It is unclear whether the policy will work.'],['wealthy','varlıklı','Wealthy countries produce most of the world’s emissions.'],['comfortable','rahat','Many people feel comfortable sharing their data online.'],['vegetable','sebze','Fresh vegetables are expensive in winter.'],['particularly','özellikle','The effect was particularly strong among young adults.'],['nevertheless','yine de','The task was difficult; nevertheless, most students finished it.'],['hypothesis','hipotez','The experiment was designed to test this hypothesis.'],['sufficient','yeterli','There was not sufficient time to complete the survey.'],['beneficial','faydalı','Regular exercise is beneficial for both body and mind.'],['acquire','edinmek','Children acquire language without formal teaching.'],['achieve','başarmak','The team achieved its goals ahead of schedule.'],['research','araştırma','Recent research suggests that bilingualism delays memory loss.'],['architecture','mimari','The city is famous for its Ottoman architecture.'],['psychology','psikoloji','Psychology studies how people think and behave.'],['knowledge','bilgi','Scientific knowledge grows by questioning old ideas.'],['island','ada','Few people live on the island all year round.'],['debt','borç','Many graduates start their careers in debt.'],['receipt','fiş, makbuz','Keep the receipt in case you need to return the item.'],['colleague','iş arkadaşı','She discussed the findings with her colleagues.'],['schedule','program, takvim','The new schedule leaves little time for revision.'],['entrepreneur','girişimci','Young entrepreneurs often struggle to find investors.'],['hierarchy','hiyerarşi','Traditional companies have a strict hierarchy.'],['wonder','merak etmek','Scientists wonder why some animals live so long.'],['wander','dolaşmak','Tourists wander through the narrow streets of the old town.'],['live','yaşamak','Most people now live in cities.'],['leave','ayrılmak','Many young people leave their villages to find work.'],['walk','yürümek','It takes ten minutes to walk to the library.'],['work','çalışmak','Remote work has changed office life.'],['three','üç','The study lasted three years.'],['tree','ağaç','An old oak tree stands in the middle of the campus.'],['vary','değişmek','Prices vary from one region to another.'],['very','çok','The lecture was very informative.']
].map(([en,tr,s])=>({en,tr,s}));
const PAIRS=[
['ship','sheep','/ɪ/ kısa · /iː/ uzun','Kısa “i” ağzı biraz gevşek, uzun “ii” gülümser gibi ve daha uzun.'],['live','leave','/ɪ/ · /iː/','“leave” uzun ii ile söylenir.'],['full','fool','/ʊ/ · /uː/','“fool” dudaklar daha yuvarlak ve ses daha uzun.'],['bad','bed','/æ/ · /e/','“bad” için ağzı “a” ile “e” arası, daha geniş aç.'],['cap','cup','/æ/ · /ʌ/','“cup” kısa ve Türkçe “a”ya yakın.'],['think','sink','/θ/ · /s/','“th” için dil ucu dişlerin arasında, hava üfle.'],['three','tree','/θ/ · /t/','“three” dil dişlerin arasında, “t” gibi patlatma.'],['then','den','/ð/ · /d/','“then” titreşimli th: dil dişlerin arasında.'],['vest','west','/v/ · /w/','“v” üst dişler alt dudağa değer; “w” dudaklar yuvarlak.'],['vine','wine','/v/ · /w/','“wine” dudaklar yuvarlanır, dişler dudağa değmez.'],['walk','work','/ɔː/ · /ɜː/','“work” Türkçe “ö”ye yakın ve r hafif.'],['law','low','/ɔː/ · /əʊ/','“low” sonunda “u”ya kayar: “lou”.'],['hat','hut','/æ/ · /ʌ/','“hut” kısa, Türkçe “a” gibi.'],['pull','pool','/ʊ/ · /uː/','“pool” uzun uu.'],['sit','seat','/ɪ/ · /iː/','“seat” uzun ii.'],['fan','van','/f/ · /v/','“van” titreşimli, boğazında titreşim hisset.'],['light','right','/l/ · /r/','“r” için dil hiçbir yere değmez.'],['wet','vet','/w/ · /v/','“vet” dişler dudağa değer.'],['thin','tin','/θ/ · /t/','“thin” dil dişlerin arasında.'],['heart','hurt','/ɑː/ · /ɜː/','“hurt” Türkçe “ö”ye yakın.']
].map(([a,b,ipa,tip])=>({a,b,ipa,tip}));

/* ---------- Durum ---------- */
const CFG=Object.assign({mode:'dict',unit:'word',src:'',rate:1},KA.store.get('ka_dinle',{})||{});if(CFG.mode==='ted')CFG.mode='conv';if(!['dict','speak','pairs','nums','lec','conv'].includes(CFG.mode))CFG.mode='dict';
const save=()=>KA.store.set('ka_dinle',CFG);
const ROUND=10;
let SES=null,REC=null,MR=null,ownUrl='';
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;

function packs(){try{return KA.listPacks().filter(p=>(p.items||p.words||[]).length)}catch(e){return []}}
function srcItems(){
  let items=[];
  if(CFG.src&&CFG.src!=='bank'){const p=KA.getPack(CFG.src);if(p){KA.normPack(p);items=p.items.filter(x=>x.en&&/[a-z]/i.test(x.en)).map(x=>({en:x.en.trim(),tr:x.tr||'',s:x.s||''}))}}
  if(!items.length)items=BANK.slice();
  return items;
}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function newSession(again){
  let list;
  if(CFG.mode==='lec'||CFG.mode==='conv'){SES=null;return draw()}
  stopPlayer();
  if(CFG.mode==='nums')list=Array.from({length:ROUND},(_,i)=>NUMGEN[(i+Math.floor(Math.random()*NUMGEN.length))%NUMGEN.length]());
  else if(CFG.mode==='pairs')list=shuffle(PAIRS).slice(0,ROUND).map(p=>({...p,ans:Math.random()<.5?p.a:p.b}));
  else{
    let it=again&&again.length?again:srcItems();
    if(CFG.unit==='sent'){let w=it.filter(x=>x.s);if(w.length<3)w=BANK;it=w}
    list=shuffle(it).slice(0,ROUND);
  }
  SES={list,i:0,ok:0,streak:0,best:0,miss:[],done:false,state:'ask'};
  draw();
}
/* ---------- Karşılaştırma ---------- */
const norm=s=>String(s||'').toLowerCase().replace(/[’‘`]/g,"'").replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
// harf düzeyi fark (yazılan → doğru)
function charDiff(got,want){
  const a=got,b=want,m=a.length,n=b.length,d=Array.from({length:m+1},()=>new Array(n+1).fill(0));
  for(let i=0;i<=m;i++)d[i][0]=i;for(let j=0;j<=n;j++)d[0][j]=j;
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  const out=[];let i=m,j=n;
  while(i>0||j>0){
    if(i>0&&j>0&&a[i-1]===b[j-1]&&d[i][j]===d[i-1][j-1]){out.push(['g',b[j-1]]);i--;j--}
    else if(i>0&&j>0&&d[i][j]===d[i-1][j-1]+1){out.push(['m',b[j-1]]);out.push(['r',a[i-1]]);i--;j--}
    else if(j>0&&d[i][j]===d[i][j-1]+1){out.push(['m',b[j-1]]);j--}
    else{out.push(['r',a[i-1]]);i--}
  }
  return out.reverse().map(([k,c])=>`<span class="${k}">${c===' '?'&nbsp;':esc(c)}</span>`).join('');
}
// kelime düzeyi hizalama: hedefteki her kelime bulundu mu?
function wordAlign(heard,target){
  const H=norm(heard).split(' ').filter(Boolean),T=target.split(/\s+/).filter(Boolean),Tn=T.map(norm);
  const m=H.length,n=T.length,L=Array.from({length:m+1},()=>new Array(n+1).fill(0));
  const eq=(h,t)=>h===t||(t.length>4&&lev(h,t)<=1);
  for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)L[i][j]=eq(H[i],Tn[j])?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  const ok=new Array(n).fill(false);let i=0,j=0;
  while(i<m&&j<n){if(eq(H[i],Tn[j])){ok[j]=true;i++;j++}else if(L[i+1][j]>=L[i][j+1])i++;else j++}
  const cnt=Tn.filter(Boolean).length||1;
  return {html:T.map((w,k)=>`<span class="wd ${ok[k]?'g':'r'}">${esc(w)}</span>`).join(' '),score:ok.filter((v,k)=>v&&Tn[k]).length/cnt};
}
/* ---------- Çizim ---------- */
const MODES=[['dict','Dinle ve yaz',"Sesi duy, kelimeyi ya da cümleyi yaz",I.pen],['speak','Sesli oku','Kelimeyi söyle, telaffuz puanını gör',I.mic],['pairs','Ses ayrımı','ship mi sheep mi? Benzer sesleri ayırt et',I.pairs],['nums','Sayılar','Yıl, fiyat, saat, tarih ve isim diktesi',I.hash,1],['lec','Ders salonu','Ders dinle, not al, soruları çöz',I.lec,1],['conv','Kampüs sohbeti','Öğrenci ve hocanın konuşmasını dinle, soruları çöz','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 9a5 5 0 0 0-10 0c0 1.2.4 2.3 1.1 3.1L4 15l3-1a5 5 0 0 0 7-5z"/><path d="M10 15.5A5 5 0 0 0 19 18l1 2.5-2.9-1A5 5 0 0 1 15 10"/></svg>',1],['kon','Konuşma koçu','Yapay zekâyla konuş: sınav ya da sohbet','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8 11h8M8 14h5"/></svg>',1]];
function drawTop(){
  $('#modes').innerHTML=MODES.map(([k,t,d,svg,nw])=>`<button type="button" class="mode ${CFG.mode===k?'on':''}" data-dm="${k}"><span class="mi">${svg}</span><div><b>${t}${nw?'<em class="nw">Yeni</em>':''}</b><span>${d}</span></div></button>`).join('');
  const ps=packs();
  $('#opts').innerHTML=(['dict','speak'].includes(CFG.mode)?`<span class="olab">Kaynak</span><select id="src" aria-label="Kelime kaynağı"><option value="bank">Temel akademik kelimeler</option>${ps.map(p=>`<option value="${esc(p.id)}" ${CFG.src===p.id?'selected':''}>${esc(p.name||'Liste')} · ${(p.items||p.words||[]).length} kelime</option>`).join('')}</select>
    <div class="seg" role="group" aria-label="Birim"><button data-unit="word" class="${CFG.unit==='word'?'on':''}">Kelime</button><button data-unit="sent" class="${CFG.unit==='sent'?'on':''}">Cümle</button></div>`:'')+
    `<div class="seg" role="group" aria-label="Hız"><button data-rate="0.75" class="${CFG.rate==.75?'on':''}">0.75×</button><button data-rate="1" class="${CFG.rate==1?'on':''}">1×</button><button data-rate="1.2" class="${CFG.rate==1.2?'on':''}">1.2×</button></div>`;
}
function drawSide(){
  const s=SES;const acc=s&&s.i?Math.round(s.ok/Math.max(1,s.i-(s.state==='ask'?0:0))*100):0;
  const tip=CFG.mode==='nums'?'<b>İpucu:</b> Sınavda not almada en çok kaybettiren yer sayılar ve isimlerdir. Rakamla yazabilirsin: 15, 1984, 7:45, $12.99.':CFG.mode==='pairs'?'<b>İpucu:</b> Önce iki kelimeyi ayrı ayrı dinle, sonra soruya geç. Farkı duyamıyorsan hızı 0.75× yap.':CFG.mode==='speak'?'<b>İpucu:</b> Önce doğrusunu dinle, sonra mikrofona bas ve net, normal hızda söyle. Puan, telefonun seni hangi kelime olarak duyduğuna göre hesaplanır.':'<b>İpucu:</b> Takıldığında “Yavaş” düğmesiyle tekrar dinle. İpucu harf sayısını ve ilk harfi gösterir. Enter ile kontrol edip sonrakine geçebilirsin.';
  $('#side').innerHTML=`<h3>Bu tur</h3><div class="stats"><div class="stat"><b>${s?s.ok:0}/${s?s.list.length:0}</b><span>Doğru</span></div><div class="stat"><b>${s?s.streak:0}</b><span>Seri</span></div><div class="stat"><b>${s&&s.i?Math.round(s.ok/s.i*100):0}%</b><span>Başarı</span></div></div>
  <h3>Tekrar çalışılacaklar</h3><div class="miss">${s&&s.miss.length?s.miss.map(m=>`<div>${esc(m.en)} <span>${esc(m.why||'')}</span><button class="say2" data-say="${esc(m.say||m.en)}" aria-label="Dinle">${ic('sound')}</button></div>`).join(''):'<p class="mut" style="margin:0;font-size:13.5px">Hata yaptığın kelimeler burada toplanır.</p>'}</div>
  <div class="tips">${tip}</div>`;
}
function cur(){return SES.list[SES.i]}
function say(t,r){KA.speak(t,(r||1)*CFG.rate);const d=document.getElementById('deck');if(d){d.classList.add('playing');clearTimeout(say.t);say.t=setTimeout(()=>{const e=document.getElementById('deck');e&&e.classList.remove('playing')},Math.min(9000,500+String(t).length*70/((r||1)*CFG.rate)))}}
// oturuma dokununca odak düzenine geç (başlık küçülür, alt menü gizlenir, cevap çubuğu sabitlenir)
document.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('#stage'))document.body.classList.add('dfocus')},true);
document.addEventListener('focusin',e=>{if(e.target.closest&&e.target.closest('#stage'))document.body.classList.add('dfocus')});
function draw(){
  drawTop();
  document.body.dataset.long=(CFG.mode==='lec'||CFG.mode==='conv')?'1':'';
  if(CFG.mode==='lec'||CFG.mode==='conv')return drawLec();
  drawSide();
  $('#bar').style.width=(SES?Math.round(SES.i/SES.list.length*100):0)+'%';
  if(SES.done)return drawEnd();
  ({dict:drawDict,speak:drawSpeak,pairs:drawPairs,nums:drawNums})[CFG.mode]();
}
const segsHTML=()=>SES.list.map((_,k)=>`<i class="${SES.r&&SES.r[k]===1?'ok':SES.r&&SES.r[k]===0?'no':''}${k===SES.i?' cur':''}"></i>`).join('');
const head=t=>`<div class="hud"><div class="segs2" id="segs2" aria-label="İlerleme ${SES.i+1} / ${SES.list.length}">${segsHTML()}</div><div class="hrow"><span class="htask">${t}</span><span class="hsc" id="hsc"><b>${SES.ok}</b> doğru<em>·</em><b>${SES.streak}</b> seri<em>·</em>${SES.i+1}/${SES.list.length}</span></div></div>`;
function hudUp(){const g=document.getElementById('segs2');if(g)g.innerHTML=segsHTML();const h=document.getElementById('hsc');if(h)h.innerHTML=`<b>${SES.ok}</b> doğru<em>·</em><b>${SES.streak}</b> seri<em>·</em>${SES.i+1}/${SES.list.length}`}
/* ---------- 1. Dinle ve yaz ---------- */
function drawDict(){
  const x=cur(),sent=CFG.unit==='sent',T=sent?x.s:x.en;
  $('#stage').innerHTML=head(sent?'Duyduğun cümleyi yaz':'Duyduğun kelimeyi yaz')+`<div class="center-col">
    <div class="deck" id="deck"><div class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><button class="bigplay" id="play" aria-label="Dinle">${ic('sound')}</button>
    <div class="minis"><button class="btn btn-ghost btn-sm" id="slow">${I.turtle}Yavaş</button><button class="btn btn-ghost btn-sm" id="hint">İpucu</button></div></div>
    <div class="mask" id="mask"></div>
    <div class="ans">${sent?'<textarea id="in" rows="3" placeholder="Duyduğun cümleyi yaz…" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea>':'<input id="in" placeholder="Kelimeyi yaz…" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">'}</div>
    <div class="dock" id="dock"><div id="fbx"></div><div class="acts2" id="acts"><button class="btn btn-p btn-lg" id="check">${ic('check')}Kontrol et</button><button class="btn btn-ghost" id="skip">Bilmiyorum</button></div></div>
  </div>`;
  const play=r=>{$('#play').classList.remove('pulse');void $('#play').offsetWidth;$('#play').classList.add('pulse');say(T,r)};
  $('#play').onclick=()=>play(1);$('#slow').onclick=()=>play(.7);
  let hl=0;$('#hint').onclick=()=>{hl++;const m=$('#mask');
    if(sent){m.style.letterSpacing='.05em';m.style.fontSize='16px';m.textContent=T.split(/\s+/).map((w,i)=>hl>1&&i===0?w:w.replace(/[A-Za-z]/g,'_')).join(' ')+`  (${T.split(/\s+/).length} kelime)`}
    else m.textContent=T.split('').map((c,i)=>c===' '?' ':(i===0||(hl>1&&i===T.length-1))?c:'_').join('')};
  $('#check').onclick=()=>checkDict(false);$('#skip').onclick=()=>checkDict(true);
  $('#in').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();checkDict(false)}};
  setTimeout(()=>{play(1);try{$('#in').focus({preventScroll:true})}catch(e){}},350);
}
function checkDict(skip){
  if(SES.state!=='ask')return next();
  const x=cur(),sent=CFG.unit==='sent',T=sent?x.s:x.en,got=skip?'':$('#in').value;
  if(!skip&&!norm(got)){$('#in').focus();return}
  let ok,html,why;
  if(sent){const r=wordAlign(got,T);ok=r.score>=.999;html=`<div class="s" style="font-size:17px">${r.html}</div>`;why=Math.round(r.score*100)+'%';if(!ok&&r.score>=.85){ok=true}}
  else{const a=norm(got),b=norm(T),d=lev(a,b);ok=d===0||(b.length>=7&&d===1);html=a===b?'':`<div class="diff">${charDiff(a,b)}</div>`;why=d?'yazım':'';}
  SES.state='done';score(ok,{en:sent?T.split(' ').slice(0,4).join(' ')+'…':T,say:T,why:skip?'bilmiyorum':(sent?why:'yazım')});
  const exact=sent?norm(got)===norm(T):norm(got)===norm(T);
  $('#in').disabled=true;$('#acts').innerHTML=`<button class="btn btn-p btn-lg" id="nx">Sonraki ${ic('arrow')}</button>`;$('#nx').onclick=next;setTimeout(()=>$('#nx').focus(),50);
  $('#fbx').innerHTML=`<div class="fb ${ok?'ok':'bad'}"><h3>${ok?(exact?'Doğru!':'Neredeyse, küçük bir yazım hatası'):skip?'Doğrusu bu':'Tam olmadı'}</h3>
    ${sent?html:`<div class="w">${esc(T)}<button class="say2" data-say="${esc(T)}" aria-label="Dinle">${ic('sound')}</button></div>${html}<div class="tr">${esc(x.tr||'')}</div>${x.s?`<div class="s">${KA.tokens(x.s)} <button class="say2" data-say="${esc(x.s)}" aria-label="Cümleyi dinle">${ic('sound')}</button></div>`:''}`}
    ${sent&&x.tr?`<div class="tr" style="margin-top:8px">Anahtar kelime: <b>${esc(x.en)}</b> · ${esc(x.tr)}</div>`:''}</div>`;
  seeFb();
}
function seeFb(){setTimeout(()=>{if(getComputedStyle(document.getElementById('dock')||document.body).position==='fixed')return;const a=$('#acts');if(a&&a.getBoundingClientRect().bottom>innerHeight-80)a.scrollIntoView({behavior:'smooth',block:'center'})},60)}
/* ---------- 2. Sesli oku ---------- */
function drawSpeak(o={}){
  const x=cur(),sent=o.sent!==undefined?o.sent:CFG.unit==='sent',T=sent?x.s:x.en;
  SES.sent=sent;
  $('#stage').innerHTML=head(sent?'Cümleyi sesli oku':'Kelimeyi sesli oku')+`<div class="center-col">
    <div class="deck spk" id="deck"><p class="target ${sent?'sent':'serif'}">${esc(T)}</p>${!sent&&x.tr?`<div class="ttr">${esc(x.tr)}</div>`:''}
    <div class="minis"><button class="btn btn-ghost btn-sm" data-say="${esc(T)}">${ic('sound')}Doğrusunu dinle</button><button class="btn btn-ghost btn-sm" id="slow">${I.turtle}Yavaş</button></div>
    <button class="mic" id="mic" aria-label="Konuşmaya başla">${I.mic}</button>
    <div class="heard" id="heard">${SR?'Mikrofona dokun ve oku':''}</div></div>
    ${SR?'':`<div class="warnbox">Bu tarayıcı konuşma tanımayı desteklemiyor. Puan için Chrome ya da Safari kullan. Yine de sesini kaydedip doğrusuyla karşılaştırabilirsin.</div>`}
    <div class="dock" id="dock"><div id="fbx"></div><div class="acts2" id="acts"><button class="btn btn-ghost" id="skip">Geç</button></div></div>
  </div>`;
  $('#slow').onclick=()=>say(T,.7);
  $('#mic').onclick=()=>REC?stopRec():startRec(T,sent);
  $('#skip').onclick=()=>{if(SES.state==='ask'){score(false,{en:x.en,say:T,why:'geçildi'})}next()};
}
async function startRec(T,sent){
  KA.stopSpeak();ownUrl='';
  const mic=$('#mic'),heard=$('#heard');mic.classList.add('rec');mic.innerHTML=I.stop;heard.textContent='Dinliyorum…';
  // kendi sesini kaydet (karşılaştırmak için)
  try{if(window.MediaRecorder&&navigator.mediaDevices&&!/iPhone|iPad|iPod/.test(navigator.userAgent)){const st=await navigator.mediaDevices.getUserMedia({audio:true});const ch=[],mr=new MediaRecorder(st);MR=mr;mr.ondataavailable=e=>ch.push(e.data);mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());ownUrl=URL.createObjectURL(new Blob(ch,{type:mr.mimeType||'audio/webm'}));const b=$('#own');if(b)b.hidden=false};mr.start()}}catch(e){MR=null}
  if(!SR){REC={stop(){}};heard.textContent='Kaydediliyor… bitince durdur.';return}
  const r=new SR();REC=r;r.lang='en-US';r.interimResults=true;r.maxAlternatives=5;r.continuous=false;
  let alts=[],fin='';
  r.onresult=e=>{let t='';alts=[];for(let i=0;i<e.results.length;i++){t+=e.results[i][0].transcript;if(e.results[i].isFinal){fin+=e.results[i][0].transcript+' ';for(let k=0;k<e.results[i].length;k++)alts.push(e.results[i][k].transcript)}}heard.textContent='“'+t.trim()+'”'};
  r.onerror=e=>{heard.textContent=e.error==='not-allowed'||e.error==='service-not-allowed'?'Mikrofon izni verilmedi. Adres çubuğundan mikrofona izin ver.':e.error==='no-speech'?'Ses duyulmadı, tekrar dene.':'Konuşma tanınamadı ('+e.error+').'};
  r.onend=()=>{REC=null;resetMic();try{MR&&MR.state!=='inactive'&&MR.stop()}catch(e){}MR=null;if(fin.trim()||alts.length)judge(T,sent,fin.trim(),alts)};
  try{r.start();setTimeout(()=>{if(REC===r)r.stop()},sent?15000:6000)}catch(e){REC=null;resetMic();heard.textContent='Mikrofon başlatılamadı.'}
}
function stopRec(){try{REC&&REC.stop()}catch(e){}if(!SR){REC=null;resetMic();try{MR&&MR.stop()}catch(e){}MR=null;selfJudge()}}
function resetMic(){const m=$('#mic');if(m){m.classList.remove('rec');m.innerHTML=I.mic}}
function judge(T,sent,heard,alts){
  const x=cur();let sc,html='';
  if(sent){const r=wordAlign(heard,T);sc=r.score;html=`<div class="s" style="font-size:17px;margin-top:0">${r.html}</div>`}
  else{const b=norm(T);sc=Math.max(0,...[heard,...alts].map(a=>{const n=norm(a);if(!n)return 0;if(n.split(' ').includes(b)||n===b)return 1;return 1-lev(n,b)/Math.max(n.length,b.length)}))}
  const pct=Math.round(sc*100),ok=pct>=85,first=SES.state==='ask';
  if(first){SES.state='done';score(ok,{en:x.en,say:T,why:pct+'%'})}
  const col=ok?'var(--ok)':pct>=60?'var(--warn)':'var(--bad)',C=2*Math.PI*36;
  const verdict=pct>=95?'Mükemmel!':ok?'Çok iyi':pct>=60?'Yaklaştın':'Tekrar dene';
  const heardW=sent?'':(norm(heard)&&norm(heard)!==norm(T)?`<div class="tr">Seni “<b>${esc(heard)}</b>” gibi duydu.</div>`:'');
  $('#fbx').innerHTML=`<div class="fb ${ok?'ok':pct<60?'bad':''}"><div class="score"><div class="ring"><svg viewBox="0 0 84 84"><circle cx="42" cy="42" r="36" fill="none" stroke="var(--line)" stroke-width="8"/><circle cx="42" cy="42" r="36" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-sc)}"/></svg><b>${pct}</b></div><div><h3 style="margin:0">${verdict}</h3>${heardW}${sent?'<div class="tr">Yeşil kelimeleri doğru duydu, kırmızıları tekrar et.</div>':''}</div></div>${html}
    <div class="minis" style="justify-content:flex-start;margin-top:12px"><button class="btn btn-ghost btn-sm" data-say="${esc(T)}">${ic('sound')}Doğrusu</button><button class="btn btn-ghost btn-sm" id="own" ${ownUrl?'':'hidden'}>${I.mic}Benim sesim</button></div></div>`;
  $('#own').onclick=()=>{if(ownUrl){KA.stopSpeak();new Audio(ownUrl).play()}};
  $('#acts').innerHTML=`<button class="btn btn-ghost" id="again">Tekrar dene</button>${!sent&&x.s?`<button class="btn btn-ghost" id="tosent">Şimdi cümlesini oku</button>`:''}<button class="btn btn-p" id="nx">Sonraki ${ic('arrow')}</button>`;
  $('#again').onclick=()=>{$('#fbx').innerHTML='';$('#heard').textContent='Mikrofona dokun ve oku'};
  const ts=$('#tosent');if(ts)ts.onclick=()=>drawSpeak({sent:true});
  $('#nx').onclick=next;seeFb();
}
function selfJudge(){
  const x=cur(),T=SES.sent?x.s:x.en;
  $('#heard').textContent='';
  $('#fbx').innerHTML=`<div class="fb"><h3>Kendini değerlendir</h3><div class="tr">Önce doğrusunu, sonra kendi sesini dinle.</div><div class="minis" style="justify-content:flex-start;margin-top:10px"><button class="btn btn-ghost btn-sm" data-say="${esc(T)}">${ic('sound')}Doğrusu</button><button class="btn btn-ghost btn-sm" id="own" ${ownUrl?'':'hidden'}>${I.mic}Benim sesim</button></div></div>`;
  $('#own').onclick=()=>{if(ownUrl)new Audio(ownUrl).play()};
  $('#acts').innerHTML=`<button class="btn btn-ok" id="gd">Doğru söyledim</button><button class="btn btn-ghost" id="bd">Çalışmalıyım</button>`;
  $('#gd').onclick=()=>{if(SES.state==='ask'){SES.state='done';score(true,{en:x.en,say:T})}next()};
  $('#bd').onclick=()=>{if(SES.state==='ask'){SES.state='done';score(false,{en:x.en,say:T,why:'tekrar'})}next()};
}
/* ---------- 3. Ses ayrımı ---------- */
function drawPairs(){
  const x=cur(),opts=Math.random()<.5?[x.a,x.b]:[x.b,x.a];
  $('#stage').innerHTML=head('Hangisini duydun?')+`<div class="center-col">
    <div class="deck" id="deck"><div class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><button class="bigplay" id="play" aria-label="Dinle">${ic('sound')}</button>
    <div class="minis"><button class="btn btn-ghost btn-sm" id="slow">${I.turtle}Yavaş</button></div></div>
    <div class="pairs">${opts.map(w=>`<button class="pair" data-pick="${esc(w)}"><b>${esc(w)}</b><i>${esc(w===x.a?x.ipa.split('·')[0]:x.ipa.split('·')[1]||'')}</i></button>`).join('')}</div>
    <div class="dock" id="dock"><div id="fbx"></div><div class="acts2" id="acts"></div></div>
  </div>`;
  const play=r=>{$('#play').classList.remove('pulse');void $('#play').offsetWidth;$('#play').classList.add('pulse');say(x.ans,r)};
  $('#play').onclick=()=>play(1);$('#slow').onclick=()=>play(.7);
  document.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{
    if(SES.state!=='ask')return;SES.state='done';
    const ok=b.dataset.pick===x.ans;
    document.querySelectorAll('[data-pick]').forEach(o=>{o.disabled=true;if(o.dataset.pick===x.ans)o.classList.add('ok');else if(o===b)o.classList.add('bad')});
    score(ok,{en:x.a+' / '+x.b,say:x.a+'. '+x.b,why:'ses'});
    $('#fbx').innerHTML=`<div class="fb ${ok?'ok':'bad'}"><h3>${ok?'Doğru duydun!':'Duyduğun: '+esc(x.ans)}</h3><div class="tr">${esc(x.tip)}</div><div class="minis" style="justify-content:flex-start;margin-top:10px"><button class="btn btn-ghost btn-sm" data-say="${esc(x.a)}">${ic('sound')}${esc(x.a)}</button><button class="btn btn-ghost btn-sm" data-say="${esc(x.b)}">${ic('sound')}${esc(x.b)}</button></div></div>`;
    $('#acts').innerHTML=`<button class="btn btn-p btn-lg" id="nx">Sonraki ${ic('arrow')}</button>`;$('#nx').onclick=next;seeFb();
  });
  setTimeout(()=>play(1),350);
}
/* ---------- 4. Sayılar ve isimler ---------- */
const ONES=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const w99=n=>n<20?ONES[n]:TENS[Math.floor(n/10)]+(n%10?'-'+ONES[n%10]:'');
function words(n){if(n<100)return w99(n);if(n<1000)return ONES[Math.floor(n/100)]+' hundred'+(n%100?' and '+w99(n%100):'');const t=Math.floor(n/1000),r=n%1000;return words(t)+' thousand'+(r?(r<100?' and ':' ')+words(r):'')}
function yearW(y){if(y>=2000&&y<2010)return 'two thousand'+(y%10?' and '+ONES[y%10]:'');const a=Math.floor(y/100),b=y%100;return w99(a)+' '+(b===0?'hundred':b<10?'oh '+ONES[b]:w99(b))}
const ORD={one:'first',two:'second',three:'third',five:'fifth',eight:'eighth',nine:'ninth',twelve:'twelfth'};
function ordW(n){const p=w99(n).split('-');let l=p.pop();l=ORD[l]||(l.endsWith('y')?l.slice(0,-1)+'ieth':l+'th');return [...p,l].join('-')}
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const SURN=['Thompson','Wright','Fletcher','Hughes','Morrison','Gallagher','Whitfield','Bradshaw','Ashworth','Henderson','McKenzie','Lindqvist','Harrington','Bishop','Crawford','Vaughan'];
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const digits=s=>String(s).replace(/[^0-9]/g,'');
const pad=n=>String(n).padStart(2,'0');
const NUMGEN=[
  ()=>{const b=rnd(3,9),n=Math.random()<.5?10+b:b*10;return {cat:'-teen mi, -ty mi?',say:words(n),show:n+'  ·  '+words(n),ok:g=>digits(g)===String(n)||norm(g)===words(n).replace('-',' '),tip:'-teen ile bitenlerde vurgu sonda ve ses uzun (fif-TEEN); -ty ile bitenlerde vurgu başta (FIF-ty).'}},
  ()=>{const n=rnd(1100,98000);return {cat:'Büyük sayı',say:words(n),show:n.toLocaleString('en-US')+'  ·  '+words(n),ok:g=>digits(g)===String(n),tip:'İngilizcede “and” yüzlerden sonra gelir: three thousand four hundred AND twelve.'}},
  ()=>{const y=rnd(1890,2024);return {cat:'Yıl',say:yearW(y),show:y+'  ·  '+yearW(y),ok:g=>digits(g)===String(y),tip:'Yıllar ikişer ikişer okunur: 1984 = nineteen eighty-four.'}},
  ()=>{const d=rnd(1,99),c=pick([0,25,50,75,99,45,20]),cur=pick(['$','£']),nm=cur==='$'?(d===1?'dollar':'dollars'):(d===1?'pound':'pounds');return {cat:'Fiyat',say:`${words(d)} ${nm}${c?' '+w99(c):''}`,show:`${cur}${d}.${pad(c)}`,ok:g=>{const m=String(g).replace(',','.').match(/\d+(?:\.\d{1,2})?/);return !!m&&Math.abs(parseFloat(m[0])-(d+c/100))<.001},tip:'Fiyatlarda “cents/pence” çoğu zaman söylenmez: $12.99 = twelve ninety-nine.'}},
  ()=>{const d=rnd(1,28),m=rnd(0,11);return {cat:'Tarih',say:`the ${ordW(d)} of ${MONTHS[m]}`,show:`${d} ${MONTHS[m]}`,ok:g=>{const x=String(g).toLowerCase(),n=(x.match(/\d+/g)||[]).map(Number);return n.includes(d)&&(x.includes(MONTHS[m].slice(0,3).toLowerCase())||n.includes(m+1))},tip:'Tarihler sıra sayısıyla söylenir: the twenty-first of March = 21 March.'}},
  ()=>{const h=rnd(1,12),mm=pick([0,5,10,15,20,30,40,45,50]);const say=mm===0?`${w99(h)} o'clock`:mm===15?`quarter past ${w99(h)}`:mm===30?`half past ${w99(h)}`:mm===45?`quarter to ${w99(h%12+1)}`:`${w99(h)} ${mm<10?'oh '+ONES[mm]:w99(mm)}`;return {cat:'Saat',say,show:`${h}:${pad(mm)}  ·  ${say}`,ok:g=>{const n=(String(g).match(/\d+/g)||[]).map(Number);return n.length>=1&&(n[0]%12===h%12)&&((n[1]||0)===mm)},tip:'“quarter to eight” = 7:45; “half past seven” = 7:30.'}},
  ()=>{const ds=Array.from({length:8},(_,i)=>i===0?pick([0,2,5,7]):rnd(0,9));const say=[ds.slice(0,4),ds.slice(4)].map(g=>g.map(x=>x===0?'oh':ONES[x]).join(', ')).join('. ');return {cat:'Telefon numarası',say,show:ds.slice(0,4).join('')+' '+ds.slice(4).join(''),ok:g=>digits(g)===ds.join(''),tip:'0 rakamı telefon numaralarında genelde “oh” diye okunur; aynı iki rakam “double five” diye söylenebilir.'}},
  ()=>{const s=pick(SURN);return {cat:'İsim hecele',say:s.toUpperCase().split('').join(', '),show:s,ok:g=>norm(g).replace(/\s/g,'')===s.toLowerCase(),tip:'Karıştırılan harfler: E (ii) – I (ay), G (ci) – J (cey), A (ey) – R (ar).'}},
  ()=>{const n=rnd(11,99);return {cat:'Yüzde',say:words(n)+' per cent',show:n+'%',ok:g=>digits(g)===String(n),tip:'“per cent” iki kelime olarak söylenir; not alırken % yazman yeterli.'}}
];
function drawNums(){
  const x=cur();
  $('#stage').innerHTML=head('Duyduğunu rakam ya da kelimeyle yaz')+`<div class="center-col">
    <span class="tag">${esc(x.cat)}</span>
    <div class="deck" id="deck"><div class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><button class="bigplay" id="play" aria-label="Dinle">${ic('sound')}</button>
    <div class="minis"><button class="btn btn-ghost btn-sm" id="slow">${I.turtle}Yavaş</button></div></div>
    <div class="ans"><input id="in" placeholder="${x.cat==='İsim hecele'?'İsmi yaz…':'Örn. 15, 1984, 7:45, $12.99'}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" inputmode="${/İsim|Tarih/.test(x.cat)?'text':'text'}"></div>
    <div class="dock" id="dock"><div id="fbx"></div><div class="acts2" id="acts"><button class="btn btn-p btn-lg" id="check">${ic('check')}Kontrol et</button><button class="btn btn-ghost" id="skip">Bilmiyorum</button></div></div>
  </div>`;
  const play=r=>{$('#play').classList.remove('pulse');void $('#play').offsetWidth;$('#play').classList.add('pulse');say(x.say,r)};
  $('#play').onclick=()=>play(1);$('#slow').onclick=()=>play(.7);
  const chk=skip=>{
    if(SES.state!=='ask')return next();
    const g=skip?'':$('#in').value;if(!skip&&!g.trim()){$('#in').focus();return}
    const ok=!skip&&x.ok(g);SES.state='done';score(ok,{en:x.show.split('  ·')[0],say:x.say,why:x.cat});
    $('#in').disabled=true;
    $('#fbx').innerHTML=`<div class="fb ${ok?'ok':'bad'}"><h3>${ok?'Doğru!':'Doğrusu'}</h3><div class="w">${esc(x.show.split('  ·  ')[0])}<button class="say2" data-say="${esc(x.say)}" aria-label="Dinle">${ic('sound')}</button></div><div class="tr">Okunuşu: ${esc(x.say.replace(/, /g,' '))}</div><div class="s">${esc(x.tip)}</div></div>`;
    $('#acts').innerHTML=`<button class="btn btn-p btn-lg" id="nx">Sonraki ${ic('arrow')}</button>`;$('#nx').onclick=next;setTimeout(()=>$('#nx').focus(),50);seeFb();
  };
  $('#check').onclick=()=>chk(false);$('#skip').onclick=()=>chk(true);
  $('#in').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();chk(false)}};
  setTimeout(()=>{play(1);try{$('#in').focus({preventScroll:true})}catch(e){}},350);
}

/* ---------- Ortak quiz (ders ve video) ---------- */
function quizHTML(Q){
  return `<div class="qz">${Q.qs.map((q,i)=>`<div class="qq" data-qi="${i}"><span class="qn">${i+1}</span><div class="qb"><p>${esc(q.q)}</p>${q.type==='gap'?`<input class="qg" data-gap="${i}" placeholder="1-3 kelime" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(Q.ans[i]||'')}">`:`<div class="qo">${q.opts.map((o,k)=>`<button type="button" data-opt="${i}:${k}" class="${Q.ans[i]===k?'on':''}"><b>${'ABCD'[k]}</b>${esc(o)}</button>`).join('')}</div>`}</div></div>`).join('')}</div>`;
}
const gapOk=(g,q)=>{const a=norm(g);if(!a)return false;return [q.a,...(q.alt||[])].some(x=>{const b=norm(x);return a===b||(b.length>5&&lev(a,b)<=1)||(b.split(' ').length>1&&a.includes(b))})};
function gradeQuiz(Q){let n=0;Q.res=Q.qs.map((q,i)=>{const ok=q.type==='gap'?gapOk(Q.ans[i],q):Q.ans[i]===q.a;if(ok)n++;return ok});Q.score=n;return n}
function resultHTML(Q,o){
  return Q.qs.map((q,i)=>{const ok=Q.res[i],mine=q.type==='gap'?(Q.ans[i]||'—'):(Q.ans[i]===undefined?'—':'ABCD'[Q.ans[i]]+') '+q.opts[Q.ans[i]]),right=q.type==='gap'?q.a:'ABCD'[q.a]+') '+q.opts[q.a];
    return `<div class="rq ${ok?'ok':'bad'}"><div class="rh"><span class="qn">${i+1}</span><p>${esc(q.q)}</p></div>
    <div class="ra">${ok?`<span class="good">✓ ${esc(right)}</span>`:`<span class="no">✗ Senin cevabın: ${esc(mine)}</span><span class="good">Doğrusu: ${esc(right)}</span>`}</div>
    ${q.kanit?`<blockquote>“${esc(q.kanit)}”${o.where?o.where(q):''}</blockquote>`:''}</div>`}).join('');
}

/* ---------- 5. Ders salonu (BUEPT not alma) ---------- */
const TOPICS=[['Psikoloji','psychology'],['Çevre','environment and climate'],['Teknoloji','technology and society'],['Tarih','history'],['Eğitim','education'],['Sağlık','health and medicine'],['Ekonomi','economics'],['Dil bilimi','linguistics and language learning'],['Sosyoloji','sociology'],['Rastgele','']];
const LECSYS=`You are a university lecturer writing a listening task in the style of the Boğaziçi University BUEPT listening section (lecture + note-taking). Write an ORIGINAL short academic lecture on the given topic for upper-intermediate (B2-C1) students, then questions that can be answered from good notes.
Lecture rules: natural spoken style ("Good morning", "Now, let's turn to...", "In other words", "To sum up"), clear signposting, an introduction that lists the main points, definitions, at least one example, one number or date, and a conclusion. Split it into 6-9 paragraphs of 35-90 words. Facts must be accurate and general; do not invent precise statistics or researchers.
Questions: exactly 10. 6 multiple choice ("mc", 4 options, one correct, distractors plausible and also mentioned or hinted in the lecture) and 4 note-completion gaps ("gap": a note-style sentence with ____ where the answer is 1-3 words said in the lecture). Cover main idea, details, examples, the speaker's purpose and the conclusion, in lecture order. For each question give "p" (0-based paragraph index) and "kanit" (the exact short quote from the lecture that proves the answer).
Also give 6 useful academic words from the lecture with Turkish meanings.
Return ONLY JSON: {"title":"...","topic":"...","paras":["..."],"qs":[{"type":"mc","q":"...","opts":["...","...","...","..."],"a":0,"p":0,"kanit":"..."},{"type":"gap","q":"... ____ ...","a":"answer","alt":["other acceptable form"],"p":2,"kanit":"..."}],"vocab":[{"en":"...","tr":"..."}]}`;
const SAMPLE_LEC={title:'Why we forget, and what to do about it',topic:'Psikoloji',paras:[
"Good morning, everyone. Today I'd like to talk about something that every student experiences but few of us really understand: forgetting. I'll start with a famous experiment from the nineteenth century, then look at why we forget so quickly, and finally I'll suggest two techniques that can help you remember more of what you study.",
"In 1885, a German psychologist called Hermann Ebbinghaus decided to test his own memory. To make sure that his previous knowledge would not affect the results, he memorised lists of nonsense syllables, such as dax or bok, which had no meaning at all. He then tested himself after different periods of time, from twenty minutes to thirty-one days.",
"What he found was rather surprising. Most of the forgetting happened very early. After only one hour, he had lost more than half of what he had learnt, and after a day, roughly two thirds was gone. After that, however, the rate of forgetting slowed down considerably. When we draw these results on a graph, we get what is now known as the forgetting curve: a line that drops sharply at first and then gradually levels off.",
"Now, why does this happen? One explanation is that memories which are not used become weaker over time; this is sometimes called decay. Another explanation, which many researchers find more convincing, is interference. In other words, new information competes with old information, so it becomes harder to find the memory we need. It's a bit like looking for one particular book in a library where thousands of new books arrive every day.",
"So, what can students do about it? The first technique is spaced repetition. Instead of studying a topic for three hours in one evening, you study it for shorter periods spread over several days. Each time you review the material, the curve becomes flatter, which means you forget more slowly. Ebbinghaus himself noticed this: relearning a list took less time on each occasion.",
"The second technique is retrieval practice, or simply testing yourself. Many students reread their notes again and again because it feels productive. However, studies show that trying to recall information without looking at it is far more effective. When you force your brain to retrieve a memory, you actually strengthen it. This is why flashcards and practice questions work so well, even when you get the answer wrong.",
"To sum up, forgetting is not a sign that something is wrong with your memory; it's completely normal. The key point is this: the timing of your study matters as much as the amount. Combine short, spaced sessions with regular self-testing, and you'll find that much more of what you learn actually stays with you. Next week, we'll look at how sleep affects memory."],
qs:[
{type:'mc',q:'Why did Ebbinghaus use nonsense syllables?',opts:['To make the experiment shorter','So that his previous knowledge would not affect the results','Because they are easier to pronounce','To compare children and adults'],a:1,p:1,kanit:'To make sure that his previous knowledge would not affect the results, he memorised lists of nonsense syllables'},
{type:'gap',q:'Ebbinghaus experiment: year ____',a:'1885',alt:['eighteen eighty-five'],p:1,kanit:'In 1885, a German psychologist called Hermann Ebbinghaus decided to test his own memory.'},
{type:'mc',q:'According to the lecture, how much had Ebbinghaus forgotten after one day?',opts:['About one third','A little less than half','Roughly two thirds','Almost everything'],a:2,p:2,kanit:'after a day, roughly two thirds was gone'},
{type:'gap',q:'Forgetting curve: drops ____ at first, then levels off',a:'sharply',alt:['quickly','fast'],p:2,kanit:'a line that drops sharply at first and then gradually levels off'},
{type:'mc',q:'Which explanation of forgetting do many researchers find more convincing?',opts:['Decay','Interference','Lack of sleep','Stress'],a:1,p:3,kanit:'Another explanation, which many researchers find more convincing, is interference.'},
{type:'mc',q:'What is the purpose of the library example?',opts:['To show why unused memories decay','To explain how new information makes old memories harder to find','To recommend reading more books','To describe how memory is organised'],a:1,p:3,kanit:"It's a bit like looking for one particular book in a library where thousands of new books arrive every day."},
{type:'gap',q:'Technique 1: ____ repetition (short sessions over several days)',a:'spaced',alt:['spaced repetition'],p:4,kanit:'The first technique is spaced repetition.'},
{type:'mc',q:'What does the lecturer say about rereading notes?',opts:['It is the most effective method','It feels productive but is less effective than testing yourself','It should be done before sleeping','It only works together with flashcards'],a:1,p:5,kanit:'Many students reread their notes again and again because it feels productive. However, studies show that trying to recall information without looking at it is far more effective.'},
{type:'mc',q:'What is the main point of the lecture?',opts:['Some people have naturally weak memories','The timing of study matters as much as the amount','Nonsense syllables are the best way to study','Forgetting can be completely prevented'],a:1,p:6,kanit:'the timing of your study matters as much as the amount'},
{type:'gap',q:"Next week's topic: how ____ affects memory",a:'sleep',alt:[],p:6,kanit:"Next week, we'll look at how sleep affects memory."}],
vocab:[{en:'interference',tr:'karışma, girişim'},{en:'retrieve',tr:'(bilgiyi) geri çağırmak'},{en:'considerably',tr:'önemli ölçüde'},{en:'level off',tr:'dengelenmek, yatay seyretmek'},{en:'convincing',tr:'ikna edici'},{en:'nonsense',tr:'anlamsız'}]};
const CONVSYS=`You write ORIGINAL listening tasks in the style of the TOEFL iBT "Listen to a Conversation" task and IELTS Listening Section 3, for B2-C1 university prep students.
Write a natural campus conversation between two speakers: A = a student, B = a professor, academic advisor or another student (choose what fits). Topic: a realistic academic situation within the given topic area (choosing a research topic, a problem with an assignment, understanding a concept from class, planning a group project, a lab or library issue).
Conversation rules: spoken style (fillers like "Well," "Actually," "I see," "Right."), a clear reason for the conversation in the first two turns, at least one explanation of an academic idea, one change of plan or suggestion, one implied meaning (something not said directly), one number, date or name, and a clear outcome at the end. Each turn is 15-70 words. Speaker A always starts. Facts must be accurate and general; do not invent precise statistics.
Questions: exactly 10, in conversation order: 7 multiple choice ("mc", 4 options, one correct, plausible distractors) covering why the student came, main topic, details, the speaker's attitude or implied meaning, what the speaker will do next; 3 note-completion gaps ("gap": a note-style sentence with ____ whose answer is 1-3 words said in the conversation). For each question give "p" (0-based turn index) and "kanit" (exact short quote that proves the answer).
Also give 6 useful words from the conversation with Turkish meanings.
Return ONLY JSON: {"title":"short English title","topic":"Turkish topic label","names":{"A":"first name","B":"Professor Surname or first name"},"turns":[{"s":"A","t":"..."},{"s":"B","t":"..."}],"qs":[{"type":"mc","q":"...","opts":["...","...","...","..."],"a":0,"p":0,"kanit":"..."},{"type":"gap","q":"... ____ ...","a":"answer","alt":[],"p":3,"kanit":"..."}],"vocab":[{"en":"...","tr":"..."}]}`;
function convNorm(j){
  if(!j||!Array.isArray(j.turns))return null;
  const T=j.turns.filter(x=>x&&typeof x.t==='string'&&x.t.trim().length>3).map(x=>({s:String(x.s||'A').toUpperCase()==='B'?'B':'A',t:x.t.trim()}));
  if(T.length<6||!Array.isArray(j.qs))return null;
  const qs=j.qs.filter(q=>q&&q.q&&(q.type==='gap'?q.a:Array.isArray(q.opts)&&q.opts.length>=2&&q.a>=0&&q.a<q.opts.length)).slice(0,10);
  if(qs.length<5)return null;
  const nm=j.names||{};
  return {fmt:'conv',title:String(j.title||'Campus conversation'),topic:String(j.topic||''),names:{A:String(nm.A||'Student'),B:String(nm.B||'Professor')},paras:T.map(x=>x.t),sp:T.map(x=>x.s),qs,vocab:Array.isArray(j.vocab)?j.vocab.filter(v=>v&&v.en&&v.tr).slice(0,8):[]};
}
const spk=(d,k)=>d&&d.sp?`<b class="spk ${d.sp[k]==='B'?'b':''}">${esc(d.names[d.sp[k]]||d.sp[k])}:</b> `:'';
const SAMPLE_CONV={fmt:'conv',title:'Choosing a topic for the research paper',topic:'Eğitim',names:{A:'Deniz',B:'Professor Ward'},sp:['A','B','A','B','A','B','A','B','A','B','A','B'],paras:[
"Hi, Professor Ward. Do you have a minute? I wanted to ask about the research paper. I'm a bit stuck on choosing a topic.",
"Of course, Deniz, come in. The proposal is due next Friday, the twelfth, so this is a good time. What have you been thinking about so far?",
"Well, I'm interested in how students use their phones while studying. I was going to write about whether social media is bad for students in general.",
"I see. It's an interesting area, but 'bad for students in general' is a huge question. You'd need a whole book for that. A good paper usually asks something much narrower.",
"Right, that's what I was worried about. So how do I make it narrower?",
"Think about one specific behaviour and one specific result. For example, instead of 'social media', you could look at notifications, the little alerts that interrupt you, and instead of 'bad', you could look at reading comprehension.",
"Oh, so something like: do phone notifications affect how well students understand what they read?",
"Exactly. And that's a question you can actually investigate. You could even run a small experiment: two groups read the same text, one with the phone on the desk and one with the phone in another room.",
"That sounds fun, actually. But wouldn't I need a lot of people for that? I only know maybe twenty students in my dorm.",
"Twenty is fine for a course paper, as long as you mention it as a limitation. Just don't claim your results prove anything for every student in the world.",
"Got it. So I should write the proposal around the notification question and include a short section about the sample size.",
"That's the idea. And before you start, have a look at the chapter on attention we covered in week three. It'll give you some useful background, and you'll see why I keep saying that 'narrow is better'."],
qs:[
{type:'mc',q:'Why does the student go to see the professor?',opts:['To ask for more time for the proposal','To get help choosing a research topic','To complain about a grade','To ask about the reading for week three'],a:1,p:0,kanit:"I'm a bit stuck on choosing a topic."},
{type:'gap',q:'Proposal deadline: Friday the ____',a:'twelfth',alt:['12th','12'],p:1,kanit:'The proposal is due next Friday, the twelfth'},
{type:'mc',q:"What is the professor's opinion of the student's first idea?",opts:['It is too narrow','It is too broad','It has already been studied too much','It is not related to the course'],a:1,p:3,kanit:"'bad for students in general' is a huge question. You'd need a whole book for that."},
{type:'mc',q:'What does the professor suggest the student focus on?',opts:['The amount of time students spend online','One behaviour and one specific result','Students who do not use social media','How phones affect sleep'],a:1,p:5,kanit:'Think about one specific behaviour and one specific result.'},
{type:'gap',q:'Focus: phone ____ and reading comprehension',a:'notifications',alt:['notification','alerts'],p:6,kanit:'do phone notifications affect how well students understand what they read?'},
{type:'mc',q:'In the suggested experiment, what is the difference between the two groups?',opts:['They read different texts','They read at different times of day','Where their phone is while they read','How many notifications they receive'],a:2,p:7,kanit:'one with the phone on the desk and one with the phone in another room'},
{type:'mc',q:'Why does the student mention the students in his dorm?',opts:['He is worried his sample is too small','He wants to work in a group','He thinks they use their phones too much','He wants to interview them about the topic'],a:0,p:8,kanit:"wouldn't I need a lot of people for that? I only know maybe twenty students in my dorm."},
{type:'gap',q:'Small sample: mention it as a ____',a:'limitation',alt:['limit'],p:9,kanit:'Twenty is fine for a course paper, as long as you mention it as a limitation.'},
{type:'mc',q:'What does the professor imply about the results of the experiment?',opts:['They will probably be wrong','They should not be generalised to all students','They should be published','They will prove that phones are harmful'],a:1,p:9,kanit:"Just don't claim your results prove anything for every student in the world."},
{type:'mc',q:'What will the student probably do next?',opts:['Interview the professor','Read the chapter on attention','Change his topic to sleep','Ask for a different deadline'],a:1,p:11,kanit:'have a look at the chapter on attention we covered in week three'}],
vocab:[{en:'proposal',tr:'öneri, proje önerisi'},{en:'narrow',tr:'dar, sınırlı'},{en:'investigate',tr:'araştırmak'},{en:'limitation',tr:'sınırlılık'},{en:'reading comprehension',tr:'okuduğunu anlama'},{en:'background',tr:'arka plan bilgisi'}]};
let LEC={phase:'setup',topic:9,len:'short',exam:true};
const PL={tok:0,on:false,i:0,heard:new Set(),done:false};
const lecHist=()=>KA.store.get('ka_ders',[])||[];
function notesPanel(title,key,ro){
  return `<h3>${title}</h3><textarea class="notes" id="notes" placeholder="Konu:&#10;Ana fikir:&#10;1.&#10;2.&#10;Örnek:&#10;Sonuç:" ${ro?'readonly':''}>${esc(LEC.notes||'')}</textarea><p class="mut" style="font-size:12.5px;margin:8px 0 0">Kısaltma kullan: ↑ artış, ↓ azalış, → sonuç, e.g. örnek, b/c çünkü.</p>`;
}
function bindNotes(){const n=$('#notes');if(n)n.oninput=()=>{LEC.notes=n.value}}
function stopPlayer(){PL.tok++;PL.on=false;KA.stopSpeak()}
async function playFrom(i,paras,draw){
  const tok=++PL.tok;PL.on=true;
  for(let k=i;k<paras.length;k++){
    if(tok!==PL.tok)return;PL.i=k;draw();
    KA.ttsWarm(paras[k+1]);
    const sp=LEC.data&&LEC.data.sp;await KA.speakP(paras[k],CFG.rate,{alt:!!(sp&&sp[k]==='B')});
    if(tok!==PL.tok)return;PL.heard.add(k);
    await new Promise(r=>setTimeout(r,700));
  }
  if(tok!==PL.tok)return;PL.on=false;PL.done=true;draw();
}
function drawLec(){
  const f=CFG.mode==='conv'?'conv':'lec';if(LEC.fmt!==f){stopPlayer();LEC.fmt=f;LEC.phase='setup';LEC.data=null}
  $('#bar').style.width=({setup:0,listen:33,quiz:66,result:100})[LEC.phase]+'%';
  if(LEC.phase==='setup')return lecSetup();
  if(LEC.phase==='listen')return lecListen();
  if(LEC.phase==='quiz')return lecQuiz();
  return lecResult();
}
function stepsHTML(n,v){return `<div class="steps">${[v?'İzle ve not al':'Dinle ve not al','Soruları cevapla','Sonuç ve metin'].map((t,i)=>`<span class="${i<n?'done':i===n?'on':''}"><b>${i+1}</b>${t}</span>`).join('')}</div>`}
function lecSetup(){
  const H=lecHist(),cv=LEC.fmt==='conv',W=cv?'Sohbet':'Ders';
  $('#stage').innerHTML=(cv?`<span class="eyebrow">Kampüs sohbeti · akademik dinleme</span><h2 class="serif" style="margin:6px 0 4px;font-size:28px">İki kişinin konuşmasını dinle, not al, soruları cevapla</h2>
  <p class="mut" style="margin:0 0 16px">Bir öğrenci ile hocası (ya da iki öğrenci) bir ödev, araştırma ya da kampüs sorunu hakkında konuşur. İki farklı sesle okunur; bitince 10 soru gelir.</p>${stepsHTML(-1)}`:`<span class="eyebrow">Ders salonu · sınav dinleme</span><h2 class="serif" style="margin:6px 0 4px;font-size:28px">Bir ders dinle, not al, soruları notlarınla cevapla</h2>
  <p class="mut" style="margin:0 0 16px">Sınavdaki gibi: ders sırasında soruları görmezsin, sadece not alırsın. Ders bitince 10 soru gelir.</p>${stepsHTML(-1)}`)+`
  <div class="olab" style="margin:18px 0 8px">Konu</div><div class="chips2">${TOPICS.map(([t],i)=>`<button data-topic="${i}" class="${LEC.topic===i?'on':''}">${t}</button>`).join('')}</div>
  <div class="row" style="gap:18px;margin-top:16px;flex-wrap:wrap"><div><div class="olab" style="margin-bottom:8px">Uzunluk</div><div class="seg"><button data-len="short" class="${LEC.len==='short'?'on':''}">Kısa · ≈2 dk</button><button data-len="long" class="${LEC.len==='long'?'on':''}">Uzun · ≈4 dk</button></div></div>
  <div><div class="olab" style="margin-bottom:8px">Dinleme</div><div class="seg"><button data-exam="1" class="${LEC.exam?'on':''}">Sınav gibi · 1 kez</button><button data-exam="0" class="${!LEC.exam?'on':''}">Serbest · geri sar</button></div></div></div>
  <div class="acts2" style="justify-content:flex-start;margin-top:22px"><button class="btn btn-p btn-lg" id="mk">${ic('spark')}${W} oluştur</button><button class="btn btn-ghost" id="smp">Örnek ${cv?'sohbeti':'dersi'} dene</button></div>
  <div id="lmsg" class="mut" style="margin-top:10px;font-size:14px"></div>
  ${H.some(h=>(h.data.fmt||'lec')===LEC.fmt)?`<div class="olab" style="margin:24px 0 8px">Önceki ${cv?'sohbetlerin':'derslerin'}</div><div class="hist">${H.map((h,i)=>(h.data.fmt||'lec')!==LEC.fmt?'':`<button data-hist="${i}"><b>${esc(h.data.title)}</b><span>${esc(h.data.topic||'')} · ${h.score!=null?h.score+'/10':'yarım kaldı'}</span></button>`).join('')}</div>`:''}`;
  $('#side').innerHTML=`<h3>Nasıl çalışır?</h3><ol class="how"><li><b>Dinle:</b> Ders paragraf paragraf okunur. Sağdaki kutuya not al.</li><li><b>Cevapla:</b> Ders bitince 6 çoktan seçmeli ve 4 not tamamlama sorusu gelir; notların yanında durur.</li><li><b>Öğren:</b> Her cevabın derste geçtiği cümleyi görür, o kısmı tekrar dinlersin.</li></ol><div class="tips"><b>Sınav ipucu:</b> Hocanın “First”, “However”, “In other words”, “To sum up” gibi işaret kelimeleri yeni bir not başlığıdır.</div>`;
  if(cv)$('#side').innerHTML=`<h3>Nasıl çalışır?</h3><ol class="how"><li><b>Dinle:</b> Konuşma sırayla iki farklı sesle okunur. Kim ne istiyor, sorun ne, çözüm ne: not al.</li><li><b>Cevapla:</b> 7 çoktan seçmeli ve 3 not tamamlama sorusu.</li><li><b>Öğren:</b> Her cevabın geçtiği repliği görür, tekrar dinlersin.</li></ol><div class="tips"><b>Sınav ipucu:</b> Sohbet sorularında en çok “öğrenci neden geldi?”, “hoca ne öneriyor?” ve “konuşmacı neyi ima ediyor?” sorulur.</div>`;
  $('#mk').onclick=lecMake;$('#smp').onclick=()=>lecStart(JSON.parse(JSON.stringify(cv?SAMPLE_CONV:SAMPLE_LEC)));
}
async function lecMake(){
  if(window.KA_PREVIEW){KA.toast('Önizlemede yapay zekâ kapalı; örnek ders açılıyor.');return lecStart(JSON.parse(JSON.stringify(SAMPLE_LEC)))}
  const b=$('#mk'),msg=$('#lmsg'),cv=LEC.fmt==='conv';b.disabled=true;msg.innerHTML=`<span class="ka-spin"></span> ${cv?'Sohbet':'Ders'} yazılıyor ve sorular hazırlanıyor (20-40 sn)…`;
  const t=TOPICS[LEC.topic][1]||pick(TOPICS.slice(0,9))[1];
  if(cv){const r=await KA.askJ(CONVSYS,`TOPIC AREA: ${t}\nLENGTH: ${LEC.len==='long'?'16-20 turns, about 550 words':'10-13 turns, about 330 words'}`,{ms:90000,tier:'quality'});
    const d=convNorm(r.json);if(!d){b.disabled=false;msg.textContent='Sohbet oluşturulamadı'+(r.err?' ('+r.err+')':'')+'. Tekrar dene ya da örnek sohbeti aç.';return}
    d.topic=d.topic||TOPICS[LEC.topic][0];return lecStart(d,true)}
  const r=await KA.askJ(LECSYS,`TOPIC: ${t}\nLENGTH: ${LEC.len==='long'?'about 520-600 words (8-9 paragraphs)':'about 300-350 words (6-7 paragraphs)'}\nPick a specific, interesting sub-topic that is not the forgetting curve.`,{ms:90000});
  const d=r.json;
  const okD=d&&Array.isArray(d.paras)&&d.paras.length>=4&&Array.isArray(d.qs)&&d.qs.length>=5;
  if(!okD){b.disabled=false;msg.textContent='Ders oluşturulamadı'+(r.err?' ('+r.err+')':'')+'. Tekrar dene ya da örnek dersi aç.';return}
  d.qs=d.qs.filter(q=>q&&q.q&&(q.type==='gap'?q.a:Array.isArray(q.opts)&&q.opts.length>=2&&q.a>=0&&q.a<q.opts.length)).slice(0,10);
  d.topic=d.topic||TOPICS[LEC.topic][0];
  lecStart(d,true);
}
function lecStart(d,save){
  stopPlayer();PL.heard=new Set();PL.done=false;PL.i=0;
  LEC=Object.assign(LEC,{phase:'listen',data:d,notes:'',Q:{qs:d.qs,ans:{}}});
  if(save){const H=lecHist();H.unshift({data:d,score:null,t:Date.now()});KA.store.set('ka_ders',H.slice(0,8))}
  KA.ttsWarm(d.paras[0]);draw();
}
function lecListen(){
  const d=LEC.data,n=d.paras.length;
  const render=()=>{
    const pb=$('#pb');if(!pb)return;
    pb.innerHTML=PL.on?I.pause:PL.done&&LEC.exam?ic('check'):ic('play');
    pb.disabled=PL.done&&LEC.exam;
    $('#segs').innerHTML=d.paras.map((_,k)=>`<button data-seg="${k}" class="${PL.heard.has(k)?'h':''} ${PL.on&&PL.i===k?'c':''}" ${LEC.exam?'disabled':''} aria-label="Bölüm ${k+1}"></button>`).join('');
    $('#pst').textContent=PL.done?(d.fmt==='conv'?'Sohbet bitti':'Ders bitti')+'. Notlarını kontrol et ve sorulara geç.':PL.on?`${d.fmt==='conv'?(d.names[d.sp[PL.i]]||'')+' konuşuyor · '+(PL.i+1):'Bölüm '+(PL.i+1)} / ${n}${d.fmt==='conv'?'':' çalıyor…'}`:PL.heard.size?`Duraklatıldı · Bölüm ${PL.i+1} / ${n}`:(d.fmt==='conv'?'Hazır olduğunda sohbeti başlat.':'Hazır olduğunda dersi başlat.');
    if(!LEC.exam&&$('#tx').dataset.open==='1')$('#tx').innerHTML=d.paras.map((p,k)=>`<p class="${PL.on&&PL.i===k?'cur':''}">${spk(d,k)}${esc(p)}</p>`).join('');
  };
  $('#stage').innerHTML=`<div class="stop"><span class="eyebrow">${esc(d.topic||'Ders')}</span><span class="cnt">${LEC.exam?'Sınav modu · 1 kez':'Serbest mod'}</span></div><h2 class="serif" style="margin:4px 0 14px;font-size:26px">${esc(d.title)}</h2>${stepsHTML(0)}
    <div class="player"><button class="bigplay" id="pb" aria-label="Oynat / duraklat"></button><div class="pinfo"><div class="segs" id="segs"></div><div class="pst" id="pst"></div></div></div>
    ${LEC.exam?`<p class="note" style="margin:6px 0 0">Sınav modunda kayıt bir kez çalar, geri saramazsın. Duraklatırsan bulunduğun bölümün başından devam eder.</p>`:`<button class="btn btn-ghost btn-sm" id="txb" style="margin-top:10px">Metni göster</button>`}
    <div id="tx" class="tx" data-open="0"></div>
    <div class="acts2" style="margin-top:auto;padding-top:22px"><button class="btn btn-p btn-lg" id="toq">Sorulara geç ${ic('arrow')}</button></div>`;
  $('#side').innerHTML=notesPanel('Notların');bindNotes();
  $('#pb').onclick=()=>{if(PL.on){stopPlayer();render()}else{playFrom(PL.done?0:PL.i,d.paras,render);render()}};
  $('#segs').onclick=e=>{const b=e.target.closest('[data-seg]');if(!b||LEC.exam)return;playFrom(+b.dataset.seg,d.paras,render)};
  const tb=$('#txb');if(tb)tb.onclick=()=>{const t=$('#tx');t.dataset.open=t.dataset.open==='1'?'0':'1';tb.textContent=t.dataset.open==='1'?'Metni gizle':'Metni göster';if(t.dataset.open==='0')t.innerHTML='';render()};
  $('#toq').onclick=()=>{if(LEC.exam&&!PL.done&&!confirmBox())return;stopPlayer();LEC.phase='quiz';draw()};
  render();
}
function confirmBox(){const b=$('#toq');if(b.dataset.sure)return true;b.dataset.sure='1';b.innerHTML=(LEC.fmt==='conv'?'Sohbet':'Ders')+' bitmedi, yine de geç?';return false}
function lecQuiz(){
  const Q=LEC.Q;
  $('#stage').innerHTML=`<div class="stop"><span class="eyebrow">${esc(LEC.data.title)}</span><span class="cnt" id="qcnt"></span></div>${stepsHTML(1)}${quizHTML(Q)}<div class="acts2" style="margin-top:18px"><button class="btn btn-p btn-lg" id="sub">${ic('check')}Cevapları kontrol et</button></div>`;
  $('#side').innerHTML=notesPanel('Notların',null,false);bindNotes();
  bindQuiz(Q,()=>{gradeQuiz(Q);const H=lecHist();const h=H.find(x=>x.data===LEC.data||x.data.title===LEC.data.title);if(h){h.score=Q.score;KA.store.set('ka_ders',H)}LEC.phase='result';draw();scrollTo({top:0,behavior:'smooth'})});
}
function bindQuiz(Q,onSubmit){
  const cnt=()=>{const c=$('#qcnt');if(c)c.textContent=Object.keys(Q.ans).filter(k=>Q.ans[k]!==''&&Q.ans[k]!==undefined).length+' / '+Q.qs.length+' cevaplandı'};cnt();
  $('#stage').querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>{const [i,k]=b.dataset.opt.split(':').map(Number);Q.ans[i]=k;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));cnt()});
  $('#stage').querySelectorAll('[data-gap]').forEach(inp=>inp.oninput=()=>{Q.ans[+inp.dataset.gap]=inp.value;cnt()});
  $('#sub').onclick=onSubmit;
}
function lecResult(){
  const Q=LEC.Q,d=LEC.data,sc=Q.score;
  $('#stage').innerHTML=`${stepsHTML(2)}<div class="rtop"><div><span class="eyebrow">Sonuç</span><h2 class="serif">${sc} / ${Q.qs.length}</h2><p class="mut" style="margin:0">${sc>=8?'Harika! Notların sınav için yeterli.':sc>=6?'İyi. Kaçırdığın kısımları aşağıdan tekrar dinle.':'Notlarında eksikler var. İşaret kelimelerine dikkat ederek tekrar dene.'}</p></div><div class="acts2"><button class="btn btn-ghost" id="rel">Tekrar çöz</button><button class="btn btn-p" id="nwl">Yeni ders</button></div></div>
    <div class="rlist">${resultHTML(Q,{where:q=>Number.isInteger(q.p)&&d.paras[q.p]?` <button class="btn btn-ghost btn-sm" data-para="${q.p}">${ic('sound')}Bu kısmı dinle</button>`:''})}</div>
    <h3 class="sh">${d.fmt==='conv'?'Sohbetin metni':'Dersin metni'}</h3><div class="tx open">${d.paras.map((p,k)=>`<p><button class="say2" data-para="${k}" aria-label="Dinle">${ic('sound')}</button> ${spk(d,k)}${KA.tokens(p)}</p>`).join('')}</div>
    ${(d.vocab||[]).length?`<h3 class="sh">${d.fmt==='conv'?'Sohbetten kelimeler':'Dersten kelimeler'}</h3><div class="vchips">${d.vocab.map((v,i)=>`<button data-voc="${i}"><b>${esc(v.en)}</b> · ${esc(v.tr)} <span>${ic('plus')}</span></button>`).join('')}</div>`:''}`;
  $('#side').innerHTML=notesPanel('Notların',null,true);
  $('#rel').onclick=()=>{LEC.Q={qs:d.qs,ans:{}};LEC.phase='quiz';draw()};
  $('#nwl').onclick=()=>{stopPlayer();LEC.phase='setup';draw()};
  $('#stage').querySelectorAll('[data-para]').forEach(b=>b.onclick=()=>{stopPlayer();const k=+b.dataset.para;KA.speakP(d.paras[k],CFG.rate,{alt:!!(d.sp&&d.sp[k]==='B')})});
  vocBind(d.vocab);
}
function vocBind(v){$('#stage').querySelectorAll('[data-voc]').forEach(b=>b.onclick=()=>{const x=v[+b.dataset.voc];try{KA.addUnknown(x.en,x.tr);b.classList.add('done');b.disabled=true;KA.toast(x.en+' Bilmediklerim listesine eklendi.')}catch(e){}})}

/* ---------- Ortak ---------- */
function score(ok,m){
  (SES.r=SES.r||[])[SES.i]=ok?1:0;setTimeout(hudUp,0);
  if(ok){KA.logDay&&KA.logDay(1,"konus");SES.ok++;SES.streak++;SES.best=Math.max(SES.best,SES.streak);KA.sfx&&KA.sfx.ok()}
  else{SES.streak=0;SES.miss.push(m);KA.sfx&&KA.sfx.bad()}
  drawSide();
}
function next(){
  if(REC)stopRec();KA.stopSpeak();
  SES.i++;SES.state='ask';
  if(SES.i>=SES.list.length)SES.done=true;
  draw();
}
function drawEnd(){
  const s=SES,pct=Math.round(s.ok/s.list.length*100);
  $('#bar').style.width='100%';
  $('#stage').innerHTML=`<div class="center-col end"><span class="eyebrow">Tur bitti</span><h2 class="serif">${s.ok} / ${s.list.length}</h2><p class="mut" style="margin:0">Başarı %${pct} · en uzun seri ${s.best}</p>
    <div class="acts2" style="margin-top:8px">${s.miss.length&&CFG.mode!=='pairs'?`<button class="btn btn-p" id="redo">Hatalıları tekrar çalış</button><button class="btn btn-ghost" id="unk">${ic('plus')}Bilmediklerime ekle</button>`:''}<button class="btn ${s.miss.length&&CFG.mode!=='pairs'?'btn-ghost':'btn-p'}" id="newr">Yeni tur</button></div></div>`;
  $('#newr').onclick=()=>newSession();
  const rd=$('#redo');if(rd)rd.onclick=()=>{const ens=new Set(s.miss.map(m=>m.say));newSession(s.list.filter(x=>ens.has(x.en)||ens.has(x.s)))};
  const uk=$('#unk');if(uk)uk.onclick=()=>{const ens=new Set(s.miss.map(m=>m.say));let n=0;s.list.filter(x=>ens.has(x.en)||ens.has(x.s)).forEach(x=>{try{KA.addUnknown(x.en,x.tr,{s:x.s});n++}catch(e){}});KA.toast(n+' kelime Bilmediklerim listesine eklendi.');uk.disabled=true};
}
document.addEventListener('click',e=>{
  const t=e.target;
  const m=t.closest("[data-dm]");if(m&&m.dataset.dm==='kon'){location.href='/akis/konus/';return}if(m){if(REC)stopRec();CFG.mode=m.dataset.dm;save();document.body.classList.add('dfocus');newSession();setTimeout(()=>{const st=document.querySelector('.lay');st&&st.scrollIntoView({behavior:'smooth',block:'start'})},60);return}
  const u=t.closest('[data-unit]');if(u){CFG.unit=u.dataset.unit;save();return newSession()}
  const r=t.closest('[data-rate]');if(r){CFG.rate=+r.dataset.rate;save();drawTop();return}
  const tp=t.closest('[data-topic]');if(tp){LEC.topic=+tp.dataset.topic;return draw()}
  const ln=t.closest('[data-len]');if(ln){LEC.len=ln.dataset.len;return draw()}
  const ex=t.closest('[data-exam]');if(ex){LEC.exam=ex.dataset.exam==='1';return draw()}
  const hs=t.closest('[data-hist]');if(hs){const h=lecHist()[+hs.dataset.hist];if(h)lecStart(h.data);return}
});
document.addEventListener('change',e=>{if(e.target.id==='src'){CFG.src=e.target.value;save();newSession()}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&SES&&!SES.done&&SES.state==='done'&&!e.target.closest('textarea,input')){const n=$('#nx');if(n&&document.activeElement!==n){e.preventDefault();n.click()}}});

newSession();
})();
