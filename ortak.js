/* Pharos · ortak kod (bütün sayfalar kullanır) */
(function(){
'use strict';
/* Adres: pharosapp.vercel.app. Eski adres (kelime-arenasi-d8zm) ve Vercel'in geçici adresleri buraya yönlendirilir.
   Eski adresten ilk geçişte cihazdaki ilerleme (localStorage) adresin # kısmıyla taşınır; # sunucuya gönderilmez. */
const KA_HOST='pharosapp.vercel.app',KA_OLDS=['kelime-arenasi-d8zm.vercel.app','kelime-arenasi.vercel.app'];
const h=location.hostname,tail=location.pathname+location.search;
/* Döngü kesici: sayfa 30 sn içinde 5+ kez açıldıysa 10 dk boyunca hiçbir otomatik yenileme/yönlendirme yapılmaz; nedenler kaydedilir */
const LG=(()=>{try{return JSON.parse(localStorage.getItem('ka_rl_log')||'[]')}catch(e){return[]}})();
let NOLOOP=false;
try{const now=Date.now();let nt='';try{nt=performance.getEntriesByType('navigation')[0].type}catch(e){}
  let rf='';try{rf=document.referrer?new URL(document.referrer):''}catch(e){}
  const byLink=rf&&rf.origin===location.origin&&rf.pathname!==location.pathname;
  const u0=location.href.slice(0,70);const again=nt==='reload'||LG.some(x=>!x.r&&x.u===u0&&now-x.t<30000);
  if(!byLink&&again)LG.push({t:now,u:u0,n:nt});while(LG.length>14)LG.shift();
  const until=+localStorage.getItem('ka_noloop')||0;
  if(LG.filter(x=>!x.r&&now-x.t<30000).length>=5&&until<now){localStorage.setItem('ka_noloop',String(now+600000))}
  NOLOOP=(+localStorage.getItem('ka_noloop')||0)>now;
  localStorage.setItem('ka_rl_log',JSON.stringify(LG))}catch(e){}
const why=r=>{try{LG.push({t:Date.now(),r});while(LG.length>14)LG.shift();localStorage.setItem('ka_rl_log',JSON.stringify(LG))}catch(e){}};
window.KA_WHY=why;window.KA_NOLOOP=()=>NOLOOP;
if(NOLOOP)addEventListener('DOMContentLoaded',()=>{const b=document.createElement('div');b.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;z-index:99999;background:#7c2d12;color:#fff;padding:12px 14px;border-radius:14px;font:600 13px/1.45 system-ui;box-shadow:0 8px 30px #0005';
  b.innerHTML='Sayfa kendini art arda yeniliyordu. Otomatik yenilemeyi 10 dakika durdurdum; çalışmaya devam edebilirsin, verilerin yerinde. <button style="margin-left:6px;border:0;border-radius:8px;padding:3px 8px">Tamam</button><details style="margin-top:6px;opacity:.85"><summary style="cursor:pointer;font-weight:500">Teknik ayrıntı</summary><small>Hafıza: '+(window.KA&&KA.storageKB?KA.storageKB():'?')+' KB</small><br><small style="word-break:break-all">'+LG.slice(-8).map(x=>new Date(x.t).toTimeString().slice(0,8)+' '+(x.r||((x.n||'')+' '+x.u))).join('<br>')+'</small></details>';
  b.querySelector('button').onclick=()=>b.remove();document.body.appendChild(b)});
const b64e=u=>{let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const b64d=t=>{const s=atob(t.replace(/-/g,'+').replace(/_/g,'/'));const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u};
const zip=async(u,inv)=>{const cs=inv?new DecompressionStream('gzip'):new CompressionStream('gzip');return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(cs)).arrayBuffer())};
if(KA_OLDS.includes(h)&&!NOLOOP){
  let sent=false;try{sent=localStorage.getItem('ka_mig_sent')==='1'}catch(e){}
  const go=frag=>{why('eski adres → pharosapp');location.replace('https://'+KA_HOST+tail+(frag||location.hash))};
  if(sent){go();return}
  try{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=localStorage.getItem(k)}
    const raw=new TextEncoder().encode(JSON.stringify(o));
    const fin=frag=>{try{localStorage.setItem('ka_mig_sent','1')}catch(e){}go(frag)};
    if(!Object.keys(o).length){go();return}
    const sp='#kamig2='+h+'|';
    if(window.CompressionStream)zip(raw).then(z=>fin(sp+'z.'+b64e(z))).catch(()=>fin(sp+'p.'+b64e(raw)));
    else fin(sp+'p.'+b64e(raw));
  }catch(e){go()}
  return}
if(h!==KA_HOST&&!/-git-/.test(h)&&/^kelime-arenasi-d8zm-.+\.vercel\.app$/.test(h)&&!NOLOOP){why('geçici adres → pharosapp');location.replace('https://'+KA_HOST+tail+location.hash);return}
if(/^#kamig2?=/.test(location.hash)){
  // #kamig=DATA (ilk taşıma) ya da #kamig2=KAYNAK|DATA (her eski adres bir kez; mevcut verinin üstüne yazmadan birleştirir)
  let t=location.hash.replace(/^#kamig2?=/,''),src='kelime-arenasi-d8zm.vercel.app';const bar=t.indexOf('|');if(bar>0){src=t.slice(0,bar);t=t.slice(bar+1)}
  const clean=()=>history.replaceState(null,'',tail);
  const put=u=>{try{const o=JSON.parse(new TextDecoder().decode(u));const L=localStorage,flag='ka_mig_from:'+src;
    if(L.getItem(flag)==='1')return;
    const fresh=L.getItem('ka_mig_done')!=='1'&&!Object.keys(L).some(k=>k.startsWith('db:'));
    if(fresh){Object.keys(o).forEach(k=>{if(k!=='ka_mig_sent')L.setItem(k,o[k])})}
    else{const ou=o.ka_uid,me=L.getItem('ka_uid');
      Object.keys(o).forEach(k=>{if(/^ka_(uid|mig|fb)/.test(k))return;let lk=k;
        if(ou&&me&&k.startsWith('db:data/users/'+ou+'/'))lk='db:data/users/'+me+'/'+k.slice(('db:data/users/'+ou+'/').length);
        if(L.getItem(lk)==null)L.setItem(lk,o[k])})}
    L.setItem('ka_mig_done','1');L.setItem(flag,'1')}catch(e){}};
  if(t.indexOf('p.')===0){put(b64d(t.slice(2)));clean()}
  else if(t.indexOf('z.')===0&&window.DecompressionStream){document.documentElement.style.visibility='hidden';zip(b64d(t.slice(2)),1).then(put).catch(()=>{}).then(()=>{clean();why('veri taşıma sonrası');if(!NOLOOP)location.reload();else document.documentElement.style.visibility=''});return}
  else clean();
}
const KA=window.KA={};
/* Yeni tasarım (önizleme): /yeni/ ziyaret edilince bütün bölümler yeni tasarım diliyle açılır; /?yeni=0 kapatır */
(function(){try{const L=localStorage,q=new URLSearchParams(location.search).get('yeni');
  /* önizleme kapatıldı: eski bayrağı temizle, hiçbir sayfayı yönlendirme ya da değiştirme */
  if(q!=='1'){L.removeItem('ka_yeni');return}
  if(q==='0')L.removeItem('ka_yeni');if(q==='1')L.setItem('ka_yeni','1');
  if(/^\/yeni(\/|\.html)?/.test(location.pathname)){L.setItem('ka_yeni','1');return}
  if(/^\/ders\.html/.test(location.pathname))return;
  if(L.getItem('ka_yeni')!=='1')return;
  const P=location.pathname,isHome=P==='/'||P==='/index.html';
  if(isHome&&!location.hash&&!/[?&](liste|ev)=/.test(location.search)){location.replace('/yeni/');return}
  const H=document.documentElement;H.classList.add('yv');
  const l=document.createElement('link');l.rel='stylesheet';l.href='/yeni/ders.css?v=2';document.head.appendChild(l);
  document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;let u;try{u=new URL(a.href,location.href)}catch(x){return}
    if(u.origin===location.origin&&(u.pathname==='/'||u.pathname==='/index.html')&&!u.hash&&!u.search){e.preventDefault();e.stopImmediatePropagation();location.href='/yeni/'}},true);
  KA.yeni=true;
  /* sayfaların kendi Fraunces kullanımları: başlıklar Geist'e, okuma metinleri Source Serif'e */
  addEventListener('DOMContentLoaded',()=>{const q=new Set();let r=0;
    const one=el=>{if(!el||el.nodeType!==1||el.classList.contains('t-sans')||el.classList.contains('t-read'))return;const cs=getComputedStyle(el);if(!/Fraunces/i.test(cs.fontFamily))return;
      const tx=(el.textContent||'').trim(),fs=parseFloat(cs.fontSize),fw=+cs.fontWeight||400;
      el.classList.add(/^(H[1-6]|B|STRONG|BUTTON|LABEL|SUMMARY|LEGEND)$/.test(el.tagName)||fw>=650||(tx.length<70&&fs>=22)||(tx.length<40&&!/[.!?]$/.test(tx))?'t-sans':'t-read')};
    const scan=n=>{one(n);if(n.querySelectorAll)n.querySelectorAll('*').forEach(one)};
    const flush=()=>{r=0;q.forEach(scan);q.clear()};
    new MutationObserver(ms=>{ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)q.add(n)}));if(!r)r=requestAnimationFrame(flush)}).observe(document.body,{childList:true,subtree:true});
    q.add(document.body);flush()});
}catch(e){}})();
/* Tasarım denemeleri: ?tema=gece|defter|kil|grid açar, ?tema=eski kapatır; sağ üstteki seçiciyle anında değiştirilir */
(function(){try{
  const T={rota:['Rota','Önerilen · oyunsu yapı, kitap gibi okuma'],gece:['Gece Vardiyası','Karanlık cam, akan ışık'],defter:['Seyir Defteri','Kâğıt, mürekkep, harita ızgarası'],kil:['Kil Liman','Yumuşak 3B, yuvarlak, oyunsu'],grid:['Kampüs Grid','Konsept dışı · kalın çizgi, canlı renk'],okyanus:['Okyanus 3B','Yeni · gerçek zamanlı 3B dalgalar'],cam:['Sıvı Cam','Yeni · ışığı büken cam paneller'],piksel:['Piksel Fener','Yeni · 8-bit oyun dünyası'],eski:['Şu anki tasarım','Değişiklik yok']};
  let q=new URLSearchParams(location.search).get('tema'),L=localStorage;if(q==='yeni')q='gece';
  if(q&&T[q]){L.setItem('ka_tema',q);L.setItem('ka_tema_seen','1')}
  if(!L.getItem('ka_tema_seen'))return;
  const H=document.documentElement;let fx=null;
  const sc=u=>new Promise((ok,no)=>{if(document.querySelector('script[src="'+u+'"]'))return ok();const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=no;document.head.appendChild(e)});
  const bg=t=>{if(!document.body)return;let d=document.getElementById('t-bg');if(fx){try{fx.destroy()}catch(e){}fx=null}
    if(!['okyanus','cam'].includes(t)){if(d)d.remove();return}
    if(!d){d=document.createElement('div');d.id='t-bg';document.body.prepend(d)}d.innerHTML='';
    if(t==='cam'){d.innerHTML='<i></i><i></i><i></i><i></i><svg width="0" height="0" style="position:absolute"><filter id="t-lg" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.006 0.009" numOctaves="2" seed="7" result="n"/><feGaussianBlur in="n" stdDeviation="2" result="nb"/><feDisplacementMap in="SourceGraphic" in2="nb" scale="38" xChannelSelector="R" yChannelSelector="G"/></filter></svg>';return}
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    sc('https://cdn.jsdelivr.net/npm/three@0.134.0/build/three.min.js').then(()=>sc('https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.waves.min.js')).then(()=>{if(H.dataset.tema!=='okyanus'||!window.VANTA)return;
      fx=VANTA.WAVES({el:d,mouseControls:true,touchControls:true,gyroControls:false,minHeight:200,minWidth:200,scale:1,scaleMobile:1,color:0x0a3d4d,shininess:42,waveHeight:16,waveSpeed:.55,zoom:.82})}).catch(()=>{})};
  const set=t=>{if(t&&t!=='eski')H.dataset.tema=t;else delete H.dataset.tema;L.setItem('ka_tema',t||'eski');bg(t)};
  set(L.getItem('ka_tema')==='yeni'?'gece':L.getItem('ka_tema'));
  const ln=document.createElement('link');ln.rel='stylesheet';ln.href='tema.css?v=6';document.head.appendChild(ln);
  addEventListener('DOMContentLoaded',()=>{
    const w=document.createElement('div');w.className='t-sw';
    const draw=()=>{const cur=H.dataset.tema||'eski';w.innerHTML=`<button type="button"><i></i>Tasarım: ${T[cur][0]} ▾</button><div class="t-m">${Object.entries(T).map(([k,v],i)=>({rota:'<div class="t-h">Önerilen</div>',gece:'<div class="t-h">Önceki denemeler</div>',eski:'<div class="t-h">Karşılaştır</div>'}[k]||'')+`<button type="button" data-t="${k}" class="${k===cur?'on':''}"><b>${v[0]}</b><small>${v[1]}</small></button>`).join('')}</div>`};
    bg(H.dataset.tema);draw();w.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b){set(b.dataset.t);location.reload();return}w.classList.toggle('on')});
    document.addEventListener('click',e=>{if(!w.contains(e.target))w.classList.remove('on')});
    document.body.appendChild(w);
    document.addEventListener('pointermove',e=>{if(H.dataset.tema!=='gece')return;const c=e.target.closest&&e.target.closest('.card');if(!c)return;const r=c.getBoundingClientRect();c.classList.add('t-spot');c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')},{passive:true});
    const reveal=()=>{if(!H.dataset.tema||!window.IntersectionObserver)return;const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('t-in');io.unobserve(en.target)}}),{threshold:.1});
      document.querySelectorAll('.ka-wrap .card:not(.t-in)').forEach(c=>{if(c.getBoundingClientRect().top>innerHeight){c.classList.add('t-rv');io.observe(c)}})};
    setTimeout(reveal,700);
    /* Rota: başlıklar düz yazı tipine, okuma metinleri kitap yazı tipine (sayfaların kendi Fraunces kullanımları otomatik sınıflanır) */
    const fq=new Set();let fr=0;
    const fcls=el=>{if(!el||el.nodeType!==1||el.classList.contains('t-sans')||el.classList.contains('t-read'))return;const cs=getComputedStyle(el);if(!/Fraunces/i.test(cs.fontFamily))return;
      const tx=(el.textContent||'').trim(),fs=parseFloat(cs.fontSize),fw=+cs.fontWeight||400;
      const head=/^(H[1-6]|B|STRONG|BUTTON|LABEL|SUMMARY|LEGEND)$/.test(el.tagName)||fw>=650||(tx.length<70&&fs>=22)||(tx.length<40&&!/[.!?]$/.test(tx));
      el.classList.add(head?'t-sans':'t-read')};
    const fscan=r=>{fcls(r);if(r.querySelectorAll)r.querySelectorAll('*').forEach(fcls)};
    const fflush=()=>{fr=0;if(H.dataset.tema!=='rota'){fq.clear();return}fq.forEach(fscan);fq.clear()};
    new MutationObserver(ms=>{if(H.dataset.tema!=='rota')return;ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)fq.add(n)}));if(!fr)fr=requestAnimationFrame(fflush)}).observe(document.body,{childList:true,subtree:true});
    const fall=()=>{if(H.dataset.tema==='rota'){fq.add(document.body);fflush()}};fall();
    w.addEventListener('click',()=>setTimeout(fall,30));
  });
}catch(e){}})();
const $=KA.$=(s,r)=>(r||document).querySelector(s);
const esc=KA.esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
KA.shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
KA.forms=en=>String(en||'').toLowerCase().split(/\s*[\/~]\s*/).map(v=>v.trim()).filter(Boolean);

/* LZ sıkıştırma (lz-string algoritması, MIT; UTF-16 çıktı) — büyük listeleri tarayıcı hafızasına 3-6 kat küçük yazmak için */
const LZ=(()=>{const f=String.fromCharCode;
function _c(u,bits,gc){if(u==null)return'';let i,v,dict={},create={},wc,w='',enlarge=2,size=3,nb=2,data=[],val=0,pos=0,ii;
 for(ii=0;ii<u.length;ii++){const c=u.charAt(ii);if(!Object.prototype.hasOwnProperty.call(dict,c)){dict[c]=size++;create[c]=true}
  wc=w+c;if(Object.prototype.hasOwnProperty.call(dict,wc))w=wc;else{
   if(Object.prototype.hasOwnProperty.call(create,w)){
    if(w.charCodeAt(0)<256){for(i=0;i<nb;i++){val=val<<1;if(pos==bits-1){pos=0;data.push(gc(val));val=0}else pos++}v=w.charCodeAt(0);for(i=0;i<8;i++){val=(val<<1)|(v&1);if(pos==bits-1){pos=0;data.push(gc(val));val=0}else pos++;v>>=1}}
    else{v=1;for(i=0;i<nb;i++){val=(val<<1)|v;if(pos==bits-1){pos=0;data.push(gc(val));val=0}else pos++;v=0}v=w.charCodeAt(0);for(i=0;i<16;i++){val=(val<<1)|(v&1);if(pos==bits-1){pos=0;data.push(gc(val));val=0}else pos++;v>>=1}}
    enlarge--;if(enlarge==0){enlarge=Math.pow(2,nb);nb++}delete create[w]}
   else{v=dict[w];for(i=0;i<nb;i++){val=(val<<1)|(v&1);if(pos==bits-1){pos=0;data.push(gc(val));val=0}else pos++;v>>=1}}
   enlarge--;if(enlarge==0){enlarge=Math.pow(2,nb);nb++}dict[wc]=size++;w=String(c)}}
 if(w!==''){if(Object.prototype.hasOwnProperty.call(create,w)){
   if(w.charCodeAt(0)<256){for(i=0;i<nb;i++){val=val<<1;if(pos==bits-1){pos=0;data.push(gc(val));val=0}else pos++}v=w.charCodeAt(0);for(i=0;i<8;i++){val=(val<<1)|(v&1);if(pos==bits-1){pos=0;data.push(gc(val));val=0}else pos++;v>>=1}}
   else{v=1;for(i=0;i<nb;i++){val=(val<<1)|v;if(pos==bits-1){pos=0;data.push(gc(val));val=0}else pos++;v=0}v=w.charCodeAt(0);for(i=0;i<16;i++){val=(val<<1)|(v&1);if(pos==bits-1){pos=0;data.push(gc(val));val=0}else pos++;v>>=1}}
   enlarge--;if(enlarge==0){enlarge=Math.pow(2,nb);nb++}delete create[w]}
  else{v=dict[w];for(i=0;i<nb;i++){val=(val<<1)|(v&1);if(pos==bits-1){pos=0;data.push(gc(val));val=0}else pos++;v>>=1}}
  enlarge--;if(enlarge==0){enlarge=Math.pow(2,nb);nb++}}
 v=2;for(i=0;i<nb;i++){val=(val<<1)|(v&1);if(pos==bits-1){pos=0;data.push(gc(val));val=0}else pos++;v>>=1}
 while(true){val=val<<1;if(pos==bits-1){data.push(gc(val));break}else pos++}
 return data.join('')}
function _d(len,reset,next){let dict=[],enlarge=4,size=4,nb=3,entry='',res=[],i,w,bits,resb,maxp,power,c,data={val:next(0),pos:reset,index:1};
 for(i=0;i<3;i++)dict[i]=i;
 const rd=n=>{bits=0;maxp=Math.pow(2,n);power=1;while(power!=maxp){resb=data.val&data.pos;data.pos>>=1;if(data.pos==0){data.pos=reset;data.val=next(data.index++)}bits|=(resb>0?1:0)*power;power<<=1}return bits};
 const nx=rd(2);switch(nx){case 0:c=f(rd(8));break;case 1:c=f(rd(16));break;case 2:return''}
 dict[3]=c;w=c;res.push(c);
 while(true){if(data.index>len)return'';c=rd(nb);
  switch(c){case 0:dict[size++]=f(rd(8));c=size-1;enlarge--;break;case 1:dict[size++]=f(rd(16));c=size-1;enlarge--;break;case 2:return res.join('')}
  if(enlarge==0){enlarge=Math.pow(2,nb);nb++}
  if(dict[c])entry=dict[c];else if(c===size)entry=w+w.charAt(0);else return null;
  res.push(entry);dict[size++]=w+entry.charAt(0);enlarge--;w=entry;if(enlarge==0){enlarge=Math.pow(2,nb);nb++}}}
return {z:s=>s==null?'':_c(s,15,a=>f(a+32))+' ',u:s=>s==null?'':s==''?null:_d(s.length,16384,i=>s.charCodeAt(i)-32)};})();
const ZM='\u2063LZ';KA.LZ=LZ;
const unz=v=>typeof v==='string'&&v.startsWith(ZM)?(LZ.u(v.slice(ZM.length))||''):v;KA.unz=unz;
// kelime listeleri (db:) 4 KB'den büyükse sıkıştırılarak yazılır; okurken kendiliğinden açılır
const zipv=(k,val)=>k.startsWith('db:')&&val.length>4000&&!val.startsWith(ZM)?ZM+LZ.z(val):val;
/* ---------- Güvenli kayıt ---------- */
const S=KA.store={
  get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(unz(v))}catch(e){return d}},
  raw(k,d){try{const v=localStorage.getItem(k);return v==null?d:unz(v)}catch(e){return d}},
  set(k,v){let val=typeof v==='string'?v:JSON.stringify(v);try{val=zipv(k,val)}catch(e){}try{localStorage.setItem(k,val);return true}catch(e){
    // hafıza dolu: yeniden üretilebilen önbellekleri boşalt ve bir kez daha dene
    if(KA.freeSpace&&KA.freeSpace(k)){try{localStorage.setItem(k,val);return true}catch(e2){}}
    KA.fullWarn&&KA.fullWarn();return false}},
  del(k){try{localStorage.removeItem(k)}catch(e){}},
  keys(){try{return Object.keys(localStorage)}catch(e){return[]}}
};
/* Tarayıcı hafızası (yaklaşık 5 MB) dolunca: önce yeniden üretilebilen önbellekler silinir; kelime listelerine ve ilerlemeye dokunulmaz */
KA.storageKB=()=>{let n=0;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);n+=k.length+(localStorage.getItem(k)||'').length}}catch(e){}return Math.round(n*2/1024)};
KA.freeSpace=keep=>{let freed=0;const del=k=>{if(k===keep)return;try{const v=localStorage.getItem(k);if(v!=null){freed+=v.length;(Storage.prototype._kaDel||Storage.prototype.removeItem).call(localStorage,k)}}catch(e){}};
  const ks=(()=>{try{return Object.keys(localStorage)}catch(e){return[]}})();
  ['ka_dergi_art','ka_dergi_day','ka_lex','ka_dict','ka_yzchk','ka_rl_log'].forEach(del);
  ks.filter(k=>/^ka_(gen_|ss_|dg_q:)/.test(k)).forEach(del);
  if(freed<200000)['ka_bu','ka_ders','ka_deneme','ka_atolye_st'].forEach(del);
  return freed>0};
let fullShown=0;KA.fullWarn=()=>{if(Date.now()-fullShown<20000)return;fullShown=Date.now();setTimeout(()=>KA.storageManager&&KA.storageManager(true),50)};
KA.storageManager=full=>{
  const name=k=>{if(k.startsWith('db:')){const d=S.get(k,null);return d&&(d.name||d.title)?'Liste: '+(d.name||d.title):k.endsWith('/meta')?'İstatistikler':k.endsWith('/daylog')?'Günlük kayıt':'Liste kaydı'}
    return {ka_dict:'Sözlük önbelleği',ka_lex:'Kelime kartı önbelleği',ka_dergi_art:'Dergi yazıları',ka_ders:'Dinleme dersleri',ka_deneme:'Deneme sınavları',ka_dava2:'Dava dosyaları',ka_rw1:'Ravenwood',ka_bu:'Sinyal kayıtları',ka_packs_backup_v4:'Eski liste yedeği',ka_atolye_st:'Atölye',ka_lab2:'Lab'}[k]||k};
  const rows=(()=>{const o=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o.push([k,(localStorage.getItem(k)||'').length])}}catch(e){}return o.sort((a,b)=>b[1]-a[1]).slice(0,10)})();
  const kb=n=>n>1e5?Math.round(n*2/1024)+' KB':(n*2/1024).toFixed(1)+' KB';
  if(!KA.modal){KA.toast&&KA.toast('Tarayıcı hafızası dolu ('+KA.storageKB()+' KB).');return}
  const {el,close}=KA.modal(`<span class="eyebrow">Tarayıcı hafızası</span><h2 style="margin:6px 0 6px">${full?'Hafıza doldu, kayıt yapılamadı':'Hafıza kullanımı'}</h2><p class="mut" style="margin:0 0 12px">Toplam ${KA.storageKB()} KB (tarayıcılar yaklaşık 5000-10000 KB'ye izin verir). En çok yer kaplayanlar aşağıda; gereksiz olanı silebilirsin. Listelerini silmeden önce hesabını bağladıysan buluttan geri gelebilir.</p>
   <div style="display:grid;gap:6px">${rows.map(([k,n])=>`<div class="row" style="justify-content:space-between;gap:8px;padding:8px 10px;border:1px solid var(--line);border-radius:12px"><span style="min-width:0;overflow:hidden;text-overflow:ellipsis"><b>${esc(name(k))}</b> <span class="mut">· ${kb(n)}</span></span><button class="btn btn-ghost btn-sm" data-sdel="${esc(k)}">Sil</button></div>`).join('')}</div>`);
  el.addEventListener('click',e=>{const b=e.target.closest('[data-sdel]');if(!b)return;const k=b.dataset.sdel;if(k.startsWith('db:')&&!confirm('“'+name(k)+'” bu cihazdan silinsin mi?'))return;S.del(k);close();KA.toast&&KA.toast('Silindi. Şimdi '+KA.storageKB()+' KB kullanılıyor.')});
};
function tidyStore(){
  try{if(localStorage.getItem('ka_tidy')==='2')return;}catch(e){return}
  const ks=(()=>{try{return Object.keys(localStorage)}catch(e){return[]}})(),me=KA.uid(),mp='db:data/users/'+me+'/';
  const set=(k,v)=>{try{(Storage.prototype._kaSet||Storage.prototype.setItem).call(localStorage,k,v);return true}catch(e){return false}};
  const del=k=>{try{(Storage.prototype._kaDel||Storage.prototype.removeItem).call(localStorage,k)}catch(e){}};
  ks.forEach(k=>{const m=k.match(/^db:data\/users\/([^/]+)\/(.+)$/);if(!m||m[1]===me||m[1]==='@')return;
    const v=localStorage.getItem(k),nk=mp+m[2];
    // başka kimlikle kalmış liste: bu cihazda aynı liste yoksa buraya taşı (görünür olsun), varsa kopyayı sil
    if(m[2]!=='meta'&&m[2]!=='daylog'&&localStorage.getItem(nk)==null){del(k);set(nk,v)}else del(k)});
  ['ka_dict','ka_lex','ka_rl_log'].forEach(k=>{const v=localStorage.getItem(k);if(v&&v.length>300000)del(k)});
  Object.keys(localStorage).filter(k=>k.startsWith('db:')).forEach(k=>{const v=localStorage.getItem(k);if(v&&v.length>4000&&!v.startsWith(ZM)){try{const z=ZM+LZ.z(v);if(LZ.u(z.slice(ZM.length))===v)set(k,z)}catch(e){}}});
  set('ka_tidy','2');
}
KA.uid=()=>{let u=S.raw('ka_uid','');if(!u){u=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():Date.now()+'-'+Math.random().toString(36).slice(2);S.set('ka_uid',u)}return u};

/* ---------- Kelime listeleri (eski kayıtlarla uyumlu) ---------- */
const pre=()=>'db:data/users/'+KA.uid()+'/';
try{tidyStore()}catch(e){}
KA.listPacks=()=>{
  const p=pre(),out=[];
  S.keys().filter(k=>k.startsWith(p)&&k!==p+'meta').forEach(k=>{const d=S.get(k,null);if(d&&typeof d==='object'&&Array.isArray(d.items||d.words))out.push(Object.assign({id:k.slice(p.length)},d))});
  if(!out.length){
    const b=S.get('ka_packs_backup_v4',null);
    const arr=Array.isArray(b)?b:(b&&Array.isArray(b.packs)?b.packs:(b&&typeof b==='object'?Object.values(b):[]));
    arr.forEach(x=>{if(x&&x.id&&Array.isArray(x.items||x.words)){out.push(x);S.set(p+x.id,Object.assign({},x,{id:undefined}))}});
  }
  return out;
};
KA.getPack=id=>{const d=S.get(pre()+id,null);return d?Object.assign({id},d):null};
const saveT={};
KA.savePack=(p,now)=>{
  if(!p||!p.id)return;
  const w=()=>{const {id,...rest}=p;return S.set(pre()+id,rest)};
  clearTimeout(saveT[p.id]);
  if(now)return w();saveT[p.id]=setTimeout(w,250);return true;
};
KA.deletePack=id=>{S.del(pre()+id);if(KA.activeId()===id)S.del('ka_active_pack_id')};
KA.activeId=v=>{if(v!==undefined){S.set('ka_active_pack_id',v)}return S.raw('ka_active_pack_id','')};
KA.normPack=p=>{
  p.words=p.words||[];
  if(!Array.isArray(p.items))p.items=p.words.map(w=>({en:w.en,tr:w.tr||''}));
  p.items.forEach(x=>{x.d=x.d||[];x.gl=x.gl||{};x.mo=x.mo||{};x.syn=x.syn||[]});
  p.groups=Array.isArray(p.groups)?p.groups:[];
  p.dict=p.dict||{};
  p.prog=Object.assign({box:{},steps:[0,0,0,0,0,0,0],xp:0,mdone:[],cdone:[]},p.prog||{});
  if(!Array.isArray(p.prog.steps)||p.prog.steps.length<7)p.prog.steps=[0,0,0,0,0,0,0];
  return p;
};

/* ---------- İstatistik (seri, XP) ---------- */
const dayKey=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
KA.meta=()=>Object.assign({days:[],streak:0,ok:0,tot:0,kart:0,xp:0},S.get(pre()+'meta',{}));
KA.saveMeta=m=>S.set(pre()+'meta',m);
KA.streak=m=>{const set=new Set(m.days||[]);let s=0;const d=new Date();if(!set.has(dayKey(d)))d.setDate(d.getDate()-1);while(set.has(dayKey(d))){s++;d.setDate(d.getDate()-1)}return s};
KA.markDay=()=>{const m=KA.meta();m.days=[...new Set([...(m.days||[]),dayKey(new Date())])].sort().slice(-120);m.streak=KA.streak(m);KA.saveMeta(m);return m};
KA.totalXp=()=>{let t=KA.meta().xp||0;KA.listPacks().forEach(p=>{t+=(p.prog&&p.prog.xp)||0});return t};
KA.addXp=(n,where)=>{const m=KA.markDay();m.xp=(m.xp||0)+n;KA.saveMeta(m);KA.logDay(n,where);KA.refreshChips()};
/* Bugünkü rota: hangi alanda bugün ne kadar çalışıldı (kelime / okuma / konuşma) */
KA.dayArea=w=>{if(w)return w;const p=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
  if(/^(konus|dinle)$/.test(p))return 'konus';if(/^(kamp|deneme|sinav|haber|atolye|lab|dava|ravenwood)$/.test(p))return 'okuma';return 'kelime'};
KA.dayLog=()=>{const t=dayKey(new Date()),d=S.get(pre()+'daylog',{});return d.d===t?d:{d:t,kelime:0,okuma:0,konus:0}};
KA.logDay=(n,where)=>{const d=KA.dayLog(),a=KA.dayArea(where);d[a]=(d[a]||0)+Math.max(1,+n||1);S.set(pre()+'daylog',d)};

/* ---------- "Bilmediklerim" listesi ---------- */
KA.findWord=k=>{k=String(k||'').toLowerCase();for(const p of KA.listPacks()){const it=(p.items||[]).find(x=>KA.forms(x.en).includes(k));if(it)return {pack:p,item:it}}return null};
KA.addUnknown=(en,tr,extra)=>{
  en=String(en||'').trim().toLowerCase();if(!en||!tr)return false;
  if(KA.findWord(en))return 'var';
  const p=KA.normPack(KA.getPack('unk')||{id:'unk',name:'Bilmediklerim',words:[],items:[]});
  p.id='unk';p.name=p.name||'Bilmediklerim';
  p.words.push({en,tr});
  p.items.push(Object.assign({en,tr,d:[],gl:{},mo:{},syn:[]},extra||{}));
  KA.savePack(p,true);
  return true;
};

/* ---------- Yapay zekâ ---------- */
const SRV={busy:'Yapay zekâ şu an yoğun, biraz sonra tekrar dene.',server_config:'Sunucuda API anahtarı tanımlı değil.',rate:'Çok fazla istek gönderildi, biraz bekle.',upstream:'Yapay zekâ servisine şu an ulaşılamadı.',prompt:'İstek geçersiz.',origin:'Bu adres sunucuda izinli değil.',image:'Fotoğraf gönderilemedi (çok büyük ya da desteklenmeyen biçim).'};
const gate={n:0,q:[],max:3};
const gIn=()=>gate.n<gate.max?(gate.n++,Promise.resolve()):new Promise(r=>gate.q.push(r));
const gOut=()=>{const r=gate.q.shift();if(r)r();else gate.n--};
// Safari "Load failed", Chrome "Failed to fetch": ağ seviyesinde kopma; kısa bekleyip iki kez daha dene
const isNet=e=>e&&e.name!=='AbortError'&&(e instanceof TypeError||/load failed|failed to fetch|networkerror|network connection/i.test(e.message||''));
async function netRetry(f,ac){for(let i=0;;i++){try{return await f()}catch(e){if(!isNet(e)||i>=2||ac.signal.aborted)throw e;await new Promise(r=>setTimeout(r,1500*(i+1)))}}}
KA.ai=async(prompt,o={})=>{
  if(location.protocol==='file:')throw new Error('Yapay zekâ için siteyi https adresinden aç.');
  await gIn();
  const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),o.ms||62000);
  try{
    const r=await netRetry(()=>fetch('api/claude',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(Object.assign({prompt,tier:o.tier||'default'},o.image?{image:o.image}:{},o.mode?{mode:o.mode}:{},o.json?{json:true}:{},o.search?{search:true}:{})),signal:ac.signal}),ac);
    if(!r.ok){let j={};try{j=await r.json()}catch(e){}throw new Error(SRV[j.error]?SRV[j.error]+(j.detail?' ['+String(j.detail).slice(0,140)+']':''):(j.detail||('Sunucu hatası '+r.status)))}
    const j=await r.json();if(o.search&&j.ground)KA.grounding({groundingMetadata:j.ground},o);return String(j.text||'');
  }catch(e){if(e.name==='AbortError')throw new Error('Zaman aşımı, tekrar dene.');if(isNet(e))throw new Error('Bağlantı koptu. İnternetini kontrol edip tekrar dene.');throw e}
  finally{clearTimeout(tm);gOut()}
};
/* ---------- Fotoğraftan yazı okuma (OCR) ---------- */
KA.isImage=f=>!!f&&(/^image\//.test(f.type||'')||/\.(jpe?g|png|heic|heif|webp|gif|bmp|tiff?)$/i.test(f.name||''));
KA.prepImage=(src,M=2048)=>new Promise((ok,no)=>{
  const fin=(im,w,h,rev)=>{const k=Math.min(1,M/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);if(rev)rev();
    let q=.88,u=c.toDataURL('image/jpeg',q);while(u.length>3600000&&q>.5){q-=.12;u=c.toDataURL('image/jpeg',q)}
    const data=u.split(',')[1];ok({mime:'image/jpeg',data,w:c.width,h:c.height,canvas:c})};
  if(src instanceof HTMLCanvasElement)return fin(src,src.width,src.height);
  const u=URL.createObjectURL(src),im=new Image();
  im.onload=()=>fin(im,im.naturalWidth,im.naturalHeight,()=>URL.revokeObjectURL(u));
  im.onerror=()=>{URL.revokeObjectURL(u);no(new Error(/hei[cf]$/i.test(src.name||'')?'Bu tarayıcı HEIC fotoğrafı açamıyor. iPhone\'da Ayarlar → Kamera → Biçimler → "En Uyumlu" seç ya da ekran görüntüsü al.':'Fotoğraf açılamadı. JPEG/PNG ya da ekran görüntüsü olarak dene.'))};
  im.src=u;
});
KA.b64bytes=b=>{const s=atob(b),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a};
let tessP=null;
KA.tesseract=async(canvas,onp)=>{
  if(!tessP)tessP=new Promise((ok,no)=>{if(window.Tesseract)return ok();const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';s.onload=ok;s.onerror=()=>{tessP=null;no(new Error('Yedek okuyucu yüklenemedi'))};document.head.appendChild(s)});
  await tessP;
  const r=await Tesseract.recognize(canvas,'eng+tur',{logger:m=>{if(onp&&m.status==='recognizing text')onp(Math.round(m.progress*100))}});
  return r.data;
};
const OCR_TXT=`You are a precise OCR engine. Transcribe ALL text in this image exactly as written, line by line, top to bottom. The text is usually English and/or Turkish: keep Turkish characters (ç ğ ı İ ö ş ü) exactly. Read handwriting too and give your best reading of unclear words. Keep each table row or list row on ONE line and separate its columns with " | ". Keep numbers, bullets, option letters and blanks (write blanks as _____). If the photo is rotated or tilted, read it in the correct orientation. Do not translate, summarize, explain or add anything. Output only the transcribed text.`;
const OCR_LAY=`You are a precise OCR and layout engine for exam papers. Find every line of text in this page image and return its exact text and bounding box.
Rules: keep reading order (top to bottom). If a line has large horizontal gaps (two columns, or answer options on one line such as "A) cat   B) dog   C) bird"), split it into separate items, one per piece, each with its own box. Keep question numbers ("1.", "2)"), option letters ("A)", "(b)"), Turkish characters exactly, and write blanks/underlines as _____ . A ruled answer line with no text is an item whose text is "__________". Do not translate or fix the text.
Coordinates: "b" is [ymin, xmin, ymax, xmax] normalized to 0-1000 of the image height/width, tight around the text.
Return ONLY JSON: {"lines":[{"t":"text","b":[ymin,xmin,ymax,xmax]}]}`;
KA.ocrText=async(img,o={})=>{
  let err='';
  for(let i=0;i<2;i++){
    try{const t=(await KA.ai(OCR_TXT,{image:{mime:img.mime,data:img.data},mode:'ocr',ms:65000})).replace(/^```[a-z]*\n?|```$/g,'').trim();
      if(/[A-Za-zÇĞİÖŞÜçğıöşü]{2,}/.test(t))return {text:t,src:'ai'}}
    catch(e){err=e.message;if(/API anahtarı|izinli değil/.test(err))break}
  }
  if(img.canvas&&o.fallback!==false){try{o.status&&o.status('Yedek okuyucu çalışıyor…');const d=await KA.tesseract(img.canvas,p=>o.status&&o.status('Yedek okuyucu çalışıyor… %'+p));const t=String(d.text||'').trim();if(t)return {text:t,src:'tess'}}catch(e){err=err||e.message}}
  return {text:'',err:err||'Yazı bulunamadı'};
};
KA.ocrLayout=async(img,o={})=>{
  let err='';
  for(let i=0;i<2;i++){
    try{const t=await KA.ai(OCR_LAY,{image:{mime:img.mime,data:img.data},mode:'ocr',json:true,ms:65000});const j=KA.parseJSON(t);
      const arr=j&&(Array.isArray(j)?j:j.lines||Object.values(j).find(Array.isArray));
      const lines=(arr||[]).map(l=>({t:String(l.t||l.text||'').trim(),b:(l.b||l.box||l.box_2d||[]).map(Number)})).filter(l=>l.t&&l.b.length===4&&l.b.every(isFinite)&&l.b[2]>l.b[0]&&l.b[3]>l.b[1]);
      if(lines.length)return {lines,src:'ai'};err='Geçersiz yanıt'}
    catch(e){err=e.message;if(/API anahtarı|izinli değil/.test(err))break}
  }
  if(img.canvas&&o.fallback!==false){try{o.status&&o.status('Yedek okuyucu çalışıyor…');const d=await KA.tesseract(img.canvas,p=>o.status&&o.status('Yedek okuyucu çalışıyor… %'+p));const W=img.canvas.width,H=img.canvas.height;
    const lines=(d.lines||[]).map(l=>({t:String(l.text||'').trim(),b:[l.bbox.y0/H*1000,l.bbox.x0/W*1000,l.bbox.y1/H*1000,l.bbox.x1/W*1000]})).filter(l=>l.t);if(lines.length)return {lines,src:'tess'}}catch(e){err=err||e.message}}
  return {lines:[],err:err||'Yazı bulunamadı'};
};
/* Google araması kullanıldıysa kaynakları ve (Google'ın şart koştuğu) arama önerisi kutusunu isteğe ekler */
KA.grounding=(c,o)=>{const g=c&&c.groundingMetadata;if(!g||!o)return;o.searched=true;
  const S=(g.groundingChunks||[]).map(x=>x.web).filter(w=>w&&w.uri).map(w=>({t:String(w.title||'').slice(0,90),u:w.uri}));
  o.sources=(o.sources||[]).concat(S.filter((x,i)=>S.findIndex(y=>y.t===x.t)===i)).slice(0,8);
  if(g.searchEntryPoint&&g.searchEntryPoint.renderedContent)o.searchHtml=String(g.searchEntryPoint.renderedContent).slice(0,20000)};
KA.parseJSON=t=>{const m=String(t||'').replace(/^```(?:json)?|```$/gm,'').match(/[\[{][\s\S]*[\]}]/);if(!m)return null;try{return JSON.parse(m[0])}catch(e){}
  // küçük onarım: dize içindeki çıplak satır sonları ve sondaki virgüller
  try{let o='',q=false,esc=false;for(const ch of m[0]){if(q){if(esc){esc=false;o+=ch;continue}if(ch==='\\'){esc=true;o+=ch;continue}if(ch==='"'){q=false;o+=ch;continue}o+=ch==='\n'?'\\n':ch==='\r'?'':ch==='\t'?'\\t':ch;continue}if(ch==='"')q=true;o+=ch}
    return JSON.parse(o.replace(/,\s*([}\]])/g,'$1'))}catch(e){return null}};
KA.askJ=async(sys,input,o={})=>{try{const t=await KA.ai(sys+'\n\nGİRDİ:\n'+input,Object.assign({json:true},o));const j=KA.parseJSON(t);return {json:j,err:j?'':'Geçersiz yanıt'}}catch(e){return {json:null,err:e.message}}};

/* ---------- Ses: Amerikan İngilizcesi ---------- */
let muted=S.raw('ka_mute','0')==='1',voice=null,audio=null,seq=0;
const mem=new Map();
function pickVoice(){try{const vs=(window.speechSynthesis&&speechSynthesis.getVoices())||[];const sc=v=>(/^en[-_]US/i.test(v.lang)?10:/^en/i.test(v.lang)?4:-99)+(/Natural|Neural|Enhanced|Premium/i.test(v.name)?6:0)+(/Samantha|Ava|Aria|Jenny|Allison|Google US English|Microsoft (Aria|Jenny|Guy)/i.test(v.name)?4:0)+(v.localService?1:0)-(/Albert|Bad News|Bells|Boing|Bubbles|Cellos|Whisper|Zarvox|Trinoids|Jester|Organ|Superstar|Wobble|Good News|Fred|Junior|Ralph|Kathy|Novelty/i.test(v.name)?30:0);let best=null,bs=-1;vs.forEach(v=>{const x=sc(v);if(x>bs){bs=x;best=v}});voice=bs>0?best:null}catch(e){}}
if('speechSynthesis' in window){pickVoice();try{speechSynthesis.onvoiceschanged=pickVoice}catch(e){}}
/* Ses hemen gelsin: cihazın İngilizce sesi anında konuşur; uzun metinler cümle cümle okunur
   (Chrome uzun cümlelerde susuyor, Safari cancel()'dan hemen sonraki speak()'i yutuyor). */
const synth=('speechSynthesis' in window)?window.speechSynthesis:null;
let voice2=null;
function pickVoice2(){try{const vs=((synth&&synth.getVoices())||[]).filter(v=>/^en/i.test(v.lang)&&voice&&v.name!==voice.name&&!/Albert|Bad News|Bells|Boing|Bubbles|Cellos|Whisper|Zarvox|Trinoids|Jester|Organ|Superstar|Wobble|Hysterical|Pipe|Junior|Ralph|Fred/i.test(v.name));
  const fem=/Samantha|Ava|Aria|Jenny|Allison|Susan|Zira|Karen|Moira|Tessa|Serena|Victoria|Female|Google UK English Female/i,me=voice&&fem.test(voice.name);
  const sc=v=>(/^en[-_]US/i.test(v.lang)?4:/^en[-_]GB/i.test(v.lang)?3:1)+(fem.test(v.name)!==me?6:0)+(/Natural|Neural|Enhanced|Premium/i.test(v.name)?3:0);
  voice2=vs.sort((a,b)=>sc(b)-sc(a))[0]||null}catch(e){voice2=null}}
function uttr(text,rate,alt){const u=new SpeechSynthesisUtterance(text);u.lang='en-US';if(!voice)pickVoice();if(alt&&!voice2)pickVoice2();if(alt&&voice2)u.voice=voice2;else if(voice)u.voice=voice;if(alt&&!voice2)u.pitch=.75;u.rate=rate||.95;return u}
function pieces(t){if(t.length<=200)return [t];const ss=t.match(/[^.!?;:]+[.!?;:]*["”’)]*\s*/g)||[t],out=[];let c='';ss.forEach(x=>{if((c+x).length>200&&c){out.push(c.trim());c=''}if(x.length>200){x.split(/(?<=,)\s+/).forEach(y=>{if((c+y).length>200&&c){out.push(c.trim());c=''}c+=y+' '})}else c+=x});if(c.trim())out.push(c.trim());return out}
function localSay(text,rate,done,alt){
  if(!synth){done&&done(false);return false}
  const my=seq,parts=pieces(text);let i=0,fin=false;const end=ok=>{if(fin)return;fin=true;done&&done(ok)};
  const nx=()=>{if(my!==seq)return end(false);if(i>=parts.length)return end(true);const u=uttr(parts[i++],rate,alt);u.onend=nx;u.onerror=e=>{if(e&&(e.error==='interrupted'||e.error==='canceled'))return end(false);nx()};try{synth.speak(u);if(synth.paused)synth.resume()}catch(e){end(false)}};
  if(synth.speaking||synth.pending){try{synth.cancel()}catch(e){}setTimeout(nx,70)}else nx();
  return true;
}
const hasVoice=()=>{if(!synth)return false;if(!voice)pickVoice();return !!voice||(synth.getVoices()||[]).length===0};
async function cloudUrl(text,ms,alt){
  const mk=(alt?'2|':'')+text;if(mem.has(mk))return mem.get(mk);
  const key='https://ka-tts.local/'+(alt?'v2/':'')+encodeURIComponent(text);
  let blob=null;
  try{if(window.caches){const c=await caches.open('ka-tts-v1');const hit=await c.match(key);if(hit)blob=await hit.blob()}}catch(e){}
  if(!blob){
    const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),ms||4000);
    try{const r=await fetch('api/tts',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(alt?{text,voice:'Puck'}:{text}),signal:ac.signal});if(!r.ok)throw 0;blob=await r.blob();try{if(window.caches)(await caches.open('ka-tts-v1')).put(key,new Response(blob.slice(0),{headers:{'content-type':'audio/wav'}}))}catch(e){}}
    finally{clearTimeout(tm)}
  }
  const u=URL.createObjectURL(blob);mem.set(mk,u);return u;
}
function stopAll(){if(audio){try{audio.pause()}catch(e){}}}
KA.speak=(t,rate)=>{
  if(muted)return;
  let text=String(t||'').replace(/\s+/g,' ').trim();if(text.length<60)text=text.split(/\s*[\/~]\s*/)[0];text=text.slice(0,1800);if(!text)return;
  const my=++seq;stopAll();
  // cihazda İngilizce ses varsa hemen onu kullan (gecikme yok); yoksa doğal bulut sesi
  if(hasVoice()&&localSay(text,rate))return;
  if(location.protocol==='file:')return;
  cloudUrl(text).then(u=>{if(my!==seq)return;audio=new Audio(u);audio.playbackRate=rate||1;return audio.play()}).catch(()=>{});
};
KA.speakP=(t,rate,o={})=>new Promise(res=>{
  if(muted)return res(false);
  const text=String(t||'').replace(/\s+/g,' ').trim().slice(0,1900);if(!text)return res(false);
  const my=++seq;stopAll();
  if(hasVoice()&&localSay(text,rate,res,o.alt))return;
  if(location.protocol==='file:')return res(false);
  cloudUrl(text,25000,o.alt).then(u=>{if(my!==seq)return res(false);audio=new Audio(u);audio.playbackRate=rate||1;audio.onended=()=>res(my===seq);audio.onerror=()=>res(false);return audio.play()}).catch(()=>res(false));
});
KA.ttsWarm=()=>{};
KA.stopSpeak=()=>{seq++;stopAll();try{synth&&synth.cancel()}catch(e){}};
// iPhone ve Safari: ilk dokunuşta ses motorlarını aç, böylece sonraki sesler beklemeden çalar
const unlock=()=>{document.removeEventListener('pointerdown',unlock,true);document.removeEventListener('keydown',unlock,true);
  try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}
  try{if(synth&&!synth.speaking){const u=new SpeechSynthesisUtterance(' ');u.volume=0;synth.speak(u)}}catch(e){}
  pickVoice()};
document.addEventListener('pointerdown',unlock,true);document.addEventListener('keydown',unlock,true);
KA.moreMenu=btn=>{
  const old=document.querySelector('.ka-menu');if(old){old.remove();btn.setAttribute('aria-expanded','false');return}
  const m=KA.mode(),ai=document.getElementById('kaAi');
  const d=document.createElement('div');d.className='ka-menu';d.setAttribute('role','menu');
  d.innerHTML=`<button class="km-row km-find" data-ka-find><span>${KA.ic('search')} Bölüm bul</span><small>Bütün bölümler ve oyunlar</small></button><div class="km-row"><span>Görünüm</span><div class="ka-mode"><button data-m="light" class="${m!=='dark'?'on':''}">${KA.ic('sun')}<span>Açık</span></button><button data-m="dark" class="${m==='dark'?'on':''}">${KA.ic('moon')}<span>Koyu</span></button></div></div>
  <div class="km-row"><span>Sesler</span><button class="ka-icon-btn" data-ka-snd title="${muted?'Sesi aç':'Sesi kapat'}">${KA.ic(muted?'mute':'sound')}</button></div>
  ${ai?`<button class="km-row km-ai" data-ka-aiw><span>Yapay zekâ</span><small>${ai.classList.contains('on')?'Kendi anahtarın bağlı':'Bugün '+(KA.aiLeft?KA.aiLeft():'')+' ücretsiz hak kaldı · bağla'}</small></button>`:''}`;
  document.body.appendChild(d);btn.setAttribute('aria-expanded','true');
  const r=btn.getBoundingClientRect();d.style.top=(r.bottom+8)+'px';d.style.right=Math.max(8,innerWidth-r.right)+'px';
};
/* ---------- Sınav tarihi (geri sayım) ---------- */
KA.exam=v=>{if(v!==undefined){if(v)S.set('ka_exam',v);else S.del('ka_exam');dispatchEvent(new Event('ka-exam'))}return S.raw('ka_exam','')};
KA.examDays=()=>{const v=KA.exam();if(!/^\d{4}-\d{2}-\d{2}$/.test(v))return null;const d=Math.ceil((new Date(v+'T09:00:00')-Date.now())/864e5);return d};
KA.examModal=()=>{const {el,close}=KA.modal(`<span class="eyebrow">Sınav tarihin</span><h2 style="margin:6px 0 6px">Ne zaman sınava giriyorsun?</h2><p class="mut" style="margin:0 0 14px">Ana sayfada kaç gün kaldığını gösteririm. İstediğin zaman değiştirebilirsin.</p><input type="date" class="input" id="exd" value="${KA.exam()}"><div class="row" style="justify-content:flex-end;gap:8px;margin-top:14px">${KA.exam()?'<button class="btn btn-ghost" id="exx">Kaldır</button>':''}<button class="btn btn-p" id="exo">Kaydet</button></div>`);
  el.querySelector('#exo').onclick=()=>{const v=el.querySelector('#exd').value;if(v){KA.exam(v);close()}};const x=el.querySelector('#exx');if(x)x.onclick=()=>{KA.exam('');close()}};
document.addEventListener('click',e=>{if(e.target.closest('[data-ka-exam]'))KA.examModal()});
/* ---------- Bölüm bul: tüm sayfalar, oyunlar ve eski adları ---------- */
const FIND=[
['Ana sayfa','kelime listesi liste ekle yükle günün rotası liman pusula dürbün seyir defteri fırtına sinyal fener','Listelerin ve günlük rota','index.html'],
['BUEPT Okuma Kampı','kamp reading','Cümle yerleştirme, vaka, ana fikir','kamp.html'],
['Cümle Yerleştir','sentence insertion eksik cümle','Okuma Kampı','kamp.html#yer'],
['Vaka Dosyası','case kavram uygula','Okuma Kampı','kamp.html#vaka'],
['Ana Fikir Avı','main idea','Okuma Kampı','kamp.html#ana'],
['Reading Atölyesi','atölye','Paraphrase, referans, bağlam, kelime ailesi','atolye.html'],
['Paraphrase Avı','doğru yanlış parçada yok true false not given','Reading Atölyesi','atolye.html#par'],
['İz Sürücü','reference it they this zamir','Reading Atölyesi','atolye.html#iz'],
['Bağlam Dedektifi','context bilmediğin kelime','Reading Atölyesi','atolye.html#det'],
['Kelime Ailesi','word family','Reading Atölyesi','atolye.html#fam'],
['Sınav Odası','kendi sınavım pdf yükle optik fotoğraf kâğıt','PDF sınavını yükle ve çöz','sinav.html'],
['Sınav oluştur','deneme sınavı mock test','Süreli, tam BUEPT reading denemesi','deneme.html'],
['Dergi','haber news gündem makale','Gündem, araştırma ve kavram yazıları','haber.html'],
['Dinle & Konuş','dinleme dikte telaffuz ses ayrımı sesli oku ders salonu kampüs sohbeti ted listening','Dinleme ve telaffuz','dinle.html'],
['Konuşma Koçu','speaking konuşma ielts sohbet','IELTS tarzı sınav ya da sohbet','konus.html'],
['Sözlük','dictionary kelime ara anlam','Kelimeyi bağlamıyla öğren','sozluk.html'],
['Oyun Salonu','oyunlar games','Bütün oyunlar','oyunlar.html'],
['Okuma Oyunları','lab laboratuvar','Mimar, Sempozyum, Tuzak, Radar, Bütçe','lab.html'],
['Metin Mimarı','paragraf yapısı','Okuma Oyunları','lab.html#mimar'],
['Sempozyum: Kim Ne Dedi?','eşleştirme tutum','Okuma Oyunları','lab.html#sempo'],
['Tuzak Laboratuvarı','çeldirici','Okuma Oyunları','lab.html#tuzak'],
['Tarama Radarı','scanning','Okuma Oyunları','lab.html#radar'],
['Kelime Bütçesi','kısa cevap kelime sınırı','Okuma Oyunları','lab.html#butce'],
['Takımada','arena fethi arena fetih harita ada','Kelime strateji oyunu (eski adı Arena Fethi)','fetih.html'],
['Dedektif Masası','dava','Hikâyeli okuma oyunu','dava.html'],
['ARI\'yı Eğit','arı ari','Hikâyeli okuma oyunu','ari.html'],
['The Impostor: Ravenwood Files','ravenwood impostor','Hikâyeli okuma oyunu','ravenwood.html'],
['Bağlaç Makası','makas bağlaç tren however therefore','Oyun Salonu','oyunlar.html'],
['Gizlilik politikası','gizlilik privacy','','gizlilik.html']];
const fnorm=t=>String(t).toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
KA.finder=()=>{
  const {el,close}=KA.modal(`<span class="eyebrow">Bölüm bul</span><h2 style="margin:6px 0 12px">Nereye gitmek istersin?</h2><input class="input" id="kfq" placeholder="Örnek: dikte, Arena Fethi, sınav" autocomplete="off" style="width:100%"><div id="kfl" style="margin-top:10px;max-height:min(60vh,460px);overflow:auto"></div>`);
  const q=el.querySelector('#kfq'),l=el.querySelector('#kfl');
  const draw=()=>{const w=fnorm(q.value).split(/\s+/).filter(Boolean);const r=FIND.filter(f=>{const h=fnorm(f[0]+' '+f[1]+' '+f[2]);return w.every(x=>h.includes(x))});
    l.innerHTML=r.length?r.map(f=>`<a href="${f[3]}" style="display:block;padding:11px 12px;border-radius:12px;text-decoration:none;color:inherit;border-bottom:1px solid var(--line)"><b style="display:block">${f[0]}</b>${f[2]?`<small class="mut">${f[2]}</small>`:''}</a>`).join(''):'<p class="mut" style="padding:10px 4px">Bu adla bir bölüm yok. Başka bir kelime dene.</p>'};
  q.addEventListener('input',draw);q.addEventListener('keydown',e=>{if(e.key==='Enter'){const a=l.querySelector('a');if(a)location.href=a.getAttribute('href')}});
  l.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.pathname===location.pathname){close();setTimeout(()=>dispatchEvent(new HashChangeEvent('hashchange')),0)}});
  draw();setTimeout(()=>q.focus(),30)};
KA.muted=v=>{if(v!==undefined){muted=!!v;S.set('ka_mute',muted?'1':'0');if(muted)KA.stopSpeak();document.querySelectorAll('[data-ka-snd]').forEach(b=>{b.innerHTML=KA.ic(muted?'mute':'sound');b.title=muted?'Sesi aç':'Sesi kapat'})}return muted};
let ac=null;
function tone(fs,d,ty,vol){if(muted)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const t=ac.currentTime+.005;fs.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),s=t+i*d;o.type=ty;o.frequency.value=f;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(1e-4,s);g.gain.exponentialRampToValueAtTime(vol||.12,s+.012);g.gain.exponentialRampToValueAtTime(1e-4,s+d);o.start(s);o.stop(s+d+.03)})}catch(e){}}
KA.sfx={ok:()=>tone([660,880],.09,'triangle'),bad:()=>tone([220,180],.16,'sawtooth',.07),win:()=>tone([523,659,784,1047],.12,'triangle'),tick:()=>tone([1200],.03,'square',.04),cap:()=>tone([392,523,784],.1,'triangle'),hit:()=>tone([150,110],.18,'square',.08)};

/* ---------- Şıkları dengeli karıştır: aynı soru her açılışta aynı sırada, ama doğru cevap hep aynı harfte değil ---------- */
KA.hash=t=>{let h=2166136261;t=String(t);for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
KA.perm=(key,n)=>{let x=KA.hash(key)||1;const r=()=>{x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;return x/4294967296};const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const FIXED=o=>o.length<=3&&o.every(v=>/^(true|false|not given|yes|no|doğru|yanlış|parçada yok|metinde yok)$/i.test(String(v).trim()));
KA.mixQ=q=>{if(!q||!Array.isArray(q.o)||typeof q.a!=='number'||q._mx||FIXED(q.o))return q;const p=KA.perm(String(q.q||'')+q.o.join('|'),q.o.length);const o=p.map(i=>q.o[i]);q.a=p.indexOf(q.a);q.o=o;q._mx=1;return q};
/* ---------- Açık / koyu mod ---------- */
KA.mode=v=>{
  if(v){document.documentElement.dataset.mode=v;S.set('ka_pal',v==='dark'?'derin_akdeniz':'akdeniz');document.querySelectorAll('.ka-mode button').forEach(b=>b.classList.toggle('on',b.dataset.m===v));const mt=$('meta[name="theme-color"]');if(mt)mt.content=v==='dark'?'#061312':'#0f766e'}
  return document.documentElement.dataset.mode||'light';
};

/* ---------- Simgeler ---------- */
const IC={
  home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  news:'<path d="M4 5h13v14a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2z"/><path d="M17 9h3v10a2 2 0 0 1-2 2"/><path d="M8 9h5M8 13h5M8 17h3"/>',
  sword:'<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="m13 19 6-6M16 16l4 4M19 21l2-2"/>',
  exam:'<path d="M9 4h6l1 2h3v15H5V6h3z"/><path d="m9 13 2 2 4-4"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4 7 7 0 1 0 20 14.5z"/>',
  chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8 11h8M8 14h5"/>',
  ear:'<path d="M6 8.5a6 6 0 1 1 12 0c0 3-2 4.2-3 5.5-.9 1.2-.9 2.4-1.6 3.6A3 3 0 0 1 8 16"/><path d="M10 8.5a2 2 0 1 1 4 0c0 1.2-1 1.7-1.5 2.3"/>',
  sound:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
  mute:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6M21 9l-5 6"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  flame:'<path d="M12 22c4 0 7-2.7 7-7 0-3.5-2.3-5.6-4-8-.5 2-1.5 3-3 3 .5-3-1-6-4-8 0 4-4 6.5-4 13 0 4.3 3.6 7 8 7z"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  play:'<path d="M7 4v16l13-8z"/>',
  book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  upload:'<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',
  trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  reset:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  download:'<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>',
  check:'<path d="m5 12 5 5 9-10"/>',
  spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
  phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  pen:'<path d="m4 20 4-1L19 8l-3-3L5 16z"/>',
  note:'<path d="M5 4h14v11l-5 5H5z"/><path d="M14 20v-5h5"/>',
  hl:'<path d="m9 15 6-6 3 3-6 6H9z"/><path d="M4 20h7"/><path d="m14 6 3-3 4 4-3 3"/>',
  ul:'<path d="M7 4v6a5 5 0 0 0 10 0V4M5 20h14"/>',
  cursor:'<path d="m5 3 14 8-6 2-2 6z"/>',
  eraser:'<path d="m7 21-4-4L14 6l6 6-9 9z"/><path d="M11 21h10"/>',
  undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
  zin:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8 11h6M11 8v6"/>',
  zout:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8 11h6"/>',
  flag:'<path d="M5 21V4h11l-2 4 2 4H5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  shield:'<path d="M12 3 4 6v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V6z"/>',
  crown:'<path d="m3 8 4 4 5-7 5 7 4-4-2 11H5z"/>',
  ray:'<path d="M8 3v5M15 6l-3 3M20 12h-5"/>',
  lh:'<path d="M9 21l1-11h4l1 11M7.5 21h9M10 10V7h4v3M12 4v3M16.5 6.5l3-1.5M16.5 9l3 1"/>',
  game:'<rect x="3" y="7" width="18" height="11" rx="4"/><path d="M8 11v3M6.5 12.5h3M15.5 12h.01M18 13.5h.01"/>',
  anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M5 12H3a9 9 0 0 0 18 0h-2M8 11h8"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  bino:'<circle cx="6.5" cy="15.5" r="3.5"/><circle cx="17.5" cy="15.5" r="3.5"/><path d="M10 15.5h4M5 12l2-7h3l1 6M19 12l-2-7h-3l-1 6"/>',
  log:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 9h6M9 13h4"/>',
  storm:'<path d="M7 15a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 8a3.5 3.5 0 0 1 0 7"/><path d="m12.5 12-2.5 4h4l-2.5 4"/>',
  signal:'<circle cx="12" cy="12" r="2"/><path d="M8 8a5.6 5.6 0 0 0 0 8M16 8a5.6 5.6 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/>',
  read:'<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z"/><path d="M12 6v14"/>'
};
KA.ic=(n,cls)=>`<svg class="${cls||''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||''}</svg>`;

/* ---------- Gezinme çubuğu (tek kaynak) ---------- */
const LINKS=[['index.html','Ana sayfa','home'],['kamp.html','Oku','read','Okuma'],['dinle.html','Konuş','chat','Dinle & Konuş'],['sozluk.html','Sözlük','book'],['oyunlar.html','Oyun','game','Oyunlar']];
KA.nav=(active,o={})=>{
  const AK=(()=>{try{return localStorage.getItem('ka_akis')==='1'}catch(e){return false}})(),AKM={'index.html':'/akis/','kamp.html':'/akis/kamp/','sozluk.html':'/akis/sozluk/'};
  const mkL=(arr,act=active)=>arr.map(([h,t,i,lg])=>`<a href="${AK&&AKM[h]?AKM[h]:h==='index.html'?'./':h}" class="${h===act?'on':''}" ${h===act?'aria-current="page"':''}>${KA.ic(i)}<span>${lg?`<span class="nlg">${lg}</span><span class="nsm">${t}</span>`:t}</span></a>`).join('');
  const links=mkL(LINKS,{'sinav.html':'kamp.html','haber.html':'kamp.html'}[active]||active),topLinks=mkL([...LINKS.slice(0,3),['sinav.html','Sınav','exam'],...LINKS.slice(3)]);
  const m=KA.mode();
  const html=`<nav class="ka-nav" aria-label="Ana gezinme"><div class="ka-nav-in">
    <a class="ka-brand" href="./" aria-label="Pharos ana sayfa"><img src="favicon.svg?v=52" alt="" width="34" height="34"><svg class="ka-wm" viewBox="-6 -6 270 92" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="9.5" stroke-linejoin="round"><path transform="translate(0 0)" d="M4.5 20V80M8.5 40A15.5 15.5 0 1 0 8.5 39.99"/><path transform="translate(51 0)" d="M4.5 0V60M4.5 60V40A15.5 15.5 0 0 1 35.5 40V60"/><path transform="translate(98 0)" d="M35.5 20V60M35.5 40A15.5 15.5 0 1 0 35.5 40.01"/><path transform="translate(145 0)" d="M4.5 20V60M4.5 44C4.5 31 12 24.5 25 24.5"/><path transform="translate(176 0)" d="M4.5 40A15.5 15.5 0 1 0 35.5 40A15.5 15.5 0 1 0 4.5 40Z"/><path transform="translate(223 0)" d="M31 28.5C28.5 24 24 21 17.5 21C10 21 6 25 6 30.5C6 36.5 12 38 17.5 39.3C24.5 41 30.5 43 30.5 49.5C30.5 55.5 25.5 59 17.5 59C11 59 6.5 56 4 51.5"/></g></svg></a>
    <div class="ka-links">${topLinks}</div>
    <div class="ka-tools">
      ${o.stats?`<span class="ka-chip ka-hide-sm" title="Günlük seri"><span style="color:var(--acc-tx)">${KA.ic('flame')}</span><b id="kaStreak">0</b><small>gün</small></span><span class="ka-chip" title="Toplam XP"><span style="color:var(--acc)">${KA.ic('ray')}</span><b id="kaXp">0</b><small class="kl">XP</small></span>`:''}
      <div class="ka-mode" role="group" aria-label="Görünüm modu"><button data-m="light" class="${m!=='dark'?'on':''}" title="Açık Akdeniz">${KA.ic('sun')}<span>Açık</span></button><button data-m="dark" class="${m==='dark'?'on':''}" title="Koyu Akdeniz">${KA.ic('moon')}<span>Koyu</span></button></div>
      <button class="ka-icon-btn ka-snd-top" data-ka-snd title="${muted?'Sesi aç':'Sesi kapat'}">${KA.ic(muted?'mute':'sound')}</button>
      <button class="ka-icon-btn ka-more" type="button" aria-label="Ayarlar" aria-expanded="false"><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg></button>
    </div></div></nav>`;
  document.body.insertAdjacentHTML('afterbegin',html);
  document.body.insertAdjacentHTML('beforeend',`<nav class="ka-tabbar" aria-label="Sekmeler">${links}</nav>`);
  KA.refreshChips();
};
KA.refreshChips=()=>{const s=$('#kaStreak'),x=$('#kaXp');if(s)s.textContent=KA.streak(KA.meta());if(x)x.textContent=KA.totalXp()};

/* ---------- Bildirim ve pencere ---------- */
let toastT=null;
KA.toast=(msg,ms)=>{let t=$('.ka-toast');if(!t){t=document.createElement('div');t.className='ka-toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=msg;clearTimeout(toastT);toastT=setTimeout(()=>t.remove(),ms||2600)};
KA.modal=(html,o={})=>{
  const m=document.createElement('div');m.className='ka-modal';
  m.innerHTML=`<div class="ka-modal-box ${o.wide?'wide':''}" role="dialog" aria-modal="true"><button class="ka-icon-btn ka-modal-x" aria-label="Kapat">${KA.ic('x')}</button>${html}</div>`;
  const close=()=>{m.remove();document.removeEventListener('keydown',k);o.onClose&&o.onClose()};
  const k=e=>{if(e.key==='Escape')close()};
  m.addEventListener('click',e=>{if(e.target===m||e.target.closest('.ka-modal-x'))close()});
  document.addEventListener('keydown',k);document.body.appendChild(m);
  return {el:m.querySelector('.ka-modal-box'),close};
};

/* ---------- Metni dokunulabilir kelimelere böl ---------- */
KA.tokens=s=>esc(s).split(/([A-Za-z][A-Za-z'’-]*)/).map((t,i)=>i%2?`<span class="tk" data-w="${t}">${t}</span>`:t).join('');

/* ---------- Kelime paneli ---------- */
const LOOKUP=`Sen İngilizce-Türkçe akademik sözlük yazarısın. Girdide bir İngilizce KELİME ve (varsa) geçtiği BAĞLAM cümlesi var. YALNIZCA geçerli JSON döndür: {"lemma":"kelimenin sözlük biçimi","pos":"isim, fiil, sıfat, zarf ya da deyim","tr":"bağlama uygun en yaygın Türkçe karşılık, 1-4 kelime","syn":["en fazla 4 İngilizce eş anlamlı, kelimeyle aynı türde"]}. Eş anlamlı yoksa boş dizi. Uydurma.`;
let LEX=null,lexEl=null,lexN=0;
const lex=()=>LEX||(LEX=S.get('ka_lex',{})||{});
const saveLex=()=>{const k=Object.keys(LEX);if(k.length>3000)k.slice(0,k.length-2500).forEach(x=>delete LEX[x]);S.set('ka_lex',LEX)};
KA.closeLookup=()=>{if(lexEl){lexEl.remove();lexEl=null}document.querySelectorAll('.tk.sel').forEach(x=>x.classList.remove('sel'))};
KA.lookup=async(word,o={})=>{
  const k=String(word||'').toLowerCase().replace(/[’]/g,"'").replace(/[^a-z'-]/g,'').replace(/^'+|'+$/g,'');
  if(!k)return;
  KA.closeLookup();
  if(o.anchor)o.anchor.classList.add('sel');
  KA.speak(k);
  const my=++lexN;
  const known=KA.findWord(k);
  const L=lex()[k]||{};
  const st={k,w:word,tr:o.tr||(known&&known.item.tr)||L.tr||'',syn:(o.syn&&o.syn.length?o.syn:L.syn&&L.syn.length?L.syn:(known&&known.item.syn)||[]),pos:L.pos||'',lemma:L.lemma||'',loading:false,err:'',added:false};
  lexEl=document.createElement('div');lexEl.className='ka-lex';lexEl.setAttribute('role','dialog');
  document.body.appendChild(lexEl);
  const place=()=>{
    if(!lexEl||innerWidth<=640)return;
    if(!o.anchor){lexEl.style.right='20px';lexEl.style.bottom='20px';return}
    const r=o.anchor.getBoundingClientRect(),w=lexEl.offsetWidth,h=lexEl.offsetHeight;
    let x=Math.min(Math.max(12,r.left+r.width/2-w/2),innerWidth-w-12),y=r.bottom+10;
    if(y+h>innerHeight-12)y=Math.max(12,r.top-h-10);
    lexEl.style.left=x+'px';lexEl.style.top=y+'px';
  };
  const paint=()=>{
    if(!lexEl)return;
    const inList=KA.findWord(k);
    const mo=Array.isArray(o.mo)?o.mo.filter(Array.isArray):[];
    lexEl.innerHTML=`<button class="ka-icon-btn" data-x aria-label="Kapat">${KA.ic('x')}</button>
      <div class="ka-lex-w"><b>${esc(k)}</b>${st.pos?`<span class="tag">${esc(st.pos)}</span>`:''}${st.lemma&&st.lemma!==k?`<span class="mut" style="font-size:13px">← ${esc(st.lemma)}</span>`:''}</div>
      <div class="ka-lex-tr">${st.tr?esc(st.tr):(st.loading?'<span class="ka-spin"></span> <span class="mut" style="font-weight:600;font-size:14px">anlam aranıyor…</span>':`<span class="mut" style="font-weight:600;font-size:14px">${esc(st.err||'Anlam bulunamadı.')}</span>`)}</div>
      ${st.syn&&st.syn.length?`<div class="ka-lex-syn"><span class="lbl">Eş anlamlı</span>${st.syn.map(s=>`<button data-syn="${esc(s)}">${esc(s)}</button>`).join('')}</div>`:(st.loading?'':'')}
      ${mo.length?`<div class="ka-lex-mo">${mo.map(([a,b,c])=>`<span><b>${esc(a)}</b> · ${esc(b)}${c?': '+esc(c):''}</span>`).join('')}</div>`:''}
      <div class="ka-lex-act">
        <button class="btn btn-ghost" data-say>${KA.ic('sound')}Dinle</button>
        ${inList?`<button class="btn btn-ghost" disabled>${KA.ic('check')}Listende var</button>`:(st.added?`<button class="btn btn-ghost" disabled>${KA.ic('check')}Eklendi</button>`:`<button class="btn btn-p" data-add ${st.tr?'':'disabled'}>${KA.ic('plus')}Bilmediklerime ekle</button>`)}
        ${o.onQuiz&&inList?`<button class="btn btn-acc" data-quiz>${KA.ic('play')}Quiz</button>`:''}
      </div>
`;
    place();
  };
  lexEl.addEventListener('click',e=>{
    const t=e.target.closest('button');if(!t)return;
    if(t.hasAttribute('data-x'))return KA.closeLookup();
    if(t.hasAttribute('data-say'))return KA.speak(k);
    if(t.dataset.syn)return KA.speak(t.dataset.syn);
    if(t.hasAttribute('data-quiz')){KA.closeLookup();return o.onQuiz(k)}
    if(t.hasAttribute('data-add')){const r=KA.addUnknown(k,st.tr,{syn:st.syn});st.added=r===true;KA.toast(r===true?'“'+k+'” Bilmediklerim listesine eklendi.':'Bu kelime zaten listende.');paint();o.onAdd&&o.onAdd(k)}
  });
  paint();
  if(st.tr&&(st.syn.length||L.done||o.tr))return;
  st.loading=true;paint();
  const r=await KA.askJ(LOOKUP,`KELİME: ${k}\nBAĞLAM: ${String(o.context||'').slice(0,400)}`,{tier:'quick',ms:20000});
  if(my!==lexN)return;
  st.loading=false;
  const j=r.json&&!Array.isArray(r.json)?r.json:null;
  if(j){
    const e={done:1};
    if(typeof j.tr==='string'&&j.tr.trim()&&j.tr.trim().toLowerCase()!==k)e.tr=j.tr.trim();
    e.syn=(Array.isArray(j.syn)?j.syn:[]).map(s=>String(s).toLowerCase().trim()).filter(s=>s&&s!==k&&/^[a-z' -]{2,28}$/.test(s)).slice(0,4);
    if(typeof j.pos==='string')e.pos=j.pos.trim().slice(0,18);
    if(typeof j.lemma==='string')e.lemma=j.lemma.trim().toLowerCase().slice(0,30);
    lex()[k]=Object.assign(lex()[k]||{},e);saveLex();
    st.tr=st.tr||e.tr||'';if(e.syn.length)st.syn=e.syn;st.pos=e.pos||'';st.lemma=e.lemma||'';
  }else st.err=r.err||'Anlam bulunamadı.';
  paint();
};
document.addEventListener('keydown',e=>{if(e.key==='Escape')KA.closeLookup()});
document.addEventListener('pointerdown',e=>{if(lexEl&&!lexEl.contains(e.target)&&!e.target.closest('.tk'))KA.closeLookup()},true);

/* ---------- Alt bilgi ---------- */
addEventListener('DOMContentLoaded',()=>{if(document.querySelector('.ka-foot'))return;const m=document.querySelector('main');if(m)m.insertAdjacentHTML('afterend','<footer class="ka-foot"><a href="gizlilik.html">Gizlilik politikası</a><span>·</span><span>Pharos</span></footer>')});

/* ---------- Uygulama: çevrimdışı çalışma ---------- */

/* ================= YENİ ARAYÜZ KATMANI ================= */
(function(){
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement;
const cssv=v=>getComputedStyle(root).getPropertyValue(v).trim();
let PX=innerWidth/2,PY=innerHeight/2,PT=null;
addEventListener('pointerdown',e=>{PX=e.clientX;PY=e.clientY;PT=e.target},true);
/* konfeti */
let cv=null,cx=null,parts=[],raf=0;
function canvas(){if(cv)return;cv=document.createElement('canvas');cv.id='kaFx';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);cx=cv.getContext('2d');const fit=()=>{const r=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*r;cv.height=innerHeight*r;cx.setTransform(r,0,0,r,0,0)};addEventListener('resize',fit);fit()}
function step(){cx.clearRect(0,0,innerWidth,innerHeight);
  parts.forEach(p=>{p.vy+=.32;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;p.life-=.011;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.globalAlpha=Math.max(0,Math.min(1,p.life*2));cx.fillStyle=cx.strokeStyle=p.c;
    if(p.k===0)cx.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);else if(p.k===1){cx.lineWidth=2.6;cx.lineCap='round';cx.beginPath();cx.arc(0,0,p.s*.6,Math.PI,0);cx.stroke()}else{cx.beginPath();cx.arc(0,0,p.s*.32,0,6.3);cx.fill()}cx.restore()});
  parts=parts.filter(p=>p.life>0&&p.y<innerHeight+40);raf=parts.length?requestAnimationFrame(step):0;if(!raf)cx.clearRect(0,0,innerWidth,innerHeight)}
KA.confetti=(x,y,n,spread)=>{if(calm)return;try{canvas();const cols=[cssv('--p'),cssv('--p2'),cssv('--acc'),cssv('--acc2'),cssv('--ok')];
  for(let i=0;i<n;i++){const a=-Math.PI/2+(Math.random()-.5)*(spread||Math.PI),v=5+Math.random()*9;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:Math.random()*6.2,vr:(Math.random()-.5)*.4,s:5+Math.random()*6,c:cols[i%cols.length],k:i%3,life:1})}
  if(parts.length>400)parts=parts.slice(-400);if(!raf)raf=requestAnimationFrame(step)}catch(e){}};
/* ses kancaları: doğru → küçük patlama, tur sonu → büyük konfeti, yanlış → titreme */
if(KA.sfx){const o=KA.sfx.ok,w=KA.sfx.win,b=KA.sfx.bad;let lw=0;
  KA.sfx.ok=function(){try{KA.confetti(PX,PY,14,Math.PI*.8)}catch(e){}return o.apply(this,arguments)};
  KA.sfx.win=function(){try{const t=Date.now();if(t-lw>1500){lw=t;KA.confetti(innerWidth*.25,innerHeight*.6,45,Math.PI*.6);KA.confetti(innerWidth*.75,innerHeight*.6,45,Math.PI*.6)}}catch(e){}return w.apply(this,arguments)};
  KA.sfx.bad=function(){try{const el=PT&&PT.closest&&PT.closest('button');if(el&&document.contains(el)){el.classList.remove('ka-shake');void el.offsetWidth;el.classList.add('ka-shake');setTimeout(()=>el.classList.remove('ka-shake'),500)}}catch(e){}return b.apply(this,arguments)}}
/* puan sayacı: rakamlar döner, puanlar sayaca uçar */
function roll(box,n){const s=String(n);if(box.children.length!==s.length)box.innerHTML=s.split('').map(()=>'<span class="ka-dg"><i>'+'0123456789'.split('').map(d=>'<u>'+d+'</u>').join('')+'</i></span>').join('');
  requestAnimationFrame(()=>[...box.children].forEach((d,i)=>{d.firstChild.style.transform='translateY(-'+s[i]+'em)'}));box.dataset.v=n;box.setAttribute('aria-label',s)}
const oldRefresh=KA.refreshChips;
KA.refreshChips=()=>{
  const x=document.getElementById('kaXp');if(!x)return oldRefresh();
  const prev=x.dataset.v===undefined?null:+x.dataset.v;
  const s=document.getElementById('kaStreak');if(s)s.textContent=KA.streak(KA.meta());
  const now=KA.totalXp();if(prev===now)return;
  const chip=x.closest('.ka-chip');
  if(prev===null||now<prev||calm||!document.body.animate||document.hidden)return roll(x,now);
  const b=chip.getBoundingClientRect(),dx=b.left+b.width/2-PX,dy=b.top+b.height/2-PY,N=Math.min(6,Math.max(3,now-prev));
  for(let i=0;i<N;i++){const c=document.createElement('div');c.className='ka-coin';c.style.left=PX+'px';c.style.top=PY+'px';document.body.appendChild(c);
    const sx=(Math.random()-.5)*120,sy=-40-Math.random()*70;
    const an=c.animate([{transform:'translate(0,0) scale(.4)',opacity:0},{transform:`translate(${sx}px,${sy}px) scale(1.15)`,opacity:1,offset:.3},{transform:`translate(${dx}px,${dy}px) scale(.5)`,opacity:1}],{duration:750,delay:i*50,easing:'cubic-bezier(.5,0,.3,1)',fill:'both'});
    an.onfinish=an.oncancel=()=>{c.remove();if(i===N-1){roll(x,KA.totalXp());chip.classList.remove('bump');void chip.offsetWidth;chip.classList.add('bump')}}}
};
/* menü: kayan vurgu */
function ind(box){if(!box)return;let i=box.querySelector('.ka-ind');const on=box.querySelector('a.on');
  if(!on||!box.offsetParent){if(i)i.style.opacity=0;box.classList.remove('has-ind');return}
  if(!i){i=document.createElement('span');i.className='ka-ind';box.prepend(i);i.style.transition='none';requestAnimationFrame(()=>requestAnimationFrame(()=>{i.style.transition=''}))}
  box.classList.add('has-ind');i.style.opacity=1;i.style.width=on.offsetWidth+'px';i.style.transform='translateX('+on.offsetLeft+'px)'}
const inds=()=>{ind(document.querySelector('.ka-links'));ind(document.querySelector('.ka-tabbar'))};
const oldNav=KA.nav;KA.nav=function(){const r=oldNav.apply(this,arguments);inds();const x=document.getElementById('kaXp');if(x){delete x.dataset.v;x.textContent='';roll(x,KA.totalXp())}return r};
addEventListener('resize',inds);addEventListener('load',inds);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(inds);
/* sayfa geçişi: kemer */
function gate(cls){let g=document.querySelector('.ka-gate');if(!g){g=document.createElement('div');g.className='ka-gate';g.setAttribute('aria-hidden','true');g.innerHTML='<img src="favicon.svg" alt="">';document.body.appendChild(g)}g.className='ka-gate '+cls;return g}
try{if(sessionStorage.getItem('ka_gate')){sessionStorage.removeItem('ka_gate');if(!calm){const g=gate('hold');root.classList.remove('ka-gin');requestAnimationFrame(()=>requestAnimationFrame(()=>{g.className='ka-gate leave';setTimeout(()=>g.remove(),520)}))}}}catch(e){}
root.classList.remove('ka-gin');
addEventListener('pageshow',e=>{if(e.persisted){const g=document.querySelector('.ka-gate');if(g)g.remove();root.classList.remove('ka-gin')}});
document.addEventListener('click',e=>{
  if(calm||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const a=e.target.closest&&e.target.closest('a[href]');if(!a||a.target==='_blank'||a.hasAttribute('download'))return;
  let u;try{u=new URL(a.href,location.href)}catch(err){return}
  if(u.origin!==location.origin||!/^https?:$/.test(u.protocol))return;
  if(u.pathname===location.pathname&&u.search===location.search)return;
  if(!/(\.html|\/)$/.test(u.pathname))return;
  e.preventDefault();
  const on=a.closest('.ka-links,.ka-tabbar');if(on){on.querySelectorAll('a').forEach(l=>l.classList.toggle('on',l===a));ind(on)}
  const g=gate('cover');try{sessionStorage.setItem('ka_gate','1')}catch(err){}
  setTimeout(()=>{location.href=u.href},270);
  setTimeout(()=>{g.remove();try{sessionStorage.removeItem('ka_gate')}catch(err){}},4000);
});
/* açık / koyu: dokunulan yerden daire açılır */
KA.fxMode=(btn,v)=>{
  if(calm||!document.startViewTransition||KA.mode()===v)return KA.mode(v);
  const r=btn.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  let t;try{t=document.startViewTransition(()=>KA.mode(v))}catch(err){return KA.mode(v)}
  t.ready.then(()=>root.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${R}px at ${x}px ${y}px)`]},{duration:620,easing:'cubic-bezier(.4,0,.2,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{});
};
/* kart: sürükleyerek cevapla */
let drag=null,eat=false;
document.addEventListener('pointerdown',e=>{const c=e.target.closest&&e.target.closest('#flip');if(!c||e.button||e.target.closest('[data-stop],button,a'))return;drag={c,x:e.clientX,dx:0,moved:false}});
document.addEventListener('pointermove',e=>{if(!drag)return;drag.dx=e.clientX-drag.x;if(!drag.moved&&Math.abs(drag.dx)<8)return;
  if(!drag.moved){drag.moved=true;const c=drag.c;c.style.animation='none';c.style.transition='none';if(!c.querySelector('.kstamp'))c.insertAdjacentHTML('beforeend','<span class="kstamp yes">BİLİYORUM</span><span class="kstamp again">TEKRAR</span>')}
  const c=drag.c;c.style.transform=`translate(${drag.dx}px,${Math.abs(drag.dx)*.06}px) rotate(${drag.dx*.06}deg)`;
  c.querySelector('.yes').style.opacity=Math.max(0,Math.min(1,drag.dx/90));c.querySelector('.again').style.opacity=Math.max(0,Math.min(1,-drag.dx/90))});
const dragEnd=()=>{if(!drag)return;const d=drag;drag=null;if(!d.moved)return;eat=true;setTimeout(()=>{eat=false},60);const c=d.c;
  if(Math.abs(d.dx)>110){const dir=d.dx>0?1:-1;c.style.transition='transform .3s cubic-bezier(.5,0,.8,.4),opacity .3s';c.style.transform=`translate(${dir*innerWidth*.7}px,60px) rotate(${dir*24}deg)`;c.style.opacity=0;
    setTimeout(()=>{const b=document.querySelector(`[data-k="${dir>0?1:0}"]`);if(b)b.click();else{c.style.transition='';c.style.transform='';c.style.opacity=''}},calm?0:280);return}
  c.style.transition='transform .45s cubic-bezier(.34,1.56,.64,1)';c.style.transform='';c.querySelectorAll('.kstamp').forEach(s=>{s.style.opacity=0})};
document.addEventListener('pointerup',dragEnd);document.addEventListener('pointercancel',dragEnd);
document.addEventListener('click',e=>{if(eat&&e.target.closest&&e.target.closest('#flip')){e.stopPropagation();e.preventDefault()}},true);
})();


/* ---------- Hız ve yumuşaklık ---------- */
(function(){
// kota dolunca bir kez sessizce bekleyip yeniden dene
const ai0=KA.ai;KA.ai=async(p,o={})=>{try{return await ai0(p,o)}catch(e){if(/Çok fazla istek/.test(e.message||'')&&!o._re){await new Promise(r=>setTimeout(r,6000));return ai0(p,Object.assign({},o,{_re:1}))}throw e}};

// sayfalar önceden hazırlanır: menüye gelince hedef sayfa arka planda indirilir
const seen=new Set();const pre=e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;let u;try{u=new URL(a.href,location.href)}catch(x){return}if(u.origin!==location.origin||!/\.html$|\/$/.test(u.pathname)||u.pathname===location.pathname||seen.has(u.pathname))return;seen.add(u.pathname);const l=document.createElement('link');l.rel='prefetch';l.href=u.pathname;document.head.appendChild(l)};
document.addEventListener('pointerover',pre,{passive:true});document.addEventListener('touchstart',pre,{passive:true});
})();
if('serviceWorker' in navigator&&location.protocol==='https:'&&!/claude\.ai|claudeusercontent/.test(location.host))addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})});

/* ---------- Kendi yapay zekân (kullanıcı anahtarı) ---------- */
(function(){
const K='ka_ai',QK='ka_aiq',LIM=20;
const rd=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const wr=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const quota=()=>{let o=rd(QK);if(!o||o.d!==today())o={d:today(),n:0};return o};
const conf=()=>{const c=rd(K);return c&&c.key?c:null};
KA.aiConf=conf;
KA.aiLeft=()=>Math.max(0,LIM-quota().n);
KA.aiLimit=LIM;
/* ---------- Sağlayıcılar: ücretsiz ve ücretli yapay zekâ servisleri ----------
   kind: 'gemini' (Google'ın kendi API'si), 'anthropic' (Claude), yoksa OpenAI uyumlu (/chat/completions).
   cors:0 olan servisler tarayıcıdan doğrudan bağlantıya izin vermez; istek sitenin sunucusundan (api/relay) iletilir, kod saklanmaz.
   Model adları sık değiştiği için bağlanırken servisin kendi model listesi çekilir ve pref sırasına göre seçilir. */
const PROV={
 gemini:{n:'Google Gemini',g:'free',kind:'gemini',img:1,url:'https://aistudio.google.com/apikey',ph:'AQ.… ya da AIza…',re:/^(AIza[0-9A-Za-z_\-]{30,}|AQ\.[0-9A-Za-z_\-.]{20,})$/,
  good:'En dengeli ücretsiz seçenek: Türkçesi iyi ve fotoğraftaki listeyi okuyabilir.',tags:['Önerilen','Fotoğraf okur'],
  how:'Google hesabınla giriş yap, "Create API key" düğmesine bas ve kodu kopyala.',note:'Ücretsiz planda istekler Google ürünlerini geliştirmek için kullanılabilir.'},
 groq:{n:'Groq',g:'free',base:'https://api.groq.com/openai/v1',url:'https://console.groq.com/keys',ph:'gsk_…',re:/^gsk_[0-9A-Za-z]{20,}$/,
  good:'En hızlısı: cevaplar neredeyse anında gelir.',tags:['Çok hızlı'],
  how:'Google ile giriş yap, "Create API Key" düğmesine bas, "gsk_" ile başlayan kodu kopyala.',note:'Fotoğraftan okuma yapmaz.',
  pref:{f:['gpt-oss-20b','llama-3\\.1-8b','qwen'],q:['gpt-oss-120b','llama-3\\.3-70b','kimi','qwen']}},
 openrouter:{n:'OpenRouter',g:'free',base:'https://openrouter.ai/api/v1',rid:'openrouter',url:'https://openrouter.ai/settings/keys',ph:'sk-or-…',re:/^sk-or-[0-9A-Za-z\-_]{20,}$/,
  good:'Tek kodla onlarca ücretsiz modele ulaşırsın; günde 50 istekle sınırlı.',tags:['Çok model'],
  how:'Giriş yap, "Create Key" düğmesine bas, "sk-or-" ile başlayan kodu kopyala.',fixed:{f:'openrouter/free',q:'openrouter/free'}},
 mistral:{n:'Mistral',g:'free',base:'https://api.mistral.ai/v1',url:'https://console.mistral.ai/api-keys',ph:'Mistral kodu',
  good:'Avrupa yapımı dengeli modeller; uzun Türkçe metinlerde tutarlı.',tags:['Telefon doğrulaması'],
  how:'Hesap aç, ücretsiz "Experiment" planını seç, "API Keys" bölümünden kod oluştur.',note:'Ücretsiz planda istekler modeli eğitmek için kullanılabilir.',
  pref:{f:['mistral-small-latest','small'],q:['mistral-medium-latest','mistral-large-latest','medium','large']}},
 cohere:{n:'Cohere',g:'free',base:'https://api.cohere.ai/compatibility/v1',cors:0,url:'https://dashboard.cohere.com/api-keys',ph:'Cohere deneme kodu',
  good:'Metni anlama ve özetlemede güçlü; deneme kodu kişisel kullanım içindir.',tags:['Deneme kodu'],
  how:'Kayıt ol; "Trial key" hazır gelir, onu kopyala.',pref:{f:['command-r7b','command-a'],q:['command-a','command-r-plus','command']}},
 sambanova:{n:'SambaNova',g:'free',base:'https://api.sambanova.ai/v1',cors:0,url:'https://cloud.sambanova.ai/apis',ph:'SambaNova kodu',
  good:'Büyük açık modelleri hızlı çalıştırır; ücretsiz kotası sınırlı.',tags:['Hızlı'],
  how:'Giriş yap, "API Keys" bölümünden yeni kod oluştur ve kopyala.',pref:{f:['minimax.*flash','gemma','gpt-oss-120b','llama-3\\.1-8b'],q:['gpt-oss-120b','glm-5','deepseek-v','llama-3\\.3-70b','gemma-4']}},
 nvidia:{n:'NVIDIA',g:'free',base:'https://integrate.api.nvidia.com/v1',cors:0,url:'https://build.nvidia.com/settings/api-keys',ph:'nvapi-…',re:/^nvapi-[0-9A-Za-z\-_]{20,}$/,
  good:'Yüzlerce açık modeli dener; ücretsiz kullanım kredisiyle sınırlı.',tags:['Çok model'],
  how:'NVIDIA hesabıyla giriş yap, "Generate API Key" düğmesine bas, "nvapi-" ile başlayan kodu kopyala.',
  pref:{f:['glm-5.*flash','minimax.*flash','gemma-3-12b','gpt-oss-20b','llama-3\\.1-8b'],q:['mistral-large','kimi-k','glm-5','gpt-oss-120b','deepseek-v','llama-3\\.3-70b']}},
 anthropic:{n:'Anthropic Claude',g:'paid',kind:'anthropic',img:1,rid:'anthropic',url:'https://console.anthropic.com/settings/keys',ph:'sk-ant-…',re:/^sk-ant-[0-9A-Za-z\-_]{20,}$/,
  good:'Uzun metinleri anlamada ve özet değerlendirmede en titiz seçeneklerden.',tags:['$$$','Fotoğraf okur'],
  how:'Hesap aç, "Billing" bölümünden bakiye yükle, "Create Key" düğmesine bas, "sk-ant-" ile başlayan kodu kopyala.',pref:{f:['haiku'],q:['sonnet','opus']}},
 openai:{n:'OpenAI GPT',g:'paid',base:'https://api.openai.com/v1',cors:0,img:1,url:'https://platform.openai.com/api-keys',ph:'sk-…',re:/^sk-(proj-|svcacct-)?[0-9A-Za-z\-_]{20,}$/,
  good:'Her işte güçlü ve tutarlı; fotoğraftaki listeyi okuyabilir.',tags:['$$$','Fotoğraf okur'],
  how:'Hesap aç, "Billing" bölümünden bakiye yükle, "Create new secret key" düğmesine bas, kodu kopyala.',
  ex:/(pro|codex|deep-research|chat-latest|-search|nano|oss|audio|realtime)/i,pref:{f:['^gpt-5[.\\d]*-mini','mini'],q:['^gpt-5\\.\\d+$','^gpt-5\\.\\d+-\\d{4}','^gpt-5']}},
 geminipaid:{n:'Google Gemini · ücretli plan',g:'paid',kind:'gemini',img:1,paidGemini:1,url:'https://aistudio.google.com/apikey',ph:'AQ.… ya da AIza…',re:/^(AIza[0-9A-Za-z_\-]{30,}|AQ\.[0-9A-Za-z_\-.]{20,})$/,
  good:'Ücretsiz Gemini kodunun aynısı; faturalandırmayı açınca daha güçlü model ve yüksek limit gelir.',tags:['$','Fotoğraf okur'],
  how:'AI Studio\'da kod oluştur, ardından projen için "Set up billing" ile faturalandırmayı aç.'},
 deepseek:{n:'DeepSeek',g:'paid',base:'https://api.deepseek.com',cors:0,url:'https://platform.deepseek.com/api_keys',ph:'sk-…',
  good:'En ucuz güçlü seçenek: çok düşük maliyetle iyi sonuç verir.',tags:['$','En ucuz'],
  how:'Hesap aç, "Top up" ile küçük bir bakiye yükle, "Create new API key" düğmesine bas.',note:'Fotoğraftan okuma yapmaz.',
  pref:{f:['flash','chat'],q:['flash','chat','pro']}},
 xai:{n:'xAI Grok',g:'paid',base:'https://api.x.ai/v1',cors:0,url:'https://console.x.ai',ph:'xai-…',re:/^xai-[0-9A-Za-z]{20,}$/,
  good:'Hızlı ve uzun metinlerle rahat çalışan güncel modeller.',tags:['$$'],
  how:'Hesap aç, kredi yükle, "API Keys" bölümünden kod oluştur.',ex:/(image|vision|imagine|video|voice|build)/i,pref:{f:['fast','mini'],q:['^grok-\\d']}},
 openrouterpaid:{n:'OpenRouter · bakiyeli',g:'paid',base:'https://openrouter.ai/api/v1',rid:'openrouter',img:1,url:'https://openrouter.ai/settings/keys',ph:'sk-or-…',re:/^sk-or-[0-9A-Za-z\-_]{20,}$/,
  good:'Tek hesapla Claude, GPT ve Gemini dahil yüzlerce modeli kullanırsın.',tags:['$–$$$','Çok model'],
  how:'Giriş yap, "Credits" bölümünden bakiye yükle, "Create Key" düğmesine bas.',fixed:{f:'openrouter/auto',q:'openrouter/auto'}},
 cerebras:{n:'Cerebras',g:'paid',base:'https://api.cerebras.ai/v1',cors:0,url:'https://cloud.cerebras.ai',ph:'csk-…',re:/^csk-[0-9A-Za-z\-_]{20,}$/,
  good:'Dünyanın en hızlılarından; başlangıçta 5 dolar kredi verir.',tags:['$','Çok hızlı'],
  how:'Hesap aç, ödeme yöntemi ekle, "API Keys" bölümünden kod oluştur.',pref:{f:['gpt-oss-120b','qwen'],q:['gpt-oss-120b','qwen']}}
};
KA.aiProviders=PROV;
KA.aiCanSearch=()=>{const c=conf();return !c||(PROV[c.prov]||{}).kind==='gemini'};KA.aiOwn=()=>!!conf();
const detect=k=>{k=String(k||'').trim();for(const [id,P] of Object.entries(PROV))if(P.re&&P.re.test(k)&&!/paid$/.test(id)&&id!=='openai')return id;return null};// 'sk-' OpenAI ve DeepSeek'te ortak olduğu için ayırt edici sayılmaz
KA.aiDetect=detect;
class KeyErr extends Error{}
const aiErr=(st,msg)=>st===401||st===403||st===400&&/api.?key|unauthori[sz]ed|authenticat/i.test(String(msg||''))?new KeyErr('Bağlantı kodun geçersiz ya da kapatılmış.'):st===402?new Error('Hesabındaki bakiye bitmiş. Sağlayıcının sayfasından bakiye yükle.'):st===429?new Error('Kendi yapay zekânın kotası doldu; biraz bekleyip tekrar dene.'):new Error('Yapay zekâ yanıt vermedi. ['+st+(msg?': '+String(msg).slice(0,120):'')+']');
/* Gemini, doğrudan tarayıcıdan */
async function gemini(key,prompt,o,signal,paid){
  const quick=o.tier==='quick',scan=o.mode==='scan',ocr=o.mode==='ocr'||scan;
  const models=quick?['gemini-flash-lite-latest','gemini-flash-latest','gemini-2.5-flash-lite','gemini-2.5-flash']:paid&&!ocr?['gemini-pro-latest','gemini-flash-latest','gemini-2.5-flash']:['gemini-flash-latest','gemini-flash-lite-latest','gemini-2.5-flash','gemini-2.5-flash-lite'];
  const parts=o.image?[{inline_data:{mime_type:o.image.mime,data:o.image.data}},{text:prompt}]:[{text:prompt}];
  let last='';
  for(const m of models){
    for(const plain of [false,true]){
      const gen={temperature:ocr?0:(o.json?0.4:0.7),maxOutputTokens:scan?8192:ocr?24000:quick?4096:o.tier==='long'?16384:8192};
      if(!plain){if(/2\.5-flash/.test(m))gen.thinkingConfig={thinkingBudget:0};else gen.thinkingConfig={thinkingLevel:'low'};if(o.json)gen.responseMimeType='application/json';if(o.image)gen.mediaResolution=scan?'MEDIA_RESOLUTION_MEDIUM':'MEDIA_RESOLUTION_HIGH'}
      let r,j={};const srch=o.search&&!plain&&!o.image;if(srch)delete gen.responseMimeType;
      try{r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`,{method:'POST',headers:{'content-type':'application/json','x-goog-api-key':key},body:JSON.stringify(Object.assign({contents:[{role:'user',parts}],generationConfig:gen},srch?{tools:[{google_search:{}}]}:{})),signal});j=await r.json().catch(()=>({}))}
      catch(e){if(e.name==='AbortError')throw e;throw new Error('Bağlantı koptu. İnternetini kontrol edip tekrar dene.')}
      const msg=(j.error&&j.error.message)||'';
      if(r.ok){const c=j.candidates&&j.candidates[0];const t=c&&c.content&&Array.isArray(c.content.parts)?c.content.parts.filter(p=>!p.thought).map(p=>p.text||'').join(''):'';if(t.trim()){if(srch)KA.grounding(c,o);return t}last='boş yanıt';break}
      if(r.status===400&&/api key|API_KEY/i.test(msg)||r.status===401||r.status===403)throw new KeyErr('Bağlantı kodun geçersiz ya da kapatılmış.');
      if((r.status===400||r.status===429&&srch)&&!plain&&!/model/i.test(msg))continue;// arama kotası yoksa aramasız dene
      if(r.status===404||r.status===400&&/model/i.test(msg)){last=m+' ('+r.status+')';break}
      last=m+' ('+r.status+'): '+msg.slice(0,120);
      if(r.status===429){await new Promise(x=>setTimeout(x,1500));break}
      break;
    }
  }
  if(/429/.test(last))throw new Error('Kendi yapay zekânın dakikalık kotası doldu; birkaç saniye bekleyip tekrar dene.');
  throw new Error('Yapay zekâ yanıt vermedi. '+(last?'['+last+']':''));
}
/* OpenAI uyumlu servisler: önce doğrudan, CORS engeli varsa sitenin aktarıcısı üzerinden */
async function oaFetch(P,c,path,payload,signal){
  const auth={'content-type':'application/json',authorization:'Bearer '+c.key};
  if(P.rid==='openrouter'){auth['HTTP-Referer']=location.origin;auth['X-Title']='Pharos'}
  if(P.cors!==0&&!c.relay){
    try{const r=await fetch(P.base+path,{method:payload?'POST':'GET',headers:auth,body:payload?JSON.stringify(payload):undefined,signal});return {st:r.status,j:await r.json().catch(()=>({}))}}
    catch(e){if(e.name==='AbortError')throw e;c.relay=1}
  }
  let r;try{r=await fetch('api/relay',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({prov:P.rid||c.prov,key:c.key,path,payload}),signal})}
  catch(e){if(e.name==='AbortError')throw e;throw new Error('Bağlantı koptu. İnternetini kontrol edip tekrar dene.')}
  return {st:r.status,j:await r.json().catch(()=>({}))};
}
async function oaChat(P,c,prompt,o,signal){
  const model=(o.tier==='quick'?c.models&&c.models.f:c.models&&c.models.q)||(c.models&&(c.models.q||c.models.f));
  if(!model)throw new Error('Model seçilemedi; bağlantıyı yeniden kur.');
  const content=o.image?[{type:'text',text:prompt},{type:'image_url',image_url:{url:`data:${o.image.mime};base64,${o.image.data}`}}]:prompt;
  const body={model,messages:[{role:'user',content}],temperature:o.json?0.4:0.7};
  body[P===PROV.openai?'max_completion_tokens':'max_tokens']=o.tier==='quick'?4096:o.tier==='long'?16000:8192;
  if(o.json&&/json/i.test(prompt))body.response_format={type:'json_object'};
  if(/gpt-oss/.test(model))body.reasoning_effort='low';
  let last='';
  for(let k=0;k<3;k++){
    const {st,j}=await oaFetch(P,c,'/chat/completions',body,signal);
    if(st===200){const m=j.choices&&j.choices[0]&&j.choices[0].message;const t=m&&(typeof m.content==='string'?m.content:Array.isArray(m.content)?m.content.map(x=>x.text||'').join(''):'')||'';if(t.trim())return t;last='boş yanıt';break}
    const msg=(j.error&&(j.error.message||j.error))||j.message||'';
    if(st===400&&k<2){if(body.response_format||body.reasoning_effort){delete body.response_format;delete body.reasoning_effort;continue}if('temperature' in body){delete body.temperature;continue}}
    if(st===429&&k<2){await new Promise(x=>setTimeout(x,1500));continue}
    throw aiErr(st,msg);
  }
  throw aiErr(0,last);
}
/* Claude: Anthropic'in tarayıcı izni başlığıyla doğrudan; olmazsa aktarıcı */
async function claude(P,c,prompt,o,signal){
  const model=(o.tier==='quick'?c.models&&c.models.f:c.models&&c.models.q)||'claude-haiku-5-5';
  const content=o.image?[{type:'image',source:{type:'base64',media_type:o.image.mime,data:o.image.data}},{type:'text',text:prompt}]:prompt;
  const payload={model,max_tokens:o.tier==='quick'?4096:o.tier==='long'?16000:8192,temperature:o.json?0.4:0.7,messages:[{role:'user',content}]};
  const {st,j}=await anFetch(c,'/messages',payload,signal);
  if(st===200){const t=(j.content||[]).filter(x=>x.type==='text').map(x=>x.text).join('');if(t.trim())return t;throw aiErr(0,'boş yanıt')}
  throw aiErr(st,j.error&&j.error.message);
}
async function anFetch(c,path,payload,signal){
  if(!c.relay){try{const r=await fetch('https://api.anthropic.com/v1'+path,{method:payload?'POST':'GET',headers:{'content-type':'application/json','x-api-key':c.key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:payload?JSON.stringify(payload):undefined,signal});return {st:r.status,j:await r.json().catch(()=>({}))}}catch(e){if(e.name==='AbortError')throw e;c.relay=1}}
  const r=await fetch('api/relay',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({prov:'anthropic',key:c.key,path,payload}),signal});
  return {st:r.status,j:await r.json().catch(()=>({}))};
}
/* Bağlanırken servisin güncel model listesinden en uygununu seç */
function pickModel(ids,prefs,ex){
  const bad=/(embed|whisper|tts|audio|realtime|transcri|moderation|guard|rerank|image|dall|sora|vision-preview|ocr|codestral|devstral|coder|-code|safety|reward|embedding)/i;
  const ok=ids.filter(i=>!bad.test(i)&&!(ex&&ex.test(i)));
  for(const p of prefs||[]){const re=new RegExp(p,'i');const m=ok.filter(i=>re.test(i)).sort((a,b)=>b.localeCompare(a,undefined,{numeric:true}));if(m.length)return m[0]}
  return null;
}
async function discover(prov,c,signal){
  const P=PROV[prov];if(P.kind==='gemini')return null;if(P.fixed)return Object.assign({},P.fixed);
  let ids=[];
  if(P.kind==='anthropic'){const {st,j}=await anFetch(c,'/models',null,signal);if(st!==200)throw aiErr(st,j.error&&j.error.message);ids=(j.data||[]).map(x=>x.id)}
  else{const {st,j}=await oaFetch(P,c,'/models',null,signal);if(st!==200)throw aiErr(st,(j.error&&(j.error.message||j.error))||j.message||j.detail);ids=(j.data||j.models||[]).map(x=>x.id||x.name).filter(Boolean)}
  const exF=P.ex&&prov==='openai'?/(pro|codex|deep-research|chat-latest|-search|oss|audio|realtime)/i:P.ex;
  const q=pickModel(ids,P.pref&&P.pref.q,P.ex),f=pickModel(ids,P.pref&&P.pref.f,exF)||q;
  if(!q&&!f)throw new Error('Bu hesapta kullanılabilir bir sohbet modeli bulunamadı.');
  return {q:q||f,f:f||q};
}
const slots={n:0,q:[]};
const take=()=>slots.n<4?(slots.n++,Promise.resolve()):new Promise(r=>slots.q.push(r));
const give=()=>{const r=slots.q.shift();if(r)r();else slots.n--};
async function direct(c,p,o){
  await take();const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),o.ms||90000);
  const P=PROV[c.prov]||PROV.gemini;
  try{return P.kind==='gemini'?await gemini(c.key,p,o,ac.signal,P.paidGemini):P.kind==='anthropic'?await claude(P,c,p,o,ac.signal):await oaChat(P,c,p,o,ac.signal)}
  catch(e){if(e.name==='AbortError')throw new Error('Zaman aşımı, tekrar dene.');throw e}
  finally{clearTimeout(tm);give()}
}
KA.aiTest=async(prov,key)=>{
  const c={prov,key},ac=new AbortController(),tm=setTimeout(()=>ac.abort(),30000);
  try{c.models=await discover(prov,c,ac.signal)}catch(e){clearTimeout(tm);if(e.name==='AbortError')throw new Error('Zaman aşımı, tekrar dene.');throw e}
  clearTimeout(tm);
  const t=await direct(c,'Reply with exactly one word: OK',{tier:'quick',ms:30000});
  return {ok:/ok/i.test(t),models:c.models,relay:c.relay||0};
};
const base=KA.ai;
KA.ai=async(p,o={})=>{
  const c=conf();
  if(c&&(!o.image||(PROV[c.prov]||{}).img)){
    try{return await direct(c,p,o)}
    catch(e){if(e instanceof KeyErr){KA.aiWizard('bad');throw new Error(e.message+' Yeni bir kod ekle.')}throw e}
  }
  const Q=quota();
  if(Q.n>=LIM){KA.aiWizard('limit');throw new Error('Bugünkü ücretsiz deneme hakların bitti. Kendi yapay zekânı bağlarsan sınırsız devam edersin.')}
  const r=await base(p,o);
  const Q2=quota();Q2.n++;wr(QK,Q2);chip();
  const left=LIM-Q2.n;
  if(left===5)KA.toast&&KA.toast('5 deneme hakkın kaldı. Kendi yapay zekânı bağlarsan sınırsız olur.');
  return r;
};
/* ---------- üst çubuktaki gösterge ---------- */
function chip(){
  const t=document.querySelector('.ka-tools');if(!t)return;
  let b=document.getElementById('kaAi');
  if(!b){b=document.createElement('button');b.id='kaAi';b.className='ka-chip ka-ai';b.type='button';t.prepend(b)}
  const c=conf(),l=KA.aiLeft();
  b.classList.toggle('on',!!c);b.classList.toggle('low',!c&&l<=5);
  b.title=c?'Kendi yapay zekân bağlı':'Bugün kalan ücretsiz yapay zekâ hakkı';
  b.innerHTML=c?`<span class="dot"></span><b>YZ bağlı</b>`:`<span class="spk">✦</span><b>${l}</b><small>hak</small>`;
}
const nav0=KA.nav;KA.nav=function(){const r=nav0.apply(this,arguments);chip();return r};
/* ilk ziyarette ve birkaç günde bir: göze çarpan davet */
function banner(){
  if(conf()||document.querySelector('.aiw,.aiw-ban'))return;
  if(!/(^\/$|\/$|index\.html$)/.test(location.pathname))return;
  const h=document.getElementById('home');if(h&&h.hidden)return;
  const st=rd('ka_aiban')||{};if(st.until&&Date.now()<st.until)return;
  const l=KA.aiLeft(),d=document.createElement('div');d.className='aiw-ban';
  d.innerHTML=`<span class="aiw-ic sm">✦</span><div><b>Kendi yapay zekânı bağla</b><small>Ücretsiz, 1 dakika. Bağlayınca her şey daha hızlı ve sınırsız. Bugün ${l} deneme hakkın var.</small></div><button class="btn btn-p btn-sm" data-aiban="go">Bağla</button><button class="aiw-bx" data-aiban="later" aria-label="Sonra">×</button>`;
  document.body.appendChild(d);requestAnimationFrame(()=>d.classList.add('in'));
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-aiban]');if(!b)return;const d=document.querySelector('.aiw-ban');if(b.dataset.aiban==='go'){d&&d.remove();KA.aiWizard('')}else{wr('ka_aiban',{until:Date.now()+7*864e5});d&&d.remove()}});
const boot=()=>{chip();if(/^#(yz|yapay-zeka)$/i.test(location.hash))KA.aiWizard('');else setTimeout(banner,1800)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else setTimeout(boot,0);
/* ---------- bağlama sihirbazı: önce yol (ücretsiz / ücretli), sonra servis, sonra kod ---------- */
let W=null;
KA.aiWizard=(reason)=>{
  if(document.querySelector('.aiw'))return;
  const c=conf();
  W={reason,st:'idle',msg:'',step:'path',grp:null,prov:null};
  const el=document.createElement('div');el.className='aiw';el.innerHTML='<div class="aiw-in" role="dialog" aria-modal="true" aria-label="Kendi yapay zekânı bağla"></div>';
  document.body.appendChild(el);drawW();
};
const tagHtml=t=>`<span class="aiw-tag ${/^\$/.test(t)?'cost':t==='Önerilen'?'rec':''}">${KA.esc(t)}</span>`;
function drawW(){
  const box=document.querySelector('.aiw-in');if(!box)return;
  const c=conf(),l=KA.aiLeft(),P=W.prov&&PROV[W.prov];
  const why=W.reason==='limit'?`<div class="aiw-why">Bugünkü ${LIM} ücretsiz deneme hakkın bitti. Oyunlar ve kayıtlı içerikler çalışmaya devam ediyor; yapay zekâ özellikleri için kendi bağlantını ekle.</div>`:W.reason==='bad'?`<div class="aiw-why">Kayıtlı bağlantı kodun artık çalışmıyor. Yeni bir kod alıp yapıştır.</div>`:'';
  const cur=c&&W.st!=='ok'&&W.step==='path'?`<div class="aiw-done"><b>Şu an bağlı: ${KA.esc((PROV[c.prov]||PROV.gemini).n)}</b><span>Kod: ${KA.esc(c.key.slice(0,6))}••••${KA.esc(c.key.slice(-4))}${c.models&&c.models.q?' · model: '+KA.esc(c.models.q):''}</span><button class="btn btn-ghost btn-sm" data-aiw="remove">Bağlantıyı kaldır</button></div>`:'';
  const hd=`<button class="aiw-x" data-aiw="close" aria-label="Kapat">×</button><div class="aiw-hd"><span class="aiw-ic">✦</span><div><h2>Kendi yapay zekânı bağla</h2><p>${W.step==='path'?'Önce yolunu seç: ücretsiz mi, ücretli mi?':W.step==='list'?(W.grp==='free'?'Ücretsiz servisler · kart istemez':'Ücretli servisler · bakiye gerekir'):KA.esc(P.n)}</p></div></div>`;
  let body='';
  if(W.st==='ok'){
    body=`<div class="aiw-ok"><div class="big">✓</div><h3>Bağlandı!</h3><p>Artık yapay zekâ isteklerin kendi ${KA.esc(P.n)} hesabından çalışıyor${W.model?` (model: <b>${KA.esc(W.model)}</b>)`:''}. Bağlantı kodun sadece bu cihazda, bu tarayıcıda saklanıyor.</p><button class="btn btn-p" data-aiw="close">Harika, devam et</button></div>`;
  }else if(W.step==='path'){
    body=`<div class="aiw-paths">
     <button class="aiw-path" data-aiw-grp="free"><span class="aiw-pt">Ücretsiz</span><b>İdare eder</b><p>Kart istemez. Günlük sınırları var; çoğu iş için yeterli ama bazen yavaşlayabilir ya da hata yapabilir.</p><span class="aiw-pl">${Object.values(PROV).filter(x=>x.g==='free').map(x=>x.n).join(' · ')}</span></button>
     <button class="aiw-path paid" data-aiw-grp="paid"><span class="aiw-pt">Ücretli</span><b>Daha iyi</b><p>Kart ve küçük bir bakiye gerekir. Daha doğru Türkçe, daha az hata, sınırsıza yakın kullanım.</p><span class="aiw-pl">${Object.values(PROV).filter(x=>x.g==='paid').map(x=>x.n.replace(' · ücretli plan','').replace(' · bakiyeli','')).filter((v,i,a)=>a.indexOf(v)===i).join(' · ')}</span></button></div>
     <p class="aiw-hint">Kararsızsan <b>ücretsiz · Google Gemini</b> ile başla; sonra istediğin an değiştirebilirsin.</p>`;
  }else if(W.step==='list'){
    const L=Object.entries(PROV).filter(([k,v])=>v.g===W.grp);
    body=`<button class="aiw-back" data-aiw="back">← Geri</button><div class="aiw-list">${L.map(([k,v])=>`<button class="aiw-card" data-aiw-prov="${k}"><div class="aiw-ch"><b>${KA.esc(v.n)}</b><span>${v.tags.map(tagHtml).join('')}</span></div><p>${KA.esc(v.good)}</p>${v.note?`<small>${KA.esc(v.note)}</small>`:''}</button>`).join('')}</div>
     ${W.grp==='paid'?`<p class="aiw-hint"><b>$</b> ucuz · <b>$$</b> orta · <b>$$$</b> pahalı (yaklaşık maliyet düzeyi). Ücretli servislerde sağlayıcının sayfasından aylık harcama sınırı koymayı unutma.</p>`:`<p class="aiw-hint">Ücretsiz servislerin kotaları sağlayıcılar tarafından zaman zaman değiştirilir.</p>`}`;
  }else{
    body=`<button class="aiw-back" data-aiw="back">← Servislere dön</button>
    <div class="aiw-sel"><div class="aiw-ch"><b>${KA.esc(P.n)}</b><span>${P.tags.map(tagHtml).join('')}</span></div><p>${KA.esc(P.good)}</p></div>
    <ol class="aiw-steps simple">
     <li><div class="aiw-n">1</div><div class="aiw-st"><b>Sayfayı aç</b><p>Yeni sekmede açılır; bu sekme açık kalır.</p><a class="btn btn-p" href="${P.url}" target="_blank" rel="noopener">${KA.esc(P.n.split(' · ')[0])} sayfasını aç ↗</a></div></li>
     <li><div class="aiw-n">2</div><div class="aiw-st"><b>Kodu oluştur ve kopyala</b><p>${KA.esc(P.how)}</p>${P.note?`<p class="aiw-note">${KA.esc(P.note)}</p>`:''}</div></li>
     <li><div class="aiw-n">3</div><div class="aiw-st"><b>Kodu buraya yapıştır</b><p>Yapıştırdığın an otomatik denenir.</p>
      <div class="aiw-paste"><input id="aiwKey" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${KA.esc(P.ph)}"><button class="btn btn-ghost btn-sm" data-aiw="clip">Panodan yapıştır</button></div>
      <div class="aiw-msg ${W.st}">${W.st==='test'?'<span class="spin"></span> Deneniyor…':KA.esc(W.msg)}</div>
      <button class="btn btn-p" data-aiw="save" ${W.st==='test'?'disabled':''}>Bağla ve dene</button></div></li></ol>
    ${P.cors===0?`<p class="aiw-hint">Bu servis tarayıcıdan doğrudan bağlantıya izin vermediği için istekler sitenin sunucusu üzerinden iletilir; kodun orada saklanmaz ve kaydedilmez.</p>`:''}`;
  }
  box.innerHTML=hd+why+cur+body+(W.st!=='ok'?`<div class="aiw-trust"><div><b>Neden?</b>Kendi hesabınla çalışınca sınır sende olur, site daha hızlı yanıt verir.</div><div><b>Güvenli mi?</b>Kod sadece senin cihazında saklanır. İstediğin an sağlayıcının sayfasından silebilirsin.</div><div><b>Ücret?</b>Ücretsiz yolda kart istenmez. Ücretli yolda sadece kullandığın kadar ödersin.</div></div>${c?'':`<p class="aiw-left">Şimdilik bugün ${l} / ${LIM} ücretsiz deneme hakkın var.${l?' <a href="#" data-aiw="close">Sonra bağlarım</a>':''}</p>`}`:'');
  if(W.step==='key'&&W.st!=='ok')setTimeout(()=>{const i=document.getElementById('aiwKey');if(i&&W.kv)i.value=W.kv;i&&!matchMedia('(pointer:coarse)').matches&&!W.kv&&i.focus()},60);
}
async function trySave(v){
  v=String(v||'').trim().replace(/\s+/g,'');W.kv=v;
  let p=W.prov;const P=PROV[p];
  if(!v){W.st='err';W.msg='Önce kodu yapıştır.';return drawW()}
  const d=detect(v);
  if(d&&PROV[d].n.split(' ')[0]!==P.n.split(' ')[0]&&!(P.re&&P.re.test(v))){W.st='err';W.msg=`Bu kod ${PROV[d].n} koduna benziyor. Doğru servisi seçtiğinden emin ol ya da o servise geç.`;return drawW()}
  if(v.length<20){W.st='err';W.msg='Kod eksik görünüyor; tamamını kopyaladığından emin ol.';return drawW()}
  W.st='test';drawW();
  try{
    const r=await KA.aiTest(p,v);
    if(!r.ok)throw new Error('Beklenmedik bir yanıt geldi. Kodu kontrol edip tekrar dene.');
    wr(K,{prov:p,key:v,models:r.models||null,at:Date.now()});W.model=r.models&&r.models.q;W.st='ok';drawW();chip();
    KA.sfx&&KA.sfx.ok&&KA.sfx.ok();const b=document.querySelector('.aiw-ok .big');if(b&&KA.confetti){const q=b.getBoundingClientRect();KA.confetti(q.left+q.width/2,q.top+q.height/2,30,Math.PI)}
  }catch(e){W.st='err';W.msg=e.message||'Denenemedi.';drawW()}
}
document.addEventListener('click',async e=>{
  const t=e.target;
  if(t.closest('#kaAi')){KA.aiWizard('');return}
  if(!W)return;
  const g=t.closest('[data-aiw-grp]');if(g){W.grp=g.dataset.aiwGrp;W.step='list';W.st='idle';W.msg='';drawW();return}
  const pv=t.closest('[data-aiw-prov]');if(pv){W.prov=pv.dataset.aiwProv;W.step='key';W.st='idle';W.msg='';W.kv='';drawW();return}
  if(t.classList&&t.classList.contains('aiw')){document.querySelector('.aiw')?.remove();return}
  const a=t.closest('[data-aiw]');if(!a)return;
  const k=a.dataset.aiw;if(a.tagName==='A')e.preventDefault();
  if(k==='close'){document.querySelector('.aiw')?.remove();return}
  if(k==='back'){W.step=W.step==='key'?'list':'path';W.st='idle';W.msg='';drawW();return}
  if(k==='remove'){wr(K,null);chip();W.st='idle';W.msg='';drawW();KA.toast&&KA.toast('Bağlantı kaldırıldı.');return}
  if(k==='clip'){try{const v=await navigator.clipboard.readText();trySave(v)}catch(err){W.st='err';W.msg='Pano okunamadı. Kutuya uzun basıp "Yapıştır"ı seç.';drawW()}return}
  if(k==='save'){trySave((document.getElementById('aiwKey')||{}).value);return}
});
document.addEventListener('input',e=>{if(e.target.id==='aiwKey'&&W&&W.st!=='test'){const v=e.target.value.trim();W.kv=v;const P=PROV[W.prov];if(P&&P.re&&P.re.test(v))trySave(v)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelector('.aiw')?.remove()});
})();

/* ---------- Google ile giriş ve bulut eşitleme (isteğe bağlı) ---------- */
(function(){
const CFG=window.KA_FIREBASE;
if(!CFG||!CFG.apiKey||!CFG.projectId)return; // ayar yoksa hiçbir şey görünmez
const V='10.12.2',BASE='https://www.gstatic.com/firebasejs/'+V+'/';
const FLAG='ka_fb',SYNC='ka_fb_sync';
const NOSYNC=new Set(['ka_tema','ka_tema_seen','ka_dict','ka_lex','ka_rl_log','ka_noloop','ka_tidy','ka_packs_backup_v4','ka_rl_t','ka_dergi_art','ka_dergi_day','ka_ai','ka_aiq','ka_aiban','ka_gate','ka_uid','ka_mute','ka_mig_sent','ka_mig_done',FLAG,SYNC]);
const MAX=800000;
let FB=null,loading=null,user=null,dirty=new Set(),timer=null,applying=false;
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{Storage.prototype._kaSet.call(localStorage,k,v)}catch(e){}},del:k=>{try{Storage.prototype._kaDel.call(localStorage,k)}catch(e){}},keys:()=>{try{return Object.keys(localStorage)}catch(e){return[]}}};
const syncable=k=>(k.startsWith('ka_')||k.startsWith('db:'))&&!NOSYNC.has(k)&&!k.startsWith('ka_fb')&&k!=='ka_yzchk'&&!/^ka_(gen_|ss_|dg_q:|mig_from)/.test(k)&&!(k.startsWith('db:data/users/')&&!k.startsWith(upre()));
/* kelime listeleri cihaza özel kimlik içeriyor; bulutta ortak bir biçime çevrilir */
const upre=()=>'db:data/users/'+KA.uid()+'/';
const toCloud=k=>k.startsWith(upre())?'db:data/users/@/'+k.slice(upre().length):k;
const toLocal=k=>k.startsWith('db:data/users/@/')?upre()+k.slice('db:data/users/@/'.length):k;
const enc=k=>encodeURIComponent(k).replace(/\./g,'%2E');
const dec=id=>decodeURIComponent(id);
async function load(){
  if(FB)return FB;if(loading)return loading;
  loading=(async()=>{
    const [a,au,fs]=await Promise.all([import(BASE+'firebase-app.js'),import(BASE+'firebase-auth.js'),import(BASE+'firebase-firestore.js')]);
    const app=a.initializeApp(CFG);const auth=au.getAuth(app);const db=fs.getFirestore(app);
    try{auth.languageCode='tr'}catch(e){}
    FB={au,fs,auth,db};
    au.onAuthStateChanged(auth,u=>{const was=user;user=u||null;if(u){ls.set(FLAG,'1');ls.del('ka_fb_redir');if(!was){if(ls.get(SYNC))pullNew();else firstSync()}}else ls.del(FLAG);chip();if(document.querySelector('.acc'))drawAcc()});
    try{await au.getRedirectResult(auth)}catch(e){ls.del('ka_fb_redir');KA.toast&&KA.toast(errText(e.code||''))}
    if(ls.get('ka_fb_redir')){ls.del('ka_fb_redir');setTimeout(()=>{if(!user)KA.toast&&KA.toast('Giriş tamamlanamadı. Bir kez daha dene; olmazsa siteyi Safari ya da Chrome\'da aç.')},2500)}
    return FB;
  })();
  return loading;
}
const kv=()=>FB.fs.collection(FB.db,'users',user.uid,'kv');
/* ---------- eşitleme ---------- */
// buluttaki önbellek/eski kimlik kayıtları: indirilmez, buluttan da temizlenir
const cloudOk=ck=>syncable(toLocal(ck));
async function cloudClean(ids){if(!ids.length)return;try{for(let i=0;i<ids.length;i+=400){const b=FB.fs.writeBatch(FB.db);ids.slice(i,i+400).forEach(ck=>b.delete(FB.fs.doc(kv(),enc(ck))));await b.commit()}}catch(e){}}
async function pullAll(){const s=await FB.fs.getDocs(kv());const out={},junk=[];s.forEach(d=>{const ck=dec(d.id);if(cloudOk(ck))out[ck]=d.data();else junk.push(ck)});cloudClean(junk);return out}
function localAll(){const o={};ls.keys().filter(syncable).forEach(k=>{const v=ls.get(k);if(v!=null&&v.length<MAX)o[toCloud(k)]=v});return o}
async function pushKeys(keys){
  if(!user||!keys.length)return;
  const now=Date.now();
  for(let i=0;i<keys.length;i+=400){
    const b=FB.fs.writeBatch(FB.db);
    keys.slice(i,i+400).forEach(ck=>{const lk=toLocal(ck),v=ls.get(lk),ref=FB.fs.doc(kv(),enc(ck));if(v==null)b.delete(ref);else if(v.length<MAX)b.set(ref,{v,t:now})});
    await b.commit();
  }
  ls.set(SYNC,String(now));chip();
}
function softReload(msg){
  try{if(typeof KA.onPulled==='function'&&KA.onPulled()!==false){KA.toast&&KA.toast(msg);return}}catch(e){}
  const last=Number(ls.get('ka_rl_t')||0);
  if(Date.now()-last<180000){KA.toast&&KA.toast(msg+' Görmek için sayfayı yenile.');return}
  if(window.KA_NOLOOP&&KA_NOLOOP()){KA.toast&&KA.toast(msg+' Görmek için sayfayı yenile.');return}
  ls.set('ka_rl_t',String(Date.now()));window.KA_WHY&&KA_WHY('eşitleme: '+msg.slice(0,30));KA.toast&&KA.toast(msg);setTimeout(()=>location.reload(),900);
}
async function firstSync(){
  try{
    setState('Eşitleniyor…');
    const cloud=await pullAll(),local=localAll();
    const ck=Object.keys(cloud),lk=Object.keys(local);
    let up=[],down=0;
    if(!ck.length){up=lk}
    else{
      applying=true;
      const dl=v=>String(unz(String(v))).length;
      ck.forEach(k=>{const c=cloud[k];if(!(k in local)){ls.set(toLocal(k),c.v);if(ls.get(toLocal(k))===c.v)down++}else if(local[k]!==c.v&&unz(local[k])!==unz(c.v)){if(dl(c.v)>=dl(local[k])){ls.set(toLocal(k),c.v);if(ls.get(toLocal(k))===c.v)down++}else up.push(k)}});
      lk.forEach(k=>{if(!(k in cloud))up.push(k)});
      applying=false;
    }
    await pushKeys(up);
    if(!ls.get(SYNC))ls.set(SYNC,String(Date.now()));
    const t=Number(ls.get(SYNC)||0);ls.set('ka_fb_pull',String(t));
    setState('');
    if(down)softReload('Hesabındaki veriler bu cihaza aktarıldı.');
    else KA.toast&&KA.toast('Hesabın bağlandı. Verilerin artık bulutta da güvende.');
  }catch(e){applying=false;setState('Eşitlenemedi: '+(e.code||e.message||''))}
}
async function pullNew(){
  if(!user)return;
  try{
    const since=Number(ls.get('ka_fb_pull')||0);
    const q=FB.fs.query(kv(),FB.fs.where('t','>',since));
    const s=await FB.fs.getDocs(q);let n=0,max=since;
    applying=true;
    // bu cihazda henüz gönderilmemiş değişikliği olan kayıtların üzerine yazma; yazılamayanı sayma
    s.forEach(d=>{const x=d.data(),ck=dec(d.id),k=toLocal(ck);if(x.t>max)max=x.t;if(dirty.has(ck)||!cloudOk(ck))return;if(ls.get(k)!==x.v){ls.set(k,x.v);if(ls.get(k)===x.v)n++}});
    applying=false;
    ls.set('ka_fb_pull',String(Math.max(max,Number(ls.get(SYNC)||0))));
    if(n)softReload('Diğer cihazındaki değişiklikler alındı.');
  }catch(e){applying=false}
}
function mark(k){if(applying||!user||!syncable(k))return;dirty.add(toCloud(k));clearTimeout(timer);timer=setTimeout(flush,4000)}
async function flush(){const ks=[...dirty];dirty.clear();try{await pushKeys(ks)}catch(e){ks.forEach(k=>dirty.add(k))}}
addEventListener('pagehide',()=>{if(dirty.size)flush()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&dirty.size)flush();if(document.visibilityState==='visible'&&user){clearTimeout(pullT);pullT=setTimeout(async()=>{if(dirty.size)await flush();pullNew()},400)}});
let pullT=0;
/* yerel kayıtlardaki her değişikliği yakala */
if(!Storage.prototype._kaSet){
  Storage.prototype._kaSet=Storage.prototype.setItem;Storage.prototype._kaDel=Storage.prototype.removeItem;
  Storage.prototype.setItem=function(k,v){Storage.prototype._kaSet.call(this,k,v);if(this===window.localStorage)mark(String(k))};
  Storage.prototype.removeItem=function(k){Storage.prototype._kaDel.call(this,k);if(this===window.localStorage)mark(String(k))};
}
/* ---------- giriş / çıkış / silme ---------- */
let state='';function setState(t){state=t;if(document.querySelector('.acc'))drawAcc()}
const mobileLike=()=>{try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true||/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent))}catch(e){return false}};
function errText(c){return /popup-closed|cancelled-popup/.test(c)?'Giriş penceresi kapandı. Bir kez daha dene.':/unauthorized-domain/.test(c)?'Bu adres ('+location.hostname+') Firebase\'de yetkili değil. Firebase → Authentication → Settings → Authorized domains listesine tam olarak bu adresi ekle.':/network/.test(c)?'İnternet bağlantısı yok gibi görünüyor.':/redirect-uri|redirect_uri/.test(c)?'Google giriş ayarı eksik (yönlendirme adresi). Yöneticiye haber ver.':/disallowed|web-storage|internal/.test(c)?'Bu tarayıcı Google girişine izin vermiyor. Siteyi Safari ya da Chrome\'da aç.':'Giriş yapılamadı: '+c}
async function signIn(){
  try{
    const f=FB||await load();const p=new f.au.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});
    // Telefonda ve ana ekran uygulamasında açılır pencere kapanıyor; sayfa yönlendirmesiyle giriş yap
    if(mobileLike()){setState('Google\'a yönlendiriliyorsun…');if(dirty.size)await flush();ls.set('ka_fb_redir','1');await f.au.signInWithRedirect(f.auth,p);return}
    try{await f.au.signInWithPopup(f.auth,p)}
    catch(e){if(/popup-blocked|operation-not-supported|popup-closed|cancelled-popup/.test(e.code||'')){ls.set('ka_fb_redir','1');await f.au.signInWithRedirect(f.auth,p)}else throw e}
  }catch(e){ls.del('ka_fb_redir');setState(errText(e.code||''))}
}
async function signOutNow(){if(dirty.size)await flush();await FB.au.signOut(FB.auth);ls.del(SYNC);ls.del('ka_fb_pull');setState('Çıkış yapıldı. Verilerin bu cihazda kalmaya devam ediyor.')}
async function deleteAll(){
  if(!confirm('Hesabın ve buluttaki bütün verilerin kalıcı olarak silinecek. Bu cihazdaki veriler silinmez. Emin misin?'))return;
  try{
    setState('Siliniyor…');
    const s=await FB.fs.getDocs(kv());const refs=[];s.forEach(d=>refs.push(d.ref));
    for(let i=0;i<refs.length;i+=400){const b=FB.fs.writeBatch(FB.db);refs.slice(i,i+400).forEach(r=>b.delete(r));await b.commit()}
    try{await FB.fs.deleteDoc(FB.fs.doc(FB.db,'users',user.uid))}catch(e){}
    try{await FB.au.deleteUser(user)}catch(e){if(/requires-recent-login/.test(e.code||'')){await FB.au.reauthenticateWithPopup(user,new FB.au.GoogleAuthProvider());await FB.au.deleteUser(FB.auth.currentUser)}else throw e}
    ls.del(SYNC);ls.del('ka_fb_pull');setState('Hesabın ve buluttaki verilerin silindi.');
  }catch(e){setState('Silinemedi: '+(e.code||e.message||''))}
}
/* ---------- arayüz ---------- */
function chip(){
  const t=document.querySelector('.ka-tools');if(!t)return;
  let b=document.getElementById('kaAcc');
  if(!b){b=document.createElement('button');b.id='kaAcc';b.type='button';b.className='ka-chip ka-acc';const ai=document.getElementById('kaAi');ai?ai.after(b):t.prepend(b)}
  if(user){const n=(user.displayName||user.email||'?').trim();b.classList.add('on');b.title='Hesabım: '+(user.email||'');const ini=`<span class="ini">${KA.esc(n[0].toUpperCase())}</span>`;b.innerHTML=user.photoURL?`<img src="${KA.esc(user.photoURL)}" alt="" referrerpolicy="no-referrer">`:ini;const im=b.querySelector('img');if(im){const bad=()=>{b.innerHTML=ini};im.onerror=bad;if(im.complete&&!im.naturalWidth)bad()}}
  else{b.classList.remove('on');b.title='Google ile giriş yap';b.innerHTML=`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg><b>Giriş</b>`}
}
const GLOGO='<svg viewBox="0 0 48 48" width="20" height="20"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
function openAcc(){if(document.querySelector('.acc'))return;const d=document.createElement('div');d.className='acc aiw';d.innerHTML='<div class="aiw-in" role="dialog" aria-modal="true" aria-label="Hesabım"></div>';document.body.appendChild(d);drawAcc();load().catch(()=>setState('Giriş sistemi yüklenemedi. İnternetini kontrol et.'))}
function drawAcc(){
  const box=document.querySelector('.acc .aiw-in');if(!box)return;
  const last=Number(ls.get(SYNC)||0);
  box.innerHTML=`<button class="aiw-x" data-acc="close" aria-label="Kapat">×</button>
   <div class="aiw-hd"><span class="aiw-ic">${user&&user.photoURL?`<img src="${KA.esc(user.photoURL)}" alt="" referrerpolicy="no-referrer" style="width:100%;height:100%;border-radius:15px">`:'☁'}</span><div><h2>${user?KA.esc(user.displayName||'Hesabım'):'Hesabınla giriş yap'}</h2><p>${user?KA.esc(user.email||''):'İsteğe bağlı · verilerin bütün cihazlarında'}</p></div></div>
   ${user?`<div class="acc-box"><div><b>Eşitleme açık</b><span>${last?'Son eşitleme: '+new Date(last).toLocaleString('tr-TR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'Henüz eşitlenmedi'}</span></div><button class="btn btn-ghost btn-sm" data-acc="sync">Şimdi eşitle</button></div>
     <p class="acc-p">Kelime listelerin, ilerlemen, XP'n, oyun ve dava kayıtların bu hesapla bütün cihazlarında aynı kalır. Yapay zekâ bağlantı kodun güvenlik için buluta gönderilmez; her cihazda ayrı eklenir.</p>
     <div class="acc-row"><button class="btn btn-ghost" data-acc="out">Çıkış yap</button><button class="btn btn-ghost acc-del" data-acc="del">Hesabımı ve buluttaki verilerimi sil</button></div>`
   :`<ul class="acc-list"><li><b>Telefon değişse de kaybolmaz.</b> Listelerin ve ilerlemen hesabında saklanır.</li><li><b>Bilgisayar ve telefon aynı.</b> Birinde eklediğin kelime diğerinde de olur.</li><li><b>Zorunlu değil.</b> Giriş yapmadan da her şey şimdiki gibi çalışır.</li></ul>
     <button class="acc-g" data-acc="in">${GLOGO}<span>Google ile giriş yap</span></button>
     <p class="acc-small">Sadece adın, e-posta adresin ve profil fotoğrafın alınır; şifren hiçbir zaman bize ulaşmaz. Bu cihazdaki verilerin hesabınla birleştirilir. <a href="gizlilik.html">Gizlilik politikası</a></p>`}
   ${state?`<div class="aiw-msg ${/Eşitleniyor|Siliniyor/.test(state)?'test':/silindi|Çıkış yapıldı/.test(state)?'':'err'}" style="margin-top:12px">${/Eşitleniyor|Siliniyor/.test(state)?'<span class="spin"></span> ':''}${KA.esc(state)}</div>`:''}`;
}
document.addEventListener('click',e=>{
  if(e.target.closest('#kaAcc')){openAcc();return}
  const a=e.target.closest('[data-acc]');
  if(e.target.classList&&e.target.classList.contains('acc')){document.querySelector('.acc')?.remove();return}
  if(!a)return;const k=a.dataset.acc;
  if(k==='close'){document.querySelector('.acc')?.remove();state='';return}
  if(k==='in'){setState('');signIn();return}
  if(k==='out'){signOutNow();return}
  if(k==='sync'){setState('Eşitleniyor…');pushKeys(Object.keys(localAll())).then(()=>pullNew()).then(()=>setState('')).catch(err=>setState('Eşitlenemedi: '+(err.code||err.message||'')));return}
  if(k==='del'){deleteAll();return}
});
const nav1=KA.nav;KA.nav=function(){const r=nav1.apply(this,arguments);chip();return r};
const boot=()=>{chip();if(ls.get(FLAG)==='1'||ls.get('ka_fb_redir'))load().catch(()=>{})};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else setTimeout(boot,0);
})();

/* ---------- Kelime kaynağı: oyunlar örnek setle ya da kullanıcının kendi listesiyle çalışır ---------- */
(function(){
const SK='ka_wsrc',GK=g=>'ka_gen_'+g;
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const nm=p=>(p&&(p.name||p.title))||'Listem';
function packs(min){return KA.listPacks().map(p=>({id:p.id,name:nm(p),box:(p.prog&&p.prog.box)||{},items:(p.items||p.words||[]).filter(x=>x&&x.en&&String(x.en).trim())})).filter(p=>p.items.length>=(min||1))}
function words(pid,n){
  const p=packs(1).find(x=>x.id===pid);if(!p)return[];
  // az bilinen kelimeler öne; aynı seviyede rastgele
  const it=shuf(p.items).sort((a,b)=>(p.box[a.en]||1)-(p.box[b.en]||1));
  const seen=new Set(),out=[];for(const x of it){const k=String(x.en).toLowerCase().trim();if(seen.has(k)||k.split(/\s+/).length>3)continue;seen.add(k);out.push({en:String(x.en).trim(),tr:String(x.tr||'').trim(),syn:Array.isArray(x.syn)?x.syn[0]||'':(x.syn||'')});if(out.length>=n)break}
  return out;
}
function cacheGet(g,pid){const c=S.get(GK(g),{});return c&&c[pid]||null}
function cacheSet(g,pid,v){let c=S.get(GK(g),{});if(!c||typeof c!=='object')c={};c[pid]=Object.assign({t:Date.now()},v);const ks=Object.keys(c).sort((a,b)=>c[b].t-c[a].t);ks.slice(3).forEach(k=>delete c[k]);if(!S.set(GK(g),c)){c={[pid]:c[pid]};S.set(GK(g),c)}}
/* YZ'den JSON iste, kontrol et, gerekirse bir kez daha dene */
async function ask(sys,input,check,o={}){
  let last='';
  for(let t=0;t<(o.tries||2);t++){
    const r=await KA.askJ(sys+(last?'\n\nÖNCEKİ DENEMEDEKİ HATA: '+last+'. Bu sefer kurallara tam uy.':''),input,Object.assign({},o.ai||{}));
    if(!r.json){last=r.err||'geçersiz JSON';if(/hak|limit|anahtar|key/i.test(last))break;continue}
    try{return check(r.json)}catch(e){last=String(e.message||e)}
  }
  throw new Error(last||'Üretim başarısız');
}
/* Ortak kontrol yardımcıları */
const V={
  arr(a,min,what){if(!Array.isArray(a)||a.length<min)throw new Error((what||'liste')+' en az '+min+' öğe olmalı');return a},
  str(s,what){if(typeof s!=='string'||!s.trim())throw new Error((what||'alan')+' boş');return s.trim()},
  idx(i,n,what){i=Number(i);if(!Number.isInteger(i)||i<0||i>=n)throw new Error((what||'indeks')+' geçersiz');return i},
  has(text,w){return new RegExp('\\b'+String(w).replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/e$/,'e?')+'\\w*','i').test(text)}
};
/* Seçici çubuk
   cfg: {game, need (kaç kelime), min (listede en az), title, gen(words)->Promise<data>, onData(data,meta), onDemo(), hint} */
function bar(host,cfg){
  if(typeof host==='string')host=$(host);if(!host)return;
  const st={busy:false,err:''};
  const cur=()=>{const v=S.raw(SK,'demo');return v==='demo'||packs(cfg.min||cfg.need).some(p=>p.id===v)?v:'demo'};
  function apply(){const v=cur();if(v==='demo'){cfg.onDemo&&cfg.onDemo();return}if(cfg.instant){const d=cfg.gen(words(v,cfg.need));if(d){if(st.err){st.err='';draw()}cfg.onData(d,{pid:v});return}if(st.err!=='Bu listede oyuna yetecek kadar anlamı olan kelime yok.'){st.err='Bu listede oyuna yetecek kadar anlamı olan kelime yok.';draw()}cfg.onDemo&&cfg.onDemo();return}const c=cacheGet(cfg.game,v);if(c&&c.data){try{cfg.onData(c.data,{pid:v,words:c.words||[]});return}catch(e){}}cfg.onDemo&&cfg.onDemo()}
  async function gen(){
    const v=cur();if(v==='demo'||st.busy)return;
    const ws=words(v,cfg.need);if(ws.length<(cfg.min||cfg.need)){st.err='Bu listede yeterli kelime yok.';draw();return}
    st.busy=true;st.err='';draw();
    try{const data=await cfg.gen(ws);cacheSet(cfg.game,v,{words:ws.map(w=>w.en),data});cfg.onData(data,{pid:v,words:ws.map(w=>w.en),fresh:true});KA.toast&&KA.toast('Kendi kelimelerinle yeni set hazır');}
    catch(e){const m=(e&&e.message)||'';st.err=/hak|limit|anahtar|kod|bağlan|zaman|internet|sunucu/i.test(m)?m:'Yapay zekâ bu sefer kullanılabilir bir set çıkaramadı. Bir kez daha dene.'+(m?' ('+m.slice(0,90)+')':'');}
    st.busy=false;draw();
  }
  function draw(){
    const v=cur(),ps=packs(cfg.min||cfg.need),c=v!=='demo'?cacheGet(cfg.game,v):null;
    const chips=c&&c.words?c.words.slice(0,10).map(w=>`<span>${esc(w)}</span>`).join('')+(c.words.length>10?`<span>+${c.words.length-10}</span>`:''):'';
    host.innerHTML=`<div class="wsrc ${st.busy?'busy':''}">
     <div class="wsrc-seg" role="group" aria-label="Kelime kaynağı"><button data-ws="demo" class="${v==='demo'?'on':''}">Örnek set</button><button data-ws="mine" class="${v!=='demo'?'on':''}">Kendi kelimelerim</button></div>
     ${v==='demo'?`<div class="wsrc-tx">${ps.length?`Hazır örneklerle oynuyorsun. Kendi listenle oynamak için <b>Kendi kelimelerim</b>'e dokun.`:`Kendi kelimelerinle oynamak için önce <a href="index.html">ana sayfadan bir liste oluştur</a> (en az ${cfg.min||cfg.need} kelime).`}</div>`:
     `<select class="wsrc-sel" aria-label="Liste seç">${ps.map(p=>`<option value="${esc(p.id)}" ${p.id===v?'selected':''}>${esc(p.name)} · ${p.items.length}</option>`).join('')}</select>
      ${cfg.instant?`<div class="wsrc-tx">${st.err?`<span class="wsrc-err">${esc(st.err)}</span>`:`Bu listedeki kelimelerinle oynuyorsun.`}</div>`:`
      <button class="btn btn-p btn-sm wsrc-go" ${st.busy?'disabled':''}>${st.busy?'<i class="wsrc-spin"></i>Hazırlanıyor…':(c?KA.ic('reset')+'Yeni kelimelerle üret':KA.ic('play')+'Kelimelerimle hazırla')}</button>
      <div class="wsrc-tx">${st.busy?`Yapay zekâ ${cfg.need} kelimenle ${esc(cfg.title||'yeni bir set')} yazıyor. 15–40 saniye sürebilir.`:st.err?`<span class="wsrc-err">${esc(st.err)}</span>`:c?`<span class="wsrc-ch">${chips}</span>`:`${cfg.need} kelimen seçilecek (önce en az bildiklerin). ${esc(cfg.hint||'')}`}</div>`}`}
    </div>`;
  }
  host.addEventListener('click',e=>{
    const b=e.target.closest('[data-ws]');
    if(b){if(st.busy)return;if(b.dataset.ws==='demo'){S.set(SK,'demo')}else{const ps=packs(cfg.min||cfg.need);if(!ps.length){st.err='';S.set(SK,'demo');draw();KA.toast&&KA.toast('Önce ana sayfadan bir kelime listesi oluştur');return}const pre0=S.raw('ka_active_pack_id','');S.set(SK,(ps.find(p=>p.id===pre0)||ps[0]).id)}st.err='';draw();apply();return}
    if(e.target.closest('.wsrc-go'))gen();
  });
  host.addEventListener('change',e=>{if(e.target.closest('.wsrc-sel')){S.set(SK,e.target.value);st.err='';draw();apply()}});
  draw();apply();
  return {redraw:draw,apply,cur};
}
/* Örnek bir veriyle aynı yapıda mı? (YZ çıktısını doğrulamak için) dicts: serbest anahtarlı sözlük alanları */
function shape(sm,out,o={},path='kök'){
  const D0=new Set(o.dicts||[]),D={has:(k,pa)=>D0.has(k)||(D0.has('/'+k)&&pa==='kök')},ty=x=>Array.isArray(x)?'arr':x===null?'null':typeof x;
  const t=ty(sm),u=ty(out);
  if(t==='null'||t==='undefined')return out;
  if(t==='number'){if(u==='number')return out;if(u==='string'&&out.trim()!==''&&!isNaN(+out))return +out;throw new Error(path+' sayı olmalı')}
  if(t==='boolean'){if(u==='boolean')return out;throw new Error(path+' doğru/yanlış olmalı')}
  if(t==='string'){if(u==='null')return '';if(u==='string')return out;if(u==='number')return String(out);throw new Error(path+' metin olmalı')}
  if(t==='arr'){
    if(u!=='arr')throw new Error(path+' liste olmalı');if(sm.length&&!out.length)throw new Error(path+' boş');if(!sm.length)return out;
    const allObj=sm.every(x=>ty(x)==='object'),allArr=sm.every(x=>ty(x)==='arr');
    if(allObj){const req=Object.keys(sm[0]).filter(k=>sm.every(x=>k in x)&&!(o.opt&&o.opt.includes(k)));const ref={};sm.forEach(x=>Object.keys(x).forEach(k=>{if(!(k in ref))ref[k]=x[k]}));
      return out.map((e,i)=>{if(ty(e)!=='object')throw new Error(path+'['+i+'] nesne olmalı');req.forEach(k=>{if(!(k in e))throw new Error(path+'['+i+'].'+k+' eksik')});Object.keys(e).forEach(k=>{if(k in ref&&!D0.has(k)&&ref[k]!=null&&e[k]!=null)e[k]=shape(ref[k],e[k],o,path+'['+i+'].'+k);else if(D0.has(k)&&k in ref)e[k]=dict(ref[k],e[k],o,path+'['+i+'].'+k)});return e})}
    if(allArr){const mn=Math.min(...sm.map(x=>x.length));return out.map((e,i)=>{if(ty(e)!=='arr'||e.length<mn)throw new Error(path+'['+i+'] en az '+mn+' öğeli liste olmalı');for(let j=0;j<mn;j++)e[j]=shape(sm[0][j],e[j],o,path+'['+i+']['+j+']');return e})}
    return out.map((e,i)=>shape(sm[0],e,o,path+'['+i+']'));
  }
  if(t==='object'){
    if(u!=='object')throw new Error(path+' nesne olmalı');
    Object.keys(sm).forEach(k=>{if(o.opt&&o.opt.includes(k)&&!(k in out))return;if(!(k in out))throw new Error(path+'.'+k+' eksik');out[k]=D.has(k,path)?dict(sm[k],out[k],o,path+'.'+k):shape(sm[k],out[k],o,path+'.'+k)});
    return out;
  }
  return out;
}
function dict(sm,out,o,path){const ty=x=>Array.isArray(x)?'arr':x===null?'null':typeof x;if(ty(out)!=='object')throw new Error(path+' sözlük olmalı');const vs=Object.values(sm||{});if(vs.length&&!Object.keys(out).length)throw new Error(path+' boş');if(!vs.length)return out;
  const isRec=vs.every(v=>ty(v)==='object');const ref=isRec?Object.assign({},...vs.slice().reverse()):vs[0];
  Object.keys(out).forEach(k=>{out[k]=isRec?shapeRec(vs,out[k],o,path+'.'+k):shape(ref,out[k],o,path+'.'+k)});return out}
function shapeRec(vs,e,o,path){const req=Object.keys(vs[0]).filter(k=>vs.every(x=>k in x)&&!(o.opt&&o.opt.includes(k)));if(!e||typeof e!=='object')throw new Error(path+' nesne olmalı');req.forEach(k=>{if(!(k in e))throw new Error(path+'.'+k+' eksik')});Object.keys(e).forEach(k=>{const r=vs.find(x=>k in x);if(r&&r[k]!=null&&e[k]!=null)e[k]=shape(r[k],e[k],o,path+'.'+k)});return e}
KA.src={packs,words,ask,bar,V,shape,cur:()=>{const v=S.raw(SK,'demo');return v},shuf};
})();

/* ---------- Başlangıç ---------- */
document.addEventListener('click',e=>{
  const mb=e.target.closest('.ka-mode button');if(mb){KA.fxMode?KA.fxMode(mb,mb.dataset.m):KA.mode(mb.dataset.m);return}
  const mo=e.target.closest('.ka-more');if(mo){KA.moreMenu(mo);return}
  if(e.target.closest('[data-ka-aiw]')){document.querySelector('.ka-menu')?.remove();KA.aiWizard&&KA.aiWizard('');return}
  if(!e.target.closest('.ka-menu')){const mm=document.querySelector('.ka-menu');if(mm){mm.remove();document.querySelector('.ka-more')?.setAttribute('aria-expanded','false')}}
  if(e.target.closest('[data-ka-find]')){document.querySelector('.ka-menu')?.remove();KA.finder();return}
  if(e.target.closest('[data-ka-snd]')){KA.muted(!muted);const l=document.querySelector('.ka-menu [data-ka-snd] + small');return}
});
})();
