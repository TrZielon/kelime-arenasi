/* Pharos · AKIŞ · Konuşma Koçu — mantık eski sayfayla aynı; kabuk ve görsel dil Akış */
(()=>{
const {$,esc,shuf}=KA,ic=KA.ic;
const I={mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',stop:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="7" width="10" height="10" rx="2"/></svg>',exam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h12l4 4v12H4z"/><path d="M8 12h8M8 16h5M8 8h4"/></svg>',chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>'};
let BANK=null,HIST=()=>KA.store.get('ka_konus',[])||[];
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const FILL=/\b(um+|uh+|er+|erm|hmm+|you know|i mean|like,|kind of|sort of)\b/gi;

/* ---------- Ses tanıma ---------- */
const R={on:false,rec:null,fin:'',t0:0,sec:0,conf:[],box:null,onUi:null};
function recStart(box,onUi){
  if(!SR){KA.toast('Bu tarayıcı sesi yazıya çeviremiyor (Chrome, Edge ya da Safari kullan). Cevabını yazarak da verebilirsin.',4500);box&&box.focus();return false}
  KA.stopSpeak();R.box=box;R.onUi=onUi;R.fin=box.value?box.value.trim()+' ':'';R.on=true;R.t0=Date.now();
  const rec=new SR();R.rec=rec;rec.lang='en-US';rec.continuous=true;rec.interimResults=true;
  rec.onresult=e=>{let it='';for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];if(r.isFinal){R.fin+=r[0].transcript.trim()+' ';if(r[0].confidence)R.conf.push(r[0].confidence)}else it+=r[0].transcript}R.box.value=(R.fin+it).replace(/\s+/g,' ').trimStart();R.box.dispatchEvent(new Event('input'))};
  rec.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed'){R.on=false;KA.toast('Mikrofon izni verilmedi. Tarayıcının adres çubuğundan mikrofona izin ver ya da cevabını yaz.',5000);onUi&&onUi()}};
  rec.onend=()=>{if(R.on){try{rec.start()}catch(x){}}else onUi&&onUi()};
  try{rec.start()}catch(e){R.on=false;return false}
  onUi&&onUi();return true;
}
function recStop(){if(!R.on)return 0;R.on=false;const s=(Date.now()-R.t0)/1000;R.sec+=s;try{R.rec&&R.rec.stop()}catch(e){}return s}

/* ---------- Sesli görüşme motoru: dinle → sessizlikte cevapla → konuş → tekrar dinle ---------- */
const AND=/Android/i.test(navigator.userAgent);
const C={on:false,ph:'idle',rec:null,fin:'',it:'',sil:null,o:{},t0:0,heard:0,cap:false,ai:'',tick:null,wl:null,bumpT:null};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function cRender(o){
  const capOn=(()=>{try{return localStorage.getItem('ka_kcap')==='1'}catch(e){return false}})();C.cap=capOn;
  $('#main').innerHTML=`<div class="exh"><button class="btn btn-ghost btn-sm" data-a="${o.end}">${ic('back')}Bitir</button><span class="t">${esc(o.title)}</span>${o.steps||''}<label class="sw"><input type="checkbox" id="capt" ${capOn?'checked':''}>Altyazı</label></div>
  <section class="card call"><div class="cwho"><span class="ava">${esc(o.ava)}</span><span style="text-align:left"><b>${esc(o.who)}</b><small>Sesli görüşme · İngilizce</small></span></div>
  <div class="cx" id="cx"></div>
  <button class="orb" id="orb" data-ph="idle" aria-label="Konuşma düğmesi"><span class="ring"></span><span class="ring ring2"></span><span class="core" id="orbc">${I.mic}</span></button>
  <div class="cst" id="cst">Bağlanıyor…</div><div class="ctm" id="ctm"></div>
  <div class="ccap" id="ccap" ${capOn?'':'hidden'}></div>
  <p class="chint">Konuşman bitince kısa bir sessizlik yeter, ${o.ava==='E'?'sınav görevlisi':'partnerin'} kendiliğinden devam eder. Sözünü kesmek ya da cevabını hemen göndermek için küreye dokun.</p>
  <div class="cctl"><button class="btn btn-ghost" data-a="cpause" id="cpz">Duraklat</button><button class="btn end" data-a="${o.end}">Görüşmeyi bitir</button></div></section>`;
  $('#capt').onchange=e=>{C.cap=e.target.checked;try{localStorage.setItem('ka_kcap',C.cap?'1':'0')}catch(x){}const c=$('#ccap');if(c)c.hidden=!C.cap;cCap()};
  try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(w=>C.wl=w).catch(()=>{})}catch(e){}
}
function cCap(){const c=$('#ccap');if(!c||!C.cap)return;const me=(C.fin+C.it).trim();c.innerHTML=(C.ai?`<p><b>${C.o&&C.o.who||'Koç'}</b><span lang="en">${esc(C.ai)}</span></p>`:'')+(C.ph==='listen'&&me?`<p><b>Sen</b><span lang="en">${esc(me)}</span></p>`:'')||'<p class="mut">Altyazı burada görünecek.</p>'}
function cState(ph,msg){
  C.ph=ph;const o=$('#orb'),s=$('#cst'),core=$('#orbc'),pz=$('#cpz');
  if(o)o.dataset.ph=ph;
  if(core)core.innerHTML=ph==='speak'?'<span class="wave"><i></i><i></i><i></i><i></i><i></i></span>':ph==='think'?'':ph==='pause'?I.play:I.mic;
  if(s)s.textContent=msg||({listen:'Seni dinliyorum…',think:'Düşünüyor…',speak:'Konuşuyor…',pause:'Duraklatıldı',prep:'Hazırlan',idle:''}[ph]||'');
  if(pz)pz.textContent=ph==='pause'?'Devam et':'Duraklat';
  if(ph!=='listen'){const t=$('#ctm');if(t&&!C.o.keepTm){t.textContent='';t.classList.remove('warn')}}
  cCap();
}
function cStopRec(){clearTimeout(C.sil);clearInterval(C.tick);const r=C.rec;C.rec=null;if(r){try{r.onend=null;r.onresult=null;r.onerror=null;r.abort?r.abort():r.stop()}catch(e){}}}
function cStop(){C.on=false;cStopRec();KA.stopSpeak();clearInterval(EX.tick);try{C.wl&&C.wl.release()}catch(e){}C.wl=null}
function addFinal(f){f=f.trim();if(!f)return;const a=C.fin.trim().toLowerCase(),b=f.toLowerCase();if(a&&b.startsWith(a))C.fin=f+' ';else if(a&&a.endsWith(b))return;else C.fin+=f+' '}
function newRec(){
  const rec=new SR();rec.lang='en-US';rec.continuous=!AND;rec.interimResults=true;
  rec.onresult=e=>{if(C.rec!==rec)return;let it='';for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];if(r.isFinal){addFinal(r[0].transcript);if(r[0].confidence)R.conf.push(r[0].confidence)}else it+=r[0].transcript}
    C.it=it;if(!C.t0)C.t0=Date.now();C.heard=Date.now();const o=$('#orb');if(o){o.classList.add('bump');clearTimeout(C.bumpT);C.bumpT=setTimeout(()=>o.classList.remove('bump'),160)}cCap();armSil()};
  rec.onerror=e=>{if(C.rec!==rec)return;if(e.error==='not-allowed'||e.error==='service-not-allowed'){cStopRec();cState('pause','Mikrofon izni gerekli');KA.toast('Mikrofona izin ver: adres çubuğundaki kilit simgesine dokun, mikrofonu "İzin ver" yap ve küreye dokun.',6000)}};
  rec.onend=()=>{if(C.rec!==rec||C.ph!=='listen'||!C.on)return;const n=newRec();C.rec=n;try{n.start()}catch(x){cState('pause','Dinlemek için küreye dokun')}};
  return rec;
}
function cListen(o){
  if(!C.on)return;cStopRec();C.o=Object.assign({silMs:1800},o||C.o);C.fin='';C.it='';C.t0=0;C.heard=0;C.ls=Date.now();cState('listen');
  const rec=newRec();C.rec=rec;try{rec.start()}catch(e){cState('pause','Dinlemek için küreye dokun');return}
  const t=$('#ctm');
  C.tick=setInterval(()=>{if(C.ph!=='listen')return;const el=C.t0?(Date.now()-C.t0)/1000:0;
    if(t){t.textContent=C.o.maxSec?mm(el)+' / '+mm(C.o.maxSec):(el?mm(el):'');t.classList.toggle('warn',!!C.o.maxSec&&el>C.o.maxSec-15)}
    if(C.o.maxSec&&el>=C.o.maxSec)return cFinish('max');
    if(!C.t0&&Date.now()-C.ls>9000){const s=$('#cst');if(s)s.textContent=C.o.idle||'Seni dinliyorum… konuşmaya başlayabilirsin.'}},250);
}
function armSil(){clearTimeout(C.sil);const el=C.t0?(Date.now()-C.t0)/1000:0;const ms=typeof C.o.silMs==='function'?C.o.silMs(el):C.o.silMs;C.sil=setTimeout(()=>cFinish('sil'),ms)}
function cFinish(why){
  if(C.ph!=='listen')return;const text=(C.fin+' '+C.it).replace(/\s+/g,' ').trim();
  const sec=C.t0?Math.max(1,Math.round(((C.heard||Date.now())-C.t0)/1000)+1):0;
  if(!text&&why!=='max'){return}
  cStopRec();R.sec+=sec;cState('think');const o=C.o;o.onTurn&&o.onTurn(text,sec,why);
}
async function cSay(text,who){
  if(!C.on)return;cStopRec();C.ai=text;cState('speak');
  await KA.speakP(text,0.95);
  if(C.on)await sleep(220);
}
function cOrb(){
  if(!C.on)return;
  if(C.ph==='speak'){KA.stopSpeak();return}
  if(C.ph==='listen'){if((C.fin+C.it).trim())cFinish('tap');else KA.toast('Seni dinliyorum; konuşmaya başla.');return}
  if(C.ph==='pause'){C.paused=false;C.resume?C.resume():cListen();return}
  if(C.ph==='prep'&&C.onPrep){C.onPrep();return}
}
function cPause(){if(!C.on)return;if(C.ph==='pause'){cOrb();return}if(C.ph==='think'||C.ph==='prep')return;KA.stopSpeak();cStopRec();const ph=C.ph;C.resume=ph==='listen'||ph==='speak'?()=>cListen(C.o):null;cState('pause','Duraklatıldı · devam etmek için dokun')}
const REP=/\b(repeat|say (that|it) again|pardon|come again|didn'?t (catch|understand|get)|one more time|could you say)\b/i;

/* ---------- Ana ekran ---------- */
async function load(){if(!BANK)BANK=await (await fetch('/konus-banka.json?v=1')).json()}
function hub(){
  stopAll();location.hash='';
  const H=HIST().slice(-8);
  $('#main').innerHTML=`<div class="exh"><a class="btn btn-ghost btn-sm" href="/akis/dinle/">${ic('back')}Dinle & Konuş</a></div><section class="card kh"><span class="eyebrow">Dinle & Konuş · Konuşma Koçu</span><h1>İngilizce konuş, yapay zekâ sesli cevap versin</h1><p>Telefon görüşmesi gibi: sen konuşursun, susunca koç sesli cevap verir ve seni dinlemeye devam eder. Yazı yok, düğmeye basmak yok. Görüşme bitince neyi daha iyi söyleyebileceğini gösterir.</p></section>
  <div class="kmodes">
   <button class="card kmode" data-go="exam" style="--g:#0f766e"><span class="mi">${I.exam}</span><b>Akademik sınav</b><p>IELTS Speaking'deki 3 bölümün aynısı: sınav görevlisi soru sorar, sen konuşursun, sonunda band tahmini alırsın.</p><ul><li>Part 1: kendin ve günlük konular (4-5 dk)</li><li>Part 2: konu kartı, 1 dk hazırlık + 2 dk konuşma</li><li>Part 3: konu üzerine tartışma (4-5 dk)</li></ul></button>
   <button class="card kmode" data-go="chat" style="--g:#b45309"><span class="mi">${I.chat}</span><b>Serbest sohbet</b><p>İstediğin konuda ya da hazır bir senaryoda doğal bir sohbet. İstersen yapay zekâ cümlelerini anında düzeltir.</p><ul><li>Kampüs, kafe, film, seyahat, mülakat…</li><li>Her cevabın Türkçesi ve sesli okunuşu</li><li>Sohbet sonunda kısa değerlendirme</li></ul></button>
  </div>
  ${H.length?`<section class="card hist"><span class="eyebrow">Son sınavların · band tahmini</span><div class="bars">${H.map(h=>`<div style="height:${Math.max(10,(h.o/9)*100)}%" title="${new Date(h.d).toLocaleDateString('tr-TR')}"><span>${h.o}</span></div>`).join('')}</div></section>`:''}
  <p class="mut" style="font-size:13px;margin-top:14px">Band puanı resmî bir IELTS sonucu değil, konuşma dökümüne dayanan bir tahmindir. Telaffuz puanı, ses tanımanın seni ne kadar doğru anladığına dayanır.</p>`;
}
function stopAll(){recStop();cStop();KA.stopSpeak();clearInterval(EX.tick)}

/* ---------- Akademik sınav ---------- */
let EX={};
const EVAL=`You are a certified, experienced IELTS Speaking examiner. Assess the candidate's performance using the official public band descriptors (Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy, Pronunciation). The input is a speech-to-text transcript, so ignore missing punctuation and capitalisation; judge pronunciation only roughly from the recognition confidence and obvious misrecognitions, and be conservative.
Be honest and calibrated: very short or off-topic answers lower Fluency and Coherence; simple, repetitive vocabulary caps Lexical Resource at 5-6; frequent basic errors cap Grammar at 5. Use half bands. Overall = average of the four, rounded to the nearest half band.
Write explanations in TURKISH; keep all English examples in English.
Return ONLY JSON: {"band":{"fc":6.5,"lr":6,"gra":6,"p":6.5,"overall":6.5},"ozet":"2-3 sentences in Turkish","guclu":["Turkish, specific"],"gelisim":["Turkish, specific and actionable"],"duzelt":[{"sen":"exact phrase the candidate said","daha_iyi":"corrected / more natural version","neden":"short Turkish reason"}],"kelime":[{"sen":"simple word they used","oneri":"2-3 higher-level alternatives","ornek":"an example sentence in their context"}],"ornek_cevap":{"soru":"one question from the test","cevap":"a Band 8 model answer, 60-90 words, natural spoken English"},"ipuclari":["3 IELTS-specific Turkish tips"]}
Give 4-8 items in "duzelt" (the most useful ones) and 4-6 in "kelime".`;
const P3GEN=`You are an IELTS Speaking examiner. Given a Part 2 cue card topic, write 5 Part 3 discussion questions: more abstract, about society, comparisons, causes, future changes and opinions; gradually more demanding. Return ONLY JSON: {"q":["...","..."]}`;
const modeUi=()=>`<div class="lbl">Nasıl konuşalım?</div><div class="mode2" id="md"><button data-md="voice" class="${SR?'on':''}" ${SR?'':'disabled'}>🎙️ Sesli görüşme<small>${SR?'Sen konuş, koç sesli cevap versin. Önerilen.':'Bu tarayıcı desteklemiyor: Chrome, Edge ya da Safari kullan.'}</small></button><button data-md="text" class="${SR?'':'on'}">⌨️ Yazılı<small>Cevapları yaz ya da mikrofonla yazdır, düzeltip gönder.</small></button></div>`;
const modeOf=()=>{const b=document.querySelector('#md .on');return b?b.dataset.md:'text'};
async function examSetup(){
  await load();location.hash='exam';
  const ts=BANK.p2;
  $('#main').innerHTML=`<div class="exh"><button class="btn btn-ghost btn-sm" data-a="hub">${ic('back')}Konuşma Koçu</button><span class="t">Akademik sınav</span></div>
  <section class="card setup"><div class="lbl">Bölüm</div><div class="opt-g" id="pt">${[['full','Tam sınav · 11-14 dk'],['p1','Sadece Part 1'],['p2','Sadece Part 2'],['p3','Part 2 + Part 3']].map(([k,n],i)=>`<button class="pill ${i===0?'on':''}" data-pt="${k}">${n}</button>`).join('')}</div>
  <div class="lbl">Part 2 konu kartı</div><select class="select" id="cue" style="margin:8px 0 14px"><option value="rnd">Rastgele</option>${ts.map((t,i)=>`<option value="${i}">${esc(t.t)}</option>`).join('')}</select>
  ${modeUi()}<label class="sw" style="margin-bottom:14px"><input type="checkbox" id="trq">Yazılı modda soruların Türkçesini göster</label>
  <div class="mut" style="font-size:13.5px;line-height:1.55;margin-bottom:14px">Sesli görüşmede sınav görevlisi soruları sesli sorar; cevabın bitince kısa bir sessizlik yeter, bir sonraki soruya kendisi geçer. Soruyu anlamazsan gerçek sınavdaki gibi "Sorry, could you repeat the question?" de.</div>
  <button class="btn btn-p btn-lg" data-a="estart" style="width:100%">${I.mic}Sınava başla</button></section>`;
}
function examStart(){
  const pt=document.querySelector('#pt .on').dataset.pt,cv=$('#cue').value;
  const card=cv==='rnd'?shuf(BANK.p2)[0]:BANK.p2[+cv];
  const tps=shuf(BANK.p1).slice(0,2);
  const Q=[];
  if(pt==='full'||pt==='p1'){Q.push({part:1,q:BANK.intro[0]},{part:1,q:BANK.intro[1]});tps.forEach(t=>t.q.slice(0,pt==='p1'?4:3).forEach((q,i)=>Q.push({part:1,q:(i===0?`Now let's talk about ${t.t.toLowerCase()}. `:'')+q})))}
  if(pt!=='p1'){Q.push({part:2,cue:card,q:`Now I'm going to give you a topic, and I'd like you to talk about it for one to two minutes. You have one minute to think about what you are going to say. You can make some notes if you wish.`},{part:2.5,q:card.r})}
  if(pt==='full'||pt==='p3'){card.p3.forEach(q=>Q.push({part:3,q,base:1}))}
  EX={pt,card,Q,i:0,log:[],tr:$('#trq').checked,tick:null,p3ready:false,voice:modeOf()==='voice'};R.sec=0;R.conf=[];
  if(pt==='full'||pt==='p3'){KA.askJ(P3GEN,'Cue card: '+card.t+'\nBullet points: '+card.b.join('; '),{tier:'quick',ms:20000}).then(r=>{const q=r.json&&Array.isArray(r.json.q)?r.json.q.map(String).filter(x=>x.length>10).slice(0,5):[];if(q.length>=4){EX.Q=EX.Q.filter(x=>!(x.part===3&&x.base&&EX.Q.indexOf(x)>EX.i));const done=EX.Q.filter(x=>x.part===3).length;q.slice(done).forEach(x=>EX.Q.push({part:3,q:x}))}}).catch(()=>{})}
  if(EX.voice)exVoice();else askQ();
}
const partOf=q=>q.part===2.5?2:q.part;

/* sesli sınav */
const vSteps=()=>{const p=partOf(EX.Q[EX.i]||{part:3});const parts=[...new Set(EX.Q.map(partOf))];return `<span class="steps" id="vst">${parts.map(x=>`<span class="${x===p?'on':x<p?'ok':''}">Part ${x}</span>`).join('')}</span>`};
function exVoice(){C.on=true;C.ai='';KA.muted(false);cRender({title:'Akademik sınav',who:'Sınav görevlisi',ava:'E',end:'xend',steps:vSteps()});exNext()}
async function exNext(){
  if(!C.on)return;clearInterval(EX.tick);
  const st=$('#vst');if(st)st.outerHTML=vSteps();
  if(EX.i>=EX.Q.length){cStop();await KA.speakP('Thank you. That is the end of the speaking test.');return examEval(true)}
  const x=EX.Q[EX.i];const cx=$('#cx');
  if(x.part===2&&x.cue)return exCue(x);
  if(cx&&x.part!==2.5)cx.innerHTML='';
  const lo={who:'Görevli',silMs:x.part===3?2600:2000,onTurn:(t,sec)=>exAns(t,sec)};C.o=lo;
  await cSay(x.q);if(!C.on||C.ph==='pause')return;
  cListen(lo);
}
async function exAns(t,sec){
  const x=EX.Q[EX.i];
  if(REP.test(t)&&t.split(/\s+/).length<=10){await cSay('Of course. '+x.q);if(C.on&&C.ph!=='pause')cListen();return}
  EX.log.push({part:partOf(x),q:x.cue?x.cue.t:x.q,a:t,sec});EX.i++;exNext();
}
async function exCue(x){
  const c=x.cue,cx=$('#cx');
  cx.innerHTML=`<div class="cue mini" lang="en"><b>${esc(c.t)}</b>You should say:<ul>${c.b.map(b=>`<li>${esc(b)}</li>`).join('')}</ul></div><div id="prep" style="margin-top:10px"><div class="meter"><i id="pm" style="width:100%"></i></div></div>`;
  await cSay(x.q);if(!C.on)return;
  let left=60;C.onPrep=()=>{clearInterval(EX.tick);C.onPrep=null;exTalk(x)};
  C.o={keepTm:1};cState('prep','Hazırlan · 1:00');const s=$('#cst');
  EX.tick=setInterval(()=>{left--;const m=$('#pm');if(m)m.style.width=(left/60*100)+'%';if(s)s.textContent='Hazırlan · '+mm(Math.max(0,left));const t=$('#ctm');if(t)t.textContent='Hazırsan küreye dokun';if(left<=0&&C.onPrep)C.onPrep()},1000);
}
async function exTalk(x){
  const p=$('#prep');if(p)p.remove();
  const lo={who:'Görevli',maxSec:120,silMs:el=>el<55?6000:3200,idle:'Konuşmaya başla, 2 dakikan var.',onTurn:async(t,sec,why)=>{
    EX.log.push({part:2,q:x.cue.t,a:t||'(no answer)',sec});EX.i++;const cx=$('#cx');if(cx)cx.innerHTML='';
    if(why==='max'||sec>=60){await cSay('Thank you.')}else{await cSay("Thank you. That was a little short; in the real test, try to keep talking for the full two minutes.")}
    exNext()}};C.o=lo;
  await cSay("All right? Remember, you have one to two minutes for this. I'll tell you when the time is up. Can you start speaking now, please?");if(!C.on||C.ph==='pause')return;
  cListen(lo);
}
function head(){const p=partOf(EX.Q[EX.i]||{part:3});const parts=[...new Set(EX.Q.map(partOf))];return `<div class="exh"><button class="btn btn-ghost btn-sm" data-a="quit">${ic('back')}Çık</button><span class="t">Akademik sınav · Soru ${Math.min(EX.i+1,EX.Q.length)}/${EX.Q.length}</span><span class="steps">${parts.map(x=>`<span class="${x===p?'on':x<p?'ok':''}">Part ${x}</span>`).join('')}</span></div>`}
async function trOf(q){if(!EX.tr)return '';try{const r=await KA.askJ('Translate the English question into natural Turkish. Return ONLY JSON {"tr":"..."}',q,{tier:'quick',ms:8000});return r.json&&r.json.tr||''}catch(e){return ''}}
function askQ(){
  clearInterval(EX.tick);
  if(EX.i>=EX.Q.length)return examEval();
  const x=EX.Q[EX.i];
  if(x.part===2&&x.cue)return cueCard(x);
  const sub=x.part===1?'Part 1 · Kısa ve doğal cevap ver (2-4 cümle)':x.part===2.5?'Part 2 · Kapanış sorusu (1-2 cümle)':'Part 3 · Görüşünü nedenleri ve örnekleriyle geliştir (4-6 cümle)';
  $('#main').innerHTML=head()+`<section class="card room"><div class="exq"><span class="ava">E</span><div class="bub"><small>Sınav görevlisi</small><span lang="en">${esc(x.q)}</span><span class="tr" id="qtr"></span></div></div>
  <div class="row" style="gap:6px;justify-content:flex-start"><button class="btn btn-ghost btn-sm" data-a="replay">${I.play}Soruyu tekrar dinle</button><span class="mut" style="font-size:13px">${sub}</span></div>${ansUi()}</section>`;
  KA.speak(x.q);trOf(x.q).then(t=>{const e=$('#qtr');if(e&&t)e.textContent=t});wireAns();
}
function ansUi(ph){return `<div class="ansbox"><textarea class="textarea" id="ans" lang="en" placeholder="${ph||'Mikrofona bas ve konuş ya da buraya yaz…'}"></textarea><div class="microw"><button class="bigmic" id="mic" aria-label="Konuşmaya başla">${I.mic}</button><span class="tmr" id="tmr">0:00</span><span class="mhint" id="mh">${SR?'Konuşmak için mikrofona bas.':'Cevabını yaz.'}</span><button class="btn btn-p" data-a="next" id="nx">Cevabı gönder${ic('arrow')}</button></div></div>`}
const mm=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function wireAns(limit,onLimit){
  const box=$('#ans'),mic=$('#mic');let start=0;
  const ui=()=>{mic.classList.toggle('rec',R.on);mic.innerHTML=R.on?I.stop:I.mic;$('#mh').textContent=R.on?'Dinliyorum… bitince durdur.':(box.value.trim()?'Gerekirse yazıyı düzelt, sonra gönder.':SR?'Konuşmak için mikrofona bas.':'Cevabını yaz.')};
  mic.onclick=()=>{if(R.on){recStop();ui()}else{start=Date.now()-(EX.cur||0)*1000;if(recStart(box,ui)){}}};
  EX.cur=0;clearInterval(EX.tick);EX.tick=setInterval(()=>{if(!R.on)return;EX.cur=(Date.now()-R.t0)/1000;const t=$('#tmr');if(t){t.textContent=mm(EX.cur);t.classList.toggle('warn',!!limit&&EX.cur>limit-15)}if(limit&&EX.cur>=limit){recStop();ui();onLimit&&onLimit()}},250);
}
function cueCard(x){
  const c=x.cue;
  $('#main').innerHTML=head()+`<section class="card room"><div class="exq"><span class="ava">E</span><div class="bub"><small>Sınav görevlisi</small><span lang="en">${esc(x.q)}</span></div></div>
  <div class="cue" lang="en"><b>${esc(c.t)}</b>You should say:<ul>${c.b.map(b=>`<li>${esc(b)}</li>`).join('')}</ul></div>
  <div id="prep"><div class="lbl">Hazırlık · <span id="pt2">1:00</span></div><div class="meter" style="margin:8px 0"><i id="pm" style="width:100%"></i></div><textarea class="textarea" id="notes" placeholder="Notların (anahtar kelimeler)… Sınavda da not almana izin verilir." style="min-height:80px"></textarea><div class="row" style="margin-top:10px"><button class="btn btn-p" data-a="talk">Hazırım, konuşmaya başla${ic('arrow')}</button></div></div></section>`;
  KA.speak('You have one minute to prepare.');
  let left=60;clearInterval(EX.tick);EX.tick=setInterval(()=>{left--;const a=$('#pt2'),m=$('#pm');if(a)a.textContent=mm(Math.max(0,left));if(m)m.style.width=(left/60*100)+'%';if(left<=0){clearInterval(EX.tick);talk()}},1000);
}
function talk(){
  clearInterval(EX.tick);const notes=($('#notes')||{}).value||'';EX.notes=notes;
  const prep=$('#prep');if(!prep)return;
  prep.outerHTML=`<div>${notes.trim()?`<div class="mut" style="font-size:13.5px;margin-bottom:8px"><b>Notların:</b> ${esc(notes)}</div>`:''}<div class="lbl">Konuşma · en fazla 2 dakika. 1 dakikanın altında kalırsan puanın düşer.</div>${ansUi('Mikrofona bas ve konuşmaya başla…')}</div>`;
  KA.speak('All right? Remember, you have one to two minutes for this. I\'ll tell you when the time is up. Can you start speaking now, please?');
  wireAns(120,()=>{KA.speak('Thank you.');KA.toast('Süre doldu. Cevabını gönder.')});
}
function sendAns(){
  const box=$('#ans');if(!box)return;const sec=recStop()||EX.cur||0;const a=box.value.trim();
  if(!a){KA.toast('Önce cevabını söyle ya da yaz.');return}
  const x=EX.Q[EX.i];EX.log.push({part:partOf(x),q:x.cue?x.cue.t:x.q,a,sec:Math.round(sec)});EX.i++;askQ();
}
function stats(){
  const all=EX.log.map(l=>l.a).join(' '),w=all.split(/\s+/).filter(Boolean).length,sec=EX.log.reduce((n,l)=>n+(l.sec||0),0);
  const fil=(all.match(FILL)||[]).length,conf=R.conf.length?Math.round(R.conf.reduce((a,b)=>a+b,0)/R.conf.length*100):null;
  const p2=EX.log.find(l=>l.part===2);
  return {w,sec,wpm:sec>20?Math.round(w/(sec/60)):null,fil,conf,avg:Math.round(w/Math.max(1,EX.log.length)),p2s:p2?p2.sec:null,uniq:new Set(all.toLowerCase().match(/[a-z']+/g)||[]).size};
}
async function examEval(silent){
  clearInterval(EX.tick);cStop();const st=stats();
  $('#main').innerHTML=head()+`<section class="card room" style="text-align:center"><span class="ka-spin"></span><h2 style="margin:6px 0">Sınav bitti. Değerlendiriliyor…</h2><p class="mut">Sınav görevlisi konuşmanı dört IELTS ölçütüne göre puanlıyor.</p></section>`;
  if(silent!==true)KA.speak("Thank you. That is the end of the speaking test.");
  const tr=EX.log.map((l,i)=>`[Part ${l.part}] Q: ${l.q}\nA (${l.sec||'?'} s): ${l.a}`).join('\n\n');
  const meta=`STATS: ${st.w} words, speaking time ${st.sec}s, ${st.wpm?st.wpm+' words/min':'wpm unknown'}, filler words ${st.fil}, distinct words ${st.uniq}, avg words per answer ${st.avg}${st.p2s!=null?', Part 2 long turn '+st.p2s+'s':''}, speech recognition confidence ${st.conf!=null?st.conf+'%':'n/a (typed)'}.`;
  let r=null;try{r=await KA.askJ(EVAL,meta+'\n\nTRANSCRIPT:\n'+tr,{tier:'long',ms:90000})}catch(e){}
  const j=r&&r.json;
  if(!j||!j.band){$('#main').innerHTML=head()+`<section class="card room"><h2>Değerlendirme alınamadı</h2><p class="mut">${esc(r&&r.err||'Yapay zekâya ulaşılamadı.')}</p><div class="row"><button class="btn btn-p" data-a="reeval">${ic('reset')}Tekrar dene</button><button class="btn btn-ghost" data-a="hub">Çık</button></div>${transHtml()}</section>`;return}
  const hb=v=>{v=Number(v);return isNaN(v)?'–':Math.max(1,Math.min(9,Math.round(v*2)/2))};
  const B={fc:hb(j.band.fc),lr:hb(j.band.lr),gra:hb(j.band.gra),p:hb(j.band.p)};const ov=hb(j.band.overall!=null?j.band.overall:(B.fc+B.lr+B.gra+B.p)/4);
  const H=HIST();H.push({d:Date.now(),o:ov});KA.store.set('ka_konus',H.slice(-20));try{KA.addXp(20)}catch(e){}
  const L=a=>(Array.isArray(a)?a:[]);
  $('#main').innerHTML=head()+`<section class="card room"><span class="eyebrow">Sonuç · band tahmini</span>
  <div class="bands"><div class="band ov"><b>${ov}</b><span>Genel</span></div><div class="band"><b>${B.fc}</b><span>Akıcılık ve tutarlılık</span></div><div class="band"><b>${B.lr}</b><span>Kelime çeşitliliği</span></div><div class="band"><b>${B.gra}</b><span>Dilbilgisi</span></div><div class="band"><b>${B.p}</b><span>Telaffuz*</span></div></div>
  <div class="stat"><span>${st.w} kelime</span>${st.wpm?`<span>${st.wpm} kelime/dk</span>`:''}<span>${st.fil} dolgu kelimesi (um, like…)</span><span>${st.uniq} farklı kelime</span>${st.p2s?`<span>Part 2: ${mm(st.p2s)}</span>`:""}</div>
  <p style="margin:12px 0 0;line-height:1.6">${esc(j.ozet||'')}</p>
  ${L(j.guclu).length?`<div class="rsec"><h3>Güçlü yönlerin</h3><ul>${L(j.guclu).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
  ${L(j.gelisim).length?`<div class="rsec"><h3>Geliştirmen gerekenler</h3><ul>${L(j.gelisim).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
  ${L(j.duzelt).length?`<div class="rsec"><h3>Daha doğru ve doğal söyleyiş</h3><div class="fix">${L(j.duzelt).map(d=>`<div><s>${esc(d.sen)}</s> → <ins>${esc(d.daha_iyi)}</ins> <button class="btn btn-ghost btn-sm" data-say="${esc(d.daha_iyi)}" style="min-height:28px;padding:2px 8px">${I.play}</button><small>${esc(d.neden||'')}</small></div>`).join('')}</div></div>`:''}
  ${L(j.kelime).length?`<div class="rsec"><h3>Kelimeni yükselt</h3><div class="fix">${L(j.kelime).map(k=>`<div><b>${esc(k.sen)}</b> → <ins>${esc(k.oneri)}</ins><small lang="en">${esc(k.ornek||'')}</small></div>`).join('')}</div></div>`:''}
  ${j.ornek_cevap&&j.ornek_cevap.cevap?`<div class="rsec"><h3>Band 8 örnek cevap</h3><div class="fix"><div><b lang="en">${esc(j.ornek_cevap.soru||'')}</b><br><span lang="en">${esc(j.ornek_cevap.cevap)}</span><br><button class="btn btn-ghost btn-sm" data-say="${esc(j.ornek_cevap.cevap)}" style="margin-top:6px">${I.play}Dinle</button></div></div></div>`:''}
  ${L(j.ipuclari).length?`<div class="rsec"><h3>IELTS taktikleri</h3><ul>${L(j.ipuclari).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
  ${transHtml()}
  <p class="mut" style="font-size:12.5px">* Telaffuz, ses tanımanın seni ne kadar doğru anladığına dayanan kaba bir tahmindir. Band puanları resmî IELTS sonucu değildir.</p>
  <div class="row" style="gap:8px"><button class="btn btn-p" data-go="exam">${ic('reset')}Yeni sınav</button><button class="btn btn-ghost" data-a="hub">Konuşma Koçu</button></div></section>`;
  KA.sfx.win();
}
function transHtml(){return `<details class="rsec"><summary style="cursor:pointer;font-weight:800">Konuşmanın dökümü</summary><div class="trans">${EX.log.map(l=>`<p><b>Part ${l.part} · ${esc(l.q)}</b><br>${esc(l.a)} <span class="mut">(${l.sec||0} sn)</span></p>`).join('')}</div></details>`}

/* ---------- Serbest sohbet ---------- */
let CH={};
const CHAT=(s,v,fx)=>`You are a warm, natural English conversation partner for a Turkish university student preparing for English exams (level B1-C1). Scenario: ${s}.
${v?`This is a LIVE SPOKEN conversation (your words are read aloud by text-to-speech; the student's words come from speech recognition, so ignore small transcription errors). Keep every reply short: 1-2 sentences, at most about 30 words, with contractions and everyday spoken phrases; no lists, no emojis, no markdown, no stage directions. ${fx?'When the student makes a clear mistake, naturally recast the correct form inside your reply the way a friendly native speaker would (e.g. "Oh, you went there last week? ..."), never explain grammar out loud.':''} If the student says they don't know how to say something, help them with the English words briefly, then continue.
`:''}Rules: reply in natural spoken English, 1-3 short sentences, then usually ask ONE follow-up question that keeps the conversation going. Match the student's level but gently introduce one useful higher-level word or phrase now and then. Never lecture. If the student writes in Turkish, reply in English and encourage them to try in English.
Also check the student's LAST message: list 0-2 real mistakes or clearly unnatural phrases (not punctuation or capitalisation; speech-to-text may miss commas).
Return ONLY JSON: {"reply":"...","tr":"Turkish translation of your reply","fix":[{"you":"exact words from the student's last message","better":"natural version","why":"very short Turkish reason"}]}`;
const CHEV=`You are an English speaking coach. Read this conversation between a Turkish student and an AI partner and give brief, encouraging, specific feedback in TURKISH (English examples stay in English). Return ONLY JSON: {"ozet":"2 sentences","guclu":["..."],"gelisim":["..."],"ifadeler":[{"ifade":"useful English phrase for this topic","tr":"Turkish meaning"}],"seviye":"estimated CEFR level, e.g. B2"}. 2-3 items in each list, 5 phrases.`;
async function chatSetup(){
  await load();location.hash='chat';
  $('#main').innerHTML=`<div class="exh"><button class="btn btn-ghost btn-sm" data-a="hub">${ic('back')}Konuşma Koçu</button><span class="t">Serbest sohbet</span></div>
  <section class="card setup"><div class="lbl">Senaryo</div><div class="opt-g" id="sc">${BANK.chat.map((c,i)=>`<button class="pill ${i===0?'on':''}" data-sc="${c.k}" title="${esc(c.d)}">${esc(c.n)}</button>`).join('')}</div>
  <div class="lbl">Konu (isteğe bağlı)</div><input class="input" id="topic" placeholder="Örnek: Boğaziçi'de hazırlık hayatı, sevdiğim bir dizi, yapay zekâ…" style="margin:8px 0 14px">
  ${modeUi()}<div class="row" style="gap:16px;justify-content:flex-start;margin-bottom:14px"><label class="sw"><input type="checkbox" id="fx" checked>Hatalarımı düzelt</label><label class="sw"><input type="checkbox" id="trc">Türkçesini göster</label><label class="sw"><input type="checkbox" id="auto" checked>Cevapları sesli oku</label></div>
  <button class="btn btn-p btn-lg" data-a="cstart" style="width:100%">${I.chat}Sohbete başla</button></section>`;
}
function chatStart(){
  const k=document.querySelector('#sc .on').dataset.sc,sc=BANK.chat.find(c=>c.k===k),tp=$('#topic').value.trim();
  CH={sc:sc.s+(tp?`. The student wants to talk about: ${tp}`:''),name:sc.n,fx:$('#fx').checked,tr:$('#trc').checked,auto:$('#auto').checked,msgs:[],busy:false,voice:modeOf()==='voice'};R.sec=0;R.conf=[];
  const seed0=tp?`(The student would like to talk about: ${tp}. Open the conversation.)`:'(Open the conversation with a friendly first line that fits the scenario.)';
  if(CH.voice){C.on=true;C.ai='';KA.muted(false);cRender({title:sc.n,who:'Sohbet partneri',ava:'AI',end:'cvend'});chatVTurn(seed0,true);return}
  $('#main').innerHTML=`<div class="exh"><button class="btn btn-ghost btn-sm" data-a="cend">${ic('back')}Bitir</button><span class="t">${esc(sc.n)}</span><label class="sw"><input type="checkbox" id="trc2" ${CH.tr?'checked':''}>Türkçe</label><button class="btn btn-ghost btn-sm" data-a="ceval">${ic('check')}Değerlendir</button></div>
  <section class="card" style="padding:0;overflow:hidden"><div class="chat" id="chat"></div><div class="cbar"><button class="bigmic" id="mic" aria-label="Konuş">${I.mic}</button><textarea class="textarea" id="ans" lang="en" placeholder="Konuş ya da yaz… (Enter ile gönder)"></textarea><button class="btn btn-p" data-a="csend" aria-label="Gönder">${ic('arrow')}</button></div></section>`;
  const mic=$('#mic'),box=$('#ans');
  const ui=()=>{mic.classList.toggle('rec',R.on);mic.innerHTML=R.on?I.stop:I.mic};
  mic.onclick=()=>{if(R.on){recStop();ui();if(box.value.trim())chatSend()}else recStart(box,ui)};
  box.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();chatSend()}});
  $('#trc2').onchange=e=>{CH.tr=e.target.checked;drawChat()};
  chatTurn(tp?`(The student would like to talk about: ${tp}. Open the conversation.)`:'(Open the conversation with a friendly first line that fits the scenario.)',true);
}
function drawChat(typing){
  const c=$('#chat');if(!c)return;
  c.innerHTML=CH.msgs.map((m,i)=>m.r==='ai'?`<div class="msg ai"><span lang="en">${esc(m.t)}</span> <button class="pl" data-say="${esc(m.t)}" aria-label="Dinle">${I.play}</button>${CH.tr&&m.tr?`<span class="tr">${esc(m.tr)}</span>`:''}</div>`:`<div class="msg me"><span lang="en">${esc(m.t)}</span>${m.fx&&m.fx.length?m.fx.map(f=>`<span class="fx"><s>${esc(f.you)}</s> → <b>${esc(f.better)}</b>${f.why?' · '+esc(f.why):''}</span>`).join(''):''}</div>`).join('')+(typing?'<div class="typing"><span class="ka-spin"></span> yazıyor…</div>':'');
  c.scrollTop=c.scrollHeight;
}
function chatSend(){const box=$('#ans');if(!box||CH.busy)return;recStop();const t=box.value.trim();if(!t)return;box.value='';CH.msgs.push({r:'me',t});drawChat(true);chatTurn(null)}
async function chatAsk(seed,first){
  const hist=CH.msgs.slice(-14).map(m=>(m.r==='ai'?'Partner: ':'Student: ')+m.t).join('\n');
  let r=null;try{r=await KA.askJ(CHAT(CH.sc,CH.voice,CH.fx),(hist||'')+(seed?'\n'+seed:''),{tier:'quick',ms:25000})}catch(e){}
  const j=r&&r.json;
  if(!j||!j.reply)return {err:r&&r.err||'bağlantı'};
  const last=[...CH.msgs].reverse().find(m=>m.r==='me');
  if(last&&!first&&CH.fx&&Array.isArray(j.fix))last.fx=j.fix.filter(f=>f&&f.you&&f.better&&f.you.trim().toLowerCase()!==f.better.trim().toLowerCase()).slice(0,2);
  CH.msgs.push({r:'ai',t:String(j.reply),tr:String(j.tr||'')});
  return {reply:String(j.reply)};
}
async function chatTurn(seed,first){
  CH.busy=true;drawChat(true);
  const a=await chatAsk(seed,first);CH.busy=false;
  if(a.err){drawChat();KA.toast('Cevap alınamadı: '+esc(a.err),3500);return}
  drawChat();if(CH.auto)KA.speak(a.reply);
}
async function chatVTurn(seed,first){
  if(!C.on)return;cState('think');
  let a=await chatAsk(seed,first);
  if(a.err&&C.on){await sleep(600);a=await chatAsk(seed,first)}
  if(!C.on)return;
  if(a.err){KA.toast('Bağlantı koptu: '+a.err+'. Tekrar söyleyebilirsin.',4000);cListen({who:'Partner',silMs:1700,onTurn:chatHeard});return}
  const lo={who:'Partner',silMs:1700,onTurn:chatHeard};C.o=lo;
  await cSay(a.reply);if(!C.on||C.ph==='pause')return;
  cListen(lo);
}
function chatHeard(t){CH.msgs.push({r:'me',t});chatVTurn(null)}
function chatVEnd(){
  cStop();const me=CH.msgs.filter(m=>m.r==='me');
  if(me.length<3){hub();return}
  $('#main').innerHTML=`<div class="exh"><button class="btn btn-ghost btn-sm" data-a="hub">${ic('back')}Konuşma Koçu</button><span class="t">${esc(CH.name)} · görüşme bitti</span></div>
  <section class="card room"><span class="eyebrow">Görüşmenin dökümü</span><details><summary style="cursor:pointer;font-weight:800">Konuşmanın yazılı halini göster (${CH.msgs.length} satır)</summary><div class="chat" style="max-height:none;margin-top:10px" id="chat"></div></details>
  <div class="row" style="gap:8px"><button class="btn btn-p" data-go="chat">${I.chat}Yeni görüşme</button><button class="btn btn-ghost" data-a="hub">Konuşma Koçu</button></div></section>`;
  drawChat();chatEval();
}
async function chatEval(){
  const me=CH.msgs.filter(m=>m.r==='me');if(me.length<3){KA.toast('Değerlendirme için en az 3 mesaj yaz ya da söyle.');return}
  recStop();KA.stopSpeak();
  const box=document.createElement('div');box.className='card room';box.style.marginTop='14px';box.innerHTML='<span class="ka-spin"></span> Sohbetin değerlendiriliyor…';$('#main').appendChild(box);box.scrollIntoView({behavior:'smooth'});
  let r=null;try{r=await KA.askJ(CHEV,CH.msgs.map(m=>(m.r==='ai'?'Partner: ':'Student: ')+m.t).join('\n'),{tier:'quick',ms:40000})}catch(e){}
  const j=r&&r.json;if(!j){box.innerHTML='<p class="bad">Değerlendirme alınamadı.</p>';return}
  const fx=me.flatMap(m=>m.fx||[]);const L=a=>Array.isArray(a)?a:[];
  box.innerHTML=`<span class="eyebrow">Sohbet değerlendirmesi${j.seviye?' · tahmini seviye '+esc(j.seviye):''}</span><p style="line-height:1.6;margin:8px 0">${esc(j.ozet||'')}</p>${L(j.guclu).length?`<h3 style="margin:10px 0 6px;font-size:17px">Güçlü yönlerin</h3><ul>${L(j.guclu).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${L(j.gelisim).length?`<h3 style="margin:10px 0 6px;font-size:17px">Geliştirmen gerekenler</h3><ul>${L(j.gelisim).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${fx.length?`<h3 style="margin:10px 0 6px;font-size:17px">Sohbetteki düzeltmeler (${fx.length})</h3><div class="fix">${fx.map(f=>`<div><s>${esc(f.you)}</s> → <ins>${esc(f.better)}</ins><small>${esc(f.why||'')}</small></div>`).join('')}</div>`:''}${L(j.ifadeler).length?`<h3 style="margin:10px 0 6px;font-size:17px">Bu konu için kullanışlı ifadeler</h3><div class="fix">${L(j.ifadeler).map(x=>`<div><b lang="en">${esc(x.ifade)}</b> <button class="btn btn-ghost btn-sm" data-say="${esc(x.ifade)}" style="min-height:28px;padding:2px 8px">${I.play}</button><small>${esc(x.tr||'')}</small></div>`).join('')}</div>`:''}`;
  try{KA.addXp(10)}catch(e){}
}

/* ---------- Olaylar ---------- */
document.addEventListener('click',e=>{
  const t=e.target;
  const pt=t.closest('[data-pt]');if(pt){document.querySelectorAll('[data-pt]').forEach(b=>b.classList.toggle('on',b===pt));return}
  const sc=t.closest('[data-sc]');if(sc){document.querySelectorAll('[data-sc]').forEach(b=>b.classList.toggle('on',b===sc));return}
  const md=t.closest('[data-md]');if(md&&!md.disabled){document.querySelectorAll('[data-md]').forEach(b=>b.classList.toggle('on',b===md));return}
  if(t.closest('#orb')){cOrb();return}
  const go=t.closest('[data-go]');if(go){go.dataset.go==='exam'?examSetup():chatSetup();return}
  const a=t.closest('[data-a]');if(!a)return;
  ({hub,estart:examStart,next:sendAns,talk,replay:()=>{const x=EX.Q[EX.i];if(x)KA.speak(x.q)},reeval:()=>examEval(true),
    quit:()=>{if(EX.log.length&&!confirm('Sınavdan çıkılsın mı? Cevapların kaydedilmez.'))return;hub()},
    cstart:chatStart,csend:chatSend,cvend:chatVEnd,cpause:cPause,xend:()=>{if(EX.log.length>=3&&confirm('Sınav burada bitirilsin ve şimdiye kadarki cevapların değerlendirilsin mi?')){cStop();examEval(true);return}if(EX.log.length&&!confirm('Sınavdan çıkılsın mı? Cevapların kaydedilmez.'))return;hub()},ceval:chatEval,cend:()=>{if(CH.msgs&&CH.msgs.filter(m=>m.r==='me').length>=3&&confirm('Çıkmadan önce sohbetin değerlendirilsin mi?')){chatEval();return}hub()}}[a.dataset.a]||(()=>{}))();
});
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(!h)hub()});

const h=location.hash.slice(1);if(h==='exam')examSetup();else if(h==='chat')chatSetup();else hub();
})();
