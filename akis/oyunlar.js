/* Pharos · AKIŞ · Oyun Salonu — oyunlar aynı; giriş ve görsel dil Akış ile */
(function(){
'use strict';
const {$,esc}=KA,ic=KA.ic;
const sh=a=>a.slice().sort(()=>Math.random()-.5);
const best=(k,v)=>{let o={};try{o=JSON.parse(localStorage.getItem('ka_gbest')||'{}')}catch(e){}if(v!=null&&(o[k]==null||v>o[k])){o[k]=v;try{localStorage.setItem('ka_gbest',JSON.stringify(o))}catch(e){}return true}return v==null?o[k]:false};
const heart='<path d="M12 21s-7.5-4.6-9.5-9.3C1 8 3.2 4.5 6.8 4.5c2.1 0 3.6 1.1 5.2 3 1.6-1.9 3.1-3 5.2-3 3.6 0 5.8 3.5 4.3 7.2C19.5 16.4 12 21 12 21z"/>';
const conf=el=>{if(!el||!KA.confetti)return;const r=el.getBoundingClientRect();KA.confetti(r.left+r.width/2,r.top+r.height/3,30,Math.PI)};
/* ---------- veri ---------- */
const DEFW=[['significant','önemli','important'],['evidence','kanıt','proof'],['decline','düşüş','decrease'],['crucial','kritik','vital'],['assume','varsaymak','suppose'],['retain','korumak, tutmak','keep'],['enhance','geliştirmek','improve'],['scarce','kıt','rare'],['reluctant','isteksiz','unwilling'],['undermine','baltalamak','weaken'],['prevalent','yaygın','widespread'],['acquire','edinmek','obtain'],['sufficient','yeterli','enough'],['beneficial','faydalı','helpful'],['consequence','sonuç','result'],['thorough','kapsamlı','complete'],['hypothesis','hipotez','theory'],['determine','belirlemek','decide'],['wealthy','varlıklı','rich'],['achieve','başarmak','accomplish'],['approach','yaklaşım','method'],['obvious','apaçık','clear'],['constant','sürekli','continuous'],['rapid','hızlı','fast']];
let W=DEFW;
const hasSyn=()=>W.filter(x=>x[2]).length>=4;

/* ---------- HUB ---------- */
const ART={
mimar:`<svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice"><rect width="300" height="150" fill="#0f766e" opacity=".12"/><path d="M0 132h300" stroke="var(--ink2)" stroke-width="4" opacity=".5"/><g fill="#0f766e"><rect x="40" y="62" width="44" height="70" rx="4" opacity=".55"/><rect x="96" y="30" width="56" height="102" rx="4"/><rect x="164" y="48" width="40" height="84" rx="4" opacity=".7"/><rect x="216" y="78" width="46" height="54" rx="4" opacity=".45"/></g><g fill="#fff" opacity=".75"><rect x="106" y="42" width="12" height="8"/><rect x="130" y="42" width="12" height="8"/><rect x="106" y="60" width="12" height="8"/><rect x="130" y="60" width="12" height="8"/><rect x="106" y="78" width="12" height="8"/><rect x="130" y="78" width="12" height="8"/></g><path d="M118 30V14h22l6 8" fill="none" stroke="var(--acc2)" stroke-width="4" stroke-linecap="round"/><rect x="138" y="96" width="34" height="22" rx="4" fill="var(--acc2)" transform="rotate(-8 155 107)"/></svg>`,
sempo:`<svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice"><rect width="300" height="150" fill="#6d28d9" opacity=".12"/><rect x="20" y="104" width="260" height="14" rx="4" fill="#6d28d9" opacity=".5"/><g fill="#6d28d9">${[50,110,170,230].map((x,i)=>`<circle cx="${x}" cy="62" r="17" opacity="${.5+i*.12}"/><rect x="${x-20}" y="80" width="40" height="26" rx="10" opacity="${.5+i*.12}"/>`).join('')}</g><g stroke="var(--acc2)" stroke-width="4" stroke-linecap="round"><path d="M150 18v18"/><circle cx="150" cy="14" r="7" fill="var(--acc2)"/></g><path d="M196 22h70v26h-50l-12 10v-10h-8z" fill="#fff" stroke="#6d28d9" stroke-width="3"/><path d="M208 31h46M208 39h30" stroke="#6d28d9" stroke-width="3"/></svg>`,
tuzak:`<svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice"><rect width="300" height="150" fill="#b91c1c" opacity=".08"/><path d="M118 26h36v34l26 54a10 10 0 0 1-9 14H101a10 10 0 0 1-9-14l26-54z" fill="#fff" stroke="#b91c1c" stroke-width="5"/><path d="M104 96h64l10 20a6 6 0 0 1-5 9H99a6 6 0 0 1-5-9z" fill="#b91c1c" opacity=".55"/><circle cx="128" cy="104" r="5" fill="#fff"/><circle cx="146" cy="112" r="4" fill="#fff"/><g fill="#b91c1c">${[0,1,2,3,4].map(i=>`<rect x="${196+i*18}" y="${70-i*8}" width="12" height="${60+i*8}" rx="3" opacity="${.3+i*.14}"/>`).join('')}</g></svg>`,
radar:`<svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice"><rect width="300" height="150" fill="#1d4ed8" opacity=".1"/><g fill="none" stroke="#1d4ed8" stroke-width="3" opacity=".5"><circle cx="150" cy="80" r="22"/><circle cx="150" cy="80" r="44"/><circle cx="150" cy="80" r="66"/></g><path d="M150 80L208 46A66 66 0 0 1 216 80z" fill="#1d4ed8" opacity=".35"/><path d="M150 80L208 46" stroke="#1d4ed8" stroke-width="4"/><circle cx="190" cy="60" r="6" fill="var(--acc2)"/><circle cx="112" cy="104" r="4" fill="#1d4ed8"/><circle cx="176" cy="118" r="4" fill="#1d4ed8"/></svg>`,
butce:`<svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice"><rect width="300" height="150" fill="#a16207" opacity=".1"/><g>${[0,1,2,3,4,5].map(i=>`<ellipse cx="${84+i*26}" cy="${112-i*4}" rx="15" ry="6" fill="#a16207" opacity="${.35+i*.1}"/>`).join('')}</g>${[0,1,2,3].map(i=>`<rect x="${70+i*42}" y="34" width="34" height="22" rx="6" fill="#fff" stroke="#a16207" stroke-width="3"/>`).join('')}<circle cx="232" cy="96" r="22" fill="var(--acc2)"/><text x="232" y="103" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">6</text></svg>`,
ravenwood:"<svg viewBox=\"0 0 300 150\" preserveAspectRatio=\"xMidYMid slice\"><defs><radialGradient id=\"rwg\" cx=\"50%\" cy=\"0%\" r=\"90%\"><stop offset=\"0\" stop-color=\"#173a2e\"/><stop offset=\"1\" stop-color=\"#11151C\"/></radialGradient></defs><rect width=\"300\" height=\"150\" fill=\"url(#rwg)\"/><g fill=\"#0a1210\"><path d=\"M30 150V70l20-20 20 20v80z\"/><path d=\"M230 150V60l18-22 18 22v90z\"/><rect x=\"80\" y=\"80\" width=\"140\" height=\"70\"/><path d=\"M80 80l70-34 70 34z\"/></g><g fill=\"#D4AF37\" opacity=\".85\"><rect x=\"96\" y=\"96\" width=\"10\" height=\"16\"/><rect x=\"128\" y=\"96\" width=\"10\" height=\"16\"/><rect x=\"162\" y=\"96\" width=\"10\" height=\"16\" opacity=\".3\"/><rect x=\"194\" y=\"96\" width=\"10\" height=\"16\"/><rect x=\"244\" y=\"74\" width=\"8\" height=\"12\"/></g><circle cx=\"262\" cy=\"26\" r=\"12\" fill=\"#F4EFE6\" opacity=\".85\"/><g transform=\"translate(118 18) rotate(-8)\"><rect width=\"70\" height=\"40\" rx=\"3\" fill=\"#F4EFE6\"/><text x=\"35\" y=\"25\" text-anchor=\"middle\" font-family=\"Cinzel,serif\" font-weight=\"900\" font-size=\"11\" fill=\"#9B1B30\">EXPOSED</text><rect x=\"6\" y=\"12\" width=\"58\" height=\"18\" fill=\"none\" stroke=\"#9B1B30\" stroke-width=\"2\"/></g></svg>",
fetih:`<svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice"><rect width="300" height="150" fill="var(--sea)" opacity=".6"/><path d="M40 112c14-26 50-30 66-8 10-16 34-18 44-2" fill="var(--p)" opacity=".55"/><path d="M150 120c12-22 44-26 60-4 8-10 24-10 32 0" fill="var(--p)" opacity=".85"/><path d="M196 52c8-14 28-16 38-4" fill="var(--p)" opacity=".4"/><circle cx="212" cy="98" r="7" fill="var(--acc)"/><path d="M212 98V70l16 8-16 8" fill="none" stroke="var(--acc2)" stroke-width="4" stroke-linejoin="round"/><path d="M0 132c25-8 50-8 75 0s50 8 75 0 50-8 75 0 50 8 75 0V150H0Z" fill="var(--p)" opacity=".25"/></svg>`,
halat:`<svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice"><path d="M0 128h300" stroke="var(--line2)" stroke-width="3"/><path d="M40 86 Q150 96 260 86" fill="none" stroke="#a16207" stroke-width="6" stroke-linecap="round"/><path d="M150 112v-50" stroke="var(--bad)" stroke-width="3" stroke-dasharray="5 5"/><circle cx="150" cy="91" r="7" fill="var(--bad)"/><g stroke="var(--p)" stroke-width="8" stroke-linecap="round" fill="none"><path d="M52 64l12 30M64 94l-14 30M64 94l12 30M58 76l20 12"/></g><circle cx="48" cy="52" r="12" fill="var(--p)"/><g stroke="var(--acc2)" stroke-width="8" stroke-linecap="round" fill="none"><path d="M248 64l-12 30M236 94l14 30M236 94l-12 30M242 76l-20 12"/></g><circle cx="252" cy="52" r="12" fill="var(--acc2)"/></svg>`,
makas:`<svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid meet"><g fill="none" stroke="var(--p)" stroke-width="7" stroke-linecap="round" opacity=".55"><path d="M0 80h110c50 0 60-50 110-50h80"/><path d="M110 80h190"/><path d="M110 80c50 0 60 45 110 45h80"/></g><rect x="40" y="62" width="58" height="30" rx="8" fill="var(--p)"/><rect x="50" y="68" width="14" height="10" rx="3" fill="var(--p-ink)"/><rect x="70" y="68" width="14" height="10" rx="3" fill="var(--p-ink)"/><rect x="84" y="52" width="10" height="12" rx="3" fill="var(--acc)"/><rect x="226" y="16" width="70" height="26" rx="8" fill="var(--card)" stroke="var(--line2)" stroke-width="2"/><text x="261" y="34" font-size="12" font-weight="800" text-anchor="middle" fill="var(--ink)" font-family="Plus Jakarta Sans">However</text><rect x="226" y="66" width="70" height="26" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2"/><text x="261" y="84" font-size="12" font-weight="800" text-anchor="middle" fill="var(--ink)" font-family="Plus Jakarta Sans">Therefore</text><rect x="226" y="112" width="70" height="26" rx="8" fill="var(--card)" stroke="var(--line2)" stroke-width="2"/><text x="261" y="130" font-size="12" font-weight="800" text-anchor="middle" fill="var(--ink)" font-family="Plus Jakarta Sans">Moreover</text></svg>`,
dava:`<svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice"><rect width="300" height="150" fill="#b7834a" opacity=".35"/><rect x="30" y="22" width="84" height="104" rx="3" fill="#fbf7ee" transform="rotate(-5 72 74)"/><g stroke="#2a2418" stroke-width="3" opacity=".35" transform="rotate(-5 72 74)"><path d="M42 46h58M42 60h50M42 74h58M42 88h40"/></g><rect x="190" y="30" width="74" height="90" rx="3" fill="#fbf7ee" transform="rotate(4 227 75)"/><circle cx="227" cy="66" r="18" fill="#7c3aed" opacity=".8"/><path d="M72 30 L227 40 L150 120 Z" fill="none" stroke="#e11d48" stroke-width="2.5"/><circle cx="72" cy="30" r="6" fill="#e11d48"/><circle cx="227" cy="40" r="6" fill="#e11d48"/><circle cx="150" cy="120" r="6" fill="#e11d48"/><rect x="118" y="92" width="64" height="40" rx="3" fill="#fff8c5" transform="rotate(-8 150 112)"/></svg>`,
avukat:"<svg viewBox=\"0 0 300 150\" preserveAspectRatio=\"xMidYMid slice\"><rect width=\"300\" height=\"150\" fill=\"#3b2614\"/><rect y=\"112\" width=\"300\" height=\"38\" fill=\"#6b4220\"/><g fill=\"none\" stroke=\"#c9a227\" stroke-width=\"4\" stroke-linecap=\"round\"><path d=\"M150 24v80M120 104h60M100 40h100\"/><path d=\"M100 40l-14 30h28zM200 40l-14 30h28z\"/></g><path d=\"M86 70a14 8 0 0 0 28 0M186 70a14 8 0 0 0 28 0\" fill=\"#c9a227\"/><rect x=\"30\" y=\"56\" width=\"50\" height=\"62\" rx=\"3\" fill=\"#fbf8f1\" transform=\"rotate(-6 55 87)\"/><g stroke=\"#6b5a3a\" stroke-width=\"2.5\" opacity=\".5\" transform=\"rotate(-6 55 87)\"><path d=\"M38 70h34M38 80h34M38 90h24\"/></g><rect x=\"226\" y=\"60\" width=\"50\" height=\"24\" rx=\"6\" fill=\"#dc2626\" transform=\"rotate(8 251 72)\"/><text x=\"251\" y=\"77\" text-anchor=\"middle\" font-family=\"Fraunces,serif\" font-weight=\"900\" font-size=\"11\" fill=\"#fff\" transform=\"rotate(8 251 72)\">İTİRAZ!</text></svg>",
lonca:"<svg viewBox=\"0 0 300 150\" preserveAspectRatio=\"xMidYMid slice\"><rect width=\"300\" height=\"150\" fill=\"#1a0f33\"/><g fill=\"#fff\" opacity=\".7\"><circle cx=\"30\" cy=\"20\" r=\"1.4\"/><circle cx=\"80\" cy=\"50\" r=\"1\"/><circle cx=\"250\" cy=\"30\" r=\"1.4\"/><circle cx=\"270\" cy=\"90\" r=\"1\"/></g><path d=\"M120 150c4-30 14-44 30-44s26 14 30 44z\" fill=\"#6d28d9\"/><ellipse cx=\"150\" cy=\"92\" rx=\"16\" ry=\"18\" fill=\"#e8b98f\"/><path d=\"M128 80 150 30 172 80z\" fill=\"#4c1d95\"/><path d=\"M122 80h56\" stroke=\"#4c1d95\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M196 140 210 86\" stroke=\"#a0773f\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"211\" cy=\"82\" r=\"8\" fill=\"#22d3ee\"/><g font-family=\"Cinzel,serif\" font-weight=\"900\" fill=\"#fde68a\" font-size=\"13\" opacity=\".9\"><text x=\"40\" y=\"100\">scarce</text><text x=\"224\" y=\"56\">thrive</text><text x=\"220\" y=\"126\">affect</text></g><g fill=\"#a78bfa\"><circle cx=\"226\" cy=\"70\" r=\"3\"/><circle cx=\"236\" cy=\"92\" r=\"2\"/></g></svg>",
ari:"<svg viewBox=\"0 0 300 150\" preserveAspectRatio=\"xMidYMid slice\"><rect width=\"300\" height=\"150\" fill=\"#0b2e31\"/><g stroke=\"rgba(94,234,212,.12)\"><path d=\"M0 30h300M0 60h300M0 90h300M0 120h300M60 0v150M120 0v150M180 0v150M240 0v150\"/></g><path d=\"M150 14v14\" stroke=\"#94a3b8\" stroke-width=\"3\"/><circle cx=\"150\" cy=\"14\" r=\"5\" fill=\"#5eead4\"/><rect x=\"106\" y=\"28\" width=\"88\" height=\"68\" rx=\"20\" fill=\"#e2e8f0\"/><rect x=\"114\" y=\"36\" width=\"72\" height=\"52\" rx=\"14\" fill=\"#0b1f24\"/><path d=\"M128 60q6-8 12 0M160 60q6-8 12 0\" stroke=\"#5eead4\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M138 74q12 8 24 0\" stroke=\"#5eead4\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><rect x=\"122\" y=\"100\" width=\"56\" height=\"40\" rx=\"12\" fill=\"#0f766e\"/><rect x=\"20\" y=\"40\" width=\"72\" height=\"48\" rx=\"8\" fill=\"#fff\"/><text x=\"56\" y=\"62\" text-anchor=\"middle\" font-family=\"Fraunces,serif\" font-weight=\"800\" font-size=\"11\" fill=\"#0f766e\">few ≠ a few</text><text x=\"56\" y=\"78\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans\" font-weight=\"700\" font-size=\"9\" fill=\"#64748b\">ders 2</text><path d=\"M210 50h60v36h-60z\" fill=\"#f59e0b\" opacity=\".9\" rx=\"6\"/><text x=\"240\" y=\"73\" text-anchor=\"middle\" font-family=\"Fraunces,serif\" font-weight=\"900\" font-size=\"18\" fill=\"#1f1300\">A+</text></svg>",
kopru:`<svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice"><rect x="0" y="118" width="300" height="32" fill="var(--p)" opacity=".3"/><rect x="0" y="80" width="56" height="70" rx="8" fill="var(--ink2)" opacity=".7"/><rect x="244" y="80" width="56" height="70" rx="8" fill="var(--ink2)" opacity=".7"/><g fill="#c2840a"><rect x="60" y="78" width="40" height="14" rx="3"/><rect x="104" y="78" width="40" height="14" rx="3"/><rect x="148" y="78" width="40" height="14" rx="3"/></g><rect x="194" y="58" width="40" height="14" rx="3" fill="#c2840a" transform="rotate(-14 214 65)"/><circle cx="30" cy="54" r="9" fill="var(--p)"/><path d="M30 63v14M30 77l-6 10M30 77l6 10M24 69h12" stroke="var(--p)" stroke-width="5" stroke-linecap="round"/></svg>`
};
const BIG=[
 ['mimar','Metin Mimarı','Karışmış bir makaleyi kat kat yeniden kur, her paragrafa görevini ver, denetimden geç. Her makale şehrine yeni bir bina ekler; şehrin büyüdükçe unvanın yükselir.',['Paragraf amacı','Paragraf ilişkisi','Metin yapısı'],'#0f766e',1],
 ['sempo','Sempozyum: Kim Ne Dedi?','Konferans muhabirisin. Dört akademisyenin görüşlerini oku; başka sözlerle söylenen iddiaları doğru kişiye bağla, tutum çıkar, haberini kelime sınırıyla yaz. Kariyerin seans seans ilerler.',['Eşleştirme','Tutum çıkarımı','I-II-III','Kısa cevap'],'#6d28d9',1],
 ['ravenwood','The Impostor: Ravenwood Files','Sahte kimlikle seçkin bir akademiye sız, kayıp ablanın izini sür. Raporlarda yalan yakala, sözleşme tuzaklarını gör, kelime kartlarıyla söz düellosu yap. Bölüm 1: 7 gün.',['Close reading','Hedging','Kart düellosu'],'#9B1B30',1],
 ['dava','Dedektif Masası','Hikâyeli davalar: İngilizce belgeleri oku, ifadelerdeki çelişkileri yakala, suçluyu kanıtlarıyla göster. İki dava açık.',['Reading','Çıkarım','Paraphrase'],'#b45309',0],
 ['ari','ARI\'yı Eğit','Öğretmen sensin: İngilizce okumayı öğrenen robot ARI\'nın hatalarını bul, ona doğru kuralı öğret. Sınavdaki başarısı senin öğretmenliğine bağlı.',['Sahte arkadaşlar','few / a few','Çıkarım'],'#0f766e',1]
];
const GAMES=[
 ['tuzak','Tuzak Laboratuvarı','Her yanlış şık bir tuzaktır. Süre işlerken şıkkı doğru tuzak türüne at; kombo yap, güçlendirici kullan, canını koru.',['Çeldirici türleri','Detay','Hız'],'#b91c1c',1],
 ['radar','Tarama Radarı','Saat işliyor: "Hangi paragraf…?" sorusunun cevabını okumadan, tarayarak bul. Hız bonusu, zaman dondurma, alan daraltma.',['Scanning','Zaman yönetimi'],'#1d4ed8',1],
 ['butce','Kelime Bütçesi','Kısa cevabı metindeki kelimelere dokunarak kur. Her kelime bir jeton: kilit bilgiyi en az kelimeyle ver.',['Kısa cevap','Kelime sınırı'],'#a16207',1],
 ['fetih','Takımada','Ada ada takımadayı fethet. Kızışma, rövanş kelimeleri ve maç sonu talimiyle.',['Kelime','Strateji'],'var(--p)',0],
 ['makas','Bağlaç Makası','Treni doğru istasyona gönder. Makası However, Therefore ya da Moreover\'a çevir; cümle o yöne akar.',['Bağlaçlar','Reading'],'var(--p)',0],
];
let VIEW='hub';
/* ---------- Kategoriler ---------- */
const CATS=[['all','Tümü'],['hikaye','Hikâyeli maceralar'],['okuma','Okuma soru tipleri'],['kelime','Kelime ve anlam'],['hiz','5 dakikada'],['sinav','Sınav provası']];
const CAT={ravenwood:['hikaye','okuma'],dava:['hikaye','okuma'],ari:['hikaye','okuma'],mimar:['hikaye','okuma'],sempo:['hikaye','okuma'],fetih:['kelime'],makas:['okuma','hiz'],tuzak:['okuma','hiz'],radar:['okuma','hiz'],butce:['okuma','hiz','kelime']};
const MINI=[
 ['k:yer','Cümle Yerleştir','Eksik cümle A, B, C, D','/akis/kamp/#yer',['okuma','hiz']],
 ['k:vaka','Vaka Dosyası','Kavramı yeni bir duruma uygula','/akis/kamp/#vaka',['okuma','hiz']],
 ['k:ana','Ana Fikir Avı','Detay tuzağına düşme','/akis/kamp/#ana',['okuma','hiz']],
 ['a:par','Paraphrase Avı','Doğru / Yanlış / Parçada yok','/akis/atolye/#par',['okuma','hiz']],
 ['a:iz','İz Sürücü','it, they, this neyi gösteriyor?','/akis/atolye/#iz',['okuma','hiz']],
 ['a:det','Bağlam Dedektifi','Bilmediğin kelimeyi cümleden çöz','/akis/atolye/#det',['kelime','okuma','hiz']],
 ['a:fam','Kelime Ailesi','analyse, analysis, analytical…','/akis/atolye/#fam',['kelime','hiz']],
 ['deneme','Sınav oluştur','Süreli, tam BUEPT reading denemesi','/akis/sinav/',['sinav']],
 ['sinavodasi','Kendi sınavını çöz','PDF sınavını yükle, optik formla puanla','/sinav.html',['sinav']]
];
const CATN=Object.fromEntries(CATS);
let FCAT='all';
function bigCard([k,n,d,sk,col,nw]){const b=best(k);return `<article class="gcard" style="--g:${col}"><div class="gart">${ART[k]}${nw?'<span class="nw">YENİ</span>':''}${b!=null?`<span class="pb">En iyi: ${b}</span>`:''}</div><div class="gbody"><div class="gcats">${(CAT[k]||[]).map(c=>`<span>${CATN[c]}</span>`).join('')}</div><h3>${n}</h3><p>${d}</p><div class="skills">${sk.map(s=>`<span>${s}</span>`).join('')}</div><button class="btn btn-p" data-go="${k}">Oyna ${ic('arrow')}</button></div></article>`}
const miniGrid=L=>`<div class="atl">${L.map(([k,n,d,h])=>`<a href="${h}"><b>${n}</b><span>${d}</span></a>`).join('')}</div>`;
function hub(){
  const has=(k,c)=>(CAT[k]||[]).includes(c);
  const sec=(t,sub,html)=>html?`<div class="ghead"><h2>${t}</h2><span>${sub}</span></div>${html}`:'';
  let body='';
  if(FCAT==='all'){
    body=sec('Hikâyeli maceralar','15–25 dakikalık, uzun soluklu oyunlar',`<div class="games big">${BIG.map(bigCard).join('')}</div>`)
     +sec('Hızlı oyunlar','3–5 dakikalık turlar',`<div class="games">${GAMES.map(bigCard).join('')}</div>`)
     +sec('Soru tipi alıştırmaları','Oyun değil, doğrudan sınav pratiği',miniGrid([['','Okuma Kampı','Cümle yerleştirme, ana fikir, paraphrase, zamir ve daha fazlası','/akis/kamp/'],['','Sınav','Süreli deneme ya da kendi PDF sınavın','/akis/sinav/']]));
  }else{
    const B=BIG.filter(g=>has(g[0],FCAT)),Q=GAMES.filter(g=>has(g[0],FCAT)),M=MINI.filter(m=>m[4].includes(FCAT));
    body=(B.length?`<div class="games big">${B.map(bigCard).join('')}</div>`:'')+(Q.length?`<div class="games">${Q.map(bigCard).join('')}</div>`:'')+(M.length?sec(B.length||Q.length?'Kısa alıştırmalar':CATN[FCAT],'Tek bir beceriye odaklı',miniGrid(M)):'');
  }
  const cnt=c=>c==='all'?BIG.length+GAMES.length+MINI.length:BIG.filter(g=>has(g[0],c)).length+GAMES.filter(g=>has(g[0],c)).length+MINI.filter(m=>m[4].includes(c)).length;
  $('#view').innerHTML=`<section class="card hub-h"><svg class="arcs" viewBox="0 0 200 200"><path d="M70 70L200 20V130Z" fill="var(--acc)" opacity=".9"/><path d="M58 190l6-110h16l6 110z" fill="currentColor"/><rect x="60" y="56" width="24" height="18" rx="3" fill="var(--acc)"/><path d="M56 56h32l-16-14z" fill="currentColor"/><path d="M0 186c20-8 40-8 60 0s40 8 60 0 40-8 60 0 30 6 40 2" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/></svg>
   <span class="eyebrow">Oyunlar</span><h1>Oyun Salonu</h1><p>Her oyun reading ve kelime becerilerinden birini çalıştırıyor. Kısa turlar, anında sonuç; hatalarını oyun sonunda tekrar listesi olarak alırsın.</p></section>

   ${body}`;
}
function head(n,extra){return `<div class="gtop"><button class="btn btn-ghost btn-sm" data-go="hub">← Oyun Salonu</button><div class="hud">${extra||''}</div></div>`}
/* ---------- HALAT ÇEKME ---------- */
const H={};
function halatIntro(){setTimeout(()=>KA.src.bar('#wsx',SRCQ.halat));
  H.diff=H.diff||1;
  $('#view').innerHTML=`<section class="card stage">${head()}<div class="center"><span class="eyebrow">Halat Çekme</span><h2 style="margin:4px 0 0;font-size:30px">Gölge'ye karşı</h2></div>
   <div class="tug">${tugSvg(0)}</div>
   <div class="howto"><div><b>Doğru cevap</b>Halat bir adım sana gelir.</div><div><b>Rakip</b>Çubuğu dolunca o çeker. Hızlı ol.</div><div><b>3'lü seri</b>Güç çekişi: iki adım birden.</div></div>
   <div id="wsx"></div><div class="diff">${[['Çaylak','4.5 sn'],['Gladyatör','3.3 sn'],['Efsane','2.4 sn']].map(([n,s],i)=>`<button data-diff="${i}" class="${H.diff===i?'on':''}">${n}<small>rakip her ${s}</small></button>`).join('')}</div>
   <div class="center"><button class="btn btn-p" id="hstart">Başla ${ic('arrow')}</button></div></section>`;
}
function tugSvg(pos){
  const off=-pos*26;
  const fig=(x,dir,cls)=>`<g class="fig ${cls}" style="transform-origin:${x}px 175px"><path class="leg" d="M${x} 140 l${-12*dir} 34 M${x} 140 l${12*dir} 34"/><path class="body" d="M${x+8*dir} 96 L${x} 140"/><path class="arm" d="M${x+6*dir} 108 L${x+34*dir} 118"/><circle class="head" cx="${x+10*dir}" cy="84" r="13"/></g>`;
  return `<svg viewBox="0 0 600 200" id="tsvg"><path d="M0 176h600" stroke="var(--line2)" stroke-width="3"/>
   <rect x="0" y="176" width="170" height="24" fill="color-mix(in srgb,var(--p) 16%,transparent)"/><rect x="430" y="176" width="170" height="24" fill="color-mix(in srgb,var(--acc) 20%,transparent)"/>
   <path d="M170 176v-22M430 176v-22" stroke="var(--line2)" stroke-width="3"/><path d="M300 186v-130" stroke="var(--mut)" stroke-width="2" stroke-dasharray="4 6"/>
   <g class="rope" id="rope" style="transform:translateX(${off}px)"><path d="M60 118 Q300 130 540 118" fill="none" stroke="#a16207" stroke-width="7" stroke-linecap="round"/><path d="M60 118 Q300 130 540 118" fill="none" stroke="#fde68a" stroke-width="2" stroke-dasharray="3 9" opacity=".7"/>
   <path d="M300 112v26" stroke="var(--bad)" stroke-width="6" stroke-linecap="round"/><circle cx="300" cy="112" r="6" fill="var(--bad)"/>
   ${fig(140,1,'me')}${fig(460,-1,'rv')}</g>
   <text x="85" y="194" font-size="12" font-weight="800" fill="var(--p)" text-anchor="middle" font-family="Plus Jakarta Sans">SEN</text><text x="515" y="194" font-size="12" font-weight="800" fill="var(--acc2)" text-anchor="middle" font-family="Plus Jakarta Sans">GÖLGE</text></svg>`;
}
function halatStart(){
  Object.assign(H,{pos:0,streak:0,best:0,ok:0,bad:0,miss:[],t0:Date.now(),botT:0,over:false,q:null,lock:false});
  H.bp=[4500,3300,2400][H.diff];
  $('#view').innerHTML=`<section class="card stage">${head('',`<span>Seri <b id="hs">0</b></span><span>Doğru <b id="hk">0</b></span>`)}
   <div class="tug" id="tug">${tugSvg(0)}</div>
   <div class="chargel"><span>Gölge çekmeye hazırlanıyor</span><span id="bpl"></span></div><div class="charge"><i id="bc"></i></div>
   <div class="qcard"><div class="ql" id="ql"></div><div class="qw" id="qw"></div></div><div class="gopts" id="go"></div></section>`;
  nextQ();let last=performance.now();
  cancelAnimationFrame(H.raf);
  const loop=now=>{if(H.over||VIEW!=='halat')return;const dt=now-last;last=now;H.botT+=dt;const p=Math.min(1,H.botT/H.bp);const bc=$('#bc');if(bc)bc.style.width=p*100+'%';
    if(p>=1){H.botT=0;move(-1,true)}H.raf=requestAnimationFrame(loop)};H.raf=requestAnimationFrame(loop);
}
function nextQ(){
  const w=W[Math.floor(Math.random()*W.length)],type=w[2]&&hasSyn()&&Math.random()<.35?'syn':Math.random()<.5?'tr':'en';
  let q;if(type==='syn')q={l:'Eş anlamlısı hangisi?',w:w[0],a:w[2],o:sh([w[2],...sh(W.filter(x=>x!==w&&x[2]&&x[2]!==w[2])).slice(0,3).map(x=>x[2])]),src:w};
  else if(type==='tr')q={l:'Anlamı ne?',w:w[0],a:w[1],o:sh([w[1],...sh(W.filter(x=>x!==w&&x[1]!==w[1])).slice(0,3).map(x=>x[1])]),src:w};
  else q={l:'İngilizcesi hangisi?',w:w[1],a:w[0],o:sh([w[0],...sh(W.filter(x=>x!==w)).slice(0,3).map(x=>x[0])]),src:w};
  H.q=q;H.lock=false;$('#ql').textContent=q.l;const qw=$('#qw');qw.textContent=q.w;qw.style.animation='none';void qw.offsetWidth;qw.style.animation='';
  $('#go').innerHTML=q.o.map((o,i)=>`<button data-ho="${i}">${esc(o)}</button>`).join('');
}
function move(d,bot){
  H.pos=Math.max(-5,Math.min(5,H.pos+d));const r=$('#rope');if(r)r.style.transform=`translateX(${-H.pos*26}px)`;
  const t=$('#tug');if(t&&!bot){t.classList.add('strain');setTimeout(()=>t.classList.remove('strain'),300)}
  if(bot)KA.sfx.bad&&KA.sfx.bad();
  if(H.pos>=5)halatEnd(true);else if(H.pos<=-5)halatEnd(false);
}
function halatPick(i,btn){
  if(H.lock||H.over)return;H.lock=true;const q=H.q,ok=q.o[i]===q.a;
  if(ok){H.streak++;H.ok++;H.best=Math.max(H.best,H.streak);btn.classList.add('ok');KA.sfx.ok();const pow=H.streak%3===0;
    if(pow){const c=document.createElement('div');c.className='combo';c.textContent='Güç çekişi!';$('#tug').appendChild(c);setTimeout(()=>c.remove(),1000)}
    H.botT=Math.max(0,H.botT-H.bp*.25);move(pow?2:1)}
  else{H.streak=0;H.bad++;btn.classList.add('no');[...$('#go').children].forEach(b=>{if(b.textContent===q.a)b.classList.add('ok')});H.miss.push(q.src);KA.sfx.bad();move(-1)}
  $('#hs').textContent=H.streak;$('#hk').textContent=H.ok;
  if(!H.over)setTimeout(()=>{if(!H.over&&VIEW==='halat')nextQ()},ok?350:1000);
}
function halatEnd(win){
  H.over=true;cancelAnimationFrame(H.raf);const sec=Math.round((Date.now()-H.t0)/1000),score=win?H.ok*10+Math.max(0,90-sec)+H.best*5:H.ok*5;const nb=best('halat',score);KA.addXp(Math.round(score/10),'oyun');
  const miss=[...new Map(H.miss.map(w=>[w[0],w])).values()];
  setTimeout(()=>{$('#view').innerHTML=`<section class="card stage">${head()}<div class="endc"><span class="eyebrow">${win?'Halat senin':'Gölge kazandı'}</span><div class="big" id="bigs">${win?'Zafer':'Bir dahaki sefere'}</div>
   <div class="mini"><span>${score} puan${nb?' · yeni rekor':''}</span><span>${H.ok} doğru · ${H.bad} yanlış</span><span>en uzun seri ${H.best}</span><span>${sec} sn</span></div>
   ${miss.length?`<div class="review"><div style="border:0;background:none;padding:0 2px;font-weight:800;color:var(--mut);font-size:13px">TEKRAR ET</div>${miss.map(w=>`<div><b>${esc(w[0])}</b><span>${esc(w[1])}${w[2]?' · '+esc(w[2]):''}</span></div>`).join('')}</div>`:'<p class="mut">Hiç hata yok.</p>'}
   <div class="row" style="gap:8px;justify-content:center"><button class="btn btn-ghost" data-go="hub">Salona dön</button><button class="btn btn-p" id="hstart">Rövanş ${ic('arrow')}</button></div></div></section>`;if(win)conf($('#bigs'))},500);
}
/* ---------- BAĞLAÇ MAKASI ---------- */
let MR=[
 {a:'The exam was extremely difficult.',b:'most students passed it.',o:['However,','Therefore,','Moreover,'],k:0,ty:['zıtlık','sonuç','ekleme'],why:'İkinci cümle beklenenin tersini söylüyor: zor sınav ama çoğu geçti. Zıtlık: However.'},
 {a:'The company lost its biggest customer.',b:'it had to close two factories.',o:['In addition,','For example,','As a result,'],k:2,ty:['ekleme','örnek','sonuç'],why:'Fabrika kapatmak, müşteri kaybının sonucu. As a result = bu yüzden.'},
 {a:'Regular exercise improves your heart health.',b:'it reduces stress.',o:['Moreover,','Nevertheless,','Therefore,'],k:0,ty:['ekleme','zıtlık','sonuç'],why:'İkinci cümle aynı yönde yeni bir fayda ekliyor. Moreover = üstelik.'},
 {a:'Some animals can survive in extreme conditions.',b:'tardigrades can live in space.',o:['However,','For instance,','Consequently,'],k:1,ty:['zıtlık','örnek','sonuç'],why:'Tardigradlar genel ifadeye somut bir örnek. For instance = örneğin.'},
 {a:'The roads were covered in ice.',b:'the school was closed for the day.',o:['Consequently,','On the other hand,','Similarly,'],k:0,ty:['sonuç','zıtlık','benzerlik'],why:'Okulun kapanması buzlanmanın sonucu. Consequently = sonuç olarak.'},
 {a:'Electric cars produce no exhaust gases.',b:'producing their batteries harms the environment.',o:['Furthermore,','On the other hand,','Thus,'],k:1,ty:['ekleme','zıtlık','sonuç'],why:'Olumlu bir özellikten sonra olumsuz bir yön geliyor: On the other hand = öte yandan.'},
 {a:'He had studied every night for a month.',b:'he felt confident before the test.',o:['Thus,','Although,','For example,'],k:0,ty:['sonuç','zıtlık','örnek'],why:'Kendine güvenmesi, çok çalışmasının sonucu. Thus = bu nedenle. "Although" cümle başında virgülle kullanılmaz.'},
 {a:'Cities produce a lot of pollution.',b:'they offer more jobs and better hospitals.',o:['Likewise,','Nevertheless,','Hence,'],k:1,ty:['benzerlik','zıtlık','sonuç'],why:'Kirliliğe rağmen şehirlerin avantajları var: Nevertheless = yine de.'}
];
const M={};
const RP=['M20 130 L200 130 C 290 130 300 46 390 46 L470 46','M20 130 L470 130','M20 130 L200 130 C 290 130 300 214 390 214 L470 214'];
function railSvg(r,pick,res){
  const ys=[46,130,214];
  const ties=[];for(let x=30;x<200;x+=22)ties.push(`<path class="tie" d="M${x} 118v24"/>`);
  return `<svg viewBox="0 0 600 260" id="rsvg">${ties.join('')}${RP.map((d,i)=>`<path class="trk ${pick===i?'on':''}" d="${d}" id="rp${i}"/>`).join('')}
   <g class="lever"><circle cx="200" cy="130" r="13" fill="var(--card)" stroke="var(--p)" stroke-width="4"/><path d="M200 130 L${pick==null?222:pick===0?218:pick===2?218:226} ${pick==null?130:pick===0?112:pick===2?148:130}" stroke="var(--p)" stroke-width="5" stroke-linecap="round"/></g>
   ${r.o.map((o,i)=>`<g class="st ${res!=null&&i===r.k?'ok':res!=null&&i===pick&&i!==r.k?'no':''}" data-mo="${i}" style="cursor:pointer"><rect x="474" y="${ys[i]-24}" width="120" height="48" rx="12"/><text x="534" y="${ys[i]-2}" ${o.length>13?'style="font-size:12px"':''}>${esc(o.replace(',',''))}</text><text class="ty" x="534" y="${ys[i]+15}">${res!=null?r.ty[i].toUpperCase():'İSTASYON'}</text></g>`).join('')}
   <g class="train" id="trn"><rect class="car" x="-26" y="-14" width="52" height="28" rx="8"/><rect class="win" x="-16" y="-8" width="12" height="9" rx="2"/><rect class="win" x="2" y="-8" width="12" height="9" rx="2"/><rect class="chim" x="18" y="-24" width="8" height="11" rx="2"/></g></svg>`;
}
function makasIntro(){setTimeout(()=>KA.src.bar('#wsx',SRCQ.makas));
  $('#view').innerHTML=`<section class="card stage">${head()}<div class="center"><span class="eyebrow">Bağlaç Makası</span><h2 style="margin:4px 0 0;font-size:30px">Treni doğru yöne gönder</h2></div>
   <div class="rail">${railSvg(MR[0],null,null)}</div>
   <div class="howto"><div><b>İki cümle</b>Arada eksik bağlaç var.</div><div><b>Makası çevir</b>İstasyona dokun, tren o raya geçsin.</div><div><b>Hız bonusu</b>Ne kadar çabuk, o kadar puan.</div></div>
   <div id="wsx"></div><div class="center"><button class="btn btn-p" id="mstart">Başla ${ic('arrow')}</button></div></section>`;
  placeTrain(0,0);
}
function placeTrain(pi,t){const p=$('#rp'+pi),tr=$('#trn');if(!p||!tr)return;const L=p.getTotalLength(),a=p.getPointAtLength(L*t),b=p.getPointAtLength(Math.min(L,L*t+1));const ang=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;tr.setAttribute('transform',`translate(${a.x} ${a.y-6}) rotate(${t>=1?0:ang})`)}
function makasStart(){Object.assign(M,{i:0,score:0,ok:0,miss:[],order:sh(MR).slice(0,6)});makasRound()}
function makasRound(){
  const r=M.order[M.i];M.pick=null;M.res=null;M.t0=performance.now();M.lim=12000;
  $('#view').innerHTML=`<section class="card stage">${head('',`<span>Tur <b>${M.i+1}/${M.order.length}</b></span><span>Puan <b id="msc">${M.score}</b></span>`)}
   <div class="tbar"><i id="mtb"></i></div>
   <div class="rsent">${esc(r.a)} <span class="cn" id="mcn">?</span> ${esc(r.b)}</div>
   <div class="rail">${railSvg(r,null,null)}</div><div class="gopts" id="mbt" style="grid-template-columns:repeat(3,1fr)">${r.o.map((o,i)=>`<button data-mo="${i}">${esc(o.replace(',',''))}</button>`).join('')}</div><div id="mex"></div></section>`;
  placeTrain(1,0);cancelAnimationFrame(M.raf);
  const tick=now=>{if(VIEW!=='makas'||M.pick!=null)return;const p=1-(now-M.t0)/M.lim;const b=$('#mtb');if(b)b.style.width=Math.max(0,p*100)+'%';if(p<=0){makasPick(-1);return}M.raf=requestAnimationFrame(tick)};M.raf=requestAnimationFrame(tick);
}
function makasPick(i){
  if(M.pick!=null)return;const r=M.order[M.i];M.pick=i;const ok=i===r.k,el=performance.now()-M.t0;
  const pts=ok?100+Math.round(Math.max(0,M.lim-el)/M.lim*100):0;M.score+=pts;if(ok)M.ok++;else M.miss.push(r);
  const pi=i<0?r.k:i;
  const box=$('.rail');box.innerHTML=railSvg(r,pi,null);placeTrain(pi,0);
  const t0=performance.now(),dur=1100;
  const run=now=>{const t=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-t,3);placeTrain(pi,e);if(t<1)requestAnimationFrame(run);else done()};requestAnimationFrame(run);
  function done(){
    box.innerHTML=railSvg(r,pi,true);placeTrain(pi,1);
    const mb=$('#mbt');if(mb)[...mb.children].forEach((x,j)=>{x.disabled=true;if(j===r.k)x.classList.add('ok');else if(j===i)x.classList.add('no')});const cn=$('#mcn');cn.textContent=r.o[r.k];cn.className='cn '+(ok?'ok':'no');ok?KA.sfx.ok():KA.sfx.bad();$('#msc').textContent=M.score;
    if(!ok){const tr=$('#trn');tr&&tr.animate([{opacity:1},{opacity:.3},{opacity:1}],{duration:300,iterations:2})}
    $('#mex').innerHTML=`<div class="rexp"><b>${ok?'+'+pts+' puan.':i<0?'Süre doldu.':'Yanlış istasyon.'}</b> ${esc(r.why)}<div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn btn-p" id="mnext">${M.i<M.order.length-1?'Sıradaki tren':'Sonuç'} ${ic('arrow')}</button></div></div>`;
  }
}
function makasEnd(){
  const nb=best('makas',M.score);KA.addXp(Math.round(M.score/20),'oyun');
  $('#view').innerHTML=`<section class="card stage">${head()}<div class="endc"><span class="eyebrow">Sefer tamamlandı</span><div class="big" id="bigs">${M.score}</div><div class="mini"><span>${M.ok} / ${M.order.length} doğru istasyon</span>${nb?'<span>yeni rekor</span>':''}</div>
   ${M.miss.length?`<div class="review"><div style="border:0;background:none;padding:0 2px;font-weight:800;color:var(--mut);font-size:13px">KAÇIRDIKLARIN</div>${M.miss.map(r=>`<div><span>${esc(r.a)} <b>${esc(r.o[r.k])}</b> ${esc(r.b)}</span></div>`).join('')}</div>`:''}
   <div class="ctypes"><span>Zıtlık: however, nevertheless, on the other hand</span><span>Sonuç: therefore, thus, consequently, as a result</span><span>Ekleme: moreover, furthermore, in addition</span><span>Örnek: for example, for instance</span></div>
   <div class="row" style="gap:8px;justify-content:center;margin-top:16px"><button class="btn btn-ghost" data-go="hub">Salona dön</button><button class="btn btn-p" id="mstart">Yeni sefer ${ic('arrow')}</button></div></div></section>`;
  if(M.ok>=M.order.length-1)conf($('#bigs'));
}
/* ---------- CÜMLE KÖPRÜSÜ ---------- */
let KS=[
 {c:['Although','the city','is crowded,','many people','prefer','to live there.'],tr:'Şehir kalabalık olsa da birçok insan orada yaşamayı tercih ediyor.',n:'"Although" yan cümleyi başlatır; virgülden sonra ana cümle gelir.'},
 {c:['The results','of the study','were','published','in a','scientific journal.'],tr:'Çalışmanın sonuçları bilimsel bir dergide yayımlandı.',n:'Edilgen yapı: özne + were + V3 (published).'},
 {c:['Students','who sleep well','tend to','remember','more','information.'],tr:'İyi uyuyan öğrenciler daha çok bilgi hatırlama eğilimindedir.',n:'"who sleep well" özneyi tanımlar ve hemen onun arkasına gelir.'},
 {c:['It is','widely believed','that','technology','makes life','easier.'],tr:'Teknolojinin hayatı kolaylaştırdığına yaygın olarak inanılır.',n:'"It is believed that ..." akademik metinlerde çok sık geçen kalıp.'},
 {c:['Not only','did prices','rise,','but','wages','also fell.'],tr:'Fiyatlar yalnızca artmakla kalmadı, maaşlar da düştü.',n:'"Not only" başa gelince devrik yapı gelir: did prices rise.'}
];
const K={};
const walker=`<svg viewBox="0 0 30 46"><circle cx="15" cy="8" r="7" fill="var(--p)"/><path d="M15 15v15M15 30l-6 13M15 30l6 13M7 22h16" stroke="var(--p)" stroke-width="5" stroke-linecap="round" fill="none"/></svg>`;
function kopruIntro(){setTimeout(()=>KA.src.bar('#wsx',SRCQ.kopru));
  $('#view').innerHTML=`<section class="card stage">${head()}<div class="center"><span class="eyebrow">Cümle Köprüsü</span><h2 style="margin:4px 0 0;font-size:30px">Karşıya geç</h2></div>
   <div class="bridge"><div class="river"></div><div class="cliff"></div><div class="cliff r"></div><div class="planks">${'<div class="plank laid">word</div>'.repeat(3)}${'<div class="plank"></div>'.repeat(3)}</div><div class="walker">${walker}</div></div>
   <div class="howto"><div><b>Parçalar karışık</b>Her biri bir köprü tahtası.</div><div><b>Sırayla diz</b>Doğru sıradaki parça tahtayı yerine koyar.</div><div><b>3 can</b>Yanlış tahta nehre düşer, bir can gider.</div></div>
   <div id="wsx"></div><div class="center"><button class="btn btn-p" id="kstart">Başla ${ic('arrow')}</button></div></section>`;
}
function kopruStart(){Object.assign(K,{i:0,lives:3,score:0,clean:0,miss:[]});kopruRound()}
function kopruRound(){
  const s=KS[K.i];K.laid=0;K.err=false;K.pool=sh(s.c.map((t,i)=>({t,i})));
  if(K.pool.every((x,j)=>x.i===j))K.pool.reverse();
  drawKopru();
}
function drawKopru(done){
  const s=KS[K.i];
  $('#view').innerHTML=`<section class="card stage">${head('',`<span>Köprü <b>${K.i+1}/${KS.length}</b></span><span class="hearts">${[0,1,2].map(k=>`<svg viewBox="0 0 24 24" fill="currentColor" class="${k<K.lives?'':'off'}">${heart}</svg>`).join('')}</span><span>Puan <b>${K.score}</b></span>`)}
   <div class="bridge" id="br"><div class="river"></div><div class="cliff"></div><div class="cliff r"></div><div class="planks" id="pl">${s.c.map((t,j)=>`<div class="plank ${j<K.laid?'laid':''}">${j<K.laid?esc(t):''}</div>`).join('')}</div><div class="walker" id="wk">${walker}</div></div>
   <div class="chunks" id="ch">${done?'':K.pool.map((x,j)=>`<button data-kc="${j}" style="animation-delay:${j*.04}s">${esc(x.t)}</button>`).join('')}</div>
   ${done?`<div class="trn"><b>${esc(s.c.join(' '))}</b>${esc(s.tr)}<div style="margin-top:6px;font-size:13.5px;color:var(--mut)">${esc(s.n)}</div><div class="row" style="justify-content:center;margin-top:12px"><button class="btn btn-p" id="knext">${K.i<KS.length-1?'Sıradaki köprü':'Sonuç'} ${ic('arrow')}</button></div></div>`:''}</section>`;
}
function kopruPick(j,btn){
  const s=KS[K.i],x=K.pool[j];
  if(x.i===K.laid){K.laid++;K.pool.splice(j,1);KA.sfx.ok();
    const pl=$('#pl').children[K.laid-1];pl.classList.add('laid');pl.textContent=x.t;btn.remove();
    [...$('#ch').children].forEach((b,k)=>b.dataset.kc=k);
    if(K.laid===s.c.length){K.score+=K.err?50:100;if(!K.err)K.clean++;const wk=$('#wk');wk.classList.add('go');wk.style.left='86%';setTimeout(()=>{drawKopru(true);const w2=$('#wk');w2.style.transition='none';w2.style.left='86%';conf($('#br'))},1900)}}
  else{K.lives--;K.err=true;KA.sfx.bad();btn.classList.remove('no');void btn.offsetWidth;btn.classList.add('no');if(!K.miss.includes(K.i))K.miss.push(K.i);
    const br=$('#br'),pl=$('#pl').children[K.laid],r=pl.getBoundingClientRect(),R=br.getBoundingClientRect();const f=document.createElement('div');f.className='fall';f.style.left=(r.left-R.left)+'px';f.style.top=(r.top-R.top)+'px';br.appendChild(f);setTimeout(()=>f.remove(),900);
    const h=document.querySelectorAll('.hearts svg');h[K.lives]&&h[K.lives].classList.add('off');
    if(K.lives<=0)setTimeout(kopruEnd,700)}
}
function kopruEnd(){
  const nb=best('kopru',K.score),win=K.lives>0;KA.addXp(Math.round(K.score/20),'oyun');
  $('#view').innerHTML=`<section class="card stage">${head()}<div class="endc"><span class="eyebrow">${win?'Bütün köprüler kuruldu':'Canların bitti'}</span><div class="big" id="bigs">${K.score}</div><div class="mini"><span>${K.clean} hatasız köprü</span><span>${K.lives} can kaldı</span>${nb?'<span>yeni rekor</span>':''}</div>
   ${K.miss.length?`<div class="review"><div style="border:0;background:none;padding:0 2px;font-weight:800;color:var(--mut);font-size:13px">ZORLANDIĞIN YAPILAR</div>${K.miss.map(i=>`<div><span><b>${esc(KS[i].c.join(' '))}</b><br><span class="mut" style="font-size:13px">${esc(KS[i].n)}</span></span></div>`).join('')}</div>`:''}
   <div class="row" style="gap:8px;justify-content:center"><button class="btn btn-ghost" data-go="hub">Salona dön</button><button class="btn btn-p" id="kstart">Tekrar ${ic('arrow')}</button></div></div></section>`;
  if(win)conf($('#bigs'));
}
/* ---------- yönlendirme ---------- */
/* ---------- kendi kelimelerinle ---------- */
const DEMOQ={W:DEFW,MR,KS};
const QV=KA.src.V;
async function genMakas(ws){
  const sys=`Sen BUEPT hazırlığı için İngilizce öğretmenisin. "Bağlaç Makası" oyunu için soru yaz: iki cümle arasında eksik bir bağlaç (However, / Therefore, / Moreover, / For example, / As a result, / In contrast, / Similarly, / Instead, / Nevertheless, / In addition,) var.
Her soruda öğrencinin kelimelerinden en az birini kullan. Sadece JSON döndür: {"items":[{"a":"Birinci cümle.","b":"ikinci cümlenin bağlaçtan sonraki kısmı (küçük harfle başlar).","o":["3 bağlaç seçeneği, virgüllü"],"k":doğru seçeneğin sırası 0-2,"ty":["her seçeneğin türü: zıtlık|sonuç|ekleme|örnek|benzerlik|seçenek"],"why":"Türkçe kısa açıklama"}]}
Kurallar: 8 soru; seçeneklerin türleri birbirinden farklı olsun; doğru cevabın yeri karışık olsun; cümleler B1-B2, en fazla 14 kelime.`;
  return KA.src.ask(sys,ws.map(w=>w.en).join(', '),j=>{const out=[];(j.items||[]).forEach(r=>{try{const o=QV.arr(r.o,3).slice(0,3).map(String);out.push({a:QV.str(r.a),b:QV.str(r.b),o,k:QV.idx(r.k,3),ty:Array.isArray(r.ty)&&r.ty.length>=3?r.ty.slice(0,3).map(String):['','',''],why:String(r.why||'')})}catch(e){}});if(out.length<6)throw new Error('yeterli soru yok');return out});
}
async function genKopru(ws){
  const sys=`Sen BUEPT hazırlığı için İngilizce öğretmenisin. "Cümle Köprüsü" oyunu için karışık sırayla verilecek cümleler yaz. Her cümle öğrencinin kelimelerinden birini içersin ve 5-7 anlamlı parçaya (öbek) bölünsün.
Sadece JSON döndür: {"items":[{"c":["doğru sırayla öbekler"],"tr":"Türkçe çevirisi","n":"Türkçe kısa dilbilgisi notu (sıralamanın ipucu)"}]}
Kurallar: 6 cümle; öbekler birleşince tam ve doğru bir İngilizce cümle olsun; aynı öbek iki kez geçmesin; B1-B2 akademik cümleler (although, which, passive, if gibi yapılar).`;
  return KA.src.ask(sys,ws.map(w=>w.en).join(', '),j=>{const out=[];(j.items||[]).forEach(r=>{try{const c=QV.arr(r.c,4).map(x=>String(x).trim()).filter(Boolean);if(c.length<4||c.length>8||new Set(c).size!==c.length)return;out.push({c,tr:String(r.tr||''),n:String(r.n||'')})}catch(e){}});if(out.length<4)throw new Error('yeterli cümle yok');return out});
}
const SRCQ={
  halat:{game:'halat',need:40,min:8,instant:true,gen:ws=>{const it=ws.filter(x=>x.tr);return it.length>=8?it.map(x=>[x.en,x.tr,x.syn||'']):null},onData:d=>{W=d},onDemo:()=>{W=DEMOQ.W}},
  makas:{game:'makas',need:8,min:4,title:'bağlaç soruları',gen:genMakas,onData:d=>{MR=d},onDemo:()=>{MR=DEMOQ.MR}},
  kopru:{game:'kopru',need:6,min:4,title:'köprü cümleleri',gen:genKopru,onData:d=>{KS=d},onDemo:()=>{KS=DEMOQ.KS}}
};
document.addEventListener('click',e=>{const c=e.target.closest('[data-gcat]');if(!c)return;FCAT=c.dataset.gcat;try{localStorage.setItem('ka_gcat',FCAT)}catch(x){}hub();const bar=document.querySelector('.gcatbar');if(bar)bar.scrollIntoView({block:'nearest'})});
function go(v){VIEW=v;cancelAnimationFrame(H.raf);cancelAnimationFrame(M.raf);H.over=true;
  if(v==='hub')hub();else if(v==='halat')halatIntro();else if(v==='makas')makasIntro();else if(v==='kopru')kopruIntro();
  else if(['fetih','dava','ari','ravenwood'].includes(v)){location.href={fetih:'/akis/takimada/',dava:'/akis/dava/',ari:'/akis/ari/',ravenwood:'/akis/ravenwood/'}[v];return}
  else if(['mimar','sempo','tuzak','radar','butce'].includes(v)){location.href='/akis/lab/#'+v;return}
  window.scrollTo({top:0,behavior:'smooth'})}
document.addEventListener('click',e=>{
  const t=e.target,q=s=>t.closest(s);let b;
  if(b=q('[data-go]')){go(b.dataset.go);return}
  if(b=q('[data-diff]')){H.diff=+b.dataset.diff;document.querySelectorAll('[data-diff]').forEach(x=>x.classList.toggle('on',x===b));return}
  if(q('#hstart')){VIEW='halat';halatStart();return}
  if(b=q('[data-ho]')){halatPick(+b.dataset.ho,b);return}
  if(q('#mstart')){VIEW='makas';makasStart();return}
  if(b=q('[data-mo]')){if(VIEW==='makas'&&M.order&&M.pick==null&&$('#mtb'))makasPick(+b.dataset.mo);return}
  if(q('#mnext')){M.i++;M.i<M.order.length?makasRound():makasEnd();return}
  if(q('#kstart')){VIEW='kopru';kopruStart();return}
  if(b=q('[data-kc]')){kopruPick(+b.dataset.kc,b);return}
  if(q('#knext')){K.i++;K.i<KS.length?kopruRound():kopruEnd();return}
});

hub();
})();
