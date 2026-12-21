/* Pharos · AKIŞ · Takımada — mantık eski sayfayla aynı; kabuk ve görsel dil Akış */
(function(){
'use strict';
const {$,esc,forms}=KA;const ic=KA.ic;
const SAMPLE=`rule - Yönetmek, hükmetmek|ally - Müttefik|alliance - İttifak|boundary - Sınır|rationale - Gerekçe|hinder - Engellemek|hesitate - Tereddüt etmek|prevail - Galip gelmek, yaygın olmak|prevalent - Yaygın|fallacy - Yanlış inanç|assume - Varsaymak|assumption - Varsayım|rival - Rakip|treaty - Antlaşma|legitimacy - Meşruluk|dynasty - Hanedan|successor - Varis|expand - Genişlemek|overt - Açık, aleni|covert - Gizli, örtülü|retain - Elinde tutmak|trace - İz|vulnerable - Savunmasız|remark - Söz, yorum|instant - Anında|extract - Çıkarmak|fraction - Küçük parça|fabricate - Uydurmak, sahtesini yapmak|worrisome - Endişe verici|deceive - Kandırmak|tangible - Somut|invasion - İşgal|reveal - Ortaya çıkarmak|consent - Rıza, izin|surveillance - Gözetim|harvest - Hasat|retail - Perakende|leftover - Artık|expire - Süresi dolmak|fertilizer - Gübre|quantity - Miktar|trivial - Önemsiz|annual - Yıllık|discard - Atmak|equivalent - Eşdeğer|finite - Sınırlı|impeccable - Kusursuz|evaluate - Değerlendirmek|dispute - Anlaşmazlık|compensate - Telafi etmek|yield - Verim|unprecedented - Eşi benzeri görülmemiş|urgency - Aciliyet|allocate - Tahsis etmek|shrink - Küçülmek`;
const PLACES=['Truva','Efes','Rodos','Girit','Kıbrıs','Atina','Sparta','Korint','Delfi','Milet','Bergama','Halikarnas','Knidos','Sardes','Side','Kartaca','Sicilya','Napoli','Midilli','Sakız','Likya','Patara','Olimpos','Perge','Myra','Teos','Smyrna','Pamfilya','Kapadokya','Fokaia'];
const DIFF={easy:{n:'Miço',d:'Rakipler yavaş ve sık yanılır',acc:.55,t:[4.5,10.5],lim:15},mid:{n:'Kaptan',d:'Dengeli bir meydan okuma',acc:.72,t:[3,8.5],lim:12},hard:{n:'Amiral',d:'Hızlı ve isabetli rakipler',acc:.86,t:[2,6.5],lim:11}};
const MODES={full:{n:'Tam Fetih',d:'Tek filo kalana kadar savaş · ~12 dk',war:9,full:1,ic:'crown'},classic:{n:'Klasik Fetih',d:'Yayılma + 3 savaş turu · ~7 dk',war:3,ic:'sword'},quick:{n:'Hızlı Maç',d:'Yayılma + 1 savaş turu · ~3 dk',war:1,ic:'flame'},daily:{n:'Günün Fethi',d:'Herkese aynı harita ve kelimeler',war:2,ic:'star'}};
const RANKS=[[0,'Miço'],[120,'Tayfa'],[320,'Gözcü'],[650,'Dümenci'],[1100,'Lostromo'],[1700,'İkinci Kaptan'],[2500,'Kaptan'],[3600,'Amiral'],[5000,'Takımada Hâkimi']];
const JOK={yari:{n:'Yarı yarıya',ic:'half'},kalkan:{n:'Kalkan',ic:'shield'},cift:{n:'Çift saldırı',ic:'sword'}};
const CFG=Object.assign({mode:'classic',diff:'mid',pack:''},KA.store.get('ka_fetih_cfg',{}));if(!CFG.v2){CFG.v2=1;CFG.mode='full'}if(!MODES[CFG.mode])CFG.mode='full';if(!DIFF[CFG.diff])CFG.diff='mid';
const REC=Object.assign({games:0,wins:0,best:0,xp:0,streak:0,daily:{}},KA.store.get('ka_fetih',{}));
const PL=[{n:'Sen',ic:'star'},{n:'Kızıl Filo',ic:'anchor',agg:.7},{n:'Altın Filo',ic:'compass',agg:.45}];
const ICP={star:'M12 4.5l2.3 4.8 5.2.6-3.9 3.5 1.1 5.1L12 16l-4.7 2.5 1.1-5.1L4.5 9.9l5.2-.6z',sword:'M6 18l9-9m0 0l2-5 1 1-5 2m-7 9l-2 2m3-1l-3-3',crown:'M5 16h14l1-8-4 3-4-6-4 6-4-3z',half:'M12 4a8 8 0 1 0 0 16z',shield:'M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z',anchor:'M12 5.5a1.6 1.6 0 1 0 0-.1M12 7v12M6 13H4.5a7.5 7.5 0 0 0 15 0H18M8.5 10.5h7',compass:'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM15 9l-1.8 4.2L9 15l1.8-4.2z'};
const svgI=(n,c)=>`<svg viewBox="0 0 24 24" fill="${n==='half'?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${c?` class="${c}"`:''}><path d="${ICP[n]}"/>${n==='half'?'<circle cx="12" cy="12" r="8" fill="none"/>':''}</svg>`;
const col=i=>`var(--c${i})`;
const emblem=(i,w)=>`<svg class="emb" viewBox="0 0 40 46" aria-hidden="true"><path d="M20 2l17 6v13c0 11-7.5 19-17 23C10.5 40 3 32 3 21V8z" fill="${w?'rgba(255,255,255,.22)':col(i)}" ${w?'stroke="#fff" stroke-width="2"':''}/><path d="M20 2l17 6v13c0 11-7.5 19-17 23z" fill="#000" opacity=".12"/><g transform="translate(8 9)" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${ICP[PL[i].ic]}" ${PL[i].ic==='star'||PL[i].ic==='crown'?'fill="#fff"':''}/></g></svg>`;

/* ---------- Rastgelelik ---------- */
let rnd=Math.random;
const seeded=s=>{let a=s>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const shuf=(a,R)=>{R=R||rnd;a=[...a];for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const daySeed=()=>[...today()].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7);
const rankOf=xp=>{let i=0;RANKS.forEach((r,k)=>{if(xp>=r[0])i=k});return {i,n:RANKS[i][1],lo:RANKS[i][0],hi:(RANKS[i+1]||[RANKS[i][0]+2000])[0],next:(RANKS[i+1]||[0,'—'])[1]}};

/* ---------- Harita üretici: her maçta yeni Akdeniz ---------- */
const S=13,SQ=Math.sqrt(3),COLS=25,ROWS=15,PAD=17,NREG=18;
const MW=PAD*2+SQ*S*(COLS+.5),MH=PAD*2+2*S+1.5*S*(ROWS-1);
const DIRS=[[[1,0],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1]],[[1,0],[1,1],[0,1],[-1,0],[0,-1],[1,-1]]];
const corner=(t,k)=>{const a=Math.PI/180*(60*k-30);return [t.x+S*Math.cos(a),t.y+S*Math.sin(a)]};
const f1=n=>Math.round(n*10)/10;
function genMap(R){
  for(let tries=0;tries<60;tries++){
    const NG=5,g1=Array.from({length:(NG+1)**2},R),g2=Array.from({length:(2*NG+1)**2},R);
    const sm=t=>t*t*(3-2*t);
    const nz=(g,N,u,v)=>{u*=N;v*=N;const i=Math.min(N-1,u|0),j=Math.min(N-1,v|0),fu=sm(u-i),fv=sm(v-j),G=(a,b)=>g[b*(N+1)+a];const a=G(i,j)+(G(i+1,j)-G(i,j))*fu,b=G(i,j+1)+(G(i+1,j+1)-G(i,j+1))*fu;return a+(b-a)*fv};
    const T=[],grid=[];
    for(let r=0;r<ROWS;r++){grid[r]=[];for(let c=0;c<COLS;c++){
      const x=PAD+SQ*S*(c+.5+.5*(r&1)),y=PAD+S+1.5*S*r,u=x/MW,v=y/MH;
      const d=Math.hypot((u-.5)/.5,(v-.5)/.47),n=nz(g1,NG,u,v)*.7+nz(g2,2*NG,u,v)*.3;
      const t={i:T.length,c,r,x,y,land:d<.8+(n-.5)*.85&&d<.97,reg:-1};T.push(t);grid[r][c]=t}}
    const nb=(t,k)=>{const [dc,dr]=DIRS[t.r&1][k],rr=grid[t.r+dr];return rr?rr[t.c+dc]||null:null};
    T.forEach(t=>t.n=[0,1,2,3,4,5].map(k=>nb(t,k)));
    let best=[];const seen=new Set();
    T.forEach(t=>{if(!t.land||seen.has(t))return;const comp=[],st=[t];seen.add(t);while(st.length){const a=st.pop();comp.push(a);a.n.forEach(b=>{if(b&&b.land&&!seen.has(b)){seen.add(b);st.push(b)}})}if(comp.length>best.length)best=comp});
    const keep=new Set(best);T.forEach(t=>{if(!keep.has(t))t.land=false});
    const land=best;if(land.length<T.length*.48||land.length>T.length*.72)continue;
    const seeds=[land[R()*land.length|0]];
    while(seeds.length<NREG){let bt=null,bd=-1;land.forEach(t=>{let m=1e9;seeds.forEach(s=>{const d=(t.x-s.x)**2+(t.y-s.y)**2;if(d<m)m=d});m*=.85+R()*.3;if(m>bd){bd=m;bt=t}});seeds.push(bt)}
    seeds.forEach((s,i)=>s.reg=i);
    let front=[...seeds];
    while(front.length){const nx=[];shuf(front,R).forEach(t=>t.n.forEach(b=>{if(b&&b.land&&b.reg<0){b.reg=t.reg;nx.push(b)}}));front=nx}
    const regs=Array.from({length:NREG},(_,i)=>({i,tiles:land.filter(t=>t.reg===i),nb:new Set()}));
    if(regs.some(r=>r.tiles.length<6))continue;
    let coast='',bord='';
    regs.forEach(r=>{r.out='';let sx=0,sy=0;r.tiles.forEach(t=>{sx+=t.x;sy+=t.y;t.n.forEach((b,k)=>{const a1=corner(t,k),a2=corner(t,k+1),seg=`M${f1(a1[0])} ${f1(a1[1])}L${f1(a2[0])} ${f1(a2[1])}`;
      if(!b||!b.land){coast+=seg;r.out+=seg}else if(b.reg!==t.reg){r.out+=seg;r.nb.add(b.reg);if(t.i<b.i)bord+=seg}})});
      r.cx=sx/r.tiles.length;r.cy=sy/r.tiles.length;let lt=r.tiles[0],ld=1e9;r.tiles.forEach(t=>{const inner=t.n.filter(b=>b&&b.reg===r.i).length;const d=(t.x-r.cx)**2+(t.y-r.cy)**2-inner*40;if(d<ld){ld=d;lt=t}});r.lx=lt.x;r.ly=lt.y;r.nb=[...r.nb]});
    let caps=[0,1,2],cd=-1;
    for(let a=0;a<NREG;a++)for(let b=a+1;b<NREG;b++)for(let c=b+1;c<NREG;c++){const D=(p,q)=>Math.hypot(regs[p].cx-regs[q].cx,regs[p].cy-regs[q].cy);const m=Math.min(D(a,b),D(a,c),D(b,c));if(m>cd){cd=m;caps=[a,b,c]}}
    caps=shuf(caps,R);
    const names=shuf(PLACES,R);regs.forEach((r,i)=>r.name=names[i]);
    return {T,land,regs,coast,bord,caps};
  }
  return null;
}
function mapSVG(M,id){
  const tp=t=>[0,1,2,3,4,5].map(k=>{const a=Math.PI/180*(60*k-30);return f1(t.x+(S+.45)*Math.cos(a))+','+f1(t.y+(S+.45)*Math.sin(a))}).join(' ');
  const tex=M.land.filter(t=>(t.i*7919)%5<2).map(t=>`<polygon points="${tp(t)}" fill="${(t.i*31)%3?'#000':'#fff'}" opacity="${(t.i*31)%3?.045:.07}"/>`).join('');
  return `<svg viewBox="0 0 ${f1(MW)} ${f1(MH)}" ${id?`id="${id}"`:''} role="img" aria-label="Takımada haritası">
  <defs><radialGradient id="seaG" cx="50%" cy="45%" r="75%"><stop offset="0" style="stop-color:var(--sea1)"/><stop offset="1" style="stop-color:var(--sea2)"/></radialGradient>
  <pattern id="wv" width="34" height="16" patternUnits="userSpaceOnUse"><path class="wvp" d="M2 9q6-5 12 0t12 0" fill="none" stroke="#fff" stroke-width="1.1"/></pattern>
  <filter id="lsh" x="-5%" y="-5%" width="110%" height="115%"><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#0b2e2a" flood-opacity=".35"/></filter>
  ${[0,1,2].map(i=>`<marker id="ah${i}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--c${i})"/></marker>`).join('')}</defs>
  <rect width="100%" height="100%" fill="url(#seaG)"/><rect width="100%" height="100%" fill="url(#wv)"/>
  <path class="shal" d="${M.coast}"/>
  <g filter="url(#lsh)">${M.regs.map(r=>`<g class="rg" data-r="${r.i}">${r.tiles.map(t=>`<polygon points="${tp(t)}"/>`).join('')}</g>`).join('')}</g>
  <g style="pointer-events:none">${tex}</g>
  <path class="bd" d="${M.bord}"/><path class="cs" d="${M.coast}"/>
  <g class="hl"></g><g class="lbs"></g><g class="fx"></g></svg>`;
}
const castle=(x,y,c)=>`<g class="cap" transform="translate(${f1(x-12)} ${f1(y-19)})"><path d="M1 22V7h4.5v3.5h3V7h7v3.5h3V7H23v15z" fill="${c||'#fff'}" stroke="rgba(0,0,0,.45)" stroke-width="1.4" stroke-linejoin="round"/><path d="M9.5 22v-6a2.5 2.5 0 0 1 5 0v6" fill="rgba(0,0,0,.45)"/><path d="M12 7V0l6 2.2-6 2.2" fill="${c||'#fff'}" stroke="rgba(0,0,0,.4)" stroke-width="1.1"/></g>`;

/* ---------- Oyun durumu ---------- */
let G=null;
function words(){
  let items=[];
  if(CFG.mode!=='daily'){const p=KA.listPacks().find(x=>x.id===CFG.pack)||KA.getPack(KA.activeId());if(p)items=(p.items||[]).filter(x=>x.tr&&x.en)}
  if(items.length<8)items=SAMPLE.split('|').map(l=>{const [en,tr]=l.split(' - ');return {en,tr}});
  return items;
}
const own=p=>G.owner.map((o,i)=>o===p?i:-1).filter(i=>i>=0);
const empty=()=>G.owner.map((o,i)=>o<0?i:-1).filter(i=>i>=0);
const alive=()=>G.pl.map((p,i)=>p.alive?i:-1).filter(i=>i>=0);
const score=p=>own(p).reduce((s,i)=>s+G.val[i],0)+G.pl[p].bonus;
const nearOwn=(p,list)=>{const o=new Set(own(p));const adj=list.filter(i=>G.M.regs[i].nb.some(n=>o.has(n)));return adj.length?adj:list};
const targets=p=>{const t=new Set();own(p).forEach(i=>G.M.regs[i].nb.forEach(n=>{if(G.owner[n]>=0&&G.owner[n]!==p&&G.pl[G.owner[n]].alive)t.add(n)}));return [...t]};
const sleep=ms=>new Promise(r=>{const g=G;setTimeout(()=>{if(G===g)r()},ms)});
const stopped=g=>G!==g;

/* ---------- Sorular ---------- */
const head=x=>forms(x.en)[0];
function cloze(x){
  if(!x.s)return null;const h=head(x).split(' ')[0];if(h.length<3)return null;
  const stem=h.slice(0,Math.max(3,Math.min(h.length-1,6)));
  const m=x.s.match(new RegExp('\\b'+stem.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'[a-z]*','i'));
  return m?x.s.replace(m[0],'§'):null;
}
function makeQ(kind){
  const it=G.items;let x=null,redo=false;
  if(kind!=='type'&&G.redo.length&&G.qn-G.redo[0].at>=2){x=G.redo.shift().x;redo=true}
  if(!x){x=G.deck.shift();if(!x){G.deck=shuf(it);x=G.deck.shift()}}
  G.qn++;
  const pool=it.filter(o=>o!==x),r=rnd();
  const mk=(type,o)=>Object.assign({x,type,redo},o);
  if(kind==='type')return mk('Türkçesini gör, İngilizcesini yaz',{typing:1,text:x.tr,ans:head(x)});
  const dEN=n=>shuf(pool.map(head).filter(w=>w&&w!==head(x))).filter((v,i,a)=>a.indexOf(v)===i).slice(0,n);
  const dTR=n=>shuf(pool.map(o=>o.tr).filter(t=>t&&t.toLowerCase()!==x.tr.toLowerCase())).filter((v,i,a)=>a.indexOf(v)===i).slice(0,n);
  if(redo){return mk('Rövanş kelimesi · bunu az önce kaçırdın',{text:x.en,ans:x.tr,opts:shuf([x.tr,...dTR(3)])})}
  if(r<.14){const c=cloze(x);if(c){const d=dEN(3);if(d.length===3)return mk('Boşluğa hangisi gelir?',{sent:c,ans:head(x),opts:shuf([head(x),...d])})}}
  if(r<.26&&x.syn&&x.syn.length){const s=x.syn[0],d=dEN(4).filter(w=>!x.syn.includes(w)).slice(0,3);if(d.length===3)return mk('Eş anlamlısı hangisi?',{text:head(x),ans:s,opts:shuf([s,...d])})}
  if(r<.34&&x.s&&x.st){const d=shuf(pool.filter(o=>o.st&&o.st!==x.st).map(o=>o.st)).slice(0,3);if(d.length===3)return mk('Cümlenin anlamı hangisi?',{sent:x.s,ans:x.st,opts:shuf([x.st,...d])})}
  if(r<.42&&!G.noAudio)return mk('Kelimeyi oku ve dinle, anlamını seç',{listen:1,text:x.en,ans:x.tr,opts:shuf([x.tr,...dTR(3)])});
  const en=r<.72;
  return en?mk('İngilizce → Türkçe',{text:x.en,ans:x.tr,opts:shuf([x.tr,...dTR(3)])}):mk('Türkçe → İngilizce',{text:x.tr,ans:head(x),opts:shuf([head(x),...dEN(3)])});
}
function lev(a,b){const m=a.length,n=b.length;if(Math.abs(m-n)>1)return 2;const d=Array.from({length:m+1},(_,i)=>[i]);for(let j=1;j<=n;j++)d[0][j]=j;for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n]}
const typedOk=(v,x)=>{v=v.trim().toLowerCase().replace(/\s+/g,' ');if(!v)return false;return forms(x.en).some(f=>f===v||(f.length>=6&&lev(f,v)<=1))};
function botAns(i,q){const df=G.df;const acc=df.acc*(q.typing?.82:1)*(q.sent?.95:1);const [a,b]=df.t;const t=+(a+rnd()*(b-a)+(q.typing?2.5:0)+(q.sent?1.5:0)).toFixed(1);return {ok:rnd()<acc,t:Math.min(t,G.lim+(q.typing?5:0)-.3)}}

/* ---------- Çizim ---------- */
function drawPlayers(){
  const el=$('#pls');if(!el)return;
  el.innerHTML=G.pl.map((p,i)=>`<div class="pl ${G.turn===i?'turn':''} ${p.alive?'':'dead'}" style="color:${col(i)}">${emblem(i)}<div class="pi"><span class="nm" style="color:var(--ink)">${esc(p.n)}</span><b class="sc" style="color:var(--ink)">${score(i)}</b><span class="st"><span>${own(i).length} bölge</span><span class="tw" title="Başkent kuleleri">${[0,1,2].map(k=>`<i class="${k<p.tw?'':'off'}"></i>`).join('')}</span><span class="fl ${p.streak>=2?'on':''}">🔥${p.streak}</span></span></div><span class="ans" id="an${i}"></span></div>`).join('');
}
function drawJokers(){
  const el=$('#jk');if(!el)return;const j=G.pl[0].jok;
  el.innerHTML=Object.keys(JOK).map(k=>`<span class="jk" title="${JOK[k].n}">${svgI(JOK[k].ic)}<span>${JOK[k].n}</span><i>${j[k]}</i></span>`).join('');
}
function drawMap(sel,cls){
  const svg=$('#map');if(!svg)return;
  svg.querySelectorAll('.rg').forEach(g=>{const r=+g.dataset.r,o=G.owner[r];g.setAttribute('class','rg'+(o>=0?' o'+o:'')+(sel?(sel.includes(r)?' sel':' dim'):''))});
  svg.querySelector('.hl').innerHTML=sel?sel.map(r=>`<path class="hlp ${cls||''}" d="${G.M.regs[r].out}"/>`).join(''):'';
  svg.querySelector('.lbs').innerHTML=G.M.regs.map(r=>{const o=G.owner[r.i];const capOf=G.pl.findIndex(p=>p.cap===r.i&&p.alive);
    if(capOf>=0)return castle(r.lx,r.ly+4,'#fff')+`<text class="lb lbv" x="${f1(r.lx)}" y="${f1(r.ly+18)}">${'♜'.repeat(G.pl[capOf].tw)}</text>`;
    return `<text class="lb lbn ${o>=0?'own':''}" x="${f1(r.lx)}" y="${f1(r.ly-(o>=0?5:-3))}">${esc(r.name)}</text>${o>=0?`<text class="lb lbv" x="${f1(r.lx)}" y="${f1(r.ly+8)}">${G.val[r.i]}</text>`:''}`}).join('');
}
function refresh(sel,cls){drawMap(sel,cls);drawPlayers();drawJokers()}
function fx(html,ms){const g=$('#map .fx');if(!g)return;const w=document.createElementNS('http://www.w3.org/2000/svg','g');w.innerHTML=html;g.appendChild(w);setTimeout(()=>w.remove(),ms||1600)}
const floatAt=(r,txt,c)=>{const R=G.M.regs[r];fx(`<text class="float ${c||''}" x="${f1(R.lx)}" y="${f1(R.ly-14)}">${esc(txt)}</text>`)};
const ringAt=(r,p)=>{const R=G.M.regs[r];fx(`<circle class="ring" cx="${f1(R.lx)}" cy="${f1(R.ly)}" r="4" style="stroke:${col(p)}"/>`,1000)};
function arrow(from,to,p){const a=G.M.regs[from],b=G.M.regs[to],mx=(a.lx+b.lx)/2,my=(a.ly+b.ly)/2,dx=b.lx-a.lx,dy=b.ly-a.ly,L=Math.hypot(dx,dy)||1,k=Math.min(40,L*.35);
  const cx=mx-dy/L*k,cy=my+dx/L*k,ex=b.lx-dx/L*8,ey=b.ly-dy/L*8;
  const g=$('#map .fx');if(!g)return ()=>{};const w=document.createElementNS('http://www.w3.org/2000/svg','g');w.innerHTML=`<path class="arrow" d="M${f1(a.lx)} ${f1(a.ly)}Q${f1(cx)} ${f1(cy)} ${f1(ex)} ${f1(ey)}" style="stroke:${col(p)}" marker-end="url(#ah${p})"/>`;g.appendChild(w);return ()=>w.remove()}
function banner(t,s,ms){const b=$('#bn');if(!b)return Promise.resolve();b.innerHTML=`<b>${esc(t)}</b>${s?`<span>${esc(s)}</span>`:''}`;b.classList.add('on');KA.sfx.cap();return sleep(ms||1500).then(()=>{b.classList.remove('on');return sleep(250)})}
function log(t,p){G.feed.unshift({t,p});G.feed=G.feed.slice(0,6);const l=$('#log');if(l)l.innerHTML=`${ic('flag')}<span>${esc(t)}</span>`}
function idle(title,text,extra){
  $('#panel').innerHTML=`<div class="idle"><h3>${esc(title)}</h3>${text?`<p>${esc(text)}</p>`:''}${extra||''}<div class="feed">${G.feed.map(f=>`<div><i style="background:${f.p>=0?col(f.p):'var(--line2)'}"></i><span>${esc(f.t)}</span></div>`).join('')}</div></div>`;
}
function claim(p,r,v){G.owner[r]=p;if(v!=null)G.val[r]=v;refresh();ringAt(r,p);floatAt(r,'+'+G.val[r],p===0?'g':'');KA.sfx.cap()}

/* ---------- Soru: herkes aynı anda cevaplar ---------- */
function ask(q,who,o={}){
  const g=G;
  return new Promise(res=>{
    const meIn=who.includes(0)||(!!o.spectate&&G.pl[0].alive),lim=G.lim+(q.typing?5:0)+(q.sent?3:0);
    const all=[...new Set([...who,...(meIn?[0]:[])])];
    const out={};let done=false,picked=-1,used50=false;const t0=performance.now();
    const tag=o.duel?`<div class="vs"><div class="side">${emblem(o.duel.a)}<span>${esc(G.pl[o.duel.a].n)}</span></div><span class="x">VS</span><div class="side"><span>${esc(G.pl[o.duel.d].n)}${o.duel.cap?' ♜':''}</span>${emblem(o.duel.d)}</div></div>`:'';
    $('#panel').innerHTML=`${tag}<div class="qh"><span class="qtag ${o.duel&&who.includes(0)?'duel':o.spectate?'spec':''}">${esc(o.label||'')}</span><div class="tmr" id="tm"><svg viewBox="0 0 36 36"><circle class="tb" cx="18" cy="18" r="16"/><circle class="tf" id="tf" cx="18" cy="18" r="16"/></svg><b id="tt">${lim}</b></div></div>
    <div class="qt">${esc(q.type)}</div>
    ${q.listen?`<div class="qw">${esc(q.text)}</div><button class="btn btn-ghost btn-sm" data-say="${esc(q.text)}">${ic('sound')}Tekrar dinle</button>`:q.sent?`<div class="qs">${esc(q.sent).replace('§','<span class="blank"></span>')}</div>`:`<div class="qw">${esc(q.text)}</div>`}
    ${q.typing?`<form class="qtype" id="qf" autocomplete="off"><input class="input" id="qi" placeholder="İngilizcesini yaz" autocapitalize="off" spellcheck="false"><button class="btn btn-p">Gönder</button></form>`:`<div class="qo">${q.opts.map((t,i)=>`<button data-o="${i}"><kbd>${i+1}</kbd><span>${esc(t)}</span></button>`).join('')}</div>`}
    ${!q.typing?`<div class="qj"><button class="jk" data-j="yari" ${G.pl[0].jok.yari?'':'disabled'}>${svgI('half')}<span>Yarı yarıya</span><i>${G.pl[0].jok.yari}</i></button>${o.defend?`<button class="jk ${G.shield?'use':''}" data-j="kalkan" ${G.pl[0].jok.kalkan||G.shield?'':'disabled'}>${svgI('shield')}<span>Kalkan</span><i>${G.pl[0].jok.kalkan}</i></button>`:''}</div>`:''}
    <div class="qps">${all.map(i=>`<div class="qp" id="qp${i}"><i style="background:${col(i)}"></i>${esc(G.pl[i].n)}<span class="r">düşünüyor…</span></div>`).join('')}</div><div id="qr"></div>`;
    all.forEach(i=>{const a=$('#an'+i);if(a){a.className='ans wait';a.textContent=''}});
    if(q.listen)setTimeout(()=>KA.speak(q.text),250);
    const set=(i,txt,c)=>{const e=$('#qp'+i+' .r');if(e){e.textContent=txt;e.className='r '+(c||'')}};
    const timers=[];
    who.filter(i=>i!==0).forEach(i=>{const b=botAns(i,q);timers.push(setTimeout(()=>{if(done||stopped(g))return;out[i]=b;set(i,'cevapladı');const a=$('#an'+i);if(a){a.className='ans lock';a.textContent='✓'}check()},b.t*1000))});
    const ring=$('#tf');let raf;
    const tick=()=>{if(done||stopped(g))return;const el=(performance.now()-t0)/1000,left=Math.max(0,lim-el);ring.style.strokeDashoffset=String(100.5*(1-left/lim));$('#tt').textContent=Math.ceil(left);$('#tm').classList.toggle('low',left<4);if(left<=0)return finish();raf=requestAnimationFrame(tick)};tick();
    const mine=ok=>{if(out[0]||done)return;const t=+((performance.now()-t0)/1000).toFixed(1);out[0]={ok,t};set(0,t+' sn');const a=$('#an0');if(a){a.className='ans lock';a.textContent='✓'}check()};
    G.key=e=>{if(done){if(e.key===' '||e.key==='Enter'){e.preventDefault();G.skip&&G.skip()}return}if(!meIn||q.typing)return;const n=+e.key;if(n>=1&&n<=4){const b=document.querySelector(`[data-o="${n-1}"]`);if(b&&!b.classList.contains('gone'))b.click()}};
    if(meIn&&!q.typing)document.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{if(out[0]||done)return;picked=+b.dataset.o;b.classList.add('pick');document.querySelectorAll('[data-o]').forEach(x=>x.disabled=true);mine(q.opts[picked]===q.ans)});
    if(!meIn)document.querySelectorAll('[data-o]').forEach(b=>b.disabled=true);
    if(meIn&&q.typing){const f=$('#qf'),inp=$('#qi');setTimeout(()=>inp.focus({preventScroll:true}),60);f.onsubmit=e=>{e.preventDefault();if(out[0])return;inp.disabled=true;mine(typedOk(inp.value,q.x))}}
    const jy=document.querySelector('[data-j="yari"]');if(jy)jy.onclick=()=>{if(used50||out[0]||!meIn||!G.pl[0].jok.yari)return;used50=true;G.pl[0].jok.yari--;shuf(q.opts.map((t,i)=>i).filter(i=>q.opts[i]!==q.ans)).slice(0,2).forEach(i=>document.querySelector(`[data-o="${i}"]`).classList.add('gone'));jy.disabled=true;jy.querySelector('i').textContent=G.pl[0].jok.yari;drawJokers();KA.sfx.tick()};
    const jk=document.querySelector('[data-j="kalkan"]');if(jk)jk.onclick=()=>{if(G.shield||!G.pl[0].jok.kalkan)return;G.shield=true;G.pl[0].jok.kalkan--;jk.classList.add('use');jk.querySelector('i').textContent=G.pl[0].jok.kalkan;drawJokers();KA.sfx.tick();KA.toast('Kalkan hazır: bu düelloyu kaybetsen de bölgen gitmez.')};
    function check(){if(all.every(i=>out[i]))finish()}
    function finish(){
      if(done||stopped(g))return;done=true;cancelAnimationFrame(raf);timers.forEach(clearTimeout);
      all.forEach(i=>{if(!out[i])out[i]={ok:false,t:lim}});
      if(!q.typing)document.querySelectorAll('[data-o]').forEach(b=>{const i=+b.dataset.o;b.disabled=true;if(q.opts[i]===q.ans)b.classList.add('ok');else if(i===picked)b.classList.add('no')});
      if(q.typing&&meIn){const inp=$('#qi');inp.disabled=true;inp.classList.add(out[0].ok?'ok':'no')}
      all.forEach(i=>{const r=out[i],a=$('#an'+i);set(i,r.ok?`Doğru · ${r.t} sn`:'Yanlış',r.ok?'g':'b');if(a){a.className='ans '+(r.ok?'ok':'no');a.textContent=r.ok?'✓':'✕'}});
      const x=q.x;let showLearn=!meIn&&q.typing;
      if(meIn){const me=G.pl[0];G.stats.tot++;
        if(out[0].ok){G.stats.ok++;me.streak++;G.stats.best=Math.max(G.stats.best,me.streak);KA.sfx.ok();
          if(me.streak%3===0){const k=shuf(Object.keys(JOK))[0];me.jok[k]++;KA.toast(`${me.streak}'li seri! Ödül: ${JOK[k].n}`);drawJokers()}}
        else{me.streak=0;KA.sfx.bad();G.missed.push(x);if(!G.redo.some(o=>o.x===x))G.redo.push({x,at:G.qn})}
        if(out[0].ok&&q.redo){me.bonus+=100;G.stats.rev=(G.stats.rev||0)+1;if(!G.learned.includes(x))G.learned.push(x);floatAt(me.cap,'+100 rövanş','g');KA.toast('Kaçırdığın kelimeyi bu sefer bildin: +100 puan')}
        showLearn=!out[0].ok||q.listen||q.typing}
      if(showLearn)$('#qr').innerHTML=`<div class="learn"><b>${esc(head(x))}</b> — ${esc(x.tr)}${x.s?`<div class="ex">${esc(x.s)}</div>`:''}<div class="row"><button class="btn btn-ghost btn-sm" data-say="${esc(head(x))}">${ic('sound')}Dinle</button>${meIn&&!out[0].ok?`<button class="btn btn-ghost btn-sm" data-add="${esc(x.en)}">${ic('plus')}Listeme ekle</button>`:''}</div></div>`;
      drawPlayers();
      const hold=meIn&&!out[0].ok?3800:q.listen||q.typing?2600:1700;
      $('#qr').insertAdjacentHTML('beforeend',`<button class="btn btn-p nextb" id="nx">Devam ${ic('arrow')}<i style="animation-duration:${hold}ms"></i></button>`);
      let fin=false;const go=()=>{if(fin||stopped(g))return;fin=true;G.key=null;G.skip=null;all.forEach(i=>{const a=$('#an'+i);if(a)a.className='ans'});res({out})};
      G.skip=go;$('#nx').onclick=go;setTimeout(go,hold);
    }
  });
}
const rank=(out,ids)=>ids.filter(i=>out[i]&&out[i].ok).sort((a,b)=>out[a].t-out[b].t);

/* ---------- Bölge seçimi ---------- */
function choice(title,text,opts){
  return new Promise(res=>{const g=G;refresh();
    $('#panel').innerHTML=`<div class="idle"><h3 style="margin:0 0 6px">${esc(title)}</h3><p class="mut" style="margin:0 0 14px">${esc(text)}</p><div style="display:grid;gap:8px">${opts.map(([k,t,c])=>`<button class="btn btn-${c} btn-lg" data-ch="${k}">${esc(t)}</button>`).join('')}</div></div>`;
    $('#panel').querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{if(!stopped(g))res(b.dataset.ch)});
    const sc=$('#panel');if(sc&&sc.getBoundingClientRect().top>innerHeight-120)sc.scrollIntoView({behavior:'smooth',block:'center'})});
}
function pickRegion(list,title,text,o={}){
  const g=G;
  return new Promise(r=>{
    refresh(list,o.attack?'tg':'');
    const me=G.pl[0];
    idle(title,text,o.attack&&me.jok.cift?`<button class="btn btn-ghost dblbtn" id="dbl">${svgI('sword')} Çift saldırı kullan (${me.jok.cift})</button>`:'');
    const d=$('#dbl');if(d)d.onclick=()=>{if(G.dbl||!me.jok.cift)return;G.dbl=true;me.jok.cift--;drawJokers();d.disabled=true;d.textContent='Çift saldırı hazır: bu tur iki kez saldıracaksın';KA.sfx.tick()};
    const svg=$('#map');
    const on=e=>{const t=e.target.closest('.rg.sel');if(!t||stopped(g))return;svg.removeEventListener('click',on);r(+t.dataset.r)};
    svg.addEventListener('click',on);
    const pan=$('#panel');if(innerWidth<=900&&pan){const m=$('#map').getBoundingClientRect();if(m.top<60||m.bottom>innerHeight-pan.offsetHeight)scrollTo({top:scrollY+m.top-64,behavior:'smooth'})}
  });
}
function botPick(p,list){
  const sc=r=>G.M.regs[r].nb.filter(n=>G.owner[n]===p).length*2+rnd()*2.5;
  return list.reduce((b,r)=>sc(r)>sc(b)?r:b,list[0]);
}
function botTarget(p,tg){
  const agg=PL[p].agg;
  const sc=r=>{const o=G.owner[r],isCap=G.pl[o].cap===r;let s=rnd()*3;if(o===0)s+=agg*3;if(isCap)s+=G.pl[o].tw===1?6:1.2-agg;s+=G.val[r]/400;if(score(o)>score(p))s+=1;return s};
  return tg.reduce((b,r)=>sc(r)>sc(b)?r:b,tg[0]);
}

/* ---------- Oyun akışı ---------- */
function newGame(){
  const daily=CFG.mode==='daily';
  rnd=daily?seeded(daySeed()):Math.random;
  const M=genMap(daily?seeded(daySeed()+11):Math.random);
  const items=words(),df=DIFF[CFG.diff];
  G={M,items,deck:shuf(items),redo:[],qn:0,learned:[],df,lim:df.lim,turn:-1,feed:[],missed:[],shield:false,dbl:false,noAudio:false,
    stats:{ok:0,tot:0,caps:0,razed:0,def:0,spec:0,lost:0,best:0},
    owner:Array(NREG).fill(-1),val:Array(NREG).fill(0),
    pl:PL.map((p,i)=>({n:p.n,alive:1,tw:3,bonus:0,streak:0,cap:M.caps[i],jok:{yari:1,kalkan:1,cift:1}}))};
  M.caps.forEach((r,i)=>{G.owner[r]=i;G.val[r]=1000});
  KA.store.set('ka_fetih_cfg',CFG);
  document.body.classList.add('ingame');
  $('#main').innerHTML=`<div class="game"><div><div class="pls" id="pls"></div>
  <section class="card board" id="board"><div class="bhead"><div><span class="eyebrow" id="ph">Hazırlık</span><b id="rd">${esc(MODES[CFG.mode].n)} · ${esc(DIFF[CFG.diff].n)}</b></div><div class="row" style="gap:8px;flex-wrap:nowrap"><div class="joks" id="jk"></div><button class="ka-icon-btn" data-a="quit" title="Oyundan çık" aria-label="Oyundan çık">${ic('x')}</button></div></div>
  <div class="mapw">${mapSVG(M,'map')}<div class="banner" id="bn"></div></div><div class="logline" id="log">${ic('flag')}<span>Filolar hazır. Kaleli bölge senin başkentin.</span></div></section></div>
  <aside class="card panel" id="panel"></aside></div>`;
  refresh();idle('Takımadaya hoş geldin','Her doğru cevap topraklarını büyütür. Hızlı ol, rakipler de cevaplıyor.');
  play(G);
}
async function play(g){
  const setPh=(p,r)=>{$('#ph').textContent=p;$('#rd').textContent=r||''};
  ringAt(G.pl[0].cap,0);floatAt(G.pl[0].cap,'Başkentin','g');
  await banner('Yayılma','En hızlı doğru cevap 2, ikinci 1 bölge seçer');if(stopped(g))return;
  let round=0;
  while(empty().length&&round<12){
    round++;setPh('Yayılma',`Tur ${round} · ${empty().length} boş bölge`);
    const typing=round%4===0;
    const {out}=await ask(makeQ(typing?'type':'mc'),alive(),{label:typing?'Yazma turu · en hızlı doğru yazan kazanır':'Hız turu · herkes aynı soruyu cevaplıyor'});if(stopped(g))return;
    const order=rank(out,alive());
    if(!order.length){log('Kimse bilemedi, bu tur kimse toprak alamadı.',-1);continue}
    for(const [p,n] of [[order[0],2],[order[1],1]]){
      if(p==null)continue;
      for(let k=0;k<n&&empty().length;k++){
        const list=nearOwn(p,empty());let r;
        if(p===0)r=await pickRegion(list,`Bölge seç · ${n-k} hakkın var`,'Kesik çizgili bölgelerden birine dokun. Kendi toprağına komşu olanlar seni güçlendirir.');
        else{refresh(list);idle(`${G.pl[p].n} bölge seçiyor…`,'');await sleep(520);r=botPick(p,list)}
        if(stopped(g))return;
        claim(p,r,200);log(`${G.pl[p].n} ${G.M.regs[r].name} bölgesini aldı.`,p);await sleep(280);if(stopped(g))return;
      }
    }
  }
  empty().forEach(r=>{const n=G.M.regs[r].nb.map(x=>G.owner[x]).filter(x=>x>=0);const p=n.length?n[rnd()*n.length|0]:alive()[0];G.owner[r]=p;G.val[r]=200});
  refresh();
  let W=MODES[CFG.mode].war;const full=!!MODES[CFG.mode].full;
  for(let w=1;w<=W;w++){
    const order=alive().sort((a,b)=>score(a)-score(b));
    const hot=full&&w>=4,last=full&&w===W;
    await banner(last?'Son hesaplaşma':hot?`Kızışma · ${w}. tur`:W>1?`Savaş · ${w}. tur`:'Savaş',last?'Son tur: herkes iki kez saldırır':hot?'Artık herkes iki kez saldırıyor':w===1?(full?'Tek filo kalana kadar savaş sürer. Başkentleri kuşat':'Komşu düşman bölgelerine saldır, başkentleri kuşat'):'Sıra puanı düşük olandan başlar');if(stopped(g))return;
    for(const p of order){
      if(!G.pl[p].alive)continue;if(alive().length<2||!G.pl[0].alive)break;
      let attacks=hot?2:1;
      while(attacks-->0){
        if(!G.pl[p].alive)break;
        const tg=targets(p);if(!tg.length){log(`${G.pl[p].n} saldıracak komşu bulamadı.`,p);break}
        G.turn=p;setPh(hot?'Kızışma':'Savaş',`Tur ${w}${full?'':'/'+W} · sıra: ${G.pl[p].n}`);
        let h;
        if(p===0){h=await pickRegion(tg,'Saldırı sırası sende','Sarı çizgili düşman bölgelerinden birini seç. Başkenti düşürmek için üç kulesini de yıkman gerekir.',{attack:1});if(G.dbl){G.dbl=false;attacks++}}
        else{refresh(tg,'tg');idle(`${G.pl[p].n} saldırı hazırlıyor…`,'');await sleep(700);h=botTarget(p,tg)}
        if(stopped(g))return;
        await duel(p,h,g);if(stopped(g))return;
        if(alive().length<2||!G.pl[0].alive)break;
      }
      G.turn=-1;
    }
    if(alive().length<2||!G.pl[0].alive)break;
    // süreli modlarda maç tam ısınmışken bitmesin: uzatma teklifi
    if(w===W&&!full&&!G.ext){
      const more=await choice('Maç bitmek üzere',`Puanın ${score(0)}. İstersen tek filo kalana kadar devam edebilirsin.`,[['go','Savaşa devam et','p'],['end','Maçı bitir','ghost']]);if(stopped(g))return;
      if(more==='go'){G.ext=1;W=w+6}
    }
  }
  if(!stopped(g))end();
}
async function duel(a,h,g){
  const d=G.owner[h],isCap=G.pl[d].cap===h,R=G.M.regs;
  const dist=x=>Math.hypot(R[x].lx-R[h].lx,R[x].ly-R[h].ly);
  const from=R[h].nb.filter(n=>G.owner[n]===a).sort((x,y)=>dist(x)-dist(y))[0];
  refresh([h],'tg');const rm=from!=null?arrow(from,h,a):()=>{};KA.sfx.hit();
  log(`${G.pl[a].n}, ${G.pl[d].n} filosunun ${isCap?'başkentine':R[h].name+' bölgesine'} saldırıyor!`,a);
  const spectate=a!==0&&d!==0&&G.pl[0].alive;
  const lab=a===0?'Saldırı düellosu · rakipten hızlı ve doğru ol':d===0?'Savunma düellosu · bölgeni koru':'Seyirci sorusu · bilirsen +50 puan';
  const {out}=await ask(makeQ('mc'),[a,d],{duel:{a,d,cap:isCap},spectate,defend:d===0,label:lab});
  rm();if(stopped(g))return;
  if(spectate&&out[0]&&out[0].ok){G.pl[0].bonus+=50;G.stats.spec++;floatAt(G.pl[0].cap,'+50 seyirci','g')}
  const A=out[a],D=out[d],win=A.ok&&(!D.ok||A.t<D.t);
  if(win){
    if(d===0&&G.shield){G.shield=false;floatAt(h,'Kalkan!','g');log('Kalkanın saldırıyı durdurdu.',0);KA.sfx.ok()}
    else if(isCap){
      G.pl[d].tw--;const b=$('#board');b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');KA.sfx.hit();floatAt(h,'−1 kule','r');
      if(G.pl[d].tw<=0){
        G.pl[d].alive=0;own(d).forEach(r=>{G.owner[r]=a});if(a===0)G.stats.razed++;if(d===0)G.stats.lost++;
        refresh();await banner(`${G.pl[d].n} düştü!`,`Bütün toprakları ${G.pl[a].n} filosuna geçti`,1800);
        log(`${G.pl[a].n} başkenti düşürdü, ${G.pl[d].n} oyundan çıktı.`,a);
      }else log(`${G.pl[d].n} başkentinin bir kulesi yıkıldı (${G.pl[d].tw} kule kaldı).`,a);
    }else{if(a===0)G.stats.caps++;if(d===0)G.stats.lost++;claim(a,h);log(`${G.pl[a].n} ${R[h].name} bölgesini fethetti.`,a)}
  }else{
    if(D.ok){G.val[h]+=100;if(d===0)G.stats.def++;floatAt(h,'+100 savunma',d===0?'g':'');log(`${G.pl[d].n} ${R[h].name} bölgesini savundu, değeri arttı.`,d);
      // karşı saldırı: saldıran yanıldıysa, savunan saldırının geldiği bölgeyi alır
      if(!A.ok&&from!=null&&G.owner[from]===a&&G.pl[a].cap!==from){await sleep(450);if(stopped(g))return;const rm2=arrow(h,from,d);KA.sfx.hit();await sleep(600);rm2();if(stopped(g))return;claim(d,from);if(d===0)G.stats.caps++;if(a===0)G.stats.lost++;floatAt(from,'Karşı saldırı!',d===0?'g':'r');log(`Karşı saldırı! ${G.pl[d].n}, ${R[from].name} bölgesini aldı.`,d)}}
    else log('İki taraf da bilemedi, sınırlar değişmedi.',-1);
  }
  G.shield=false;refresh();await sleep(500);
}
function end(){
  KA.closeLookup();document.body.classList.remove('ingame');
  const order=[0,1,2].sort((a,b)=>score(b)-score(a)),won=order[0]===0,my=score(0),st=G.stats;
  const medals=[];
  if(won)medals.push(['crown','Takımadanın Hâkimi']);
  if(st.tot>=8&&st.ok===st.tot)medals.push(['star','Kusursuz']);
  if(st.best>=5)medals.push(['flame','Seri Ustası']);
  if(st.razed)medals.push(['sword','Kale Yıkan']);
  if(st.def>=2)medals.push(['shield','Demir Duvar']);
  if(st.spec>=2)medals.push(['spark','Keskin Gözlemci']);
  if((st.rev||0)>=2)medals.push(['reset','Ders Çıkaran']);
  const xp=Math.max(8,Math.round(my/60))+(won?30:0)+medals.length*8;
  const before=rankOf(REC.xp);
  REC.games++;if(won)REC.wins++;REC.best=Math.max(REC.best,my);REC.xp+=xp;REC.streak=Math.max(REC.streak||0,st.best);if(CFG.mode==='daily')REC.daily[today()]=Math.max(REC.daily[today()]||0,my);KA.store.set('ka_fetih',REC);
  const after=rankOf(REC.xp);KA.addXp(xp);
  won?KA.sfx.win():KA.sfx.bad();if(won)confetti();
  const missed=[...new Map(G.missed.map(x=>[x.en,x])).values()];
  const hgt=[132,104,86],acc=st.tot?Math.round(st.ok/st.tot*100):0;
  $('#main').innerHTML=`<section class="card end"><span class="eyebrow">${esc(MODES[CFG.mode].n)} · ${esc(DIFF[CFG.diff].n)}</span><h1>${won?(alive().length<2?'Bütün harita senin!':'Takımadanın hâkimi sensin!'):!G.pl[0].alive?'Başkentin düştü':order[1]===0?'İkinci oldun, az kaldı':'Bu sefer olmadı'}</h1>
  <p class="mut" style="margin:0">${my} puan · +${xp} XP${after.i>before.i?` · <b style="color:var(--acc-tx)">Yeni rütbe: ${esc(after.n)}</b>`:` · Rütben: ${esc(after.n)}`}</p>
  <div class="podium">${[order[1],order[0],order[2]].map((i,k)=>`<div style="background:${col(i)};min-height:${hgt[[1,0,2][k]]}px">${emblem(i,1)}<b>${score(i)}</b><small>${['2.','1.','3.'][k]} · ${esc(G.pl[i].n)}</small></div>`).join('')}</div>
  ${medals.length?`<div class="medals">${medals.map(([i,n],k)=>`<span class="medal" style="animation-delay:${k*.12}s"><i>${ic(i)}</i>${esc(n)}</span>`).join('')}</div>`:''}
  <div class="tiles"><div><b>%${acc}</b><span>${st.ok}/${st.tot} doğru</span></div><div><b>${st.best}</b><span>en uzun seri</span></div><div><b>${st.caps+st.razed}</b><span>fetih</span></div><div><b>${st.def}</b><span>savunma</span></div></div>
  <div class="row" style="justify-content:center"><button class="btn btn-p btn-lg" data-a="start" id="again">${ic('reset')}Rövanş</button><button class="btn btn-ghost btn-lg" data-a="setup">Ayarlar</button><a class="btn btn-ghost btn-lg" href="./">Ana sayfa</a></div>
  ${missed.length?`<div class="missed" id="drill"><h3 style="margin:0 0 4px">Savaş talimi</h3><p class="mut" style="margin:0 0 10px;font-size:14px">Bu maçta ${missed.length} kelime kaçırdın${G.learned.length?`, ${G.learned.length} tanesini rövanşta bildin`:''}. Hepsini bir kez daha dene: her doğru +3 XP.</p><button class="btn btn-acc" data-a="drill">${ic('sword')}Talime başla</button>${missed.map(x=>`<div><button class="ka-icon-btn" data-say="${esc(head(x))}" aria-label="Dinle">${ic('sound')}</button><b>${esc(head(x))}</b><span class="mut grow">${esc(x.tr)}</span><button class="btn btn-ghost btn-sm" data-add="${esc(x.en)}">${ic('plus')}Listeme ekle</button></div>`).join('')}</div>`:''}</section>`;
  LASTITEMS=G.items;LASTMISS=missed;G=null;scrollTo(0,0);
}
let LASTITEMS=[],LASTMISS=[],DR=null;
function drill(){
  const box=$('#drill');if(!box)return;
  if(!DR)DR={q:shuf(LASTMISS),ok:0,n:LASTMISS.length};
  if(!DR.q.length){box.innerHTML=`<h3 style="margin:0 0 4px">Talim bitti</h3><p class="mut" style="margin:0">${DR.ok}/${DR.n} kelimeyi ilk denemede bildin. Yanlış yaptıkların yeniden soruldu; artık hepsini gördün.</p>`;KA.sfx.win();DR=null;return}
  const x=DR.q[0],pool=LASTITEMS.filter(o=>o!==x&&o.tr&&o.tr!==x.tr),opts=shuf([x.tr,...shuf(pool).slice(0,3).map(o=>o.tr)]);
  box.innerHTML=`<h3 style="margin:0 0 4px">Savaş talimi · ${DR.q.length} kelime kaldı</h3><div class="qw" style="margin:10px 0">${esc(head(x))}</div><div class="qo">${opts.map((t,i)=>`<button data-dr="${i}"><kbd>${i+1}</kbd><span>${esc(t)}</span></button>`).join('')}</div><div id="drfb"></div>`;
  box.querySelectorAll('[data-dr]').forEach(b=>b.onclick=()=>{const ok=opts[+b.dataset.dr]===x.tr;box.querySelectorAll('[data-dr]').forEach((o,i)=>{o.disabled=true;if(opts[i]===x.tr)o.classList.add('ok');else if(o===b)o.classList.add('no')});
    DR.q.shift();if(ok){if(!x._r)DR.ok++;KA.sfx.ok();KA.addXp(3)}else{x._r=1;KA.sfx.bad();DR.q.push(x)}
    $('#drfb').innerHTML=`<div class="learn"><b>${esc(head(x))}</b> — ${esc(x.tr)}${x.s?`<div class="ex">${esc(x.s)}</div>`:''}</div><button class="btn btn-p" id="drn" style="margin-top:10px">Devam ${ic('arrow')}</button>`;KA.speak(head(x));$('#drn').onclick=drill;$('#drn').focus({preventScroll:true})});
}
function confetti(){const c=document.createElement('div');c.className='conf';const C=['#0f766e','#14b8a6','#fbbf24','#f59e0b','#c0392b'];for(let i=0;i<80;i++){const s=document.createElement('i');s.style.left=Math.random()*100+'%';s.style.background=C[i%5];s.style.animationDelay=Math.random()*.8+'s';c.appendChild(s)}document.body.appendChild(c);setTimeout(()=>c.remove(),3800)}

/* ---------- Kurulum ekranı ---------- */
function setup(){
  G=null;document.body.classList.remove('ingame');
  const packs=KA.listPacks().filter(p=>(p.items||[]).filter(x=>x.tr).length>=8);
  if(!CFG.pack||!packs.find(p=>p.id===CFG.pack))CFG.pack=(packs.find(p=>p.id===KA.activeId())||packs[0]||{}).id||'';
  const R=rankOf(REC.xp),pct=Math.min(100,Math.round((REC.xp-R.lo)/(R.hi-R.lo)*100));
  const M=genMap(CFG.mode==='daily'?seeded(daySeed()+11):Math.random);
  $('#main').innerHTML=`<div class="setup">
  <section class="card hero"><div class="hero-map" id="pv">${M?mapSVG(M):''}</div>
    <div class="hero-txt"><span class="eyebrow">Strateji · kelime · hız</span><h1>Takımada</h1><p>Kelimelerin senin filon. Her maçta yeni bir Akdeniz haritası kurulur: hızlı cevaplarla toprak kap, jokerlerini doğru anda kullan, rakip başkentlerin kulelerini tek tek yık.</p></div>
    <div class="steps"><div><b>${ic('flag')}Yayılma</b>Herkes aynı soruyu cevaplar. En hızlı doğru 2, ikinci 1 bölge alır.</div><div><b>${ic('sword')}Düello</b>Komşu düşmana saldır. Hızlı ve doğru olan bölgeyi kazanır.</div><div><b>${ic('shield')}Jokerler</b>Yarı yarıya, Kalkan ve Çift saldırı. Her 3'lü seri yeni joker verir.</div><div><b>${ic('crown')}Başkent</b>3 kuleyi yıkan, o filonun bütün topraklarını alır.</div><div><b>${ic('reset')}Rövanş</b>Kaçırdığın kelime birkaç soru sonra geri gelir; bilirsen +100 puan.</div></div>
    <div class="rankcard">${emblem(0)}<div class="rk"><span class="eyebrow" style="margin:0">Rütben</span><b>${esc(R.n)}</b><div class="xpbar"><i style="width:${pct}%"></i></div><div class="recs"><span>${REC.xp} XP${R.next!=='—'?` · ${esc(R.next)} için ${R.hi-REC.xp} XP`:''}</span></div></div>
      <div class="recs" style="flex-direction:column;gap:2px;text-align:right"><span><b>${REC.games}</b> maç</span><span><b>${REC.games?Math.round(REC.wins/REC.games*100)+'%':'—'}</b> galibiyet</span><span><b>${REC.best}</b> en iyi</span></div></div>
  </section>
  <section class="card cfg">
    <div><h3>Oyun modu</h3><div class="opts3">${Object.entries(MODES).map(([k,m])=>`<button class="choice ${CFG.mode===k?'on':''}" data-gm="${k}"><b>${ic(m.ic)}${m.n}</b><span>${m.d}${k==='daily'&&REC.daily[today()]!=null?` · bugün: ${REC.daily[today()]}`:''}</span></button>`).join('')}</div></div>
    <div><h3>Rakip seviyesi</h3><div class="opts3">${Object.entries(DIFF).map(([k,m])=>`<button class="choice ${CFG.diff===k?'on':''}" data-diff="${k}"><b>${m.n}</b><span>${m.d} · ${m.lim} sn</span></button>`).join('')}</div></div>
    <div><h3>Kelimeler</h3>${CFG.mode==='daily'?'<p class="mut" style="margin:0;font-size:14px">Günün Fethi herkes için aynı harita ve akademik kelimelerle oynanır.</p>':packs.length?`<select class="select" id="pk" aria-label="Kelime listesi">${packs.map(p=>`<option value="${esc(p.id)}" ${p.id===CFG.pack?'selected':''}>${esc(p.name)} · ${(p.items||[]).filter(x=>x.tr).length} kelime</option>`).join('')}</select>`:'<p class="mut" style="margin:0;font-size:14px">Henüz en az 8 anlamlı kelimesi olan bir listen yok; hazır akademik kelimelerle oynayacaksın. <a href="./">Liste oluştur</a></p>'}</div>
    <div><h3>Filolar</h3><div class="row" style="gap:12px">${PL.map((p,i)=>`<span class="row" style="gap:6px;font-weight:800;font-size:13.5px;flex-wrap:nowrap"><span style="width:22px;height:25px;display:inline-flex">${emblem(i)}</span>${esc(p.n)}</span>`).join('')}</div></div>
    <button class="btn btn-p btn-lg startbtn" data-a="start">${ic('anchor')}Denize açıl</button>
  </section></div>`;
  if(M){const pv=$('#pv svg');M.caps.forEach((r,i)=>{pv.querySelector(`.rg[data-r="${r}"]`).classList.add('o'+i);const C=M.regs[r];pv.querySelector('.lbs').insertAdjacentHTML('beforeend',castle(C.lx,C.ly+4,'#fff'))});
    pv.querySelector('.lbs').insertAdjacentHTML('beforeend',M.regs.filter(r=>!M.caps.includes(r.i)).map(r=>`<text class="lb lbn" x="${f1(r.lx)}" y="${f1(r.ly+3)}">${esc(r.name)}</text>`).join(''))}
}

/* ---------- Olaylar ---------- */
document.addEventListener('click',e=>{
  const t=e.target;
  const m=t.closest('[data-gm]');if(m&&!G){CFG.mode=m.dataset.gm;KA.store.set('ka_fetih_cfg',CFG);setup();return}
  const d=t.closest('[data-diff]');if(d&&!G){CFG.diff=d.dataset.diff;KA.store.set('ka_fetih_cfg',CFG);setup();return}
  const a=t.closest('[data-a]');if(a){const k=a.dataset.a;if(k==='start'){DR=null;newGame();scrollTo(0,0)}else if(k==='drill'){DR=null;drill()}else if(k==='setup')setup();else if(k==='quit'){if(confirm('Oyundan çıkılsın mı? Bu maç kaydedilmez.'))setup()}return}
  const ad=t.closest('[data-add]');if(ad){const src=(G?G.items:LASTITEMS).concat(words());const x=src.find(o=>o.en===ad.dataset.add);if(x){const r=KA.addUnknown(x.en,x.tr,{s:x.s||'',st:x.st||'',syn:x.syn||[]});KA.toast(r==='var'?'Bu kelime zaten listende.':'“Bilmediklerim” listesine eklendi.');ad.disabled=true}return}
  const s=t.closest('[data-say]');if(s)KA.speak(s.dataset.say);
});
document.addEventListener('change',e=>{if(e.target.id==='pk'){CFG.pack=e.target.value;KA.store.set('ka_fetih_cfg',CFG)}});
document.addEventListener('keydown',e=>{if(!G||!G.key||e.metaKey||e.ctrlKey)return;if(e.target.matches&&e.target.matches('input')&&e.key!=='Enter')return;G.key(e)});

setup();
})();
