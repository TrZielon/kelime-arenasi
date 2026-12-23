/* Pharos · AKIŞ · Sınav — mantık eski sayfayla aynı; kabuk ve görsel dil Akış */
const {$,esc}=KA;const ic=KA.ic;
const icT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7V5h14v2M12 5v14M9 19h6"/></svg>';
const icMark='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><ellipse cx="12" cy="12" rx="8" ry="6.5" transform="rotate(-10 12 12)"/><path d="M10 14l2-5 2 5m-3.3-1.6h2.6"/></svg>';

/* ---------- Kalıcı kayıt (tarayıcı veritabanı) ---------- */
const idb=(()=>{let dbp;const open=()=>dbp||(dbp=new Promise((ok,no)=>{const r=indexedDB.open('ka-sinav',1);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('exams'))d.createObjectStore('exams',{keyPath:'id'});if(!d.objectStoreNames.contains('files'))d.createObjectStore('files')};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
  const tx=(s,m,f)=>open().then(d=>new Promise((ok,no)=>{const t=d.transaction(s,m),q=f(t.objectStore(s));t.oncomplete=()=>ok(q&&q.result);t.onerror=()=>no(t.error)}));
  return {all:()=>tx('exams','readonly',s=>s.getAll()),get:id=>tx('exams','readonly',s=>s.get(id)),put:v=>tx('exams','readwrite',s=>s.put(v)),del:id=>Promise.all([tx('exams','readwrite',s=>s.delete(id)),tx('files','readwrite',s=>s.delete(id))]),file:id=>tx('files','readonly',s=>s.get(id)),putFile:(id,b)=>tx('files','readwrite',s=>s.put(b,id))};
})();

/* ---------- pdf.js (sitenin kendi kopyası) ---------- */
let pdfjs=null;
async function lib(){if(!pdfjs){pdfjs=await import('/lib/pdfjs/pdf-v3.min.mjs');pdfjs.GlobalWorkerOptions.workerSrc=new URL('/lib/pdfjs/pdf.worker-v3.min.mjs',location.href).href}return pdfjs}

/* ---------- Sınavı oku: soruları, şıkları, boşlukları ve yazı alanlarını bul ---------- */
const r1=n=>Math.round(n*10)/10;
const isRule=l=>{const c=l.t.replace(/\s/g,'');return c.replace(/[_.…\-–—]/g,'').length<=2&&/[_.…]{8,}/.test(c)&&(l.x1-l.x0)>110};
const SECRE=/^(part|section|bölüm|task|exercise)\b|^questions?\s+\d|^(choose|circle|fill in|complete|answer|read|write|match|decide)\b/i;
const TFRE=/\btrue\s*(or|\/|-)\s*false\b|\(\s*T\s*\/\s*F\s*\)|\bT\s*\/\s*F\b|doğru\s*(mu|\/|ya da|veya)\s*yanlış|\bD\s*\/\s*Y\b/i,NGRE=/not\s*given|\bNG\b/i;
// Birden fazla şık isteyen soruları bul: "Choose TWO", "Which two…", "iki doğru cevap", "all that apply"
const NUMW={two:2,three:3,'2':2,'3':3,iki:2,'üç':3};
function pickOf(t){
  t=String(t||'').replace(/\b(no|not)\s+more\s+than\s+\w+\s+(words?|numbers?)(\s*(\/|or|and)\s*(words?|numbers?))?/gi,'').replace(/en fazla \S+ (kelime|sözcük)/gi,'');let m;
  if(/more than one (answer|option)|all (that|which) apply|one or more|birden (fazla|çok)/i.test(t))return 9;
  if((m=t.match(/\b(?:choose|select|circle|mark|tick|pick|identify|underline|give|find)\s+(?:the\s+|any\s+)?(two|three|TWO|THREE|2|3)\b/i)))return NUMW[m[1].toLowerCase()];
  if((m=t.match(/\b(two|three|2|3)\s+(?:correct\s+|best\s+|right\s+|true\s+)?(?:answers|options|letters|statements|choices|reasons|words|items)\b/i)))return NUMW[m[1].toLowerCase()];
  if((m=t.match(/\bwhich\s+(two|three)\b/i)))return NUMW[m[1].toLowerCase()];
  if((m=t.match(/(iki|üç)\s+(?:tane\s+)?(?:doğru\s+)?(?:cevab|cevap|şık|seçenek|ifade)/i)))return NUMW[m[1].toLocaleLowerCase('tr')];
  return 0;
}
// OCR satırlarını (0-1000 kutular) pdf.js metin öğelerine çevir
function ocrToItems(lines,pw,ph){return lines.map(l=>{const [y0,x0,y1,x1]=l.b,top=y0/1000*ph,bot=y1/1000*ph,fs=Math.max(4,(bot-top)/1.1),y=top+fs*.85;return {str:l.t,transform:[fs,0,0,fs,x0/1000*pw,ph-y],width:Math.max(4,(x1-x0)/1000*pw),height:fs}})}
async function analyse(doc,ocr){
  const pages=[],L=[];let txt='';
  for(let p=1;p<=doc.numPages;p++){
    const page=await doc.getPage(p),vp=page.getViewport({scale:1}),tc=ocr&&ocr[p-1]?{items:ocrToItems(ocr[p-1],vp.width,vp.height)}:await page.getTextContent();
    pages.push([vp.width,vp.height]);
    const lines=[];
    tc.items.forEach(it=>{if(!it.str||!it.str.trim())return;const t=it.transform,fs=Math.hypot(t[2],t[3])||it.height||10,x=t[4],y=vp.height-t[5];let l=lines.find(q=>Math.abs(q.y-y)<Math.max(2,fs*.35));if(!l){l={p,y,fs,parts:[]};lines.push(l)}l.fs=Math.max(l.fs,fs);l.parts.push({x,w:it.width||fs*.5*it.str.length,s:it.str,fs})});
    lines.sort((a,b)=>a.y-b.y).forEach(l=>{l.parts.sort((a,b)=>a.x-b.x);let t='',end=-1e9;l.parts.forEach(a=>{if(t&&a.x-end>a.fs*.15&&!/\s$/.test(t))t+=' ';t+=a.s;end=a.x+a.w});
      l.t=t.replace(/\s+/g,' ').trim();l.x0=l.parts[0].x;l.x1=Math.max(...l.parts.map(a=>a.x+a.w));l.top=l.y-l.fs*.85;l.bot=l.y+l.fs*.25;l.ci=txt.length;txt+=l.t+'\n';L.push(l)});
  }
  const kIdx=(()=>{const re=/(cevap\s+anahtar|answer\s+key|key\s+to\s+(the\s+)?(questions|exercises))/ig;let m,last=-1;while((m=re.exec(txt)))last=m.index;return last>txt.length*.4?last:-1})(),keyTxt=kIdx>=0?L.filter(l=>l.ci>=kIdx-2).map(l=>{let out='',end=-1e9;l.parts.forEach(a=>{const gap=a.x-end;if(!out||gap>l.fs*1.1)out+=(out?' ':'')+'⟨'+Math.round(a.x)+'⟩'+a.s.trim();else out+=(gap>l.fs*.15?' ':'')+a.s.trim();end=a.x+a.w});return out}).join('\n').slice(0,26000):'';
  const empty={pages,qs:[],opts:4,doc:txt.slice(0,60000),keyTxt,scanned:L.length<3};
  if(L.length<3)return empty;
  // "1.", "1)", "Q1.", "Question 1:", "Question 1 -" gibi numaralandırmalar
  const QRE=/^(?:(?:Q(?:uestion)?|Soru)\s*(\d{1,3})\s*[.):\-–]?|(\d{1,3})\s*[.)])\s*(?=\S)/i;
  // Numaralı satırlardan olası diziler kur (okuma parçasının numaralı paragrafları da 1, 2, 3… diye gidebilir)
  const cand=[];L.forEach((l,i)=>{const m=l.t.match(QRE);if(m&&!/^\d{1,3}\s*[.)]\s*\d/.test(l.t))cand.push({i,n:+(m[1]||m[2]),qw:!!m[1]})});
  const seqs=[];
  cand.forEach((c,ci)=>{if(c.n!==1&&!(seqs.length===0&&ci===0&&!cand.some(x=>x.n===1)))return;const sq=[c.i];let want=c.n+1;for(let j=ci+1;j<cand.length;j++)if(cand[j].n===want){sq.push(cand[j].i);want++}seqs.push(sq)});
  // Her öğe için "soru mu, paragraf mı" puanı: şık, soru işareti, boşluk, D/Y, soru kelimesi artı; şıksız uzun metin eksi
  const OPTRE=/(^|\s)(\(([A-Ha-h])\)|([A-H])[.)]|([a-h])[.)])(?=\s|$)/g,QW=/^(?:(?:(?:Q(?:uestion)?|Soru)\s*)?\d{1,3}\s*[.):\-–]?\s*)(what|why|how|which|who|whom|whose|when|where|according|explain|describe|discuss|summari[sz]e|the (word|phrase|author|writer|passage|text)|in (paragraph|line|the)|choose|complete|write|fill|find|identify|do|does|is|are|can|give|list|state|mention|compare|it can be|we can|which of)/i;
  const itemScore=(i,nextI)=>{const end=Math.min(nextI==null?L.length:nextI,i+14);let blk=L[i].t,j=i+1;for(;j<end;j++){const a=L[j],b=L[j-1];if(a.p!==b.p||a.top-b.bot>Math.max(a.fs,b.fs)*1.6)break;blk+=' '+a.t}
    let rng='';for(let k=i;k<end;k++)rng+=' '+L[k].t;const letters=new Set();let m;OPTRE.lastIndex=0;while((m=OPTRE.exec(rng)))letters.add((m[3]||m[4]||m[5]).toUpperCase());
    let sc=0;const hasO=['A','B','C'].every(x=>letters.has(x)),q=/\?/.test(blk.slice(0,400)),bl=/_{3,}|\.{5,}|…{2,}/.test(rng),tf=TFRE.test(rng);
    if(/^(?:Q(?:uestion)?|Soru)\s*\d/i.test(L[i].t))sc+=3;if(hasO)sc+=4;if(q)sc+=2;if(bl)sc+=2;if(tf)sc+=2;if(QW.test(L[i].t))sc+=1;
    if(blk.length>320&&!hasO&&!q&&!bl&&!tf)sc-=3;else if(blk.length>520)sc-=1;
    return sc};
  let starts=[],best=-1e9;
  seqs.forEach(sq=>{let t=0;sq.forEach((li,x)=>{t+=itemScore(li,sq[x+1])});if(t>best||(t===best&&sq.length>starts.length)){best=t;starts=sq}});
  if(starts.length<2)return empty;
  const secAt=[],secPk=[];let sec='',spk=0;const S=new Set(starts);
  const PKR=[];let pend=0;
  const INSTR=/^(?:for\s+)?(?:questions?\s+\d|choose|select|pick|circle|mark|tick|identify)\b/i;
  L.forEach((l,i)=>{if(S.has(i)){secAt[i]=sec;secPk[i]=pend;pend=0;return}
    const pp=INSTR.test(l.t)?pickOf(l.t):0;
    if(pp){const r=l.t.match(/questions?\s+(\d{1,3})\s*(?:[-–—]|to|and|&|ve)\s*(\d{1,3})/i);if(r)PKR.push([+r[1],+r[2],pp]);else pend=pp}
    if(TFRE.test(l.t)||/write\s+(T|true)\b/i.test(l.t))sec=NGRE.test(l.t)?'tfng':/doğru|yanlış|\bD\s*\/\s*Y/i.test(l.t)?'dy':'tf';
    else if(/^(part|section|bölüm|task|exercise)\b/i.test(l.t)||/choose the (best|correct)|circle the|fill in|complete the|answer the following|write (a|your)|in your own words/i.test(l.t))sec=''});
  const secPick=n=>{const r=PKR.find(x=>n>=x[0]&&n<=x[1]);return r?r[2]:0};
  const qs=[];let maxL=4;
  starts.forEach((si,qi)=>{
    const ei=qi+1<starts.length?starts[qi+1]:L.length;
    const own=[L[si]];let k=si+1;
    for(;k<ei;k++){const a=L[k],b=own[own.length-1];if(a.p!==b.p||a.top-b.bot>Math.max(a.fs,b.fs)*2.2||isRule(a)||SECRE.test(a.t)||TFRE.test(a.t)&&a.t.length>40)break;own.push(a)}
    const sm=L[si].t.match(QRE),q={n:qi+1,src:sm?+(sm[1]||sm[2]):qi+1,p:L[si].p,x:r1(L[si].x0),y:r1(L[si].top),ci:L[si].ci,text:own.map(l=>l.t).join(' ').slice(0,900)};
    const [pw,ph]=pages[q.p-1];
    // şıklar
    const mk=[];
    for(let j=si;j<ei;j++){const l=L[j];if(j>si&&l.p>L[si].p+1)break;/* şıklar sonraki sayfaya taşmış olabilir */l.parts.forEach(a=>{const re=/(^|\s)(\(([A-Ha-h])\)|([A-H])[.)]|([a-h])[.)])(?=\s|$)/g;let m;const n=a.s.length||1;while((m=re.exec(a.s))){const ci=m.index+m[1].length,len=m[2].length;mk.push({l:(m[3]||m[4]||m[5]).toUpperCase(),j,p:l.p,x:a.x+a.w*ci/n,y:l.top,w:Math.max(a.w*len/n,l.fs*.55),h:l.bot-l.top})}})}
    let run=[];for(let i=0;i<mk.length;i++){if(mk[i].l!=='A')continue;const r=[mk[i]];for(let j=i+1;j<mk.length&&r.length<8;j++)if(mk[j].l===String.fromCharCode(65+r.length))r.push(mk[j]);if(r.length>run.length)run=r}
    if(run.length>=3){q.t='mc';q.opts=run.map(o=>({l:o.l,p:o.p,x:r1(o.x),y:r1(o.y),w:r1(o.w),h:r1(o.h)}));maxL=Math.max(maxL,run.length);
      // soru kökü: başlık satırı + şıklardan hemen önceki (paragraftan sonra gelen) satırlar
      const oj=run[0].j;let st=oj;while(st>si+1&&oj-st<6&&L[st-1].p===L[oj].p&&!(L[st].top-L[st-1].bot>Math.max(L[st].fs,L[st-1].fs)*1.3))st--;
      const stem=[];for(let x=st;x<=oj;x++)stem.push(x===oj?L[x].t.split(/(?:^|\s)(?:\(?[Aa]\)|[Aa][.)])\s/)[0]:L[x].t);
      q.stem=stem.join(' ').replace(/\s+/g,' ').trim().slice(0,600);if(q.stem)q.text=(L[si].t+' … '+q.stem).slice(0,900);
      const pk=pickOf(q.stem)||pickOf(L[si].t)||secPick(q.src)||secPk[si]||0;if(pk>1)q.pick=pk>=9?9:Math.min(pk,run.length)}
    else if(TFRE.test(q.text)||/\(\s*(T|F|true|false)\s*\)\s*$/i.test(q.text)||secAt[si]){
      const s=secAt[si],ng=NGRE.test(q.text)||s==='tfng',dy=/doğru|yanlış/i.test(q.text)||s==='dy';
      q.t='tf';q.ch=dy?['D','Y']:ng?['T','F','NG']:['T','F'];
      const l1=own[own.length-1],[w1]=pages[l1.p-1];
      q.tf={p:l1.p,x:r1(Math.min(w1-(q.ch.length*27+24),l1.x1+10)),y:r1(l1.top),h:r1(l1.bot-l1.top)};
    }else{
      const bl=[],rules=[];
      own.forEach(l=>{if(isRule(l)){rules.push(l);return}l.parts.forEach(a=>{const re=/_{3,}|\.{5,}|…{2,}/g;let m;const n=a.s.length||1;while((m=re.exec(a.s)))bl.push({p:l.p,x:r1(a.x+a.w*m.index/n),y:r1(l.top-2),w:r1(Math.max(a.w*m[0].length/n,34)),h:r1(l.bot-l.top+4)})})});
      if(bl.length&&!rules.length){q.t='blank';q.bl=bl.slice(0,6)}
      else{
        q.t='open';
        for(let j=k;j<ei&&isRule(L[j]);j++)rules.push(L[j]);
        const last=own[own.length-1];
        const rl=rules.filter(l=>l.p===(rules[0]||{}).p);
        if(rl.length){const a=rl[0],b=rl[rl.length-1],x0=Math.min(...rl.map(l=>l.x0)),x1=Math.max(...rl.map(l=>l.x1)),lh=rl.length>1?(b.y-a.y)/(rl.length-1):a.fs*1.8,top=a.y-lh*.95;
          q.area={p:a.p,x:r1(x0),y:r1(top),w:r1(x1-x0),h:r1(b.y+3-top),lh:r1(lh),lined:1}}
        else{const nl=k<L.length?L[k]:null,bottom=nl&&nl.p===last.p?nl.top-6:ph-36,top=last.bot+6,h=bottom-top,x=Math.max(q.x,36);
          if(h>=34)q.area={p:last.p,x:r1(x),y:r1(top),w:r1(Math.min(pw-36-x,pw-72)),h:r1(Math.min(h,340))};
          else q.pin={p:L[si].p,x:r1(Math.max(6,q.x-28)),y:r1(L[si].top)}}
      }
    }
    qs.push(q);
  });
  return {pages,qs,opts:maxL>=5?5:4,doc:txt.slice(0,60000),keyTxt,scanned:false};
}

/* ---------- Durum ---------- */
let EX=null,DOC=null,DOCT=null,PAGES=[],ZOOM=1,BASEW=0,TOOL='select',COLOR='#fde047',UNDO=[],saveT=null,tick=null,io=null,renderQ=[],rendering=0,TAB='ans';
const COLORS=['#fde047','#86efac','#f9a8d4','#93c5fd'];
const TYPES={mc:'Çoktan seçmeli',tf:'Doğru / Yanlış',blank:'Boşluk doldurma',open:'Yazılı'};
const TYPES2={mc:'Çoktan seçmeli · 1 şık',mc2:'Çoktan seçmeli · 2 şık',mc3:'Çoktan seçmeli · 3 şık',mc9:'Çoktan seçmeli · birden fazla',tf:'Doğru / Yanlış',blank:'Boşluk doldurma',open:'Yazılı'};
const tyVal=q=>multi(q)?'mc'+Math.min(9,q.pick):q.t;
const hasObjQ=()=>Array.from({length:EX.q},(_,i)=>qOf(i+1)).some(q=>q.p&&q.t!=='open');
const save=()=>{clearTimeout(saveT);saveT=setTimeout(()=>{if(EX){EX.updated=Date.now();idb.put(EX).catch(()=>{})}},350)};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const fmt=s=>{s=Math.max(0,Math.round(s));const h=s/3600|0,m=(s%3600)/60|0,x=s%60;return (h?h+':':'')+String(m).padStart(h?2:1,'0')+':'+String(x).padStart(2,'0')};
const LET='ABCDEFGH';
const qOf=k=>(EX.qs||[]).find(q=>q.n===k)||{n:k,t:'mc',gen:1};
const choices=q=>q.t==='tf'?q.ch:q.opts?q.opts.map(o=>o.l):LET.slice(0,EX.opts).split('');
const multi=q=>q.t==='mc'&&q.pick>1;
const has=(a,L,q)=>multi(q)?String(a||'').includes(L):a===L;
const pkLabel=q=>q.pick>=9?'Çoklu':q.pick+' şık';
function mScore(a,key){const K=new Set(String(key||'').split('')),A=[...new Set(String(a||'').split(''))];if(!K.size)return 0;const right=A.filter(x=>K.has(x)).length,wrong=A.length-right;return Math.max(0,right-wrong)/K.size}
const answered=k=>{const a=EX.ans[k];return Array.isArray(a)?a.some(v=>String(v||'').trim()):!!String(a||'').trim()};
const nAnswered=()=>Array.from({length:EX.q},(_,i)=>i+1).filter(answered).length;
const norm=s=>String(s||'').toLowerCase().replace(/[^\p{L}\p{N}\s'-]/gu,' ').replace(/\s+/g,' ').trim();
function verdict(k){
  const q=qOf(k),key=EX.key[k];if(!EX.result||key==null||key==='')return '';
  if(q.t==='open')return '';
  if(!answered(k))return 'empty';
  if(q.t==='blank'){const ks=String(key).split(/\s*[;|]\s*/),as=EX.ans[k]||[];return ks.every((kv,i)=>kv.split('/').map(norm).includes(norm(as[i])))?'ok':'no'}
  if(multi(q)){const sc=mScore(EX.ans[k],key);return sc>=1?'ok':sc>0?'part':'no'}
  return EX.ans[k]===key?'ok':'no';
}

/* ---------- Kütüphane ---------- */
async function library(){delete document.body.dataset.ton;temaRestore();
  stopExam();EX=null;
  let list=[];try{list=(await idb.all()).sort((a,b)=>b.updated-a.updated)}catch(e){}
  $('#main').innerHTML=`<div class="lib"><section class="card lib-txt"><span class="eyebrow">Sınav Odası</span><h1>Sınavını yükle, kâğıt üstünde çöz</h1><p>PDF'teki bütün sorular ve paragraflar birebir görünür. Sınav, içindeki soru tiplerine göre kendini kurar: şıkları kâğıdın üstünde daire içine al, boşlukları doldur, yazılı soruların cevabını sayfaya yaz.</p>
    <div class="feat"><div><b>${icMark}Şıkkı işaretle</b>Çoktan seçmeli ve doğru/yanlış sorularda harfe dokun, kalemle daire içine alınır.</div><div><b>${icT}Sayfaya yaz</b>Boşluk doldurma ve yazılı sorularda cevap kutusu sorunun yanında açılır.</div><div><b>${ic('hl')}Vurgula, not al</b>Metni vurgula, altını çiz, kalemle çiz, sayfaya not iğnesi koy.</div><div><b>${ic('check')}Puanını gör</b>Cevap anahtarıyla anında puanla; yazılı cevapları yapay zekâ değerlendirsin.</div></div></section>
  <div class="updrop" id="drop" tabindex="0"><span class="ico">${ic('upload')}</span><b>Sınav PDF'ini ya da fotoğraflarını bırak</b><span class="mut">PDF, taranmış PDF ya da kâğıdın fotoğrafları · birden fazla sayfa seçebilirsin</span><span class="row" style="gap:8px;justify-content:center;flex-wrap:wrap;margin-top:14px"><label class="btn btn-p" style="cursor:pointer">${ic('upload')}PDF seç<input type="file" id="pf" accept="application/pdf,.pdf" hidden></label><label class="btn btn-ghost" style="cursor:pointer">${ic('phone')}Fotoğraf çek<input type="file" id="pc" accept="image/*" capture="environment" hidden></label><label class="btn btn-ghost" style="cursor:pointer">${ic('upload')}Fotoğrafları seç<input type="file" id="pi" accept="image/*" multiple hidden></label></span><label class="rdm"><input type="checkbox" id="rdm" ${KA.store.raw('ka_sinav_rdm','')==='1'?'checked':''}><span><b>Bu kâğıdı çözdüm.</b> İşaretlediğim şıkları ve boşluklara yazdıklarımı da oku, cevap kâğıdına kaydet.</span></label><span id="upmsg" class="upmsg"></span></div></div>
  ${list.length?`<h2 style="font-size:22px;margin:0 0 12px">Sınavların</h2><div class="exlist">${list.map(x=>{const n=Object.keys(x.ans||{}).length;return `<div class="card excard" data-open="${x.id}" role="button" tabindex="0"><div class="th">${x.thumb?`<img src="${x.thumb}" alt="">`:''}</div><div class="tx"><b>${esc(x.title)}</b><span class="mut">${x.pages} sayfa · ${x.q} soru${x.result&&x.result.pct!=null?` · <b style="display:inline;color:var(--ok)">%${x.result.pct}</b>`:''}</span><div class="bar"><i style="width:${x.q?Math.min(100,n/x.q*100):0}%"></i></div><div class="ft"><span class="mut">${n}/${x.q} cevaplandı</span><button class="ka-icon-btn" data-del="${x.id}" aria-label="Sınavı sil" style="width:32px;height:32px">${ic('trash')}</button></div></div></div>`}).join('')}</div>`:''}<a class="card mkex" style="margin-top:22px" href="/akis/sinav/"><span class="mkic">${ic('spark')}</span><span class="mktx"><b>Sınav oluştur</b><span>PDF\'in yok mu? Gerçek BUEPT denemelerine benzer yeni bir reading sınavı hazırlansın: aynı soru tipleri, gerçek süre, açıklamalı sonuç.</span></span><span class="btn btn-p">Oluştur${ic('arrow')}</span></a>`;
  const drop=$('#drop'),pf=$('#pf');
  drop.ondragover=e=>{e.preventDefault();drop.classList.add('over')};drop.ondragleave=()=>drop.classList.remove('over');
  drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');const fs=[...e.dataTransfer.files];if(fs.length)upload(fs)};
  drop.onkeydown=e=>{if(e.target===drop&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pf.click()}};
  drop.onclick=e=>{if(!e.target.closest('label'))pf.click()};
  const rd=$('#rdm');if(rd)rd.onchange=()=>KA.store.set('ka_sinav_rdm',rd.checked?'1':'');
  ['#pf','#pc','#pi'].forEach(id=>{const i=$(id);i.onclick=e=>e.stopPropagation();i.onchange=()=>{const fs=[...i.files];i.value='';if(fs.length)upload(fs)}});
}
// JPEG sayfalarından PDF oluştur (fotoğrafla yüklenen sınavlar için)
function makePdf(pgs){
  const enc=new TextEncoder(),parts=[],offs=[];let len=0;
  const put=x=>{const b=typeof x==='string'?enc.encode(x):x;parts.push(b);len+=b.length};
  const obj=(n,body)=>{offs[n]=len;put(n+' 0 obj\n');body();put('\nendobj\n')};
  put('%PDF-1.4\n');
  const n=pgs.length,kids=pgs.map((_,i)=>(3+i*3)+' 0 R').join(' ');
  obj(1,()=>put('<< /Type /Catalog /Pages 2 0 R >>'));
  obj(2,()=>put(`<< /Type /Pages /Kids [${kids}] /Count ${n} >>`));
  pgs.forEach((g,i)=>{const P=3+i*3,W=600,H=Math.round(600*g.h/g.w*100)/100,cs=`q ${W} 0 0 ${H} 0 0 cm /Im0 Do Q`;
    obj(P,()=>put(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im0 ${P+2} 0 R >> >> /Contents ${P+1} 0 R >>`));
    obj(P+1,()=>put(`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`));
    obj(P+2,()=>{put(`<< /Type /XObject /Subtype /Image /Width ${g.w} /Height ${g.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${g.bytes.length} >>\nstream\n`);put(g.bytes);put('\nendstream')});
  });
  const tot=3+n*3,xo=len;let x=`xref\n0 ${tot}\n0000000000 65535 f \n`;for(let i=1;i<tot;i++)x+=String(offs[i]).padStart(10,'0')+' 00000 n \n';
  put(x+`trailer\n<< /Size ${tot} /Root 1 0 R >>\nstartxref\n${xo}\n%%EOF\n`);
  const out=new Uint8Array(len);let o=0;parts.forEach(b=>{out.set(b,o);o+=b.length});return out;
}
async function ocrAll(imgs,msg){
  const res=new Array(imgs.length),errs=[];let done=0,src='';
  const say=t=>{msg.innerHTML=`<span class="ka-spin"></span> ${esc(t)}`};
  say(`Sayfalar okunuyor… (0/${imgs.length})`);
  await Promise.all(imgs.map(async(img,i)=>{const r=await KA.ocrLayout(img,{status:t=>say(`Sayfa ${i+1}: ${t}`)});res[i]=r.lines;if(r.err&&!r.lines.length)errs.push(r.err);src=src||r.src||'';done++;say(`Sayfalar okunuyor… (${done}/${imgs.length})`)}));
  return {pages:res,errs,src};
}
async function upload(files){
  const msg=$('#upmsg');
  files=[].concat(files).filter(Boolean);
  const imgs=files.filter(KA.isImage),pdf=files.find(f=>/\.pdf$/i.test(f.name)||f.type==='application/pdf');
  if(!imgs.length&&!pdf){msg.textContent='Lütfen PDF dosyası ya da sınav kâğıdının fotoğrafını seç.';return}
  try{
    let buf,title,ocr=null,info,doc,task;const L=await lib();
    if(!pdf){
      if(imgs.length>20){msg.textContent='En fazla 20 fotoğraf seçebilirsin.';return}
      imgs.sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));
      msg.innerHTML='<span class="ka-spin"></span> Fotoğraflar hazırlanıyor…';
      const pre=[];for(const f of imgs)pre.push(await KA.prepImage(f,2000));
      buf=makePdf(pre.map(g=>({w:g.w,h:g.h,bytes:KA.b64bytes(g.data)})));
      const r=await ocrAll(pre,msg);
      if(r.pages.every(p=>!p||!p.length)){msg.textContent='Fotoğraftaki yazılar okunamadı'+(r.errs[0]?' ('+r.errs[0]+')':'')+'. Kâğıdı düz, ışıklı ve tam kadrajda çekip tekrar dene.';return}
      ocr=r.pages;title='Fotoğraftan sınav · '+new Date().toLocaleDateString('tr-TR');
    }else{
      if(pdf.size>60*1024*1024){msg.textContent='Dosya çok büyük (en fazla 60 MB).';return}
      msg.innerHTML='<span class="ka-spin"></span> PDF okunuyor, sorular ve soru tipleri çıkarılıyor…';
      buf=new Uint8Array(await pdf.arrayBuffer());title=pdf.name.replace(/\.pdf$/i,'').replace(/[_-]+/g,' ').trim()||'Sınav';
    }
    task=L.getDocument({data:buf.slice()});doc=await task.promise;
    info=await analyse(doc,ocr);
    if(!ocr&&info.scanned&&doc.numPages<=20){
      // taranmış PDF: sayfaları resme çevirip oku
      msg.innerHTML='<span class="ka-spin"></span> Taranmış PDF, sayfalar okunuyor…';
      const pre=[];for(let n=1;n<=doc.numPages;n++){const pg=await doc.getPage(n),v1=pg.getViewport({scale:1}),vp=pg.getViewport({scale:1800/v1.width}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;await pg.render({canvasContext:c.getContext('2d'),canvas:c,viewport:vp}).promise;pre.push(await KA.prepImage(c,2000))}
      const r=await ocrAll(pre,msg);
      if(r.pages.some(p=>p&&p.length)){ocr=r.pages;info=await analyse(doc,ocr)}
    }
    const p1=await doc.getPage(1),vp=p1.getViewport({scale:300/p1.getViewport({scale:1}).width});
    const c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;await p1.render({canvasContext:c.getContext('2d'),canvas:c,viewport:vp}).promise;
    const id=uid();
    const ex={id,v:6,ocrL:ocr||null,title,pages:doc.numPages,q:info.qs.length||20,opts:info.opts,qs:info.qs,doc:info.doc,keyTxt:info.keyTxt||'',scanned:ocr?false:info.scanned,ocr:!!ocr,detected:!!info.qs.length,
      ans:{},flags:{},key:{},ai:{},annos:{},elapsed:0,limit:0,created:Date.now(),updated:Date.now(),thumb:c.toDataURL('image/jpeg',.7)};
    await idb.putFile(id,buf);await idb.put(ex);
    task.destroy();
    if(ocr)KA.store.set('ka_sinav_ocr_toast',id);
    const rdm=$('#rdm');if(rdm&&rdm.checked)KA.store.set('ka_sinav_marks',id);
    location.hash=id;
  }catch(e){msg.textContent='Sınav açılamadı: '+(e&&e.message||e)}
}

/* ---------- Sınav ekranı ---------- */
function stopExam(){clearInterval(tick);tick=null;if(io){io.disconnect();io=null}if(DOCT){try{DOCT.destroy()}catch(e){}DOCT=null;DOC=null}PAGES=[];renderQ=[];removeFab();document.removeEventListener('selectionchange',onSelChange)}
async function openExam(id){
  stopExam();
  EX=await idb.get(id);if(!EX){location.hash='';return}
  EX.ai=EX.ai||{};
  const buf=await idb.file(id);
  $('#main').innerHTML=`<div class="card exbar" id="bar">
    <button class="btn btn-ghost btn-sm" data-a="lib">${ic('back')}Sınavlar</button>
    <span class="ttl" title="${esc(EX.title)}">${esc(EX.title)}</span>
    <div class="tools" role="toolbar" aria-label="Araçlar">
      <button data-tool="select" title="İşaretle ve seç (Esc)">${ic('cursor')}</button>
      <button data-tool="circ" title="Sayfada daire içine al (O)">${icMark}</button>
      <button data-tool="hl" title="Vurgula (V)">${ic('hl')}</button>
      <button data-tool="ul" title="Altını çiz (U)">${ic('ul')}</button>
      <button data-tool="pen" title="Kalem (P)">${ic('pen')}</button>
      <button data-tool="txt" title="Sayfanın üstüne yaz (T)">${icT}</button>
      <button data-tool="note" title="Not iğnesi (N)">${ic('note')}</button>
      <button data-tool="erase" title="Silgi (E)">${ic('eraser')}</button>
    </div>
    <div class="sw" id="sw">${COLORS.map(c=>`<button data-color="${c}" style="background:${c}" aria-label="Renk"></button>`).join('')}</div>
    <div class="tools"><button data-a="undo" title="Geri al (Cmd+Z)">${ic('undo')}</button><button data-a="zout" title="Küçült">${ic('zout')}</button><button data-a="zin" title="Büyüt">${ic('zin')}</button><button data-a="tone" id="toneB" title="Sayfa tonu: göz yormaması için krem ya da gece" aria-label="Sayfa tonu"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><span class="tnm"></span></button></div>
    <span class="grow"></span>
    <span class="tmr" id="tmr" title="Süre">${ic('clock')}<span>0:00</span></span>
  </div>
  ${KA.store.raw('ka_sinav_hint','')?'':`<div class="card hintbar" id="hint"><span><b>Kâğıt üstünde çöz:</b> Bulunan şıklara doğrudan dokunarak daire içine alabilirsin. Her yerde işaretlemek için ${icMark} <b>Daire</b>, sayfanın üstüne yazmak için <b>T</b> aracını seç.</span><button class="ka-icon-btn" data-a="hint" aria-label="Kapat">${ic('x')}</button></div>`}
  <div class="exbody"><div class="pages" id="pages"><div class="mut" style="padding:40px"><span class="ka-spin"></span> Sınav açılıyor…</div></div><aside class="card sheet" id="sheet"></aside></div>
  <button class="btn btn-p sheet-fab" data-a="sheet">${ic('list')}Cevap kâğıdı</button>`;
  setTool(TOOL);setColor(COLOR);
  const L=await lib();
  DOCT=L.getDocument({data:new Uint8Array(buf).slice()});DOC=await DOCT.promise;
  if(!EX.v||!EX.qs){const info=await analyse(DOC);EX.v=6;EX.qs=info.qs;EX.doc=info.doc;EX.keyTxt=info.keyTxt||'';EX.scanned=info.scanned;if(info.qs.length){EX.q=Math.max(info.qs.length,EX.q||0);EX.opts=info.opts;EX.detected=true}save()}
  else if(EX.v<6&&(!EX.ocr||EX.ocrL)){
    // Eski sürümde numaralı paragraflar soru sanılmış olabilir: soruları yeniden bul, uyan cevapları koru
    const info=await analyse(DOC,EX.ocrL||null);
    EX.keyTxt=info.keyTxt||'';
    if(info.qs.length){const old={},sig=q=>q.t+':'+(q.pick||1)+':'+((q.opts||[]).length);(EX.qs||[]).forEach(q=>old[q.n]=sig(q));
      const same=info.qs.length===(EX.qs||[]).length&&info.qs.every(q=>old[q.n]===sig(q));
      if(!same){const keep=(o)=>{const r={};Object.keys(o||{}).forEach(k=>{const q=info.qs.find(x=>x.n===+k);if(q&&old[+k]===sig(q))r[k]=o[k]});return r};
        EX.ans=keep(EX.ans);EX.key=keep(EX.key);EX.result=null;EX.qs=info.qs;EX.q=info.qs.length;EX.opts=info.opts;EX.detected=true;EX.doc=info.doc;
        setTimeout(()=>KA.toast('Sorular yeniden okundu: kaç şık seçileceği artık her sorunun kendi cümlesinden belirleniyor.',5200),600)}}
    EX.v=6;save()}
  if(!EX.pkv){(EX.qs||[]).forEach(q=>{if(q.t==='mc'&&q.pick==null){const pk=pickOf(q.text);if(pk>1)q.pick=pk>=9?9:Math.min(pk,(q.opts||[]).length||5)}});EX.pkv=1;save()}
  applyTone();
  if(!Object.keys(EX.key||{}).length&&hasDocKey()){const tk=tableKey(EX.keyTxt),need=Math.max(3,Math.round(EX.q*.6));if(Object.keys(tk).length>=need){const n=applyKey(tk);if(n>=need)setTimeout(()=>KA.toast('Cevap anahtarı PDF\'in sonundan alındı ('+n+' soru). Bitirince otomatik puanlanır.',5200),700);else EX.key={}}}
  drawSheet();
  const sizes=[];for(let i=1;i<=DOC.numPages;i++){const v=(await DOC.getPage(i)).getViewport({scale:1});sizes.push([v.width,v.height])}
  BASEW=sizes[0][0];
  PAGES=sizes.map(([w,h],i)=>({n:i+1,w,h,el:null,done:0}));
  fitZoom();layout();
  document.addEventListener('selectionchange',onSelChange);
  let last=performance.now();
  tick=setInterval(()=>{const now=performance.now();if(!document.hidden&&!EX.result){EX.elapsed+=(now-last)/1000;save()}last=now;drawTimer()},1000);drawTimer();
  if(EX.ocr&&KA.store.raw('ka_sinav_ocr_toast','')===EX.id){KA.store.del('ka_sinav_ocr_toast');KA.toast(EX.detected?`Fotoğraftan ${EX.q} soru okundu. Şıkların yerini kontrol et; kayan varsa Daire aracıyla işaretleyebilirsin.`:'Yazılar okundu ama soru numaraları ayırt edilemedi: cevapları sağdaki kâğıda işaretle.',6500)}
  else if(EX.scanned)KA.toast('Bu PDF taranmış görünüyor: cevapları sağdaki forma işaretle ya da Yazı aracıyla sayfaya yaz.',5200);
  if(KA.store.raw('ka_sinav_marks','')===EX.id){KA.store.del('ka_sinav_marks');readMarks(true)}
}
function fitZoom(){const box=$('#pages');const w=box.clientWidth-8;ZOOM=Math.max(.5,Math.min(1.6,w/BASEW))}
function layout(){
  const box=$('#pages');if(!box)return;
  const frac=document.documentElement.scrollHeight?scrollY/document.documentElement.scrollHeight:0;
  if(io)io.disconnect();renderQ=[];
  box.innerHTML=PAGES.map(p=>{const W=Math.floor(p.w*ZOOM),H=Math.floor(p.h*ZOOM);return `<div class="pg" data-p="${p.n}" style="width:${W}px;height:${H}px;--scale-factor:${ZOOM}"><div class="load">Sayfa ${p.n}</div><canvas></canvas><svg class="anno" viewBox="0 0 1000 ${(1000*p.h/p.w).toFixed(1)}" preserveAspectRatio="none"></svg><div class="textLayer"></div><svg class="ink" viewBox="0 0 1000 ${(1000*p.h/p.w).toFixed(1)}" preserveAspectRatio="none"></svg><div class="ov"></div><div class="qlay">${qlayHTML(p.n)}</div><div class="notes"></div><span class="pgno">${p.n} / ${PAGES.length}</span></div>`}).join('');
  PAGES.forEach(p=>{p.el=box.querySelector(`.pg[data-p="${p.n}"]`);p.done=0;drawAnnos(p.n);bindPage(p);p.el.querySelectorAll('.bl').forEach(fitBl)});
  io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const p=PAGES[+e.target.dataset.p-1];if(p&&!p.done)queue(p)}}),{rootMargin:'900px 0px'});
  PAGES.forEach(p=>io.observe(p.el));
  requestAnimationFrame(()=>scrollTo(0,frac*document.documentElement.scrollHeight));
}
function queue(p){if(!renderQ.includes(p))renderQ.push(p);pump()}
function pump(){while(rendering<2&&renderQ.length){const p=renderQ.shift();if(p.done)continue;p.done=1;rendering++;renderPage(p).catch(()=>{p.done=0}).finally(()=>{rendering--;pump()})}}
async function renderPage(p){
  const page=await DOC.getPage(p.n),z=ZOOM,el=p.el;
  const dpr=Math.min(2,window.devicePixelRatio||1),vp=page.getViewport({scale:z}),rv=page.getViewport({scale:z*dpr});
  const c=el.querySelector('canvas');c.width=Math.floor(rv.width);c.height=Math.floor(rv.height);
  await page.render({canvasContext:c.getContext('2d'),canvas:c,viewport:rv}).promise;
  if(z!==ZOOM||el!==p.el)return;
  const ld=el.querySelector('.load');if(ld)ld.remove();
  // Şık harfi sayfada görünmüyorsa (ör. harfin yerine yuvarlak düğme basılmışsa) harfi dokunma halkasının içinde göster
  try{const g=c.getContext('2d',{willReadFrequently:true}),k=z*dpr;EX.qs.forEach(q=>{if(q.t!=='mc'||!q.opts)return;q.opts.filter(o=>o.p===p.n).forEach(o=>{
    const x=Math.max(0,Math.floor(o.x*k)),y=Math.max(0,Math.floor(o.y*k)),w=Math.max(1,Math.ceil(o.w*k*.5)),h=Math.max(1,Math.ceil(o.h*k));
    const d=g.getImageData(x,y,w,h).data;let ink=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>128&&d[i]+d[i+1]+d[i+2]<380)ink++;
    o.hid=ink<(w*h)*.02?1:0})});redrawQ()}catch(e){}
  const tl=el.querySelector('.textLayer');tl.innerHTML='';
  try{const t=new pdfjs.TextLayer({textContentSource:page.streamTextContent(),container:tl,viewport:vp});await t.render()}catch(e){}
  tl.addEventListener('mousedown',()=>tl.classList.add('selecting'));
  document.addEventListener('mouseup',()=>tl.classList.remove('selecting'));
}

/* ---------- Kâğıt üstü cevap katmanı ---------- */
function qlayHTML(pn){
  if(!EX.qs||!PAGES[pn-1])return '';
  const pw=PAGES[pn-1].w,ph=PAGES[pn-1].h,P=(x,y,w,h)=>`left:${(x/pw*100).toFixed(3)}%;top:${(y/ph*100).toFixed(3)}%;${w!=null?`width:${(w/pw*100).toFixed(3)}%;`:''}${h!=null?`height:${(h/ph*100).toFixed(3)}%;`:''}`;
  const km=EX.keyMode;let h='';
  EX.qs.forEach(q=>{const n=q.n;if(n>EX.q)return;const a=km?EX.key[n]:EX.ans[n],v=verdict(n),key=EX.key[n];
    const cls=L=>{const ia=has(a,L,q);if(EX.result&&key){const ik=has(key,L,q);return ik?(ia?'ok':'key'):(ia?'no':'')}return ia?'on':''};
    if(multi(q)&&q.p===pn)h+=`<span class="pkb" style="${P(Math.max(1,q.x-46),q.y)}" title="Bu soruda ${q.pick>=9?'birden fazla':q.pick} şık seçilir">${pkLabel(q)}</span>`;
    if(q.t==='mc')q.opts.filter(o=>o.p===pn).forEach(o=>{h+=`<button class="mk ${cls(o.l)}${o.hid?' lbl':''}" data-mq="${n}" data-l="${o.l}" style="${P(o.x-1,o.y,o.w+2,o.h)}" title="${n}. soru · ${o.l} şıkkı" aria-label="${n}. soru ${o.l} şıkkı"></button>`});
    else if(q.t==='tf'&&q.tf.p===pn)h+=`<div class="tfc" style="${P(q.tf.x,q.tf.y-1)}">${q.ch.map(c=>`<button class="${cls(c)}" data-mq="${n}" data-l="${c}" aria-label="${n}. soru ${c}">${c}</button>`).join('')}</div>`;
    else if(q.t==='blank')q.bl.forEach((b,i)=>{if(b.p===pn)h+=`<input class="bl ${v==='ok'?'ok':v==='no'?'no':''}" data-bq="${n}" data-i="${i}" data-w="${b.w}" value="${esc(((EX.ans[n]||[])[i])||'')}" style="${P(b.x,b.y,b.w,b.h)}" autocomplete="off" spellcheck="false" aria-label="${n}. soru, ${i+1}. boşluk" ${EX.result?'readonly':''}>`});
    else if(q.t==='open'){
      if(q.area&&q.area.p===pn)h+=`<textarea class="wr ${q.area.lined?'lined':''}" data-wq="${n}" style="${P(q.area.x,q.area.y,q.area.w,q.area.h)}${q.area.lined?`--lh:${q.area.lh}px;`:''}" placeholder="${n}. sorunun cevabını buraya yaz" spellcheck="false" ${EX.result?'readonly':''}>${esc(EX.ans[n]||'')}</textarea>`;
      else if(q.pin&&q.pin.p===pn)h+=`<button class="wrb ${answered(n)?'has':''}" data-wp="${n}" style="${P(q.pin.x,q.pin.y)}" title="${n}. soruya cevap yaz">✎</button>`}
  });
  return h;
}
function fitBl(el){const p=el.closest('.pg');if(!p)return;const z=parseFloat(p.style.getPropertyValue('--scale-factor'))||1,base=+el.dataset.w*z,u=el.value.length*.48+1;let f=Math.min(14.5*z,base/u);if(f<9*z){f=9*z;el.style.width=u*f+'px'}else el.style.width=base+'px';el.style.fontSize=f+'px'}
function redrawQ(){PAGES.forEach(p=>{const l=p.el&&p.el.querySelector('.qlay');if(l){l.innerHTML=qlayHTML(p.n);l.querySelectorAll('.bl').forEach(fitBl)}})}
function toggleMulti(cur,v,q){let s=String(cur||'');if(s.includes(v))return s.replace(v,'');s+=v;const mx=q.pick>=9?99:q.pick;if(s.length>mx){s=s.slice(s.length-mx);KA.toast(`Bu soruda ${mx} şık seçilir; ilk seçtiğin kaldırıldı.`)}return s}
function setAns(k,v){
  const q=qOf(k);
  if(!EX.keyMode&&EX.result)return KA.toast('Sınav puanlandı. Değiştirmek için “Yeniden çöz”e bas.');
  const O=EX.keyMode?EX.key:EX.ans;
  if(multi(q)){const s2=toggleMulti(O[k],v,q);if(s2)O[k]=s2;else delete O[k]}
  else if(O[k]===v)delete O[k];else O[k]=v;
  if(!EX.keyMode)KA.sfx.tick();
  save();redrawQ();drawSheet();
}
function openAnsPop(n){
  const q=qOf(n);if(!q.pin)return;const p=PAGES[q.pin.p-1];if(!p)return;
  document.querySelectorAll('.nedit').forEach(x=>x.remove());
  const ed=document.createElement('div');ed.className='nedit';
  const W=p.el.clientWidth;ed.style.left=Math.min(Math.max(0,q.pin.x/p.w*W+30),W-280)+'px';ed.style.top=(q.pin.y/p.h*p.el.clientHeight)+'px';
  ed.innerHTML=`<div class="row" style="justify-content:space-between;margin-bottom:6px"><b style="font-size:13px">${n}. sorunun cevabı</b><button class="ka-icon-btn" style="width:28px;height:28px" data-x>${ic('x')}</button></div><textarea class="hand" placeholder="Cevabını yaz…" ${EX.result?'readonly':''}>${esc(EX.ans[n]||'')}</textarea><div class="row" style="justify-content:flex-end;margin-top:8px"><button class="btn btn-p btn-sm" data-s>Kaydet</button></div>`;
  p.el.appendChild(ed);const ta=ed.querySelector('textarea');ta.focus();
  const close=()=>{if(!EX.result){const v=ta.value;if(v.trim())EX.ans[n]=v;else delete EX.ans[n];save()}ed.remove();redrawQ();drawSheet()};
  ed.querySelector('[data-s]').onclick=close;ed.querySelector('[data-x]').onclick=close;
  ed.addEventListener('pointerdown',e=>e.stopPropagation());ed.addEventListener('click',e=>e.stopPropagation());
}

/* ---------- Araçlar ---------- */
function setTool(t){TOOL=t;const pg=$('#pages');if(pg)pg.className='pages t-'+t;document.querySelectorAll('[data-tool]').forEach(b=>b.classList.toggle('on',b.dataset.tool===t));const sw=$('#sw');if(sw)sw.style.visibility=['hl','ul','pen'].includes(t)?'visible':'hidden';removeFab()}
function setColor(c){COLOR=c;document.querySelectorAll('[data-color]').forEach(b=>b.classList.toggle('on',b.dataset.color===c))}
const annos=n=>(EX.annos[n]=EX.annos[n]||[]);
function addAnno(n,a){a.id=uid();annos(n).push(a);UNDO.push({t:'add',n,id:a.id});drawAnnos(n);save()}
function delAnno(n,id){const L=annos(n),i=L.findIndex(a=>a.id===id);if(i<0)return;const [a]=L.splice(i,1);UNDO.push({t:'del',n,a});drawAnnos(n);save();drawSheet()}
function undo(){const u=UNDO.pop();if(!u)return KA.toast('Geri alınacak işlem yok.');if(u.t==='add'){const L=annos(u.n),i=L.findIndex(a=>a.id===u.id);if(i>=0)L.splice(i,1)}else annos(u.n).push(u.a);drawAnnos(u.n);save();drawSheet()}
const ulColor=c=>({'#fde047':'#ca8a04','#86efac':'#15803d','#f9a8d4':'#be185d','#93c5fd':'#1d4ed8'}[c]||'#dc2626');
function drawAnnos(n){
  const p=PAGES[n-1];if(!p||!p.el)return;
  const L=EX.annos[n]||[],H=1000*p.h/p.w;
  p.el.querySelector('.anno').innerHTML=L.filter(a=>a.t==='hl'||a.t==='box').map(a=>`<g data-id="${a.id}">${a.r.map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${a.c}" fill-opacity=".55"/>`).join('')}</g>`).join('');
  p.el.querySelector('.ink').innerHTML=L.filter(a=>a.t==='circ').map(a=>`<ellipse data-id="${a.id}" cx="${a.x}" cy="${a.y}" rx="17" ry="11.5" transform="rotate(-8 ${a.x} ${a.y})" fill="none" stroke="#1f3fb0" stroke-width="2.6"/>`).join('')+L.filter(a=>a.t==='ul'||a.t==='pen').map(a=>a.t==='ul'?`<g data-id="${a.id}">${a.r.map(([x,y,w,h])=>`<line x1="${x}" y1="${(y+h-.6).toFixed(1)}" x2="${x+w}" y2="${(y+h-.6).toFixed(1)}" stroke="${ulColor(a.c)}" stroke-width="2.4" stroke-linecap="round"/>`).join('')}</g>`:`<path data-id="${a.id}" d="${a.d}" fill="none" stroke="${ulColor(a.c)}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  p.el.querySelector('.notes').innerHTML=L.filter(a=>a.t==='note').map(a=>`<button class="pin" data-pin="${a.id}" style="left:${a.x/10}%;top:${a.y/H*100}%" title="${esc(a.text||'Not')}"><svg viewBox="0 0 30 34"><path d="M15 33C15 33 2 20 2 12a13 13 0 0 1 26 0c0 8-13 21-13 21z" fill="#fbbf24" stroke="#b45309" stroke-width="1.5"/></svg><span>${noteNo(a)}</span></button>`).join('')
    +L.filter(a=>a.t==='txt').map(a=>`<textarea class="tbx" data-tx="${a.id}" rows="1" spellcheck="false" style="left:${a.x/10}%;top:${a.y/H*100}%;width:${a.w/10}%">${esc(a.text||'')}</textarea>`).join('');
  p.el.querySelectorAll('.tbx').forEach(fitTbx);
}
const fitTbx=t=>{t.style.height='auto';t.style.height=t.scrollHeight+'px'};
const allNotes=()=>Object.entries(EX.annos).flatMap(([n,L])=>L.filter(a=>a.t==='note').map(a=>Object.assign({n:+n},a))).sort((a,b)=>a.n-b.n||a.y-b.y);
const noteNo=a=>allNotes().findIndex(x=>x.id===a.id)+1;
function toUnits(p,cx,cy){const r=p.el.getBoundingClientRect();return [(cx-r.left)/r.width*1000,(cy-r.top)/r.width*1000]}

/* Seçili metni vurgula / altını çiz */
function selRects(){
  const s=getSelection();if(!s||s.isCollapsed||!s.rangeCount)return null;
  const out={};
  [...s.getRangeAt(0).getClientRects()].filter(r=>r.width>1.5&&r.height>2).forEach(r=>{const cy=r.top+r.height/2,cx=r.left+r.width/2;const p=PAGES.find(p=>{const b=p.el.getBoundingClientRect();return cx>=b.left&&cx<=b.right&&cy>=b.top&&cy<=b.bottom});if(!p)return;const [x,y]=toUnits(p,r.left,r.top),[x2,y2]=toUnits(p,r.right,r.bottom);(out[p.n]=out[p.n]||[]).push([x,y,x2-x,y2-y])});
  Object.keys(out).forEach(n=>{const L=out[n].sort((a,b)=>a[1]-b[1]||a[0]-b[0]),M=[];L.forEach(r=>{const m=M.find(q=>Math.abs(q[1]-r[1])<Math.max(3,r[3]*.45)&&r[0]<=q[0]+q[2]+6);if(m){const x1=Math.min(m[0],r[0]),x2=Math.max(m[0]+m[2],r[0]+r[2]),y1=Math.min(m[1],r[1]),y2=Math.max(m[1]+m[3],r[1]+r[3]);m[0]=x1;m[1]=y1;m[2]=x2-x1;m[3]=y2-y1}else M.push([...r])});out[n]=M.map(r=>r.map(v=>+v.toFixed(1)))});
  return Object.keys(out).length?out:null;
}
function applySel(t){const R=selRects();if(!R)return false;Object.entries(R).forEach(([n,r])=>addAnno(+n,{t,c:COLOR,r}));getSelection().removeAllRanges();removeFab();return true}
let fab=null;
function removeFab(){if(fab){fab.remove();fab=null}}
function onSelChange(){
  clearTimeout(onSelChange.t);onSelChange.t=setTimeout(()=>{
    const s=getSelection();if(!s||s.isCollapsed||!s.rangeCount){removeFab();return}
    const a=s.anchorNode&&(s.anchorNode.nodeType===1?s.anchorNode:s.anchorNode.parentElement);if(!a||!a.closest('.textLayer'))return removeFab();
    const r=s.getRangeAt(0).getBoundingClientRect();removeFab();
    fab=document.createElement('div');fab.className='selfab';fab.innerHTML=`<button data-fab="hl">Vurgula</button><button data-fab="ul">Altını çiz</button><button data-fab="look">Anlamı</button>`;
    fab.addEventListener('mousedown',e=>e.preventDefault());document.body.appendChild(fab);
    fab.style.left=Math.max(8,Math.min(innerWidth-fab.offsetWidth-8,r.left+r.width/2-fab.offsetWidth/2))+'px';fab.style.top=(r.top>70?r.top-fab.offsetHeight-8:r.bottom+8)+'px';
  },250);
}
function bindPage(p){
  const ov=p.el.querySelector('.ov');let draw=null;
  p.el.querySelector('.textLayer').addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&(TOOL==='hl'||TOOL==='ul'))setTimeout(()=>applySel(TOOL),0)});
  const eraseAt=e=>{const [x,y]=toUnits(p,e.clientX,e.clientY);const hit=(EX.annos[p.n]||[]).filter(a=>a.t!=='note'&&a.t!=='txt').reverse().find(a=>a.t==='circ'?Math.abs(a.x-x)<20&&Math.abs(a.y-y)<14:a.t==='pen'?a.d.slice(1).split('L').some(q=>{const [px,py]=q.split(' ').map(Number);return Math.hypot(px-x,py-y)<9}):a.r.some(([rx,ry,rw,rh])=>x>=rx-3&&x<=rx+rw+3&&y>=ry-4&&y<=ry+rh+4));if(hit)delAnno(p.n,hit.id)};
  ov.addEventListener('pointerdown',e=>{
    if(TOOL==='erase'){ov.setPointerCapture(e.pointerId);draw={erase:1};eraseAt(e);return}
    if(TOOL==='note'){const [x,y]=toUnits(p,e.clientX,e.clientY);addAnno(p.n,{t:'note',x:+x.toFixed(1),y:+y.toFixed(1),text:''});openNote(p.n,annos(p.n)[annos(p.n).length-1].id);drawSheet();return}
    if(TOOL==='circ'){const [x,y]=toUnits(p,e.clientX,e.clientY);const ex=(EX.annos[p.n]||[]).find(a=>a.t==='circ'&&Math.abs(a.x-x)<14&&Math.abs(a.y-y)<10);if(ex)delAnno(p.n,ex.id);else{addAnno(p.n,{t:'circ',x:+x.toFixed(1),y:+y.toFixed(1)});KA.sfx.tick()}return}
    if(TOOL==='txt'){e.preventDefault();const [x,y]=toUnits(p,e.clientX,e.clientY);addAnno(p.n,{t:'txt',x:+x.toFixed(1),y:+(y-12).toFixed(1),w:Math.min(360,990-x),text:''});const id=annos(p.n)[annos(p.n).length-1].id;const t=p.el.querySelector(`[data-tx="${id}"]`);if(t)t.focus();return}
    if(TOOL!=='pen'&&TOOL!=='rect')return;
    ov.setPointerCapture(e.pointerId);const [x,y]=toUnits(p,e.clientX,e.clientY);draw={pts:[[x,y]],x,y};
    const ink=p.el.querySelector('.ink');draw.el=document.createElementNS('http://www.w3.org/2000/svg',TOOL==='pen'?'path':'rect');
    if(TOOL==='pen'){draw.el.setAttribute('fill','none');draw.el.setAttribute('stroke',ulColor(COLOR));draw.el.setAttribute('stroke-width','3');draw.el.setAttribute('stroke-linecap','round');draw.el.setAttribute('stroke-linejoin','round')}else{draw.el.setAttribute('fill',COLOR);draw.el.setAttribute('fill-opacity','.45')}
    ink.appendChild(draw.el);
  });
  ov.addEventListener('pointermove',e=>{if(!draw)return;if(draw.erase)return eraseAt(e);const [x,y]=toUnits(p,e.clientX,e.clientY);if(TOOL==='pen'){draw.pts.push([x,y]);draw.el.setAttribute('d','M'+draw.pts.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L'))}else{draw.el.setAttribute('x',Math.min(x,draw.x));draw.el.setAttribute('y',Math.min(y,draw.y));draw.el.setAttribute('width',Math.abs(x-draw.x));draw.el.setAttribute('height',Math.abs(y-draw.y))}});
  const end=e=>{if(!draw)return;const d=draw;draw=null;if(d.erase)return;d.el.remove();
    if(TOOL==='pen'&&d.pts.length>1)addAnno(p.n,{t:'pen',c:COLOR,d:'M'+d.pts.filter((q,i)=>i%2===0||i===d.pts.length-1).map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')});
    if(TOOL==='rect'){const [x,y]=toUnits(p,e.clientX,e.clientY);const w=Math.abs(x-d.x),h=Math.abs(y-d.y);if(w>4&&h>3)addAnno(p.n,{t:'box',c:COLOR,r:[[+Math.min(x,d.x).toFixed(1),+Math.min(y,d.y).toFixed(1),+w.toFixed(1),+h.toFixed(1)]]})}};
  ov.addEventListener('pointerup',end);ov.addEventListener('pointercancel',end);
  p.el.addEventListener('click',e=>{
    const tb=e.target.closest('[data-tx]');if(tb&&TOOL==='erase'){delAnno(p.n,tb.dataset.tx);return}
    const pin=e.target.closest('[data-pin]');if(pin){if(TOOL==='erase')delAnno(p.n,pin.dataset.pin);else openNote(p.n,pin.dataset.pin);return}
    const mq=e.target.closest('[data-mq]');if(mq){setAns(+mq.dataset.mq,mq.dataset.l);return}
    const wp=e.target.closest('[data-wp]');if(wp){openAnsPop(+wp.dataset.wp)}
  });
  p.el.addEventListener('input',e=>{
    const t=e.target;
    if(t.dataset.bq){fitBl(t);const n=+t.dataset.bq,q=qOf(n);const arr=Array.isArray(EX.ans[n])?EX.ans[n]:Array(q.bl.length).fill('');arr[+t.dataset.i]=t.value;if(arr.some(v=>v.trim()))EX.ans[n]=arr;else delete EX.ans[n];save();syncRow(n)}
    else if(t.dataset.wq){const n=+t.dataset.wq;if(t.value.trim())EX.ans[n]=t.value;else delete EX.ans[n];save();syncRow(n)}
    else if(t.dataset.tx){const a=annos(p.n).find(x=>x.id===t.dataset.tx);if(a){a.text=t.value;save()}fitTbx(t)}
  });
  p.el.addEventListener('focusout',e=>{const t=e.target;if(t.dataset&&t.dataset.tx&&!t.value.trim()){const L=annos(p.n),i=L.findIndex(x=>x.id===t.dataset.tx);if(i>=0){L.splice(i,1);save();setTimeout(()=>drawAnnos(p.n),0)}}});
}
function openNote(n,id){
  document.querySelectorAll('.nedit').forEach(x=>x.remove());
  const p=PAGES[n-1],a=annos(n).find(x=>x.id===id);if(!a)return;
  const ed=document.createElement('div');ed.className='nedit';
  const W=p.el.clientWidth;ed.style.left=Math.min(Math.max(0,a.x/1000*W-20),W-280)+'px';ed.style.top=(a.y/1000*W+6)+'px';
  ed.innerHTML=`<div class="row" style="justify-content:space-between;margin-bottom:6px"><b style="font-size:13px">Not ${noteNo(a)} · Sayfa ${n}</b><button class="ka-icon-btn" style="width:28px;height:28px" data-x>${ic('x')}</button></div><textarea placeholder="Notunu yaz…">${esc(a.text||'')}</textarea><div class="row" style="justify-content:space-between;margin-top:8px"><button class="btn btn-bad btn-sm" data-d>${ic('trash')}Sil</button><button class="btn btn-p btn-sm" data-s>Kaydet</button></div>`;
  p.el.appendChild(ed);const ta=ed.querySelector('textarea');ta.focus();
  const close=()=>{a.text=ta.value.trim();save();ed.remove();drawAnnos(n);drawSheet()};
  ed.querySelector('[data-s]').onclick=close;ed.querySelector('[data-x]').onclick=close;
  ed.querySelector('[data-d]').onclick=()=>{ed.remove();delAnno(n,id)};
  ed.addEventListener('pointerdown',e=>e.stopPropagation());ed.addEventListener('click',e=>e.stopPropagation());
}
function setZoom(z){ZOOM=Math.max(.5,Math.min(2.4,+z.toFixed(2)));layout()}

/* ---------- Cevap kâğıdı ---------- */
function rowCtl(k){
  const q=qOf(k),km=EX.keyMode,a=EX.ans[k],key=EX.key[k];
  if(q.t==='mc'||q.t==='tf')return `<div class="bub ${multi(q)?'multi':''}">${choices(q).map(L=>`<button class="${has(km?key:a,L,q)?'on':''} ${EX.result&&key!=null&&has(key,L,q)&&!has(a,L,q)?'key':''}" data-b="${k}" data-l="${L}" aria-label="Soru ${k} ${L}">${L}</button>`).join('')}</div>`;
  if(q.t==='blank'){if(km)return `<input class="sbl" data-sk="${k}" value="${esc(key||'')}" placeholder="Doğru cevap${q.bl.length>1?'lar (; ile ayır)':''}">`;
    return q.bl.map((b,i)=>`<input class="sbl" data-sb="${k}" data-i="${i}" value="${esc((a||[])[i]||'')}" placeholder="${q.bl.length>1?(i+1)+'. boşluk':'Cevabın'}" ${EX.result?'readonly':''}>`).join('')}
  if(km)return `<textarea class="skey" data-sk="${k}" rows="1" placeholder="Örnek cevap (isteğe bağlı)">${esc(key||'')}</textarea>`;
  const ai=EX.ai[k];
  return `<button class="sop ${answered(k)?'has':''}" data-go="${k}" data-row="${k}">${answered(k)?esc(String(a).slice(0,80)):'Cevabını sayfaya yaz'}</button>${ai?`<button class="aib" data-aiv="${k}" title="Değerlendirmeyi gör">${ai.puan}/10</button>`:''}`;
}
function drawSheet(){
  const sh=$('#sheet');if(!sh||!EX)return;
  const R=EX.result,km=EX.keyMode,n=nAnswered();
  const cnt={};for(let k=1;k<=EX.q;k++){const t=qOf(k).t;cnt[t]=(cnt[t]||0)+1}
  const rows=Array.from({length:EX.q},(_,i)=>{const k=i+1,q=qOf(k),v=verdict(k);return `<div class="qrow ${v==='ok'?'ok':v==='no'?'no':v==='part'?'part':''}"><button class="qn ${q.p?'has':''}" data-go="${k}" title="${q.p?'Soruya git':''}">${k}.</button><div class="qctl">${rowCtl(k)}</div>${q.t!=='mc'?`<span class="ttag">${q.t==='tf'?'D/Y':q.t==='blank'?'Boşluk':'Yazılı'}</span>`:multi(q)?`<span class="ttag pk">${pkLabel(q)}</span>`:''}<button class="fl ${EX.flags[k]?'on':''}" data-fl="${k}" title="Sonra bakmak için işaretle">${ic('flag')}</button></div>`}).join('');
  const notes=allNotes();
  const openQs=Array.from({length:EX.q},(_,i)=>i+1).filter(k=>qOf(k).t==='open');
  const openDone=openQs.filter(k=>EX.ai[k]),openAns=openQs.filter(answered);
  const aiTot=openDone.reduce((s,k)=>s+(+EX.ai[k].puan||0),0);
  sh.innerHTML=`<div class="sh-h"><div class="row" style="justify-content:space-between"><b>${km?'Cevap anahtarı':'Cevap kâğıdı'}</b><span class="tag">${km?Object.keys(EX.key).length:n}/${EX.q}</span></div>
    <div class="types">${Object.entries(cnt).map(([t,c])=>`<span>${c} ${TYPES[t]}</span>`).join('')}</div>
    <div class="sh-tabs"><button class="${TAB==='ans'?'on':''}" data-tab="ans">Cevaplar</button><button class="${TAB==='notes'?'on':''}" data-tab="notes">Notlar (${notes.length})</button><button class="${TAB==='set'?'on':''}" data-tab="set">Ayarlar</button></div></div>
  <div class="sh-b">${TAB==='ans'?
      (R?`<div class="res">${R.pct!=null?`<b class="big">%${R.pct}</b><span>${R.ok} doğru${R.part?` · ${R.part} yarım`:''} · ${R.no} yanlış · ${R.empty} boş · ${fmt(R.time)}</span>`:`<b>Sınav bitti · ${fmt(R.time)}</b><div class="mut" style="font-size:13px">Cevap anahtarı girmediğin için objektif sorular puanlanmadı.</div>`}
        ${openQs.length?`<div style="margin-top:10px;font-size:13.5px"><b>Yazılı sorular:</b> ${openDone.length?`${aiTot}/${openDone.length*10} puan`:`${openAns.length} cevap`}</div>${openAns.length&&openDone.length<openAns.length?`<button class="btn btn-acc btn-sm" data-a="ai">${ic('spark')}Yazılı cevaplarımı değerlendir</button>`:''}`:''}</div>`:'')
      +(km?'<p class="mut" style="font-size:13px;margin:4px 6px 8px">Doğru şıkları kâğıdın üstünde ya da burada işaretle. Boşluk ve yazılı sorular için doğru cevabı yaz.</p>':'')
      +(!km&&!R&&!n&&hasObjQ()?`<div class="info mkread"><b>Bu kâğıdı önceden çözdün mü?</b> Kâğıtta daire içine aldığın ya da işaretlediğin şıkları okuyup cevap kâğıdına kaydedebilirim.<button class="btn btn-ghost btn-sm" data-a="marks">${ic('spark')}İşaretlerimi oku</button></div>`:'')
      +(EX.scanned&&!R?'<div class="info">Bu PDF taranmış görünüyor, soruları otomatik bulamadık. Cevaplarını bu forma işaretle; yazmak için araç çubuğundaki <b>T</b> (Yazı) aracını kullan.</div>':'')
      +rows
    :TAB==='notes'?(notes.length?notes.map(a=>`<div class="nitem" data-note="${a.n}:${a.id}"><b>Not ${noteNo(a)}</b> <span class="mut">· sayfa ${a.n}</span><div>${esc(a.text||'(boş not)')}</div></div>`).join(''):'<p class="mut" style="padding:8px">Henüz not yok. Araç çubuğundan <b>Not</b> aracını seçip sayfaya dokun.</p>')
    :`<div style="padding:6px;display:grid;gap:14px"><label><span class="eyebrow">Sınav adı</span><input class="input" id="sTitle" value="${esc(EX.title)}" style="margin-top:6px"></label>
      <label><span class="eyebrow">Soru sayısı</span><input class="input" id="sQ" type="number" min="1" max="300" value="${EX.q}" style="margin-top:6px"></label><p class="mut" style="margin:-8px 0 0;font-size:12.5px">${EX.detected?'PDF içinde '+(EX.qs||[]).length+' soru bulundu.':'Soru numaraları otomatik bulunamadı; sayıyı kendin ayarla.'}</p>
      <label><span class="eyebrow">Süre sınırı (dakika, 0 = sınırsız)</span><input class="input" id="sLim" type="number" min="0" max="600" value="${Math.round((EX.limit||0)/60)}" style="margin-top:6px"></label>
      <div><span class="eyebrow">Cevap anahtarını yapıştır</span><textarea class="textarea" id="sKey" placeholder="1A 2C 3T 4F 5 increase …" style="min-height:80px;margin-top:6px"></textarea><button class="btn btn-ghost btn-sm" data-a="pastekey" style="margin-top:6px">Anahtarı yükle</button></div>${hasDocKey()?`<button class="btn btn-ghost btn-sm" data-a="dockey">${ic('spark')}PDF'teki cevap anahtarını oku</button>`:''}
      <details><summary style="cursor:pointer;font-weight:800;font-size:14px">Soru tiplerini düzelt</summary><p class="mut" style="font-size:12.5px;margin:6px 0">Bir soru yanlış tipte bulunduysa buradan değiştir.</p>${Array.from({length:EX.q},(_,i)=>{const k=i+1,t=tyVal(qOf(k));return `<div class="tsel"><b>${k}.</b><select class="select" data-ty="${k}">${Object.entries(TYPES2).map(([v,l])=>`<option value="${v}" ${t===v?'selected':''}>${l}</option>`).join('')}</select></div>`}).join('')}</details>
      ${hasObjQ()?`<button class="btn btn-ghost btn-sm" data-a="marks">${ic('spark')}Kâğıttaki işaretlerimi oku</button>`:''}
      <button class="btn btn-ghost btn-sm" data-a="savecfg">${ic('check')}Ayarları kaydet</button>
      <button class="btn btn-bad btn-sm" data-a="reset">${ic('reset')}Sınavı sıfırla</button></div>`}</div>
  <div class="sh-f">${km?`<button class="btn btn-p" data-a="keydone">${ic('check')}Anahtarı kaydet</button><button class="btn btn-ghost btn-sm" data-a="keycancel">Vazgeç</button>`:(R?`<div class="row" style="gap:6px"><button class="btn btn-ghost" data-a="reopen" style="flex:1">${ic('reset')}Yeniden çöz</button><button class="btn btn-ghost btn-sm" data-a="reset">Sıfırla</button></div>`:`<button class="btn btn-p" data-a="finish">${ic('check')}Bitir ve puanla</button><div class="row" style="gap:6px"><button class="btn btn-ghost btn-sm" data-a="keymode" style="flex:1">Cevap anahtarı gir</button><button class="btn btn-ghost btn-sm" data-a="reset" title="Cevapları ya da her şeyi sıfırla">${ic('reset')}Sıfırla</button></div>`)}<div class="autosave">${ic('check')}Cevapların ve notların bu cihazda otomatik kaydediliyor</div></div>`;
}
function syncRow(k){const b=document.querySelector(`[data-row="${k}"]`);if(b){b.classList.toggle('has',answered(k));b.textContent=answered(k)?String(EX.ans[k]).slice(0,80):'Cevabını sayfaya yaz'}document.querySelectorAll(`[data-sb="${k}"]`).forEach(inp=>{if(document.activeElement!==inp)inp.value=((EX.ans[k]||[])[+inp.dataset.i])||''});const t=document.querySelector('.sh-h .tag');if(t&&!EX.keyMode)t.textContent=nAnswered()+'/'+EX.q}
function drawTimer(){const t=$('#tmr');if(!t||!EX)return;const lim=EX.limit||0,s=lim?lim-EX.elapsed:EX.elapsed;t.lastChild.textContent=(lim?'Kalan ':'')+fmt(s);t.classList.toggle('low',lim>0&&s<300);if(lim&&s<=0&&!EX.result){KA.toast('Süre doldu.');finish(true)}}
const objKeys=()=>Object.keys(EX.key).filter(k=>+k<=EX.q&&qOf(+k).t!=='open'&&String(EX.key[k]).trim());
function grade(){let ok=0,no=0,empty=0,part=0,pts=0;const ks=objKeys();
  EX.result={};ks.forEach(k=>{const v=verdict(+k);if(v==='ok'){ok++;pts++}else if(v==='part'){part++;pts+=mScore(EX.ans[k],EX.key[k])}else if(v==='no')no++;else empty++});
  EX.result={ok,no,empty,part,pct:ks.length?Math.round(pts/ks.length*100):null,time:EX.elapsed};save()}


/* ---------- Sayfa tonu: göz yormayan okuma (krem varsayılan; koyu görünümde gece) ---------- */
const TONES=[['krem','Krem'],['beyaz','Beyaz'],['gece','Gece']];
const toneNow=()=>{let t='';try{t=localStorage.getItem('ka_pdf_ton')||''}catch(e){}return TONES.some(x=>x[0]===t)?t:(document.documentElement.dataset.tema==='koyu'?'gece':'krem')};
const temaRestore=()=>{let g='';try{g=localStorage.getItem('ka_gorunum')||''}catch(e){}const dk=g==='koyu'||(g==='oto'&&matchMedia('(prefers-color-scheme: dark)').matches);if(dk)document.documentElement.dataset.tema='koyu';else delete document.documentElement.dataset.tema};
function applyTone(){const t=toneNow();document.body.dataset.ton=t;if(t==='gece')document.documentElement.dataset.tema='koyu';else temaRestore();const b=document.getElementById('toneB');if(b){const n=b.querySelector('.tnm');if(n)n.textContent=TONES.find(x=>x[0]===t)[1]}}

/* Tablo biçimli anahtarı yapay zekâsız oku: başlıktaki "Doğru cevap" sütununun konumuna göre hücreleri topla */
function tableKey(t){
  const rows=String(t||'').split('\n').map(l=>[...l.matchAll(/⟨(\d+)⟩([^⟨]*)/g)].map(m=>({x:+m[1],s:m[2].trim()})));
  const HRE=/^(doğru\s+cevap|cevap|correct\s+answer|answer|key|anahtar)$/i;
  const hi=rows.findIndex(r=>r.some(c=>HRE.test(c.s)));if(hi<0)return {};
  const H=rows[hi],ai=H.findIndex(c=>HRE.test(c.s)),ax=H[ai].x,nx=ai+1<H.length?H[ai+1].x:1e9,x0=H[0].x;
  const out={};let cur=null;
  rows.slice(hi+1).forEach(r=>{if(!r.length)return;
    if(r.some(c=>HRE.test(c.s)))return; // sayfa başında tekrarlanan başlık
    const f=r[0],m=f.s.match(/^(\d{1,3})\b/);
    if(Math.abs(f.x-x0)<=4&&m){cur=+m[1];out[cur]=[]}
    else if(Math.abs(f.x-x0)<=4)cur=null;
    if(cur==null)return;
    r.forEach(c=>{if(c.x>=ax-4&&c.x<nx-4&&c.s)out[cur].push(c.s)})});
  const K={};Object.entries(out).forEach(([k,a])=>{const v=a.join(' ').replace(/\s+/g,' ').trim();if(v&&v!=='—'&&v!=='-')K[k]=v});
  return K;
}
/* ---------- PDF'in sonundaki cevap anahtarını oku (yapay zekâ, 1 hak) ---------- */
const hasDocKey=()=>!!(EX&&EX.keyTxt&&EX.keyTxt.length>40);
function applyKey(k){let n=0;
  Object.entries(k||{}).forEach(([kk,v])=>{const i=+kk;if(!(i>=1&&i<=EX.q))return;const q=qOf(i);v=String(v==null?'':v).trim();if(!v)return;
    if(q.t==='mc'){const head=v.replace(/\(.*$/,'').trim()||v;const ls=[...new Set(head.toUpperCase().replace(/[^A-H]/g,'').split(''))].filter(x=>choices(q).includes(x));if(!ls.length)return;v=multi(q)?ls.sort().join(''):ls[0]}
    else if(q.t==='tf'){const u=v.toLocaleUpperCase('tr');v=/^(NG|NOT GIVEN)/.test(u)?'NG':/^(T|TRUE|D|DOĞRU)/.test(u)?(q.ch.includes('D')?'D':'T'):/^(F|FALSE|Y|YANLIŞ)/.test(u)?(q.ch.includes('Y')?'Y':'F'):'';if(!v)return}
    EX.key[i]=v;n++});
  if(n)save();return n}
async function docKey(){
  if(!hasDocKey())return 0;
  {const tk=tableKey(EX.keyTxt),c=Object.keys(tk).length;if(c>=Math.max(3,Math.round(EX.q*.6))){const n=applyKey(tk);if(n>=Math.max(3,Math.round(EX.q*.6)))return n}}
  const qs=Array.from({length:EX.q},(_,i)=>qOf(i+1)).map(q=>q.t==='mc'?`${q.n}: çoktan seçmeli, şıklar ${choices(q).join('')}, ${multi(q)?(q.pick>=9?'birden fazla':q.pick)+' şık seçilir':'1 şık seçilir'}`:q.t==='tf'?`${q.n}: ${q.ch.join('/')}`:`${q.n}: yazılı cevap`).join('\n');
  const SYS=`Aşağıda bir okuma sınavının sonundaki CEVAP ANAHTARI bölümünün PDF'ten çıkarılmış metni var (tablo satırları bozulmuş olabilir). Her sorunun DOĞRU cevabını çıkar.
Kurallar:
- Soru numarası, anahtardaki sıra numarasıdır (ilk sütun, 1'den başlar) ve aşağıdaki SORU LİSTESİ'ndeki numarayla aynıdır. Metindeki "Soru 3", "– 8" gibi orijinal test numaralarını KULLANMA.
- "Önceki cevabın", "hata türü", "kural" gibi sütunları yok say; yalnız "Doğru cevap" sütununu al.
- Metin tablodan geldiği için her hücrenin başında ⟨sayı⟩ biçiminde yatay konumu var. Aynı sütundaki hücrelerin konumu birbirine yakındır. Başlık satırında "Doğru cevap" yazan hücrenin konumuna yakın hücreler doğru cevaptır; uzun bir yazılı cevap alt alta birkaç satıra bölünmüş olabilir, o sütundaki parçaları sırayla birleştir. Yandaki sütunlardaki (ör. önceki cevap) kelimeleri asla karıştırma.
- Çoktan seçmelide yalnız şık harf(ler)ini ver (ör. "C" ya da iki şıklıysa "AE"). "c (= konum D)" gibi bir açıklama varsa şık harfini (C) al.
- Yazılı cevaplarda doğru cevabın tam metnini ver; birden fazla kabul edilen cevap varsa " / " ile ayır.
- Emin olmadığın soruyu atla.
Yalnız JSON döndür: {"k":{"1":"C","4":"AE","9":"age / social class"}}

SORU LİSTESİ:
${qs}`;
  const r=await KA.askJ(SYS,EX.keyTxt.slice(0,26000),{tier:'quality',ms:65000});
  const k=r&&r.json&&r.json.k;if(!k||typeof k!=='object')throw new Error(r&&r.err||'Anahtar okunamadı');
  return applyKey(k);
}
function finish(force){
  const n=nAnswered(),hasObj=Array.from({length:EX.q},(_,i)=>i+1).some(k=>qOf(k).t!=='open');
  if(hasObj&&!objKeys().length&&!force){
    const m=KA.modal(`<h2 style="margin:0 0 8px">Puanlamak için cevap anahtarı gerekli</h2><p class="mut">${n}/${EX.q} soruyu cevapladın. Anahtarı “1A 2C 3T 4F 5 increase” ya da “ACBD…” biçiminde yapıştırabilir, kâğıdın üstünde işaretleyebilir ya da anahtarsız bitirebilirsin.</p><textarea class="textarea" id="mk" placeholder="1A 2C 3B 4D … ya da ACBD…"></textarea><div class="row" style="justify-content:flex-end;margin-top:12px;flex-wrap:wrap"><button class="btn btn-ghost" id="mn">Anahtarsız bitir</button><button class="btn btn-ghost" id="mm">Kâğıtta işaretle</button><button class="btn btn-p" id="mo">Puanla</button></div>${hasDocKey()?`<button class="btn btn-p" id="md" style="width:100%;margin-top:10px">${ic('spark')}PDF\'in sonundaki cevap anahtarıyla puanla</button>`:''}`);
    {const md=m.el.querySelector('#md');if(md)md.onclick=async()=>{md.disabled=true;md.textContent='Anahtar okunuyor…';try{const n=await docKey();if(!n)throw new Error('Anahtarda soru bulunamadı');m.close();KA.toast(n+' sorunun cevabı anahtardan alındı.');grade();redrawQ();drawSheet();openSheet();KA.sfx.win()}catch(e){md.disabled=false;md.textContent='Tekrar dene';KA.toast(e.message||'Anahtar okunamadı')}}}
    m.el.querySelector('#mm').onclick=()=>{m.close();EX.keyMode=1;TAB='ans';redrawQ();drawSheet();KA.toast('Doğru şıkları kâğıdın üstünde işaretle, sonra “Anahtarı kaydet”e bas.',4200)};
    m.el.querySelector('#mn').onclick=()=>{m.close();EX.result={ok:0,no:0,empty:0,pct:null,time:EX.elapsed};save();redrawQ();drawSheet();openSheet();KA.sfx.win()};
    m.el.querySelector('#mo').onclick=()=>{if(parseKey(m.el.querySelector('#mk').value)){m.close();grade();redrawQ();drawSheet();openSheet();KA.sfx.win()}else KA.toast('Anahtar okunamadı. Örnek: 1A 2C 3B')};
    return;
  }
  if(!force&&n<EX.q&&!confirm(`${EX.q-n} soru boş. Yine de bitirilsin mi?`))return;
  grade();redrawQ();drawSheet();openSheet();KA.sfx.win();if(EX.result.pct!=null)KA.addXp(Math.round(EX.result.pct/5));
}
function parseKey(t){
  t=String(t||'').replace(/\b([A-Ha-h])\s*(?:,|&|\+|\/|\band\b|\bve\b)\s*(?=[A-Ha-h]\b)/g,'$1');const K={};let any=false;
  const pairs=[...t.matchAll(/(\d{1,3})\s*[-.):]?\s*([^\s\d,;][^\n,;]*?)(?=\s+\d{1,3}\s*[-.):]?\s*[^\s\d]|[\n,;]|$)/g)];
  if(pairs.length>=2||(pairs.length===1&&!/^[A-Ha-h]{3,}$/.test(t.trim()))){
    pairs.forEach(m=>{const k=+m[1];if(k<1||k>EX.q)return;const q=qOf(k);let v=m[2].trim();
      if(q.t==='mc'){if(multi(q)){const ls=[...new Set(v.toUpperCase().replace(/[^A-H]/g,'').split(''))];if(!ls.length||!ls.every(x=>choices(q).includes(x)))return;v=ls.sort().join('')}else{v=v[0].toUpperCase();if(!choices(q).includes(v))return}}
      else if(q.t==='tf'){const u=v.toLocaleUpperCase('tr');v=/^(NG|NOT GIVEN)/.test(u)?'NG':/^(T|TRUE|D|DOĞRU)$/.test(u)?(q.ch.includes('D')?'D':'T'):/^(F|FALSE|Y|YANLIŞ)$/.test(u)?(q.ch.includes('Y')?'Y':'F'):'';if(!v)return}
      K[k]=v;any=true});
  }else{
    const s=t.toUpperCase().replace(/[^A-H]/g,'');let i=0;
    for(let k=1;k<=EX.q&&i<s.length;k++){const q=qOf(k);if(q.t!=='mc')continue;const nn=multi(q)&&q.pick<9?q.pick:1,v=s.slice(i,i+nn);if(v.split('').every(x=>choices(q).includes(x))){K[k]=v.split('').sort().join('');any=true}i+=nn}
  }
  if(!any)return false;EX.key=Object.assign({},EX.key,K);save();return true;
}
function openSheet(){const s=$('#sheet');if(s)s.classList.add('open')}
function goQ(k){const q=qOf(k);if(!q.p)return;const pg=PAGES[q.p-1];if(!pg)return;const r=pg.el.getBoundingClientRect();scrollTo({top:scrollY+r.top+q.y/pg.h*r.height-140,behavior:'smooth'});$('#sheet').classList.remove('open');
  setTimeout(()=>{const el=document.querySelector(`[data-wq="${k}"],[data-bq="${k}"]`);if(el)el.focus({preventScroll:true})},450)}


/* ---------- Kâğıttaki işaretleri oku (önceden çözülmüş sınav) ---------- */
const MARKSYS=`You are looking at one page of an exam paper that a STUDENT has already answered. Report ONLY the student's own marks: circled, ticked, crossed, underlined, highlighted or filled options, letters/words written next to a question, and handwriting in blanks. Printed text, printed underlines and printed boxes are NOT student marks. If a question has no clear student mark, leave it out. Never guess or solve a question yourself.
For each question in the list: "mc" → the marked option letter(s), more than one only if the student clearly marked several; "tf" → the marked choice exactly as listed; "blank" → the handwritten word(s) in each blank, in order.
Return ONLY JSON: {"answers":[{"n":1,"a":"B"},{"n":3,"a":"AC"},{"n":5,"a":"T"},{"n":7,"a":["word1","word2"]}]}`;
let MARKING=false;
async function readMarks(auto){
  if(MARKING||!EX||!DOC)return;
  const qs=Array.from({length:EX.q},(_,i)=>qOf(i+1)).filter(q=>q.p&&q.t!=='open');
  if(!qs.length)return KA.toast('Bu sınavda okunacak şıklı ya da boşluklu soru bulunamadı.');
  const pages=[...new Set(qs.map(q=>q.p))].sort((a,b)=>a-b);
  MARKING=true;const id=EX.id;let found=0,fail=0;
  const bar=document.createElement('div');bar.className='card mkbar';document.body.appendChild(bar);
  const say=t=>{bar.innerHTML=`<span class="ka-spin"></span> ${t}`};
  try{
    for(let i=0;i<pages.length;i++){
      if(!EX||EX.id!==id)break;
      const pn=pages[i];say(`Kâğıttaki işaretlerin okunuyor… sayfa ${i+1}/${pages.length}`);
      const pg=await DOC.getPage(pn),v1=pg.getViewport({scale:1}),vp=pg.getViewport({scale:1700/v1.width}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;
      await pg.render({canvasContext:c.getContext('2d'),canvas:c,viewport:vp}).promise;
      const img=await KA.prepImage(c,2000);
      const list=qs.filter(q=>q.p===pn).map(q=>q.t==='mc'?`${q.n}. mc · options ${choices(q).join(' ')}${multi(q)?` · choose ${q.pick>=9?'one or more':q.pick}`:''}`:q.t==='tf'?`${q.n}. tf · choices ${q.ch.join(' / ')}`:`${q.n}. blank · ${q.bl.length} blank(s)`).join('\n');
      let j=null;
      try{j=KA.parseJSON(await KA.ai(MARKSYS+'\n\nQUESTIONS ON THIS PAGE:\n'+list,{image:{mime:img.mime,data:img.data},mode:'ocr',json:true,ms:65000}))}catch(e){fail++;if(/API anahtarı|izinli değil/.test(e.message)){KA.toast(e.message);break}continue}
      const arr=j&&(Array.isArray(j)?j:j.answers)||[];
      arr.forEach(r=>{const k=+r.n,q=qOf(k);if(!q.p||q.p!==pn||answered(k))return;let a=r.a;
        if(q.t==='mc'){const ls=[...new Set(String(Array.isArray(a)?a.join(''):a||'').toUpperCase().replace(/[^A-H]/g,'').split(''))].filter(x=>choices(q).includes(x));if(!ls.length)return;a=multi(q)?ls.slice(0,q.pick>=9?9:q.pick).join(''):ls.length===1?ls[0]:null;if(!a)return}
        else if(q.t==='tf'){const u=String(a||'').toLocaleUpperCase('tr').trim();a=/^(NG|NOT GIVEN)/.test(u)?'NG':/^(T|TRUE|D|DOĞRU)$/.test(u)?(q.ch.includes('D')?'D':'T'):/^(F|FALSE|Y|YANLIŞ)$/.test(u)?(q.ch.includes('Y')?'Y':'F'):'';if(!a||!q.ch.includes(a))return}
        else if(q.t==='blank'){const w=(Array.isArray(a)?a:[a]).map(x=>String(x||'').trim()).slice(0,q.bl.length);if(!w.some(Boolean))return;while(w.length<q.bl.length)w.push('');a=w}
        EX.ans[k]=a;found++});
      save();redrawQ();drawSheet();
    }
  }finally{MARKING=false;bar.remove()}
  if(!EX||EX.id!==id)return;
  EX.marked=Date.now();save();
  KA.toast(found?`Kâğıttaki ${found} cevabın okundu ve kaydedildi. Yanlış okunan varsa üstüne dokunup düzeltebilirsin.`:fail?'İşaretler okunamadı (bağlantı ya da kota sorunu). Biraz sonra Ayarlar → “Kâğıttaki işaretlerimi oku” ile tekrar dene.':'Kâğıtta işaretlenmiş bir cevap bulunamadı.',6500);
}
/* ---------- Sıfırlama ---------- */
function resetExam(){
  const m=KA.modal(`<h2 style="margin:0 0 6px">Sınavı sıfırla</h2><p class="mut" style="margin:0 0 14px">Sınav dosyası silinmez; sadece seçtiğin kısım temizlenir.</p>
    <div class="rsopts"><button class="rso" data-r="ans"><b>Sadece cevaplarımı sıfırla</b><span>Cevaplar, puan, süre ve bayraklar silinir. Notların, vurguların ve cevap anahtarı kalır.</span></button>
    <button class="rso" data-r="all"><b>Her şeyi sıfırla</b><span>Cevaplar, puan, cevap anahtarı, notlar, vurgular ve çizimler silinir. Sınav ilk yüklendiği haline döner.</span></button></div>
    <div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn btn-ghost" id="rsc">Vazgeç</button></div>`);
  m.el.querySelector('#rsc').onclick=()=>m.close();
  m.el.querySelectorAll('[data-r]').forEach(b=>b.onclick=async()=>{
    const all=b.dataset.r==='all';m.close();
    EX.ans={};EX.flags={};EX.ai={};EX.result=null;EX.elapsed=0;EX.keyMode=0;
    if(all){EX.key={};EX.annos={}}
    EX.updated=Date.now();await idb.put(EX);
    if(all)return openExam(EX.id);
    redrawQ();drawSheet();drawTimer();KA.toast('Cevapların sıfırlandı.');
  });
}
/* ---------- Yazılı cevapları yapay zekâ değerlendirir ---------- */
const AISYS=`Sen deneyimli bir İngilizce sınav değerlendiricisisin. Aşağıda bir sınavdan yazılı (açık uçlu) sorular var. Her soru için sınav metninden ilgili BAĞLAM, varsa öğretmenin ÖRNEK CEVABI ve öğrencinin CEVABI verildi.
Her soruyu 0-10 arası puanla: içerik doğruluğu ve sorunun istediğini karşılama en önemlisi; dil hataları puanı yalnızca anlamı bozuyorsa düşürür. Boş, alakasız, anlamsız ya da metinle çelişen cevaplara 0-2 ver. Uydurma bilgi ekleme.
YALNIZCA geçerli JSON döndür: {"sonuclar":[{"n":soru numarası,"puan":0-10 tam sayı,"yorum":"Türkçe, en fazla 2 cümle: neyi doğru yaptı, neyi kaçırdı","ideal":"sorunun dilinde kısa ideal cevap"}]}`;
async function aiGrade(){
  const ks=Array.from({length:EX.q},(_,i)=>i+1).filter(k=>qOf(k).t==='open'&&answered(k)&&!EX.ai[k]);
  if(!ks.length)return;
  const btn=document.querySelector('[data-a="ai"]');if(btn){btn.disabled=true;btn.innerHTML='<span class="ka-spin"></span> Değerlendiriliyor…'}
  let err='';
  for(let i=0;i<ks.length;i+=5){
    const part=ks.slice(i,i+5);
    const input=part.map(k=>{const q=qOf(k),ci=q.ci||0,ctx=(EX.doc||'').slice(Math.max(0,ci-2600),ci).trim();return `### SORU ${k}\nSORU METNİ: ${q.text||''}\nBAĞLAM: ${ctx||'(yok)'}\nÖRNEK CEVAP: ${EX.key[k]||'(yok)'}\nÖĞRENCİ CEVABI: ${String(EX.ans[k]).slice(0,2500)}`}).join('\n\n');
    const r=await KA.askJ(AISYS,input,{ms:60000});
    const list=r.json&&Array.isArray(r.json.sonuclar)?r.json.sonuclar:null;
    if(!list){err=r.err||'yanıt yok';break}
    list.forEach(o=>{const k=+o.n;if(part.includes(k))EX.ai[k]={puan:Math.max(0,Math.min(10,Math.round(+o.puan||0))),yorum:String(o.yorum||''),ideal:String(o.ideal||'')}});
    save();
  }
  drawSheet();
  if(err)KA.toast('Değerlendirme yapılamadı: '+err);else KA.sfx.win();
}

/* ---------- Olaylar ---------- */
document.addEventListener('click',async e=>{
  const t=e.target;
  const op=t.closest('[data-open]');if(op&&!t.closest('[data-del]')){location.hash=op.dataset.open;return}
  const dl=t.closest('[data-del]');if(dl){if(confirm('Bu sınav ve üzerindeki bütün notlar silinsin mi?')){await idb.del(dl.dataset.del);library()}return}
  const fb=t.closest('[data-fab]');if(fb){if(fb.dataset.fab==='look'){const all=getSelection().toString().trim(),w=all.split(/\s+/)[0];removeFab();if(w)KA.lookup(w,{context:all})}else applySel(fb.dataset.fab);return}
  const tl=t.closest('[data-tool]');if(tl){setTool(tl.dataset.tool);return}
  const cl=t.closest('[data-color]');if(cl){setColor(cl.dataset.color);if(!['hl','ul','pen'].includes(TOOL))setTool('hl');else if(TOOL==='hl'||TOOL==='ul')applySel(TOOL);return}
  const b=t.closest('[data-b]');if(b){setAns(+b.dataset.b,b.dataset.l);return}
  const fl=t.closest('[data-fl]');if(fl){const k=fl.dataset.fl;EX.flags[k]=!EX.flags[k];save();drawSheet();return}
  const av=t.closest('[data-aiv]');if(av){const k=+av.dataset.aiv,a=EX.ai[k];KA.modal(`<span class="eyebrow">${k}. soru · yazılı</span><h2 style="margin:6px 0 10px">${a.puan}/10</h2><p>${esc(a.yorum)}</p>${a.ideal?`<div class="info" style="margin:12px 0 0"><b>Örnek cevap:</b> ${esc(a.ideal)}</div>`:''}<p class="mut" style="margin-top:12px;font-size:13px"><b>Senin cevabın:</b> ${esc(EX.ans[k]||'')}</p>`);return}
  const go=t.closest('[data-go]');if(go){goQ(+go.dataset.go);return}
  const tb=t.closest('[data-tab]');if(tb){TAB=tb.dataset.tab;drawSheet();return}
  const no=t.closest('[data-note]');if(no){const [n,id]=no.dataset.note.split(':');const p=PAGES[+n-1];const a=annos(+n).find(x=>x.id===id);if(p&&a){const r=p.el.getBoundingClientRect();scrollTo({top:scrollY+r.top+a.y/1000*r.width-200,behavior:'smooth'});$('#sheet').classList.remove('open');setTimeout(()=>openNote(+n,id),400)}return}
  const a=t.closest('[data-a]');if(!a)return;
  ({lib:()=>{location.hash=''},hint:()=>{KA.store.set('ka_sinav_hint','1');const h=$('#hint');if(h)h.remove()},undo,zin:()=>setZoom(ZOOM*1.15),zout:()=>setZoom(ZOOM/1.15),finish:()=>finish(false),ai:aiGrade,
    sheet:()=>$('#sheet').classList.toggle('open'),
    keymode:()=>{EX.keyMode=1;TAB='ans';redrawQ();drawSheet();KA.toast('Doğru şıkları kâğıdın üstünde ya da formda işaretle.')},
    keydone:()=>{EX.keyMode=0;save();if(objKeys().length)KA.toast('Cevap anahtarı kaydedildi.');redrawQ();drawSheet()},keycancel:()=>{EX.keyMode=0;redrawQ();drawSheet()},
    reopen:()=>{EX.result=null;save();redrawQ();drawSheet()},
    tone:()=>{const i=TONES.findIndex(x=>x[0]===toneNow()),n=TONES[(i+1)%TONES.length][0];try{localStorage.setItem('ka_pdf_ton',n)}catch(e){}applyTone();KA.toast('Sayfa tonu: '+TONES.find(x=>x[0]===n)[1])},
    dockey:async()=>{KA.toast('Cevap anahtarı okunuyor…');try{const n=await docKey();KA.toast(n?n+' sorunun cevabı anahtardan alındı.':'Anahtarda soru bulunamadı.');if(n){if(EX.result)grade();redrawQ();drawSheet()}}catch(e){KA.toast(e.message||'Anahtar okunamadı')}},
    pastekey:()=>{if(parseKey($('#sKey').value)){KA.toast(Object.keys(EX.key).length+' cevaplık anahtar yüklendi.');TAB='ans';drawSheet()}else KA.toast('Anahtar okunamadı. Örnek: 1A 2C 3T')},
    savecfg:()=>{EX.title=$('#sTitle').value.trim()||EX.title;EX.q=Math.max(1,Math.min(300,+$('#sQ').value||EX.q));EX.limit=Math.max(0,+$('#sLim').value||0)*60;
      document.querySelectorAll('[data-ty]').forEach(s=>{const k=+s.dataset.ty,q=qOf(k);if(tyVal(q)===s.value)return;let Q=(EX.qs||[]).find(x=>x.n===k);if(!Q){Q={n:k,gen:1};(EX.qs=EX.qs||[]).push(Q)}
        const mm=s.value.match(/^mc(\d)$/);Q.t=mm?'mc':s.value;if(mm)Q.pick=+mm[1];else delete Q.pick;delete EX.ans[k];delete EX.key[k];
        if(Q.t==='tf'&&!Q.ch)Q.ch=['T','F'];if(Q.t==='blank'&&!Q.bl)Q.bl=[{p:0,x:0,y:0,w:0,h:0}];if(Q.t==='mc'&&!Q.opts)delete Q.opts;if(Q.t==='open'&&!Q.area&&!Q.pin&&Q.p)Q.pin={p:Q.p,x:Math.max(6,Q.x-28),y:Q.y};
        if(Q.t==='tf'&&!Q.tf&&Q.p)Q.tf={p:Q.p,x:Math.max(40,(PAGES[Q.p-1]||{w:600}).w-110),y:Q.y,h:12}});
      save();redrawQ();drawSheet();const tt=document.querySelector('.ttl');if(tt)tt.textContent=EX.title;KA.toast('Ayarlar kaydedildi.')},
    reset:resetExam,marks:()=>readMarks(false),
    clearans:resetExam
  }[a.dataset.a]||(()=>{}))();
});
document.addEventListener('input',e=>{
  const t=e.target;if(!EX)return;
  if(t.dataset.sb){const k=+t.dataset.sb,q=qOf(k);const arr=Array.isArray(EX.ans[k])?EX.ans[k]:Array(q.bl.length).fill('');arr[+t.dataset.i]=t.value;if(arr.some(v=>v.trim()))EX.ans[k]=arr;else delete EX.ans[k];save();
    const pi=document.querySelector(`[data-bq="${k}"][data-i="${t.dataset.i}"]`);if(pi){pi.value=t.value;fitBl(pi)}syncRow(k)}
  else if(t.dataset.sk){const k=+t.dataset.sk;if(t.value.trim())EX.key[k]=t.value.trim();else delete EX.key[k];save()}
});
document.addEventListener('keydown',e=>{
  if(!EX||!PAGES.length)return;
  if(e.target.matches&&e.target.matches('input,textarea,select'))return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();undo();return}
  const m={v:'hl',u:'ul',p:'pen',n:'note',e:'erase',t:'txt',o:'circ',escape:'select',r:'rect'}[e.key.toLowerCase()];if(m&&!e.ctrlKey&&!e.metaKey)setTool(m);
});
let rz=null;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(PAGES.length&&innerWidth<900){const z=ZOOM;fitZoom();if(Math.abs(z-ZOOM)>.02)layout();else ZOOM=z}},300)});
addEventListener('hashchange',route);
function route(){const id=location.hash.slice(1);if(id)openExam(id).catch(err=>{console.error(err);library()});else library()}

if(!('indexedDB' in window)){$('#main').innerHTML='<div class="card" style="padding:30px"><h2>Tarayıcın sınav kaydını desteklemiyor</h2><p class="mut">Güncel bir tarayıcıyla tekrar dene.</p></div>'}else route();
