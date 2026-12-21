/* Pharos · AKIŞ · Ravenwood — mantık eski sayfayla aynı; kabuk ve görsel dil Akış */
(function(){
'use strict';
const $=s=>document.querySelector(s),esc=KA.esc,ic=KA.ic;
/* ================= KELİMELER VE KARTLAR =================
 k: atk (fiil saldırı) | mod (zarf/sıfat çarpan) | def (savunma) | lex (sözlük, kart değil)
 b: taban hasar, m: çarpan, f: savunma etkisi
 fit: bu fiilin doğal cevap verdiği iddia türleri (claim: iddia, data: veri, motive: niyet, trap: tuzak soru, threat: tehdit)
 cols: [doğru eşdizim, yanlış, yanlış]  fam: kelime ailesi  root: kök ipucu  def: İngilizce tanım */
const W={
 refute:{k:'atk',pos:'fiil',b:16,fit:['claim'],tr:'çürütmek',def:'to prove that a statement is wrong',col:'refute a claim',root:'re- (geri) + fute: "geri itmek"',cols:['the allegation','the evidence of','a smile'],fam:{isim:'refutation',sıfat:'irrefutable'},mods:['categorically','unequivocally','empirically']},
 undermine:{k:'atk',pos:'fiil',b:14,fit:['claim','motive'],tr:'baltalamak, zayıflatmak',def:'to make something weaker, often gradually or secretly',col:'undermine confidence',root:'under (altından) + mine (kazmak)',cols:['confidence','a holiday','the weather'],fam:{isim:'undermining'},mods:['systematically','ostensibly']},
 corroborate:{k:'atk',pos:'fiil',b:12,fit:['data'],tr:'doğrulamak, desteklemek',def:'to provide evidence that supports a statement',col:'corroborate a witness statement',root:'co- (birlikte) + robur (güç)',cols:['the account','the lie','a chair'],fam:{isim:'corroboration',sıfat:'corroborative'},mods:['independently','empirically']},
 substantiate:{k:'atk',pos:'fiil',b:15,fit:['data'],tr:'kanıtla desteklemek',def:'to show with evidence that something is true',col:'substantiate a claim with data',root:'substance (öz, madde)',cols:['the allegation with records','the colour','a breakfast'],fam:{isim:'substantiation',sıfat:'substantial'},mods:['empirically','independently']},
 contradict:{k:'atk',pos:'fiil',b:14,fit:['claim'],tr:'çelişmek, yalanlamak',def:'to say or show that something is not true',col:'directly contradict the report',root:'contra (karşı) + dict (söylemek)',cols:['the official report','the sunrise','a sandwich'],fam:{isim:'contradiction',sıfat:'contradictory'},mods:['directly','categorically']},
 discredit:{k:'atk',pos:'fiil',b:15,fit:['motive','claim'],tr:'itibarsızlaştırmak',def:'to make people stop believing someone or something',col:'discredit a witness',root:'dis- (karşıt) + credit (inanç)',cols:['a witness','a recipe','the rain'],fam:{sıfat:'discredited'},mods:['systematically','publicly']},
 scrutinize:{k:'atk',pos:'fiil',b:11,fit:['data','trap'],tr:'dikkatle incelemek',def:'to examine something very carefully',col:'scrutinize the figures',root:'scrutari (Latince: arayıp taramak)',cols:['the figures','a nap','the music loudly'],fam:{isim:'scrutiny'},mods:['rigorously','closely']},
 exacerbate:{k:'atk',pos:'fiil',b:13,fit:['motive'],tr:'kötüleştirmek, şiddetlendirmek',def:'to make a problem or bad situation worse',col:'exacerbate the crisis',root:'ex- + acerbus (acı, sert)',cols:['the crisis','the solution','the cure'],fam:{isim:'exacerbation'},mods:['needlessly','significantly']},
 rebut:{k:'atk',pos:'fiil',b:15,fit:['claim','threat'],tr:'karşı kanıtla reddetmek',def:'to argue that a statement is false, giving reasons',col:'rebut an accusation',root:'re- + buter (itmek)',cols:['an accusation','a gift','the sunshine'],fam:{isim:'rebuttal'},mods:['firmly','categorically']},
 verify:{k:'atk',pos:'fiil',b:10,fit:['data','trap'],tr:'doğruluğunu kontrol etmek',def:'to check that something is true or accurate',col:'verify the source',root:'verus (doğru)',cols:['the source','the feelings','a dream'],fam:{isim:'verification',sıfat:'verifiable'},mods:['independently','rigorously']},

 categorically:{k:'mod',pos:'zarf',m:2,tr:'kesinlikle, kayıtsız şartsız',def:'in a way that is absolute and without any doubt',col:'categorically deny',root:'category: "her kategoride"',cols:['deny','whisper','maybe'],fam:{sıfat:'categorical'},nu:'kesinlik'},
 unequivocally:{k:'mod',pos:'zarf',m:2.2,tr:'hiçbir şüpheye yer bırakmadan',def:'in a way that leaves no doubt',col:'state unequivocally',root:'un- + equi (eşit) + voc (ses): "iki anlama gelmeyen"',cols:['state','guess','hesitate'],fam:{sıfat:'unequivocal'},nu:'kesinlik'},
 empirically:{k:'mod',pos:'zarf',m:2,tr:'deneysel olarak',def:'based on observation or experiment, not theory',col:'empirically tested',root:'empeiria (Yunanca: deneyim)',cols:['tested','imagined','dreamed'],fam:{sıfat:'empirical',isim:'empiricism'},nu:'kanıt'},
 independently:{k:'mod',pos:'zarf',m:1.8,tr:'bağımsız olarak',def:'without help or influence from others',col:'independently verified',root:'in- + depend',cols:['verified','copied','ignored'],fam:{sıfat:'independent'},nu:'kanıt'},
 directly:{k:'mod',pos:'zarf',m:1.6,tr:'doğrudan',def:'without anything in between',col:'directly contradict',root:'direct',cols:['contradict','almost','perhaps'],fam:{sıfat:'direct'},nu:'kesinlik'},
 systematically:{k:'mod',pos:'zarf',m:1.8,tr:'sistemli biçimde',def:'in a planned and organised way',col:'systematically undermine',root:'system',cols:['undermine','accidentally','once'],fam:{sıfat:'systematic'},nu:'yöntem'},
 rigorously:{k:'mod',pos:'zarf',m:1.8,tr:'titizlikle',def:'very carefully and thoroughly',col:'rigorously examine',root:'rigor (sertlik)',cols:['examine','glance','skip'],fam:{sıfat:'rigorous',isim:'rigour'},nu:'yöntem'},
 ostensibly:{k:'mod',pos:'zarf',m:1.5,tr:'görünüşte, sözde',def:'apparently true, but possibly hiding the real situation',col:'ostensibly neutral',root:'ostend (göstermek): "gösterildiği kadarıyla"',cols:['neutral','definitely','proven'],fam:{sıfat:'ostensible'},nu:'şüphe'},
 fallacious:{k:'mod',pos:'sıfat',m:1.8,tr:'yanıltıcı, hatalı (mantık)',def:'based on a false idea or bad reasoning',col:'a fallacious argument',root:'fallere (aldatmak)',cols:['argument','sunset','kitten'],fam:{isim:'fallacy'},nu:'mantık'},
 publicly:{k:'mod',pos:'zarf',m:1.4,tr:'herkesin önünde',def:'in a way that everyone can see or hear',col:'publicly discredit',root:'public',cols:['discredit','secretly','privately'],fam:{sıfat:'public'},nu:'yöntem'},
 closely:{k:'mod',pos:'zarf',m:1.4,tr:'yakından',def:'carefully and in detail',col:'closely scrutinize',root:'close',cols:['scrutinize','vaguely','never'],fam:{sıfat:'close'},nu:'yöntem'},
 firmly:{k:'mod',pos:'zarf',m:1.5,tr:'kararlılıkla',def:'in a strong and determined way',col:'firmly rebut',root:'firm',cols:['rebut','weakly','sleepily'],fam:{sıfat:'firm'},nu:'kesinlik'},

 concede:{k:'def',pos:'fiil',f:'shield',v:14,tr:'kabul etmek (bir noktayı)',def:'to admit that something is true, often unwillingly',col:'concede a point',root:'con- + cedere (çekilmek)',cols:['a point','a sandwich','the sky'],fam:{isim:'concession'}},
 equivocate:{k:'def',pos:'fiil',f:'dodge',tr:'kaçamak cevap vermek',def:'to speak in an unclear way to avoid giving a direct answer',col:'equivocate under pressure',root:'equi (eşit) + voc (ses): "iki anlamlı konuşmak"',cols:['under pressure','about lunch loudly','the river'],fam:{sıfat:'equivocal',isim:'equivocation'}},
 deflect:{k:'def',pos:'fiil',f:'reflect',tr:'saptırmak, yön değiştirmek',def:'to turn something aside; to avoid criticism by directing it elsewhere',col:'deflect criticism',root:'de- + flectere (bükmek)',cols:['criticism','a compliment of','a library'],fam:{isim:'deflection'}},
 qualify:{k:'def',pos:'fiil',f:'hedge',v:8,tr:'(bir ifadeyi) sınırlandırmak',def:'to add something to a statement to make it less strong',col:'qualify a statement',root:'quality',cols:['a statement','a mountain','the colour'],fam:{isim:'qualification'}},

 irrefutable:{k:'mod',pos:'sıfat',m:3,leg:1,tr:'çürütülemez',def:'impossible to prove wrong',col:'irrefutable evidence',root:'ir- (değil) + refute',cols:['evidence','weather','music'],fam:{fiil:'refute',isim:'refutation'},nu:'kesinlik'},
 clandestine:{k:'mod',pos:'sıfat',m:2.6,leg:1,tr:'gizli, el altından',def:'done secretly, often because it is illegal',col:'a clandestine meeting',root:'clam (Latince: gizlice)',cols:['meeting','sunrise','birthday party in public'],fam:{},nu:'şüphe'},
 unprecedented:{k:'mod',pos:'sıfat',m:2.6,leg:1,tr:'eşi görülmemiş',def:'never having happened before',col:'an unprecedented scale',root:'un- + precedent (önceki örnek)',cols:['scale','yesterday','routine'],fam:{isim:'precedent'},nu:'şiddet'},
 machiavellian:{k:'mod',pos:'sıfat',m:2.8,leg:1,tr:'entrikacı, kurnaz',def:'using clever but immoral methods to get power',col:'a Machiavellian scheme',root:'Machiavelli (İtalyan düşünür)',cols:['scheme','puppy','honest mistake'],fam:{},nu:'şüphe'},

 reportedly:{k:'lex',pos:'zarf',tr:'söylendiğine göre',def:'according to what some people say',col:'reportedly expressed concerns',root:'report',cols:['expressed','proven','certain'],fam:{fiil:'report'}},
 substantially:{k:'lex',pos:'zarf',tr:'önemli ölçüde',def:'very much; a lot',col:'declined substantially',root:'substance',cols:['declined','slightly','nearly'],fam:{sıfat:'substantial'}},
 evident:{k:'lex',pos:'sıfat',tr:'açık, belli',def:'clear to see or understand',col:'it is evident that',root:'e- (dışarı) + videre (görmek)',cols:['that','of','for'],fam:{isim:'evidence',zarf:'evidently'}},
 ongoing:{k:'lex',pos:'sıfat',tr:'devam eden',def:'continuing to exist or develop',col:'ongoing research',root:'on + going',cols:['research','yesterday','finished'],fam:{}},
 cohort:{k:'lex',pos:'isim',tr:'grup, dönem (öğrenci)',def:'a group of people with a shared feature, e.g. same year',col:'first in her cohort',root:'cohors (Latince: birlik)',cols:['her cohort','her cohort of chairs','a cohort of rain'],fam:{}},
 discretion:{k:'lex',pos:'isim',tr:'takdir yetkisi',def:'the right to decide what should be done',col:'at its sole discretion',root:'discern (ayırt etmek)',cols:['sole discretion','loud discretion','blue discretion'],fam:{sıfat:'discretionary'}},
 notwithstanding:{k:'lex',pos:'edat',tr:'-e rağmen',def:'despite; without being affected by',col:'notwithstanding these benefits',root:'not + withstanding (karşı durmak)',cols:['these benefits','because','therefore'],fam:{}},
 albeit:{k:'lex',pos:'bağlaç',tr:'olsa da, -e rağmen',def:'although',col:'albeit briefly',root:'all + be + it',cols:['briefly','because','therefore'],fam:{}},
 waive:{k:'lex',pos:'fiil',tr:'(bir hakkı/şartı) kaldırmak, feragat etmek',def:'to choose not to require or use a rule or right',col:'waive the requirement',root:'waif (sahipsiz bırakmak)',cols:['the requirement','the ocean','a smile'],fam:{isim:'waiver'}},
 deem:{k:'lex',pos:'fiil',tr:'saymak, addetmek',def:'to consider something in a particular way',col:'deemed necessary',root:'doom (hüküm)',cols:['necessary','quickly','yesterday'],fam:{}},
 intrusive:{k:'lex',pos:'sıfat',tr:'istenmeden gelen, rahatsız edici',def:'unwanted and disturbing',col:'intrusive memories',root:'in- + trudere (itmek)',cols:['memories','sunshine','vacation'],fam:{fiil:'intrude',isim:'intrusion'}},
 persist:{k:'lex',pos:'fiil',tr:'sürmek, devam etmek',def:'to continue to exist',col:'symptoms persist',root:'per- + sistere (durmak)',cols:['symptoms','windows','a shelf'],fam:{sıfat:'persistent',isim:'persistence'}},
 tentative:{k:'lex',pos:'sıfat',tr:'kesin olmayan, çekingen',def:'not certain or confident',col:'tentative findings',root:'tentare (denemek)',cols:['findings','proofs','certainties'],fam:{zarf:'tentatively'}},
 condescending:{k:'lex',pos:'sıfat',tr:'küçümseyen, tepeden bakan',def:'showing that you think you are better than others',col:'a condescending tone',root:'con- + descend (aşağı inmek)',cols:['tone','sunset','table'],fam:{fiil:'condescend'}},
 premature:{k:'lex',pos:'sıfat',tr:'erken, vakitsiz',def:'happening too early',col:'premature conclusions',root:'pre- + mature (olgun)',cols:['conclusions','breakfast','grandmother'],fam:{}},
 inadvertently:{k:'lex',pos:'zarf',tr:'istemeden, farkında olmadan',def:'without intending to',col:'inadvertently revealed',root:'in- + advert (dikkat)',cols:['revealed','deliberately','planned'],fam:{sıfat:'inadvertent'}},
 retain:{k:'lex',pos:'fiil',tr:'elinde tutmak, saklamak',def:'to keep or continue to have',col:'retain records',root:'re- + tenere (tutmak)',cols:['records','a cloud','the past tense'],fam:{isim:'retention'}},
 postpone:{k:'lex',pos:'fiil',tr:'ertelemek',def:'to arrange for something to happen later',col:'postpone a meeting',root:'post (sonra) + ponere (koymak)',cols:['a meeting','a colour','the moon'],fam:{isim:'postponement'}},
 allegedly:{k:'lex',pos:'zarf',tr:'iddiaya göre',def:'used when something is said but not proven',col:'allegedly left',root:'allege (iddia etmek)',cols:['left','proved','certainly'],fam:{fiil:'allege',isim:'allegation'}},
 consequently:{k:'lex',pos:'bağlaç',tr:'sonuç olarak',def:'as a result',col:'consequently, I copied the data',root:'con- + sequi (takip etmek)',cols:['I copied the data','although','despite'],fam:{isim:'consequence'}},
 reluctantly:{k:'lex',pos:'zarf',tr:'isteksizce, gönülsüzce',def:'in a way that shows you do not want to do something',col:'reluctantly agree',root:'re- + luctari (direnmek)',cols:['agree','happily','eagerly'],fam:{sıfat:'reluctant',isim:'reluctance'}},
 identity:{k:'lex',pos:'isim',tr:'kimlik',def:'who or what a person is',col:'a fake identity',root:'idem (Latince: aynı)',cols:['a fake identity','a tall identity','a rainy identity'],fam:{fiil:'identify'}},
 brightly:{k:'lex',pos:'zarf',tr:'parlak bir şekilde, neşeyle',def:'in a cheerful or shining way',col:'smile brightly',root:'bright',cols:['smile','argue','whisper'],fam:{sıfat:'bright'}},
 evacuate:{k:'lex',pos:'fiil',tr:'tahliye etmek, boşaltmak',def:'to move people out of a dangerous place',col:'evacuate the building',root:'e- (dışarı) + vacuus (boş)',cols:['the building','a sandwich','the idea'],fam:{isim:'evacuation'}},
 oblivion:{k:'lex',pos:'isim',tr:'unutuş, unutulma',def:'the state of forgetting or being forgotten',col:'fall into oblivion',root:'oblivisci (Latince: unutmak)',cols:['fall into oblivion','paint oblivion','cook oblivion'],fam:{sıfat:'oblivious'}},
 authorise:{k:'lex',pos:'fiil',tr:'yetki vermek, onaylamak',def:'to give official permission for something',col:'authorise access',root:'author (yetke sahibi)',cols:['access','the weather','a smile'],fam:{isim:'authorisation',sıfat:'authorised'}},
 dismiss:{k:'lex',pos:'fiil',tr:'görmezden gelmek, reddetmek',def:'to decide that something is not important or not true',col:'dismiss a rumour',root:'dis- + mittere (göndermek)',cols:['a rumour','a breakfast','a colour'],fam:{isim:'dismissal'}},
 erase:{k:'lex',pos:'fiil',tr:'silmek',def:'to remove something completely so it cannot be seen or remembered',col:'erase a memory',root:'e- (dışarı) + radere (kazımak)',cols:['a memory','a mountain','a holiday'],fam:{isim:'erasure'}},
 coerce:{k:'lex',pos:'fiil',tr:'zorlamak, baskıyla yaptırmak',def:'to make someone do something by using force or threats',col:'coerce someone into silence',root:'co- + arcere (kapatıp tutmak)',cols:['someone into silence','a flower','the sunset'],fam:{isim:'coercion',sıfat:'coercive'}},
 conversely:{k:'lex',pos:'bağlaç',tr:'tersine',def:'in an opposite way',col:'conversely, my data shows',root:'con- + vertere (çevirmek)',cols:['my data shows','because of','in addition'],fam:{sıfat:'converse'}}
};
/* Güç ölçeği (Kelime Ocağı) */
const NUANCE=[
 {t:'Kanıtın gücü (zayıftan güçlüye)',w:['suggest','indicate','demonstrate','substantiate']},
 {t:'Reddetmenin sertliği (yumuşaktan serte)',w:['question','challenge','contradict','refute']},
 {t:'Emin olma derecesi (azdan çoğa)',w:['tentatively','plausibly','evidently','unequivocally']},
 {t:'Kötüleşme (hafiften ağıra)',w:['affect','complicate','exacerbate','devastate']},
 {t:'Gizlilik (açıktan gizliye)',w:['discreet','confidential','covert','clandestine']}
];
/* Başlangıç destesi */
const STARTER=['refute','contradict','verify','scrutinize','categorically','directly','concede','equivocate'];

/* ================= BÖLÜM 1: YEDİ GÜN =================
 Metinlerde {{görünen|anahtar}} işaretli kelimeler tıklanabilir akademik kelimelerdir. */
const EV={ /* kanıt kartları: p güç, tag tür */
 e_grade:{t:'Not raporu: dönem birincisi',d:'10 Ekim not raporu Elara\'yı dönem birincisi gösteriyor; "başarısı düştü" iddiasıyla çelişiyor.',p:18,tag:'claim',src:'Resmi rapor'},
 e_overclaim:{t:'"Açıkça belli ki" — kanıtsız kesinlik',d:'Rapor "söylendiğine göre" ve "görünüyordu" gibi zayıf kanıtlardan "açıkça belli ki" sonucuna atlıyor.',p:14,tag:'motive',src:'Resmi rapor'},
 e_access:{t:'Erişim kaydı çelişkisi',d:'Rapora göre laboratuvar 9 Ekim\'den beri kapalı; oysa Elara 14 Ekim 23:40\'ta oradan çıkış imzalamış.',p:20,tag:'claim',src:'Resmi rapor'},
 e_clause7:{t:'Madde 7: yazışmalara erişim',d:'Burs sözleşmesi, "kimlik doğrulama" bahanesiyle özel yazışmalarını okuma hakkı istiyor.',p:16,tag:'threat',src:'Burs sözleşmesi'},
 e_lt7:{t:'LT-7: katılımcıların %40\'ında uykusuzluk',d:'Elara\'nın defteri: LETHE projesindeki LT-7 maddesi ağır uykusuzluk yapıyor; belirtiler altı hafta sonra sürüyor.',p:22,tag:'data',src:'Elara\'nın defteri'},
 e_r17:{t:'Ham veri: Kütüphane, raf R-17',d:'Elara ham veriyi Yasaklı Arşiv\'de R-17 rafına saklamış.',p:12,tag:'data',src:'Elara\'nın defteri'},
 e_letter:{t:'Moreau\'nun mektubu: "bazı belgeler kaybolabilir"',d:'Kibar görünen mektup, araştırmayı bırakmazsan belgelerinin "kaybolabileceğini" ima ediyor.',p:15,tag:'motive',src:'Moreau\'nun mektubu'},
 e_register:{t:'Arşiv kaydı: H. Moreau, 15 Ekim 02:10',d:'R-17 rafına son erişim Elara kaybolduktan saatler sonra, Dr. Moreau\'nun kartıyla yapılmış.',p:24,tag:'data',src:'Arşiv kaydı'},
 e_gazette:{t:'Gazete: "13 Ekim\'de ailesiyle ayrıldı"',d:'Kampüs gazetesi Elara\'nın 13 Ekim\'de trenle ailesiyle gittiğini yazıyor.',p:12,tag:'claim',src:'Ravenwood Gazette'},
 e_diary:{t:'Günlük: 14 Ekim, laboratuvarda',d:'Elara 14 Ekim gecesi laboratuvarda olduğunu ve ertesi gün etik kuruluna veri sunacağını yazmış.',p:22,tag:'claim',src:'Elara\'nın günlüğü'}
};
/* Zihin Sarayı: bağlanınca aydınlanma veren üçlüler */
const EPI=[
 {id:'ep_moreau',need:['e_lt7','e_r17','e_register'],t:'Moreau, Elara\'nın kanıtlarını aldı',d:'Elara LT-7\'nin zararlarını R-17\'ye sakladı; kaybolduğu gecenin ertesinde o rafa Moreau\'nun kartıyla girildi. Moreau, Elara\'nın ne bildiğini biliyor.',card:'clandestine'},
 {id:'ep_report',need:['e_access','e_gazette','e_diary'],t:'Resmi hikâye uydurma',d:'Rapor ve gazete Elara\'nın 13 Ekim\'de gittiğini söylüyor; oysa 14 Ekim gecesi laboratuvardaydı. Tarihler, birinin onu "çoktan gitmiş" göstermek istediğini kanıtlıyor.',card:'irrefutable'},
 {id:'ep_sterling',need:['e_clause7','e_overclaim','e_letter'],t:'Dekan ve Moreau aynı dili konuşuyor',d:'Sözleşmedeki yazışma maddesi, raporun kanıtsız kesinliği ve Moreau\'nun tehdidi aynı amaca hizmet ediyor: soru soranı susturmak.',card:'machiavellian'}
];
const DAYS=[
/* ---------- 1. GÜN: YALANI YAKALA ---------- */
{n:1,place:'dekan',title:'Resmi Rapor',mode:'audit',brief:'Kaelen sana Dekanlık\'tan sızdırılmış resmi raporu getirdi. Elara\'nın notu: "Raporu dikkatli oku, yalan satırların arasında." UV büyütecinle 3 kusurlu cümleyi bul.',
 doc:{head:'OFFICE OF THE DEAN · RAVENWOOD INSTITUTE',title:'Official Statement Regarding Student E. Hale',sub:'Ref. DN-2026/114 · Confidential',
  p:[
   ['Ms. Elara Hale, a second-year scholarship student, was last seen on the evening of 14 October, when she signed out of the Moreau Laboratory at 23:40.',
    'Security footage confirms that she left the main building alone shortly afterwards.',
    'She had {{reportedly|reportedly}} expressed concerns about her workload to several classmates.'],
   ['Her academic performance had {{declined substantially|substantially}} over the autumn term.',
    'Her final grade report, issued on 10 October, lists her as first in her {{cohort|cohort}}.',
    'Dr. Helena Moreau, her supervisor, noted that Ms. Hale appeared "exhausted and withdrawn" during their last meeting.',
    'It is therefore {{evident|evident}} that she left the Institute of her own free will.'],
   ['The Institute {{categorically|categorically}} denies any connection between her departure and {{ongoing|ongoing}} research.',
    'According to the access log, no student has entered the Moreau Laboratory since 9 October, when the wing was closed for renovation.',
    'The Institute wishes Ms. Hale a full recovery and asks students to respect her privacy.']
  ]},
 targets:[
  {s:'1.0',pair:'1.1',ev:'e_grade',ty:'Çelişki',why:'"Başarısı önemli ölçüde düştü" diyor; hemen sonraki cümle onu dönem birincisi gösteriyor. İki cümle aynı anda doğru olamaz.'},
  {s:'1.3',pair:'0.2',ev:'e_overclaim',ty:'Kanıtsız kesinlik (hedging)',why:'Dayanaklar zayıf: "reportedly" (söylendiğine göre), "appeared" (görünüyordu). Rapor yine de "It is therefore evident" (açıkça belli ki) diyerek kesin sonuç çıkarıyor.'},
  {s:'2.1',pair:'0.0',ev:'e_access',ty:'Çelişki',why:'"9 Ekim\'den beri laboratuvara kimse girmedi" diyor; ilk paragrafta Elara 14 Ekim 23:40\'ta Moreau Laboratuvarı\'ndan çıkış imzalamış.'}
 ],
 lunch:['kaelen','julian'],eve:null},
/* ---------- 2. GÜN: ŞEYTANIN SÖZLEŞMESİ ---------- */
{n:2,place:'dekan',title:'Burs Sözleşmesi',mode:'contract',brief:'Dekan Sterling seni "küçük bir formalite" için ofisine çağırdı. Önünde Merit Bursu\'nun şartnamesi var. Sahte kimliğinle tuzağa düşmeden oku: Kabul et, itiraz et ya da reddet.',
 doc:{head:'RAVENWOOD MERIT BURSARY',title:'Terms and Conditions of Award',sub:'To be signed in the presence of the Dean',
  cl:[
   ['1','The Bursary covers full tuition and accommodation for the academic year, provided that the Scholar remains enrolled on a full-time basis.'],
   ['2','The Scholar shall attend no fewer than four seminars per week.'],
   ['3','Personal information supplied by the Scholar shall be kept confidential and shall not be shared with third parties.'],
   ['4','The Bursary shall not be withdrawn unless the Scholar fails to maintain an average grade of at least 70%, {{albeit|albeit}} the Committee may {{waive|waive}} this requirement in exceptional circumstances.'],
   ['5','The Scholar agrees to participate in one research study per term, the selection of which shall be made by the Committee.'],
   ['6','Any dispute arising from this agreement shall be settled by the Office of the Dean.'],
   ['7','{{Notwithstanding|notwithstanding}} Clause 3, the Institute may, at its sole {{discretion|discretion}}, request access to the Scholar\'s personal correspondence, provided that such access is {{deemed|deem}} necessary to verify the Scholar\'s identity.']
  ]},
 trap:'7',trap2:'5',
 checks:[
  {q:'Madde 4\'e göre ortalaman %68 olursa ne olur?',o:['Burs kesin olarak kesilir.','Burs kesilebilir, ama Komite bu şartı kaldırabilir.','Hiçbir şey olmaz; şart sadece %60 için geçerli.'],a:1,why:'"shall not be withdrawn unless … fails to maintain at least 70%" → %70\'in altı burs kesilebilir demek; "albeit the Committee may waive" ise Komite\'nin bu şartı kaldırabileceğini söylüyor.'},
  {q:'"provided that" (Madde 1) ne anlama gelir?',o:['…olması şartıyla','…olmasına rağmen','…olduğu için'],a:0,why:'"provided that" = "…şartıyla". Burs, tam zamanlı kayıtlı kalman şartıyla geçerli.'},
  {q:'Madde 7 neden Madde 3\'ü boşa çıkarıyor?',o:['"Notwithstanding Clause 3" diyerek gizlilik maddesine rağmen yazışmalarını okuma hakkı veriyor.','Madde 3\'ü sadece tekrar ediyor.','Madde 7 sadece kimlik kartı istiyor.'],a:0,why:'"Notwithstanding Clause 3" = "Madde 3\'e rağmen". Gizlilik sözü verip aynı belgenin sonunda geri alıyor; üstelik "sole discretion" ile kararı tamamen Enstitü\'ye bırakıyor.'}
 ],
 lunch:['sera','kaelen'],eve:null},
/* ---------- 3. GÜN: YANMIŞ EL YAZMASI ---------- */
{n:3,place:'lab',title:'Yanmış Defter',mode:'redacted',brief:'Biyokimya kanadındaki çöp yakma fırınının yanında Elara\'nın yarısı yanmış laboratuvar defterini buldun. Karalanan yerlere doğru geçiş ifadelerini yerleştir; mantık akışı kurulunca mühür kırılacak.',
 doc:{head:'LAB NOTEBOOK · E.H. · PROJECT LETHE',title:'Trial LT-7, Phase II — personal notes',sub:'(partially burnt)',
  p:[
   'Phase II results looked promising at first. [[1]] participants reported fewer {{intrusive|intrusive}} memories after only three doses, which is exactly what the sponsors wanted to see.',
   '[[2]] these benefits, 40% of participants developed severe insomnia within a week. Dr. M. describes this as a minor, temporary side effect. [[3]], my own follow-up interviews show that the symptoms {{persist|persist}} six weeks after the final dose.',
   'The official summary mentions none of this. [[4]], I have copied the raw data to the one place they never check: the Vaulted Library, shelf R-17. If anything happens to me, the truth is there.'
  ],
  gaps:{1:'Moreover,',2:'Notwithstanding',3:'Conversely',4:'Consequently,'},
  pool:['Moreover,','Notwithstanding','Conversely','Consequently,','For example,','Similarly,'],
  why:{1:'"Moreover" bir olumlu bilgiye ikinci olumlu bilgiyi ekliyor.',2:'"Notwithstanding these benefits" = "bu faydalara rağmen": olumludan olumsuza geçiş.',3:'"Conversely" = "tersine": Dr. M.\'nin "geçici" iddiasının tam tersini gösteren veri geliyor.',4:'"Consequently" = "sonuç olarak": özet her şeyi gizlediği için veriyi saklamış.'}},
 topic:{q:'Son paragrafın ana fikri (konu cümlesi) hangisi?',o:['Elara, resmi özet gerçeği gizlediği için kanıtı güvenli bir yere sakladı.','Kütüphane, kampüsün en eski binasıdır.','Uykusuzluk geçici bir yan etkidir.'],a:0,why:'Paragraf "The official summary mentions none of this" ile başlıyor ve "Consequently" ile sonucu veriyor: veri gizli bir yere kopyalandı.'},
 ev:['e_lt7','e_r17'],
 lunch:['julian','sera'],eve:'julian'},
/* ---------- 4. GÜN: SATIR ARASI ---------- */
{n:4,place:'lab',title:'Moreau\'nun Mektubu',mode:'subtext',brief:'Laboratuvara katılmak için Dr. Moreau\'ya yazmıştın. Cevap geldi; yüzeyde çok kibar. Kafandaki üç ses (Şüpheci, Diplomat, Asi) farklı yorumluyor. En doğru çıkarımı seç.',
 doc:{head:'NEURO-ETHICS LABORATORY',title:'Re: Application to join Project LETHE',sub:'From: Dr. Helena Moreau',
  p:[
   'Thank you for your enthusiastic note. It is always refreshing to hear from students who, despite their unusual backgrounds, take such an interest in serious research. I have no doubt that, with time and considerable effort, you may one day be ready to contribute to work of this nature.',
   'I would, however, gently advise against drawing {{premature|premature}} conclusions about matters you cannot yet fully understand. Our laboratory {{retains|retain}} only the records it needs; documents that serve no purpose have a way of disappearing. Several of your recent questions to my colleagues have been — how shall I put it — {{inadvertently|inadvertently}} revealing. I trust we understand each other.'
  ]},
 qs:[
  {q:'Mektubun tonu nedir?',voices:[['Şüpheci','Condescending: kibar sözlerle seni küçümsüyor ("despite their unusual backgrounds").'],['Diplomat','Tentative: kararsız, sana bir şans tanımak istiyor.'],['Asi','Urgent: acil yardım istiyor, panik içinde.']],a:0,why:'"despite their unusual backgrounds", "with time and considerable effort … may one day" → yüzeyde iltifat, altında küçümseme: condescending.'},
  {q:'"documents that serve no purpose have a way of disappearing" ne ima ediyor?',voices:[['Diplomat','Laboratuvar eski dosyaları düzenli temizliyor; sıradan bir bilgi.'],['Şüpheci','Uyarı: araştırmaya devam edersen belgeler (ve belki sen) "kaybolabilir".'],['Asi','Moreau belgeleri kaybetmekten korkuyor ve senden yardım istiyor.']],a:1,why:'Paragraf "premature conclusions" uyarısıyla başlıyor ve "I trust we understand each other" ile bitiyor. Arada söylenen "kaybolma" bir tehdit.'},
  {q:'"Several of your recent questions … have been inadvertently revealing" cümlesinden ne çıkar?',voices:[['Asi','Moreau senin kim olduğunu ve neyi araştırdığını fark etmeye başladı.'],['Diplomat','Moreau sorularını çok zekice buldu ve seni övüyor.'],['Şüpheci','Moreau meslektaşlarının sana bilgi sızdırdığını itiraf ediyor.']],a:0,why:'"inadvertently revealing" = "farkında olmadan açık veren". Sorduğun sorular senin niyetini ele vermiş: Moreau şüpheleniyor. (Bu sefer Asi haklı!)'}
 ],
 ev:['e_letter'],
 lunch:['kaelen','moreau'],eve:null},
/* ---------- 5. GÜN: GECE BASKINI ---------- */
{n:5,place:'arsiv',title:'Gece Kütüphanesi Baskını',mode:'raid',need:2,brief:'Gece yarısı. Kaelen kapı kodunu verdi ama 70 saniyen var; bekçi turunu tamamlamadan çık. Önce doğru belgeyi bul (göz gezdirme), sonra içinden gereken bilgiyi kap (tarama).',
 tabs:[
  {id:'a',t:'Conservation Schedule — Autumn Term',first:'This schedule lists the maintenance dates for rare-book shelves in the Vaulted Library.',last:'Humidity readings are filed separately by the Estates Office.',
   p:['This schedule lists the maintenance dates for rare-book shelves in the Vaulted Library. Shelves R-01 to R-20 are cleaned in rotation every three weeks.','Shelf R-17 was last cleaned on 2 October and is next due on 23 October. No conservation work is scheduled during the Grand Audit week.','Humidity readings are filed separately by the Estates Office.']},
  {id:'b',t:'Restricted Collection — Access Register',first:'Every entry to the R-shelves must be recorded with the time, the shelf and the card holder.',last:'Entries made outside opening hours must be approved by the Dean.',
   p:['Every entry to the R-shelves must be recorded with the time, the shelf and the card holder. Register extracts are reviewed weekly.','R-09 · 13 Oct · 16:25 · J. Vance (study pass). R-17 · 15 Oct · 02:10 · H. Moreau (staff card). R-04 · 16 Oct · 11:00 · Library staff.','Entries made outside opening hours must be approved by the Dean. Approval code for the night of 15 October: 4179.']},
  {id:'c',t:'Catering Invoice — Faculty Reception',first:'Invoice for the reception held in the Grand Forum on 12 October.',last:'Payment is due within thirty days.',
   p:['Invoice for the reception held in the Grand Forum on 12 October. 120 guests attended.','Items: canapés, coffee service, and a string quartet from 19:00 to 21:30.','Payment is due within thirty days.']}
 ],
 skim:{q:'Elara kaybolduktan sonra R-17 rafına kimin girdiğini hangi belge gösterir? Sadece başlıklara ve ilk/son cümlelere göz gezdir.',a:'b'},
 scan:[{q:'R-17\'ye son erişim kimin kartıyla?',tok:'H. Moreau'},{q:'O gece girişi onaylayan kod?',tok:'4179'}],
 ev:['e_register'],
 lunch:['sera','julian'],eve:null},
/* ---------- 6. GÜN: ÇAPRAZ SENTEZ ---------- */
{n:6,place:'kahve',title:'İki Kaynak, Tek Gerçek',mode:'synth',brief:'Inkwell\'de Sera önüne iki belge koydu: okul gazetesinin haberi ve Elara\'nın günlüğünden kopardığı iki sayfa. İkisini karşılaştır: nerede birleşiyorlar, nerede çelişiyorlar?',
 left:{t:'The Ravenwood Gazette',sub:'"Second-year student leaves for family reasons"',p:['Elara Hale, a second-year scholarship student, has left the Institute for personal reasons, according to the Office of the Dean.','She {{allegedly|allegedly}} departed by train on the afternoon of 13 October, accompanied by members of her family.','The Ethics Board meeting at which she had been expected to speak on 15 October has been {{postponed|postpone}} indefinitely.','Friends describe her as hard-working but under considerable pressure.']},
 right:{t:'Elara\'s diary',sub:'two torn pages',p:['13 October — Spent the whole afternoon in the lab copying files. Nobody suspects anything yet.','14 October — Late again. Signed out just before midnight. Tomorrow I present the LT-7 data to the Ethics Board.','I wish I could call home, but I can\'t risk it. They read everything here.']},
 links:[
  {ty:'contra',q:'ÇELİŞKİ: Hangi iki cümle aynı anda doğru olamaz?',l:1,r:[0,1],why:'Gazete 13 Ekim öğleden sonra trenle gittiğini yazıyor; günlükte Elara 13 Ekim öğleden sonra laboratuvarda, 14 Ekim gecesi de hâlâ kampüste.'},
  {ty:'agree',q:'ORTAK NOKTA: İki kaynağın da doğruladığı gerçek hangisi?',l:2,r:[1],why:'İkisi de Elara\'nın 15 Ekim\'de Etik Kurulu\'nda konuşacağını doğruluyor. Kurul toplantısı tam da onun konuşacağı gün "süresiz ertelenmiş".'}
 ],
 synth:{q:'İki kaynağı birlikte düşününce en güçlü çıkarım hangisi?',o:['Elara, Etik Kurulu\'na veri sunmadan önceki gece ortadan kayboldu; resmi hikâye bunu gizlemek için tarihi bir gün geri çekti.','Elara ailesiyle gitti; günlük ise hayal ürünü.','Gazete ve günlük aynı şeyi anlatıyor, çelişki yok.'],a:0,why:'Ortak nokta (15 Ekim kurulu) + çelişki (13 mü, 14 mü?) birleşince: tarih bilerek değiştirilmiş.'},
 ev:['e_gazette','e_diary'],
 lunch:['moreau','sera'],eve:null},
/* ---------- 7. GÜN: DEKANLIK DURUŞMASI ---------- */
{n:7,place:'yurt',title:'Duruşma Dosyası',mode:'prep',brief:'Dekan Sterling, "kimliğindeki tutarsızlıklar" için seni bu akşam Büyük Amfi\'de herkesin önünde dinleyecek. Bu bir duruşma değil, tuzak. Sabahı dosyanı hazırlamaya ayır: duruşmaya en fazla 4 kanıt götürebilirsin. Hangi kanıt hangi iddiayı çürütür, iyi düşün.',
 lunch:['kaelen','julian'],eve:'sterling'}
];

/* ================= KARAKTERLER ================= */
const NPC={
 julian:{n:'Julian Vance',r:'Münazara şampiyonu',col:'#7c2d12',hair:'#f2d16b',acc:'',sp:'Retorik, mantık hataları'},
 moreau:{n:'Dr. Helena Moreau',r:'Nörobilimci',col:'#334155',hair:'#d6d3d1',acc:'glasses',sp:'Klinik rapor, ihtiyatlı dil'},
 kaelen:{n:'Kaelen "Ghost" Rourke',r:'Bilgi simsarı',col:'#14532d',hair:'#1c1917',acc:'cap',sp:'Şifreli yazışma, finans'},
 sterling:{n:'Dekan Arthur Sterling',r:'Dekan',col:'#450a0a',hair:'#e7e5e4',acc:'beard',sp:'Sözleşme, imalı tehdit'},
 sera:{n:'Sera Thorne',r:'Cemiyet varisi',col:'#4c1d95',hair:'#7c2d12',acc:'bun',sp:'Tarih, kaynak sentezi'}
};
/* Öğle: İngilizce kısa konuşmalar. l: söz, tr: Türkçesi, o:[[cevap, etkiler, yanıt]] */
const LUNCH={
 1:{
  kaelen:{l:'"You\'ve got the report, right? The Dean\'s office changed it three times in two days. Why do you think that is?"',tr:'"Rapor elinde, değil mi? Dekanlık onu iki günde üç kez değiştirdi. Sence neden?"',o:[
   ['"Because each version tried to hide a different mistake."',{t:2,i:1},'"Exactly. You\'re sharper than you look. Here — an Insight token. On the house."'],
   ['"Maybe they just corrected some typos."',{t:-1},'"Nothing at Ravenwood is \'just\' anything. Learn that fast."'],
   ['"Why are you asking me? Who do you work for?"',{s:1,t:1},'"Nobody. Your paranoia is good, though. It keeps people alive here."']]},
  julian:{l:'"A scholarship student, aren\'t you? I can tell from your shoes. This school crushes people who speak up in seminars."',tr:'"Burslusun, değil mi? Ayakkabılarından belli. Bu okul seminerde konuşanları ezer."',o:[
   ['"Before you crush me, I\'d like to hear an argument. So far I\'ve only heard a comment about shoes."',{r:2,t:1},'(Julian smiles for the first time.) "Hm. Courage. See you in the Forum."'],
   ['"You\'re right. I should keep a low profile."',{m:3,r:-1},'"Wise. Stay invisible. But invisible people never win anything."'],
   ['"Your shoes are expensive, but your arguments are empty."',{r:3,s:1},'"…I won\'t forget that." (People around you laugh.)']]}
 },
 2:{
  sera:{l:'"You looked pale when you left Sterling\'s office. Did you sign?"',tr:'"Sterling\'in odasından çıkarken bembeyazdın. İmzaladın mı?"',o:[
   ['"I read it first. Only a fool signs Clause 7 without reading it."',{t:2},'"Clause 7… Your sister stopped at the same clause. Forget I told you that."'],
   ['"It was just a formality."',{s:1},'"There are no formalities at Ravenwood. Everything goes on record."'],
   ['"Did you know my sister?"',{t:1,m:-5},'(Sera freezes.) "Your sister? You\'re the new scholarship student, aren\'t you? …Be careful what you say."']]},
  kaelen:{l:'"I need a favour. I can\'t understand this old finance report: \'Revenue was broadly flat, notwithstanding a one-off gain.\' What does it mean?"',tr:'"Bir iyiliğe ihtiyacım var. Şu finans raporunu anlayamıyorum: \'Gelir genel olarak sabit kaldı, tek seferlik bir kazanca rağmen.\' Ne demek?"',o:[
   ['"Revenue stayed about the same, despite a one-time gain."',{t:2,i:1},'"That\'s it! So the one-off gain was hiding the real picture. Deal — you\'ll get the code when you need it."'],
   ['"Revenue grew because of a one-time gain."',{t:-1},'"Hmm, I don\'t think \'notwithstanding\' means that. I\'ll ask someone else."'],
   ['"No idea, but give me the code anyway."',{s:1},'"No free codes, friend."']]}
 },
 3:{
  julian:{l:'"Tonight in the Forum I\'ll ask you a question, and everyone will hear your answer. Are you ready?"',tr:'"Bu akşam amfide sana bir soru soracağım ve herkes cevabını duyacak. Hazır mısın?"',o:[
   ['"My evidence is ready. Is your question?"',{r:2},'"We\'ll see. Rhetoric alone doesn\'t win. But I\'m not only rhetoric."'],
   ['"I\'m a bit nervous. Please be kind."',{t:1,r:-1},'"Kindness is weakness in the Forum. But… I won\'t be harsh in the first round."'],
   ['"Tell me the question now and I\'ll prepare."',{s:1},'"Ha! Asking for a cheat sheet? No."']]},
  sera:{l:'"I heard you found the lab notebook. Was the word LETHE in it?"',tr:'"Laboratuvar defterini bulduğunu duydum. İçinde LETHE kelimesi geçiyor muydu?"',o:[
   ['"It was. How do you know about it?"',{t:1,s:1},'"My family funds the project. Don\'t think I know everything, but… don\'t go to R-17 alone at night."'],
   ['"No, it was just chemistry notes."',{m:2,t:-1},'"Fine. You\'re good at lying. That will help you here."'],
   ['"What are you hiding from me, Sera?"',{s:2},'"Everyone hides something. What matters is who you hide it for."']]}
 },
 4:{
  kaelen:{l:'"Moreau wrote to you. Did you read the letter, or just the polite part?"',tr:'"Moreau sana yazmış. Mektubu okudun mu, yoksa sadece kibar kısmını mı?"',o:[
   ['"She\'s threatening me. I read the part about missing documents."',{t:2},'"Good. If you go into the archive tomorrow night, I\'ll bring the code. But it only lasts seventy seconds."'],
   ['"I think she is really encouraging me."',{t:-2,m:-3},'"…Seriously? You won\'t survive here."'],
   ['"Why are you helping me?"',{t:1},'"Because this school took something from me too. I\'ll tell you one day."']]},
  moreau:{l:'"I trust you received my letter. I hope you found my advice… appropriate."',tr:'"Mektubumu aldığınızı umuyorum. Umarım tavsiyelerimi… yerinde bulmuşsunuzdur."',o:[
   ['"Very appropriate, Doctor. I\'m careful not to draw premature conclusions."',{m:4,s:-1},'"Good. I like patient students." (Her eyes, however, are studying you.)'],
   ['"I wonder which documents went missing."',{s:3,m:-8},'(Silence.) "Curiosity is the most dangerous chemical in this laboratory."'],
   ['"Can we talk about LT-7?"',{s:2,m:-5},'"I have never heard of LT-7." (She drops her pen.)']]}
 },
 5:{
  sera:{l:'"Are you going to the archive tonight? The guard checks the R corridor at 02:30."',tr:'"Bu gece arşive mi gidiyorsun? Bekçi R koridorunu 02:30\'da kontrol ediyor."',o:[
   ['"Thanks. Why are you helping me?"',{t:2},'"Because your sister once did me a favour. I\'m paying my debt."'],
   ['"Me? No, I\'m going to bed early."',{t:-1},'"Of course. That\'s exactly why I told you the guard\'s schedule."'],
   ['"Come with me."',{t:1,s:1},'"I can\'t. If my family sees my name in that register… everything ends."']]},
  julian:{l:'"You were good last night. I admit it. Next time I\'ll ask whether your evidence is your own discovery or someone else\'s gift."',tr:'"Dün akşam iyiydin, kabul ediyorum. Bir dahaki sefere kanıtlarının kendi buluşun mu, birinin hediyesi mi olduğunu soracağım."',o:[
   ['"I found my evidence myself, and I can verify every piece of it."',{r:1,t:2},'"Good. You deserve respect as a rival."'],
   ['"Wherever evidence comes from, if it\'s true, it\'s true."',{r:2},'"Spoken like someone who never studied source criticism. But you have a point."'],
   ['"None of your business!"',{r:3,t:-2},'"Will you answer like that in the Forum too? The audience will love it."']]}
 },
 6:{
  moreau:{l:'"There was some strange activity in the archive register last night. I hear you also work late."',tr:'"Dün gece arşiv kaydında garip bir hareket var. Sizin de geç saatlere kadar çalıştığınızı duydum."',o:[
   ['"I was reading in my room, Doctor. You can check the dormitory log."',{m:4,s:1},'"I will." (You know she won\'t. Your bluff worked.)'],
   ['"In the archive? Me? No, no, no."',{s:3,m:-6},'"So many \'no\'s usually hide a \'yes\'."'],
   ['"Isn\'t the strange entry the one at 02:10 on 15 October?"',{s:4,m:-10},'(Moreau turns white.) "Be careful. Be very careful."']]},
  sera:{l:'"You\'ve read both documents. Why do you think the Gazette wrote 13 October?"',tr:'"İki belgeyi de okudun. Sence gazete neden 13 Ekim yazdı?"',o:[
   ['"To hide the fact that she was still on campus on the night of the 14th."',{t:2,i:1},'"I think so too. Take this token. Tomorrow Sterling will call you to the Forum — be ready."'],
   ['"Maybe it\'s just a typo."',{t:-1},'"The Ravenwood Gazette doesn\'t make typos. Its editor is Sterling\'s nephew."'],
   ['"Could you have arranged it yourself?"',{s:2},'"Blaming me is easy. Come back with evidence."']]}
 },
 7:{
  kaelen:{l:'"The hearing is in an hour. Sterling will ask about your identity, I\'m sure. Do you know how to equivocate?"',tr:'"Duruşma bir saat sonra. Sterling kimliğini soracak, eminim. Kaçamak cevap vermeyi biliyor musun?"',o:[
   ['"I do. But I\'d rather answer with evidence."',{t:2,i:1},'"That I believe. Token\'s on me. Go get him."'],
   ['"I\'ll just lie. Easy."',{t:-1,m:-3},'"Sterling can smell a lie. Equivocating and lying are not the same thing."'],
   ['"Maybe I won\'t go at all."',{s:1,m:-5},'"If you don\'t go, it\'s as good as a confession. You have no choice."']]},
  julian:{l:'"Tonight you\'re alone against Sterling. Or… maybe not. I\'ll be sitting in the front row."',tr:'"Bu akşam Sterling\'e karşı tek başınasın. Ya da… belki değil. Ön sırada oturacağım."',o:[
   ['"Thanks, Julian. Can a rival become an ally?"',{t:3,r:-1},'"The best rivals do. Don\'t lose — I want to be the one who beats you."'],
   ['"I don\'t need your help."',{r:2},'"I know. But it\'s enough to move the audience meter a little."'],
   ['"Will you speak against Sterling with me?"',{t:1,s:1},'"No. But I will cheer. That counts for something."']]}
 }
};
/* ================= DÜELLOLAR =================
 i: rakip niyetleri sırayla. ty: claim/data/motive/trap/threat · dmg · l: söz · gas: cevapsız kalırsa Gaslit · tag: kanıt türü */
const DUELS={
 julian:{n:'julian',title:'Büyük Amfi: İlk Söz Düellosu',hp:80,me:70,room:50,
  intro:'Julian amfinin ortasında, seyirci yarım daire. "Bugünün sorusu basit: Burslu öğrenciler bu kurumun standardını düşürür mü? Ben düşürür diyorum. Karşı çıkan var mı?"',
  i:[
   {ty:'claim',dmg:16,l:'"Statistically, scholarship students get lower grades. That is a fact."',tr:'Burslu öğrencilerin notları istatistiksel olarak daha düşük. Bu bir gerçek.',tag:'claim'},
   {ty:'trap',dmg:14,l:'"And you? Where are your grades? Or do you have something to hide?"',tr:'Peki sen? Notların nerede? Saklayacak bir şeyin mi var?',gas:1},
   {ty:'data',dmg:18,l:'"Last year\'s best thesis was written by a scholarship student, but that was pure luck. There is no data."',tr:'Geçen yılın en iyi tezi bir burslunundu ama şanstı. Verisi yok.',tag:'data'},
   {ty:'motive',dmg:15,l:'"Everyone who criticises this school is simply jealous. Elara Hale was the same."',tr:'Bu okulu eleştirenlerin hepsi kıskançtır. Elara Hale de öyleydi.',tag:'motive'},
   {ty:'claim',dmg:20,l:'"The conclusion is clear: scholarship students are a burden on this institution."',tr:'Sonuç açık: burslular bu kurumun yükü.',tag:'claim'}],
  finish:{s:'"Julian, this claim is ____ false: the top student in her cohort held a scholarship."',a:'categorically',o:['categorically','tentatively','ostensibly','allegedly']},
  win:'Seyirci ayakta. Julian elini uzatıyor: "Yanılmışım. Kabul ediyorum." Nüfuzun arttı: Yasaklı Arşiv artık açık.',lose:'Julian kazandı ama seni küçümsemiyor artık. Tekrar deneyebilirsin.'},
 sterling:{n:'sterling',title:'Dekanlık Duruşması',hp:110,me:72,room:45,
  intro:'Sterling kürsüde, babacan bir gülümseme: "Korkacak bir şey yok evladım. Sadece birkaç küçük tutarsızlığı konuşacağız. Herkesin önünde, şeffaflık adına."',
  i:[
   {ty:'trap',dmg:16,l:'"Your place of birth is written in two different ways in your file. Which one is correct?"',tr:'Dosyanda doğum yerin iki farklı yazılmış. Hangisi doğru?',gas:1},
   {ty:'threat',dmg:18,l:'"Under Clause 7, we will need to examine your correspondence. You don\'t mind, do you?"',tr:'Madde 7 uyarınca yazışmalarını incelememiz gerekecek. Sakıncası yok, değil mi?',tag:'threat'},
   {ty:'claim',dmg:18,l:'"Elara Hale left with her family on 13 October. There is nothing to discuss."',tr:'Elara Hale 13 Ekim\'de ailesiyle ayrıldı. Tartışacak bir şey yok.',tag:'claim'},
   {ty:'motive',dmg:16,l:'"Some restless students read a colleague\'s polite letter as a threat and talk about missing documents. It is nothing but gossip."',tr:'Bazı huzursuz öğrenciler nazik bir mektubu tehdit diye okuyor, kaybolan belgelerden söz ediyor. Dedikodu.',tag:'motive'},
   {ty:'data',dmg:20,l:'"Our report was approved by an independent doctor. No further evidence is needed."',tr:'Raporumuzu bağımsız bir doktor onayladı. Başka kanıta gerek yok.',tag:'data'},
   {ty:'claim',dmg:22,l:'"The laboratory has been closed since 9 October. Nobody has entered it."',tr:'Laboratuvar 9 Ekim\'den beri kapalı. Kimse girmedi.',tag:'claim'}],
  finish:{s:'"Dean Sterling, the access log and Elara\'s diary are ____ evidence: she was on campus on the night of 14 October."',a:'irrefutable',o:['irrefutable','tentative','premature','ostensible']},
  win:'Amfide uğultu. Sterling bir an gülümsemesini kaybediyor, sonra toparlanıyor: "Şeffaflık için teşekkürler." Ama sen gördün: korkuyor. Bölüm 1 tamamlandı.',lose:'Sterling seni herkesin önünde "kafası karışık bir burslu" gösterdi. Maske sarsıldı ama oyun bitmedi; tekrar dene.'}
};
/* Kartın iddia türüne doğal cevabı */
const NEEDS={claim:['refute','contradict','rebut','discredit','undermine'],data:['scrutinize','verify','corroborate','substantiate'],motive:['discredit','undermine','exacerbate'],trap:['equivocate','qualify','scrutinize','verify'],threat:['rebut','deflect','concede']};
/* Kanıt cümlesi kalıpları (oyuncunun kurduğu cümle) */
const SAY={refute:'I {m} refute that',contradict:'The record {m} contradicts that',rebut:'I {m} rebut this accusation',discredit:'This {m} discredits the claim',undermine:'This {m} undermines your argument',scrutinize:'Let us {m} scrutinize the figures',verify:'I can {m} verify the source',corroborate:'Two documents {m} corroborate my account',substantiate:'I can {m} substantiate this',exacerbate:'Your silence {m} exacerbates the doubts'};
/* ================= GÜNLÜK SIZINTI ================= */
const LEAKS=[
 {t:'Bursary Committee — Minutes',p:['The Committee met on Monday to review twelve applications.','All twelve candidates were interviewed in person by the full Committee.','Owing to illness, two members of the Committee were absent for the entire meeting.','The decision was reached unanimously by all members present.'],lie:2,pair:1,why:'"Bütün adaylar tüm Komite tarafından görüşüldü" diyor; ama iki üye toplantıya hiç katılmamış.'},
 {t:'Cafeteria Survey Report',p:['A total of 400 students completed the survey.','Satisfaction with the new menu rose from 62% to 71%.','This clearly proves that every student prefers the new menu.','A follow-up survey is planned for spring.'],lie:2,pair:1,why:'%71 memnuniyet "her öğrencinin" tercih ettiğini kanıtlamaz: aşırı genelleme.'},
 {t:'Library Night Shift Log',p:['The night guard began the shift at 22:00.','All doors on the R corridor were checked at 01:00 and 03:00.','No irregularities were noted during the shift.','A window on the R corridor was found open at 03:05 and closed by the guard.'],lie:2,pair:3,why:'"Hiçbir düzensizlik yok" diyor; ama 03:05\'te açık pencere bulunmuş.'},
 {t:'Research Grant Announcement',p:['The Thorne Foundation has awarded a grant of £2 million to the Neuro-Ethics Laboratory.','The funding is entirely independent of the Foundation\'s commercial interests.','The Foundation owns a 40% stake in the company that will manufacture any resulting treatment.','Results will be published next year.'],lie:1,pair:2,why:'"Ticari çıkarlardan tamamen bağımsız" diyor; oysa vakıf, ilacı üretecek şirketin %40\'ına sahip.'},
 {t:'Debate Society Notice',p:['The Society welcomes students from all backgrounds.','Membership is open to anyone who attends three meetings.','Applicants must also be recommended by two current members from a private school.','Meetings take place every Thursday evening.'],lie:0,pair:2,why:'"Her geçmişten öğrenciye açık" diyor; ama özel okullu iki üyenin önerisi şart: gizli bir engel.'},
 {t:'Health Centre Statement',p:['Reports of sleep problems among students have increased this term.','The centre has seen 31 cases since September, compared with 9 last year.','There is no evidence of any unusual pattern.','Students are encouraged to rest before exams.'],lie:2,pair:1,why:'9\'dan 31\'e çıkan vaka sayısı açık bir örüntü; "olağandışı bir örüntü yok" demek veriyle çelişiyor.'},
 {t:'Estates Office Memo',p:['The east wing will remain closed until further notice.','Students may not enter the wing for any reason.','Laboratory staff will continue to work in the east wing as usual.','The closure is necessary because the building is unsafe for anyone.'],lie:3,pair:2,why:'"Bina herkes için güvensiz" deniyor; ama laboratuvar personeli orada çalışmaya devam ediyor. Gerçek sebep başka.'}
];
/* ================= YERALTI MÜNAZARA KULÜBÜ (arena) ================= */
const GAUNT=[
 {n:'Priya Shah',r:'Ekonomi kulübü',col:'#0e7490',hair:'#1c1917',hp:60,i:[{ty:'claim',dmg:12,l:'"The scholarship system is inefficient."',tr:'Burs sistemi verimsiz.'},{ty:'data',dmg:12,l:'"The numbers are on my side."',tr:'Rakamlar benden yana.'},{ty:'motive',dmg:12,l:'"You are only defending your own scholarship."',tr:'Sadece kendi bursunu savunuyorsun.'}],finish:{s:'"This argument is ____: it is based on data from a single year."',a:'fallacious',o:['fallacious','empirical','unequivocal','tentative']}},
 {n:'Theo Marsh',r:'Hukuk öğrencisi',col:'#1e3a8a',hair:'#78350f',acc:'glasses',hp:75,i:[{ty:'threat',dmg:14,l:'"You will face a complaint for saying that."',tr:'Bu sözlerin için şikâyet edileceksin.'},{ty:'trap',dmg:12,l:'"Yes or no: did you follow the rules?"',tr:'Evet ya da hayır: kurallara uydun mu?',gas:1},{ty:'claim',dmg:15,l:'"The rules are applied equally to everyone."',tr:'Kurallar herkese eşit uygulanıyor.'}],finish:{s:'"I ____ reject this claim."',a:'categorically',o:['categorically','tentatively','reportedly','inadvertently']}},
 {n:'Ines Duarte',r:'Biyoloji asistanı',col:'#065f46',hair:'#292524',acc:'bun',hp:90,i:[{ty:'data',dmg:15,l:'"The experimental results cannot be questioned."',tr:'Deney sonuçları sorgulanamaz.'},{ty:'claim',dmg:15,l:'"Reports of side effects are exaggerated."',tr:'Yan etki raporları abartılı.'},{ty:'data',dmg:17,l:'"The sample is large enough."',tr:'Örneklem yeterince büyük.'}],finish:{s:'"These results were never ____ tested: there was no control group."',a:'empirically',o:['empirically','categorically','allegedly','publicly']}},
 {n:'Felix Grant',r:'Gazete editörü',col:'#7f1d1d',hair:'#e7e5e4',acc:'hat',hp:105,i:[{ty:'motive',dmg:16,l:'"If you won\'t name your sources, you made them up."',tr:'Kaynaklarını söylemiyorsan uydurmuşsun.'},{ty:'claim',dmg:17,l:'"Our story was accurate; no correction is needed."',tr:'Haberimiz doğruydu; düzeltmeye gerek yok.'},{ty:'trap',dmg:15,l:'"Who gave you these documents?"',tr:'Bu belgeleri sana kim verdi?',gas:1}],finish:{s:'"Your story ____ contradicts the documents."',a:'directly',o:['directly','tentatively','plausibly','vaguely']}},
 {n:'Lady Thorne',r:'Cemiyet başkanı',col:'#3b0764',hair:'#9ca3af',acc:'bun',hp:125,i:[{ty:'threat',dmg:18,l:'"Do not underestimate my family\'s power at this school."',tr:'Ailemin bu okuldaki gücünü hafife alma.'},{ty:'motive',dmg:18,l:'"What you call truth is simply the story that power writes."',tr:'Gerçek dediğin şey gücün yazdığı hikâyedir.'},{ty:'claim',dmg:20,l:'"LETHE is a project that serves humanity."',tr:'LETHE insanlığa hizmet eden bir projedir.'},{ty:'data',dmg:19,l:'"The side effects are within acceptable limits."',tr:'Yan etkiler kabul edilebilir sınırlarda.'}],finish:{s:'"This is a ____ plan, designed to hide the truth."',a:'machiavellian',o:['machiavellian','tentative','empirical','premature']}}
];
/* ================= SAHTE BAŞVURU (seviye testi) ================= */
const PLACE=[
 {k:'kelime',q:'"The results were inconclusive, so the team decided to ____ the experiment."',o:['replicate','celebrate','abandon forever','eat'],a:0,lv:1},
 {k:'kelime',q:'"Her argument was ____: every claim was supported by data."',o:['compelling','fragile','irrelevant','reluctant'],a:0,lv:2},
 {k:'kelime',q:'"The minister\'s ____ answer satisfied no one; it could mean yes or no."',o:['equivocal','explicit','concise','candid'],a:0,lv:3},
 {k:'çıkarım',p:'The new policy was introduced to reduce costs. Within a year, spending had fallen by 8%. However, staff turnover doubled, and recruitment costs rose sharply.',q:'Yazar büyük ihtimalle ne düşünüyor?',o:['Politikanın tasarrufu, gizli maliyetlerle kısmen boşa gitmiş olabilir.','Politika tam bir başarı.','Personel değişimi maliyetleri etkilemez.'],a:0,lv:2},
 {k:'bağlaç',q:'"The drug reduced symptoms. ____, it caused serious side effects in a third of patients."',o:['Nevertheless','Therefore','For instance','Similarly'],a:0,lv:2},
 {k:'çıkarım',p:'It would be premature to conclude that the treatment is ineffective; the sample, albeit small, showed a modest but consistent improvement.',q:'Yazarın görüşü nedir?',o:['Tedavi işe yaramıyor olabilir ama sonuç için erken; küçük örneklemde tutarlı bir iyileşme var.','Tedavi kesinlikle etkisiz.','Örneklem çok büyük olduğu için sonuç kesin.'],a:0,lv:3}
];

/* ================= MERAK KATMANI ================= */
/* Açılış: şifreli sesli mesaj */
const PRO={word:'ERASE',def:'to remove something completely so that it cannot be seen or remembered',
 garbled:['If you\'re hearing this… I found out what Project LETHE really does.','They\'re not studying memory. They\'re ██████ it.','Don\'t come here as yourself. And don\'t trust the gh—'],
 fixed:'They\'re not studying memory. They\'re ERASING it.'};
/* Sabah sahneleri: kısa İngilizce okuma + anlama sorusu. Doğru cevap ipucunu açar. */
const SCENES={
 1:{art:'gate',skill:'Detay okuma',beats:[
  ['The iron gates of Ravenwood rise out of the fog. The guard studies your fake ID for a long time, then {{reluctantly|reluctantly}} lets you in.','Ravenwood\'un demir kapıları sisin içinden yükseliyor. Bekçi sahte kimliğini uzun uzun inceliyor, sonra isteksizce içeri almana izin veriyor.'],
  ['Kaelen "Ghost" Rourke hands you an envelope: a leaked copy of the official report on Elara.','Kaelen "Ghost" Rourke sana bir zarf uzatıyor: Elara hakkındaki resmi raporun sızdırılmış bir kopyası.'],
  ['"One more thing," he whispers. "The Dean keeps his own copy. In the margin, in red ink, someone wrote: Leak check — copy issued to K-07. K-07… I wonder whose {{identity|identity}} that is."','"Bir şey daha," diye fısıldıyor. "Dekanın kendi kopyası var. Kenarına kırmızı mürekkeple biri şunu yazmış: Sızıntı kontrolü — kopya K-07\'ye verildi. K-07 kim acaba?"']],
  q:'According to the note, what happened to the copy?',o:['It was given to someone called K-07.','It was destroyed by the Dean.','It was sent to Elara\'s family.'],a:0,why:'"copy issued to K-07" = kopya K-07\'ye verildi. "issue" burada "resmi olarak vermek" demek.',cl:'mc_watermark'},
 2:{art:'office',skill:'Çıkarım',beats:[
  ['The Dean\'s corridor smells of wax and old wood. Portraits of former deans seem to follow you with their eyes.','Dekanlık koridoru balmumu ve eski ahşap kokuyor. Eski dekanların portreleri gözleriyle seni takip ediyor gibi.'],
  ['As you pass the secretary\'s desk, you hear her whisper into the phone: "Yes, sir. The new scholarship student is on her way. Ghost told us yesterday."','Sekreterin masasının önünden geçerken telefona fısıldadığını duyuyorsun: "Evet efendim. Yeni burslu öğrenci yolda. Hayalet dün haber verdi."'],
  ['She notices you, hangs up, and smiles a little too {{brightly|brightly}}.','Seni fark ediyor, telefonu kapatıyor ve biraz fazla parlak gülümsüyor.']],
  q:'What can you infer from the phone call?',o:['Someone called "Ghost" told the Dean\'s office about you in advance.','The secretary is a friend of Elara.','The Dean does not know that you exist.'],a:0,why:'"Ghost told us yesterday" → senin geleceğin önceden bildirilmiş. Metin bunu açıkça "köstebek" diye söylemiyor; sen çıkarım yapıyorsun.',cl:'mc_ghost'},
 3:{art:'lab',skill:'Sıralama ve detay',beats:[
  ['A fire alarm goes off in the biochemistry wing. Smoke fills the corridor and students rush to {{evacuate|evacuate}} the building.','Biyokimya kanadında yangın alarmı çalıyor. Koridor dumanla doluyor, öğrenciler binayı boşaltmak için koşuyor.'],
  ['While everyone runs out, you walk in the opposite direction. The incinerator door is open. Inside, a notebook is half burnt.','Herkes dışarı koşarken sen ters yöne yürüyorsun. Yakma fırınının kapağı açık. İçinde yarısı yanmış bir defter var.'],
  ['A hooded figure escapes through the back door. On the floor, they have dropped a card holder: "Archive temporary pass — K. Rourke".','Kapüşonlu biri arka kapıdan kaçıyor. Yere bir kart kılıfı düşürmüş: "Arşiv geçici kartı — K. Rourke".']],
  q:'Which statement is TRUE according to the text?',o:['The person who ran away dropped a pass with Kaelen\'s name on it.','The notebook was completely destroyed.','You left the building with the other students.'],a:0,why:'"they have dropped a card holder: … K. Rourke". Defter "half burnt" (yarısı yanmış), tamamen değil; sen de "opposite direction" yürüdün.',cl:'mc_hood',auto:'rh_sera'},
 4:{art:'post',skill:'Kelime: bağlamdan anlam',beats:[
  ['There are two envelopes in your mailbox. One carries Dr. Moreau\'s seal.','Posta kutunda iki zarf var. Birinde Dr. Moreau\'nun mührü var.'],
  ['The other has no stamp and no name — only a dried white flower and a single line:','Diğerinde ne pul var ne isim; sadece kurutulmuş beyaz bir çiçek ve tek bir satır:'],
  ['"Asphodel: the flower that grows by Lethe, the river of {{oblivion|oblivion}}. Those who drink from it forget everything. — 👁"','"Asphodel: Lethe\'nin, unutuş nehrinin kıyısında biten çiçek. Ondan içen her şeyi unutur. — 👁"']],
  q:'Use the context: what does "oblivion" mean?',o:['the state of forgetting or being forgotten','a type of flower','a secret letter'],a:0,why:'"Those who drink from it forget everything" cümlesi anlamı veriyor: oblivion = unutuş, unutulma. Proje adı LETHE de buradan geliyor.',shard:1},
 5:{art:'library',skill:'Detay okuma',beats:[
  ['02:10 a.m. Kaelen whispers the door code: "4179. Seventy seconds. Don\'t ask where I got it."','Gece 02:10. Kaelen kapı kodunu fısıldıyor: "4179. Yetmiş saniye. Nereden bulduğumu sorma."'],
  ['The code turns green on the small screen next to the library door. But below it, another line appears: "Access {{authorised|authorise}} by the Dean."','Kod, kütüphane kapısının yanındaki küçük ekranda yeşil yanıyor. Ama altında bir satır daha beliriyor: "Giriş Dekan tarafından onaylandı."']],
  q:'What does the screen tell you about the code?',o:['The Dean had approved it, so the Dean may know about your visit.','The code was invented by Kaelen.','The code has expired.'],a:0,why:'"authorised by the Dean" = Dekan tarafından onaylanmış. Dekan onaylı bir kodu Kaelen nereden buldu?',cl:'mc_code'},
 6:{art:'cafe',skill:'Kaynak değerlendirme',beats:[
  ['The Inkwell smells of coffee, ink and secrets. Sera is sitting at the corner table.','The Inkwell kahve, mürekkep ve sır kokuyor. Sera köşedeki masada oturuyor.'],
  ['Before she shows you the documents, she holds out her phone: a blurry night photo of someone entering the Dean\'s office through the back door, holding an archive pass.','Belgeleri göstermeden önce telefonunu uzatıyor: gece çekilmiş bulanık bir fotoğraf; biri arka kapıdan Dekanlık\'a giriyor, elinde arşiv kartı.'],
  ['"Your friend Ghost," she says. "You don\'t have to believe me. But a photo is harder to {{dismiss|dismiss}} than a rumour."','"Senin dostun Ghost," diyor. "Bana inanmak zorunda değilsin. Ama bir fotoğrafı görmezden gelmek, bir söylentiyi görmezden gelmekten zordur."']],
  q:'Why does Sera think the photo is useful?',o:['It is stronger evidence than a rumour.','It proves that she is Kaelen\'s friend.','It shows the face of the person clearly.'],a:0,why:'"a photo is harder to dismiss than a rumour" → fotoğraf, söylentiden daha güçlü bir kanıt. Fotoğraf "blurry" (bulanık); yüzü net göstermiyor.',cl:'mc_photo'},
 7:{art:'forum',skill:'Dikkatli dinleme',beats:[
  ['A notice is pinned to the door of the Grand Forum: "Disciplinary Hearing · 19:00". Your name is at the top, in red ink.','Büyük Amfi\'nin kapısında bir duyuru: "Disiplin Duruşması · 19:00". Adın en üstte, kırmızı mürekkeple.'],
  ['On your pillow there is a card with a drawing of an eye and one sentence:','Yastığının üstünde bir göz çizimi ve tek cümle olan bir kart var:'],
  ['"Tonight Sterling will repeat a sentence. Remember who you said it to. — 👁"','"Bu akşam Sterling bir cümleyi tekrar edecek. O cümleyi kime söylediğini hatırla. — 👁"']],
  q:'What does the Watcher want you to do tonight?',o:['Listen carefully and notice which of your own words Sterling repeats.','Stay away from the hearing.','Bring the photo to the Dean.'],a:0,why:'"Sterling will repeat a sentence. Remember who you said it to." → Sterling\'in tekrar ettiği cümle, bilgiyi kimin sızdırdığını gösterecek.'}
};
/* Sahne kararları: okuduktan sonra bir seçim. RİSKLİ olan daha çok ödül verir ama Maske'ye mal olabilir.
   Metni doğru anladıysan (anlama sorusu doğru) riskli hamlenin başarı şansı yüksek. */
const CHOICES={
 1:[{risk:1,en:'Follow Kaelen to the Dean\'s building and try to see the red-ink copy yourself.',tr:'Kaelen\'i Dekanlık binasına kadar takip et ve kırmızı mürekkepli kopyayı kendin görmeye çalış.',
   win:['Through the window you see the Dean\'s copy on the desk. Under "K-07" someone has added a second line: "The scholarship girl arrives tomorrow. Do not trust her." They knew about you before you arrived.','Pencereden Dekanın kopyasını masada görüyorsun. "K-07"nin altına biri ikinci bir satır eklemiş: "Burslu kız yarın geliyor. Ona güvenmeyin." Sen gelmeden senden haberleri varmış.'],
   lose:['A guard\'s torch finds you under the window. "Lost, miss?" He writes your name in his little black notebook.','Bir bekçinin feneri seni pencerenin altında buluyor. "Kayboldunuz mu hanımefendi?" Adını küçük siyah defterine yazıyor.'],
   gain:{cl:'bx_window',ins:1},cost:4,fail:12},
  {en:'Go straight to your dorm and read the report line by line.',tr:'Doğruca yurduna git ve raporu satır satır oku.',
   safe:['You read every line twice. You learn nothing new tonight — but nobody notices you either.','Her satırı iki kez okuyorsun. Bu gece yeni bir şey öğrenmiyorsun, ama kimse seni fark etmiyor.'],gain:{mask:3}}],
 2:[{risk:1,en:'Wait until the secretary leaves, then pick up her phone and press redial.',tr:'Sekreterin kalkmasını bekle, sonra telefonu alıp tekrar arama tuşuna bas.',
   win:['The small screen shows the last number: an internal line labelled "Sterling — private". The Dean\'s office does not report to the Dean. It reports to Sterling.','Küçük ekranda son aranan numara görünüyor: "Sterling — özel" yazan bir dahili hat. Dekanlık Dekan\'a değil, Sterling\'e rapor veriyor.'],
   lose:['She comes back too early. "Can I help you?" Her smile has completely disappeared.','Sekreter erken dönüyor. "Size yardım edebilir miyim?" Gülümsemesi tamamen kaybolmuş.'],
   gain:{ins:2},cost:4,fail:12},
  {en:'Smile back, thank her and leave. Never show what you heard.',tr:'Sen de gülümse, teşekkür et ve çık. Duyduğunu asla belli etme.',
   safe:['"Have a lovely day," you say. She relaxes. A good spy is a boring visitor.','"İyi günler," diyorsun. Rahatlıyor. İyi bir casus sıkıcı bir ziyaretçidir.'],gain:{mask:3}}],
 3:[{risk:1,en:'Reach into the incinerator and pull the notebook out before it burns.',tr:'Fırına uzan ve defteri yanmadan dışarı çek.',
   win:['Your fingers sting, but the notebook is yours. One page survived. In Elara\'s handwriting: "K. has the code to R-17. He has no choice. Don\'t blame him."','Parmakların yanıyor ama defter artık sende. Bir sayfa sağlam kalmış. Elara\'nın el yazısıyla: "K.\'de R-17\'nin kodu var. Başka seçeneği yok. Onu suçlama."'],
   lose:['The heat is too much. You drop the notebook and it disappears in the flames. When you turn around, a student is staring at your face through the smoke.','Sıcak çok fazla. Defteri düşürüyorsun, alevlerde kayboluyor. Döndüğünde bir öğrenci dumanın arasından yüzüne bakıyor.'],
   gain:{cl:'bx_notebook',ins:1},cost:5,fail:14},
  {en:'Go outside with the crowd and watch who comes out of the building last.',tr:'Kalabalıkla dışarı çık ve binadan en son kimin çıktığını izle.',
   safe:['Julian comes out last, coughing, with grey ash on his sleeves. Interesting… or just bad luck?','En son Julian çıkıyor, öksürerek; kollarında gri kül var. İlginç… yoksa sadece şanssızlık mı?'],gain:{cl:'rh_ash',mask:2}}],
 4:[{risk:1,en:'Go to the old greenhouse at midnight and find out who grows asphodel on campus.',tr:'Gece yarısı eski seraya git ve kampüste asphodel\'i kimin yetiştirdiğini bul.',
   win:['Only one pot has a label: "Asphodel — for E." The handwriting is the same as on the Watcher\'s card. The Watcher knew Elara.','Sadece bir saksıda etiket var: "Asphodel — E. için." El yazısı Gözlemci\'nin kartındakiyle aynı. Gözlemci, Elara\'yı tanıyordu.'],
   lose:['The greenhouse door creaks loudly and the lights come on. You run, but security finds mud from the greenhouse on your shoes the next morning.','Seranın kapısı yüksek sesle gıcırdıyor ve ışıklar yanıyor. Kaçıyorsun, ama güvenlik ertesi sabah ayakkabılarında seranın çamurunu buluyor.'],
   gain:{ins:2,shard:1},cost:4,fail:12},
  {en:'Open Moreau\'s letter first and plan your answer.',tr:'Önce Moreau\'nun mektubunu aç ve cevabını planla.',
   safe:['Moreau invites you to "a short, friendly interview about your sleep habits". Polite words. Cold meaning. At least you are ready.','Moreau seni "uyku alışkanlıkların hakkında kısa, samimi bir görüşmeye" davet ediyor. Kibar kelimeler, soğuk bir anlam. En azından hazırlıklısın.'],gain:{mask:2,focus:1}}],
 5:[{risk:1,en:'Stay longer than seventy seconds and photograph the door\'s entry log.',tr:'Yetmiş saniyeden fazla kal ve kapının giriş kaydının fotoğrafını çek.',
   win:['You get the photo at second sixty-nine. The log shows the code 4179 was used once before: 14 October, 23:40 — the night Elara disappeared — by user "K-07".','Fotoğrafı altmış dokuzuncu saniyede çekiyorsun. Kayda göre 4179 kodu daha önce bir kez kullanılmış: 14 Ekim, 23:40, Elara\'nın kaybolduğu gece. Kullanıcı: "K-07".'],
   lose:['The door locks with a loud click at seventy. You spend an hour hiding behind the shelves, and the camera in the corner has a red light.','Yetmişinci saniyede kapı yüksek bir tıkla kilitleniyor. Bir saat rafların arkasında saklanıyorsun; köşedeki kameranın kırmızı ışığı yanıyor.'],
   gain:{cl:'bx_log',ins:1},cost:5,fail:15},
  {en:'Do exactly what Kaelen said: in and out in seventy seconds.',tr:'Kaelen\'in dediğini aynen yap: yetmiş saniyede gir ve çık.',
   safe:['You are out in sixty-eight seconds. Kaelen is waiting outside. For a moment he looks almost… disappointed.','Altmış sekiz saniyede dışarıdasın. Kaelen dışarıda bekliyor. Bir an neredeyse… hayal kırıklığına uğramış gibi görünüyor.'],gain:{mask:2}}],
 6:[{risk:1,en:'Look through Sera\'s bag while she is ordering coffee.',tr:'Sera kahve sipariş ederken çantasını karıştır.',
   win:['Inside there is a letter from Sera to her father: "Stop paying them, or I will go public." Sera\'s family funds LETHE — but Sera is fighting them.','İçinde Sera\'nın babasına yazdığı bir mektup var: "Onlara ödeme yapmayı bırak, yoksa her şeyi açıklarım." Sera\'nın ailesi LETHE\'yi finanse ediyor, ama Sera onlara karşı savaşıyor.'],
   lose:['Sera catches your hand. "Really?" she says quietly. She stays, but she will not look at you again tonight.','Sera elini yakalıyor. "Cidden mi?" diyor sessizce. Kalıyor ama bu gece bir daha yüzüne bakmayacak.'],
   gain:{cl:'bx_letter',ins:1},cost:4,fail:10},
  {en:'Ask Sera directly why she is helping you.',tr:'Sera\'ya sana neden yardım ettiğini doğrudan sor.',
   safe:['"Because Elara was my friend before she was your case," she says. You believe her. Mostly.','"Çünkü Elara, senin davan olmadan önce benim arkadaşımdı," diyor. Ona inanıyorsun. Büyük ölçüde.'],gain:{mask:2}}],
 7:[{risk:1,en:'Get into the Forum early and read Sterling\'s speech notes on the podium.',tr:'Amfi\'ye erken gir ve kürsüdeki Sterling\'in konuşma notlarını oku.',
   win:['One line is underlined twice: "threat — missing documents (source: K.)". Sterling did not guess your words. Somebody gave them to him.','Bir satırın altı iki kez çizilmiş: "tehdit — kaybolan belgeler (kaynak: K.)". Sterling senin sözlerini tahmin etmedi. Biri ona verdi.'],
   lose:['The cleaner sees you at the podium and tells the porter. By 19:00 everyone in the Forum knows you were "looking for something".','Temizlikçi seni kürsüde görüp kapıcıya söylüyor. Saat 19:00\'da Amfi\'deki herkes senin "bir şey aradığını" biliyor.'],
   gain:{cl:'bx_notes',ins:1},cost:5,fail:14},
  {en:'Spend the hour preparing your arguments in the library.',tr:'Bu bir saati kütüphanede argümanlarını hazırlayarak geçir.',
   safe:['You write three strong sentences on a small card and read them until you know them by heart.','Küçük bir karta üç güçlü cümle yazıyor ve ezberleyene kadar okuyorsun.'],gain:{focus:2}}]
};
/* Köstebek dosyası: İngilizce ipucu + Türkçe. k:true gerçek, false yanıltıcı */
const CLUES={
 mc_watermark:{t:'Copy K-07',d:'The Dean\'s copy says the leaked report was "issued to K-07".',tr:'Dekanın kopyasına göre sızan rapor "K-07"ye verilmiş.',k:1},
 mc_ghost:{t:'"Ghost told us yesterday"',d:'The Dean\'s secretary said "Ghost" warned them that you were coming.',tr:'Sekreter, geleceğini "Hayalet"in önceden bildirdiğini söyledi.',k:1},
 mc_hood:{t:'The dropped pass',d:'The person who tried to burn Elara\'s notebook dropped a pass: "K. Rourke".',tr:'Defteri yakmaya çalışan kişi "K. Rourke" yazan bir kart düşürdü.',k:1},
 mc_code:{t:'A code authorised by the Dean',d:'Kaelen\'s door code 4179 was "authorised by the Dean".',tr:'Kaelen\'in verdiği 4179 kodu Dekan onaylıydı.',k:1},
 mc_photo:{t:'Sera\'s photo',d:'A hooded person with an archive pass entering the Dean\'s office at night.',tr:'Gece Dekanlık\'a arşiv kartıyla giren kapüşonlu biri.',k:1},
 mc_quote:{t:'Sterling repeated your words',d:'At the hearing Sterling used the words "threat" and "missing documents" — words you only said to Kaelen.',tr:'Duruşmada Sterling, senin sadece Kaelen\'e söylediğin "tehdit" ve "kaybolan belgeler" sözlerini kullandı.',k:1},
 rh_sera:{t:'The Thorne family money',d:'Sera\'s family funds Project LETHE.',tr:'Sera\'nın ailesi LETHE projesini finanse ediyor.',k:0},
 bx_window:{t:'"Do not trust her"',d:'Under "K-07" on the Dean\'s copy: "The scholarship girl arrives tomorrow. Do not trust her."',tr:'Dekanın kopyasında "K-07" altına: "Burslu kız yarın geliyor. Ona güvenmeyin."',k:1},
 bx_notebook:{t:'Elara\'s burnt page',d:'"K. has the code to R-17. He has no choice. Don\'t blame him."',tr:'"K.\'de R-17\'nin kodu var. Başka seçeneği yok. Onu suçlama."',k:1},
 bx_log:{t:'The door log',d:'Code 4179 was used on 14 October at 23:40 — the night Elara disappeared — by user "K-07".',tr:'4179 kodu 14 Ekim 23:40\'ta, Elara\'nın kaybolduğu gece, "K-07" kullanıcısı tarafından kullanılmış.',k:1},
 bx_notes:{t:'Sterling\'s notes',d:'"threat — missing documents (source: K.)"',tr:'"tehdit — kaybolan belgeler (kaynak: K.)"',k:1},
 bx_letter:{t:'Sera\'s letter',d:'Sera to her father: "Stop paying them, or I will go public."',tr:'Sera\'dan babasına: "Onlara ödemeyi bırak, yoksa her şeyi açıklarım."',k:0},
 rh_ash:{t:'Ash on Julian\'s sleeves',d:'Julian was the last person out of the burning wing, with ash on his sleeves.',tr:'Yanan kanattan en son Julian çıktı; kollarında kül vardı.',k:0},
 rh_julian:{t:'Julian at R-09',d:'The archive register shows Julian entered shelf R-09 on 13 October with a study pass.',tr:'Arşiv kaydına göre Julian 13 Ekim\'de ders izniyle R-09\'a girmiş.',k:0}
};
const SUSPECTS=['kaelen','sera','julian'];
/* Gözlemci: gece mesajı + harf bulmacası + şifreli ses parçası */
const WATCH={
 1:{msg:'You caught your first lie. Impressive. But I am not the only one watching you.',def:'a person who works secretly inside an organisation and gives information to its enemies',a:'MOLE',tr:'köstebek',wh:'There is a mole among you. Watch the people who stand closest to you.',whtr:'Aranızda bir köstebek var. Sana en yakın duranlara dikkat et.'},
 2:{msg:'You read the contract. Most people just sign.',def:'not clear or detailed enough; able to be understood in more than one way',a:'VAGUE',tr:'belirsiz, muğlak',wh:'The Ghost serves two masters.',whtr:'Hayalet iki efendiye hizmet eder.'},
 3:{msg:'The notebook did not burn. Someone wanted it to burn very badly.',def:'to give secret information to someone who should not have it',a:'LEAK',tr:'sızdırmak',wh:'The hand that tried to burn the notebook may be the same hand that opens doors for you.',whtr:'Defteri yakmaya çalışan el, sana kapıları açan elle aynı olabilir.'},
 4:{msg:'Moreau is trying to teach you fear. Let me teach you doubt.',def:'a feeling of not being certain whether something is true',a:'DOUBT',tr:'şüphe',wh:'Whoever gives you a code, check who authorised it.',whtr:'Kodu sana kim verirse versin, kimin onayladığına bak.'},
 5:{msg:'Now you know who entered R-17. But who sent you there?',def:'made to do something by force or by threats',a:'COERCED',tr:'zorlanmış, baskıyla yaptırılmış',wh:'The mole may not be a bad person. Perhaps they also have someone to lose.',whtr:'Köstebek kötü biri olmayabilir. Belki onun da kaybedecek birisi vardır.'},
 6:{msg:'Tomorrow, the Grand Forum. Sterling will try to crush you in public.',def:'to admit that you have done something wrong',a:'CONFESS',tr:'itiraf etmek',wh:'Listen carefully tomorrow: Sterling will reveal that he knows something he should not know.',whtr:'Yarın iyi dinle: Sterling bilmemesi gereken bir şeyi bildiğini belli edecek.'}
};
/* Elara'nın ses kaydı: 5 şifreli parça */
const SHARDS=['"If you\'re hearing this, I didn\'t make it to the Ethics Board."','"LT-7 doesn\'t treat bad memories. It erases them — and they tested it on scholarship students first, because nobody asks questions when we disappear."','"Kaelen knows everything. They have his little sister in the trial. Whatever he does, don\'t hate him."','"Sterling signs the papers. Moreau runs the trials. But someone above them both pays for it all."','"North Tower. Third floor. Come for me before the Audit — after that, I won\'t remember you."'];
/* Ses kaydı anlama soruları */
const VQ=[
 {q:'According to Elara, why did they test LT-7 on scholarship students first?',o:['Because nobody asks questions when they disappear.','Because scholarship students volunteered.','Because the drug was cheaper for them.'],a:0},
 {q:'What does Elara ask you to do about Kaelen?',o:['Not to hate him, because he is being forced.','To report him to the police.','To avoid him completely.'],a:0},
 {q:'"After that, I won\'t remember you." What does this suggest?',o:['LT-7 will be used to erase Elara\'s memory after the Audit.','Elara is planning to leave the country.','Elara is angry with you.'],a:0}
];
/* Açık sorular panosu */
const MYST=[
 {q:'LETHE gerçekte ne yapıyor?',a:'Hafızayı siliyor. LT-7 deneyleri burslu öğrencilerde yapılmış.',done:s=>s.ev.includes('e_lt7')},
 {q:'Raporu kim, neden uydurdu?',a:'Tarihler bilerek değiştirildi: Elara 14 Ekim gecesi kampüsteydi.',done:s=>s.epi.includes('ep_report')},
 {q:'R-17\'deki kanıtları kim aldı?',a:'Dr. Moreau, 15 Ekim 02:10.',done:s=>s.ev.includes('e_register')},
 {q:'Aranızdaki köstebek kim?',a:s=>s.accuse==='kaelen'?'Kaelen. Kız kardeşi LT-7 deneyinde, şantajla çalıştırılıyor.':'Yanlış kişiyi suçladın. Gerçeği Elara\'nın kaydı söyledi: Kaelen.',done:s=>!!s.accuse},
 {q:'Elara nerede?',a:'Kuzey Kulesi, 3. kat. Denetim\'e kadar.',done:s=>s.chap&&s.part==='end'},
 {q:'Gözlemci (👁) kim?',a:null,done:()=>false}
];
/* Sahne çizimleri */
const SART={
 gate:'<rect width="400" height="160" fill="#0b1512"/><g fill="#1c2b25"><rect x="40" y="40" width="20" height="120"/><rect x="340" y="40" width="20" height="120"/></g><g stroke="#D4AF37" stroke-width="3" opacity=".7">'+Array.from({length:13},(_,i)=>`<line x1="${70+i*21}" y1="${60-Math.sin(i/12*Math.PI)*28}" x2="${70+i*21}" y2="160"/>`).join('')+'</g><path d="M70 60Q200 4 330 60" fill="none" stroke="#D4AF37" stroke-width="4"/><rect width="400" height="160" fill="url(#fog)"/>',
 office:'<rect width="400" height="160" fill="#1a0f0b"/><rect x="40" y="96" width="320" height="64" fill="#3a1f14"/><rect x="60" y="20" width="60" height="76" fill="#2a170f" stroke="#D4AF37"/><rect x="280" y="20" width="60" height="76" fill="#2a170f" stroke="#D4AF37"/><circle cx="90" cy="50" r="14" fill="#4a2c1d"/><circle cx="310" cy="50" r="14" fill="#4a2c1d"/><rect x="170" y="70" width="60" height="30" fill="#F4EFE6" opacity=".8"/>',
 lab:'<rect width="400" height="160" fill="#0d1720"/><rect y="110" width="400" height="50" fill="#16212c"/><path d="M180 40h30v40l20 30h-70l20-30z" fill="none" stroke="#5eead4" stroke-width="3"/><circle cx="300" cy="70" r="40" fill="#9B1B30" opacity=".35"/><circle cx="300" cy="70" r="18" fill="#f87171" opacity=".6"/>',
 post:'<rect width="400" height="160" fill="#12100c"/><rect x="110" y="40" width="110" height="74" rx="4" fill="#F4EFE6" transform="rotate(-6 165 77)"/><circle cx="160" cy="84" r="12" fill="#9B1B30"/><rect x="200" y="50" width="110" height="74" rx="4" fill="#e8dfcd" transform="rotate(5 255 87)"/><path d="M250 70l6 14 14 2-10 10 3 14-13-7-13 7 3-14-10-10 14-2z" fill="#fff" opacity=".9"/>',
 library:'<rect width="400" height="160" fill="#07090c"/><g fill="#1a1410">'+Array.from({length:8},(_,i)=>`<rect x="${20+i*48}" y="20" width="40" height="140"/>`).join('')+'</g><g fill="#D4AF37" opacity=".35">'+Array.from({length:40},(_,i)=>`<rect x="${24+(i%8)*48}" y="${28+Math.floor(i/8)*26}" width="${6+(i*7)%20}" height="20"/>`).join('')+'</g><path d="M200 160L150 0h100z" fill="#fef3c7" opacity=".08"/>',
 cafe:'<rect width="400" height="160" fill="#140e0a"/><circle cx="90" cy="40" r="22" fill="#fbbf24" opacity=".25"/><circle cx="300" cy="40" r="22" fill="#fbbf24" opacity=".25"/><rect x="60" y="110" width="280" height="12" fill="#3b2a1d"/><path d="M180 92h30v18h-30z" fill="#e7e5e4"/><path d="M210 96q10 0 10 6t-10 6" fill="none" stroke="#e7e5e4" stroke-width="3"/>',
 forum:'<rect width="400" height="160" fill="#0d0a0a"/><g fill="none" stroke="#D4AF37" stroke-width="2" opacity=".5"><path d="M20 160Q200 40 380 160"/><path d="M60 160Q200 70 340 160"/><path d="M100 160Q200 100 300 160"/></g><rect x="185" y="100" width="30" height="40" fill="#3a1f14"/><circle cx="200" cy="60" r="34" fill="#9B1B30" opacity=".2"/>'
};

/* şıkları dengeli dağıt (doğru cevap hep A olmasın); sıralama soruya göre sabit */
(function(){if(!window.KA||!KA.mixQ)return;const seen=new Set();const walk=v=>{if(!v||typeof v!=='object'||seen.has(v))return;seen.add(v);if(Array.isArray(v))return v.forEach(walk);if(typeof v.q==='string'&&Array.isArray(v.o)&&typeof v.a==='number'&&v.o.every(x=>typeof x==='string'))KA.mixQ(v);Object.keys(v).forEach(k=>walk(v[k]))};
 [typeof DAYS!=='undefined'?DAYS:null,typeof VQ!=='undefined'?VQ:null,typeof GAUNT!=='undefined'?GAUNT:null,typeof SCENES!=='undefined'?SCENES:null].forEach(walk)})();
/* ================= YARDIMCILAR ================= */
const face=(c,hair,acc,skin)=>`<svg viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" fill="${c}" opacity=".22"/><path d="M30 200c6-40 34-62 70-62s64 22 70 62z" fill="${c}"/><path d="M84 140l16 22 16-22" fill="#fff" opacity=".85"/><rect x="88" y="112" width="24" height="30" fill="${skin||'#e8b98f'}"/><ellipse cx="100" cy="82" rx="38" ry="44" fill="${skin||'#e8b98f'}"/><path d="M62 76c0-30 16-44 38-44s38 14 38 44c-8-12-20-18-38-18s-30 6-38 18z" fill="${hair}"/><circle cx="86" cy="82" r="4" fill="#1f2937"/><circle cx="114" cy="82" r="4" fill="#1f2937"/><path d="M90 106q10 6 20 0" stroke="#7f1d1d" stroke-width="3" fill="none" stroke-linecap="round"/>${acc?ACC[acc]||'':''}</svg>`;
const ACC={glasses:`<g fill="none" stroke="#111" stroke-width="3.5"><rect x="74" y="72" width="22" height="17" rx="5"/><rect x="104" y="72" width="22" height="17" rx="5"/><path d="M96 80h8"/></g>`,bun:`<circle cx="100" cy="30" r="15" fill="#7c2d12"/>`,beard:`<path d="M66 92c4 30 18 38 34 38s30-8 34-38c-8 10-20 14-34 14s-26-4-34-14z" fill="#d6d3d1"/>`,cap:`<path d="M58 62c4-24 22-34 42-34s38 10 42 34z" fill="#0b3b2a"/><path d="M58 62h96l-10 8H58z" fill="#052e1f"/>`,hat:`<path d="M54 52h92l-8-24H62z" fill="#111"/><rect x="40" y="50" width="120" height="8" rx="4" fill="#111"/>`};
const pf=k=>{const n=NPC[k]||k;return `<div class="face">${face(n.col,n.hair,n.acc)}</div>`};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const mute=()=>{try{return localStorage.getItem('ka_mute')==='1'}catch(e){return false}};
let AC=null;const actx=()=>{try{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}};
const SND={
 paper(){if(mute())return;const a=actx();if(!a)return;const n=a.createBuffer(1,a.sampleRate*.25,a.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2)*.5;const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();f.type='highpass';f.frequency.value=1800;g.gain.value=.25;s.buffer=n;s.connect(f).connect(g).connect(a.destination);s.start()},
 beat(){if(mute())return;const a=actx();if(!a)return;[0,.22].forEach(t=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=58;g.gain.setValueAtTime(.0001,a.currentTime+t);g.gain.exponentialRampToValueAtTime(.6,a.currentTime+t+.02);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+t+.18);o.connect(g).connect(a.destination);o.start(a.currentTime+t);o.stop(a.currentTime+t+.2)})},
 stamp(){if(mute())return;const a=actx();if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type='square';o.frequency.setValueAtTime(140,a.currentTime);o.frequency.exponentialRampToValueAtTime(40,a.currentTime+.18);g.gain.setValueAtTime(.35,a.currentTime);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+.22);o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+.25)}
};
const ok=()=>{try{KA.sfx.ok()}catch(e){}try{streakUp()}catch(e){}},bad=()=>{try{KA.sfx.bad()}catch(e){}try{streakDown()}catch(e){}},win=()=>{try{KA.sfx.win()}catch(e){}};
function flt(txt,col,el){const r=el?el.getBoundingClientRect():{left:innerWidth/2,top:innerHeight/2,width:0};const d=document.createElement('div');d.className='flt';d.style.left=(r.left+r.width/2-40)+'px';d.style.top=(r.top)+'px';d.style.color=col||'#f3e3b3';d.textContent=txt;document.body.appendChild(d);setTimeout(()=>d.remove(),1200)}
function bigText(t){const d=document.createElement('div');d.className='ko';d.innerHTML=`<b>${esc(t)}</b>`;document.body.appendChild(d);setTimeout(()=>d.remove(),1600)}
function shakeScreen(){const a=$('#app');a.classList.remove('shake');void a.offsetWidth;a.classList.add('shake')}
const toast=t=>KA.toast&&KA.toast(t);

/* ================= DURUM ================= */
const KEY='ka_rw1';
const SKILLS={skeptic:{n:'Şüpheci',ic:'🧠',max:3,d:'Raporlardaki kusurlu cümlelerin çevresinde parıltı belirir; seviye arttıkça daha net.'},lexicon:{n:'Dil Kurdu',ic:'📚',max:2,d:'Düelloda eldeki kart sayısı 4 → 5 → 6. Kelime kartları +%10 hasar.'},synth:{n:'Sentez Ustası',ic:'🔗',max:2,d:'Boşluk ve sentez görevlerinde yanlış seçenekleri eler; kanıt kombolarına +%25.'},nerve:{n:'Çelik Sinir',ic:'🧊',max:2,d:'Baskında +10/+20 saniye; düelloya kalkanla başlarsın.'}};
const fresh=()=>({v:1,start:false,placed:false,lvl:2,perf:0,day:1,part:'morning',mask:80,inf:1,focus:5,ins:2,xp:0,sp:0,sk:{skeptic:0,lexicon:0,synth:0,nerve:0},
 deck:{},ev:[],brief:[],epi:[],rel:Object.fromEntries(Object.keys(NPC).map(k=>[k,{t:0,s:0,r:0}])),lex:{},m:null,lunch:null,duel:null,hearing:[],chap:false,snaps:[],leak:{},gaunt:{i:0,best:0,run:null},stats:{exp:0,miss:0,duels:0},pro:false,seen:{},watch:{},shards:[],whispers:[],clues:[],accuse:null,streak:0,rev:{},learnt:{},st2:{},vq:{},risk:{}});
let S=null;
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||S.v!==1)S=fresh();
(function(){const f=fresh();Object.keys(f).forEach(k=>{if(!(k in S))S[k]=f[k]})})();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function addCard(w,silent){if(!W[w]||W[w].k==='lex')return false;if(S.deck[w])return false;S.deck[w]={lv:1,due:(S?S.day:1)+(silent?3:2),n:0};if(!silent)toast('Yeni kart: '+w+(W[w].leg?' (Efsanevi)':''));return true}
if(!Object.keys(S.deck).length)STARTER.forEach(w=>addCard(w,true));
function addEv(id){if(!EV[id]||S.ev.includes(id))return false;S.ev.push(id);return true}
function gainXp(n){S.xp+=n;try{KA.addXp(n)}catch(e){}const pts=Math.floor(S.xp/40)-Math.floor((S.xp-n)/40);if(pts>0){S.sp+=pts;toast('Yetenek puanı kazandın! Yurt Odası → Yetenekler')}}
function mask(d,why){const was=S.mask;S.mask=clamp(S.mask+d,0,100);if(d<0)flt((d)+' Maske','#fca5a5');else if(d>0)flt('+'+d+' Maske','#86efac');if(S.mask===0&&was>0){save();setTimeout(exposed,700)}}
function focus(d){S.focus=clamp(S.focus+d,0,5)}
function ins(d){S.ins=Math.max(0,S.ins+d);if(d>0)flt('+'+d+' İçgörü','#fde68a')}
function snap(){const c=JSON.parse(JSON.stringify(S));delete c.snaps;S.snaps=(S.snaps||[]).filter(x=>x.day!==S.day).concat([{day:S.day,s:c}]).slice(-4)}
const LV=['','B1','B2','C1'];
function perfEnd(miss){if(miss===0)S.perf++;else if(miss>=3)S.perf--;if(S.perf>=2&&S.lvl<3){S.lvl++;S.perf=0;toast('Okuman güçleniyor: metinler zorlaşacak ('+LV[S.lvl]+')')}if(S.perf<=-2&&S.lvl>1){S.lvl--;S.perf=0;toast('Zorluk biraz azaltıldı ('+LV[S.lvl]+')')}}
const day=()=>DAYS[S.day-1];
const rusty=w=>S.deck[w]&&S.day>=S.deck[w].due;

/* ================= HUD ================= */
function hud(){
 const d=day();const pi=['morning','lunch','eve','night'].indexOf(S.part);
 return `<div class="hud" role="status">
  <span class="r ${S.mask<30?'low':''}" title="Maske: sahte kimliğinin sağlamlığı">🎭 <span class="bar"><b style="width:${S.mask}%"></b></span>${S.mask}%</span>
  <span class="r" title="Nüfuz">🏛️ ${S.inf}</span>
  <span class="r" title="Odak (her gün yenilenir)">⚡ <span class="dots">${[0,1,2,3,4].map(i=>`<u class="${i<S.focus?'on':''}"></u>`).join('')}</span></span>
  <span class="r" title="İçgörü jetonu">✒️ ${S.ins}</span>
  <span class="r" title="Görünmez seviye">${LV[S.lvl]}</span>${(S.streak||0)>=2?`<span class="r fire" title="Doğru cevap serisi">🔥 ${S.streak}</span>`:''}
  <span class="day">GÜN ${S.day}/30</span>
 </div>`;
}
function view(html){const a=$('#app');a.innerHTML=html;window.scrollTo({top:0});SND.paper()}

/* ================= GİRİŞ ================= */
const CREST=`<svg viewBox="0 0 100 100" class="crest" aria-hidden="true"><path d="M50 6l36 14v26c0 24-16 40-36 48C30 86 14 70 14 46V20z" fill="#0F241D" stroke="#D4AF37" stroke-width="3"/><path d="M34 60c6-16 12-26 16-30 4 4 10 14 16 30-6-4-11-6-16-6s-10 2-16 6z" fill="#D4AF37"/><circle cx="50" cy="36" r="4" fill="#9B1B30"/></svg>`;
function title(){
 view(`<div class="title">${CREST}<div class="lbl">Pharos · Hikâye Oyunu</div><h1>THE IMPOSTOR<br>RAVENWOOD FILES</h1><div class="tg">Bölüm 1 · Yalan Satırların Arasında</div>
  <div class="note">Ablan <b>Elara</b>, Ravenwood Enstitüsü'nde burslu okurken ortadan kayboldu. Okul, "psikolojik çöküntü yaşayıp kendi isteğiyle ayrıldığını" söyleyen resmi bir rapor yayınladı. Sana ulaşan son notu tek cümleydi; ardından gece yarısı telefonuna bozuk bir sesli mesaj düştü:<div style="margin-top:10px;font-size:19px">"Raporu dikkatli oku, yalan satırların arasında. <b>Sakın benim adımla gelme.</b>"</div><div class="sig">— E.</div></div>
  <p class="mut" style="max-width:560px;margin:22px auto 0">Sahte bir kimlik ve sahte bir burs dosyasıyla okula sızıyorsun. 30 gün içinde gerçeği bulmalısın; yoksa "Büyük Denetim" günü maskeni düşürür. Okuduğun her rapor bir ipucu, öğrendiğin her kelime bir silah.</p>
  <div class="row" style="justify-content:center;margin-top:18px"><button class="rbtn" data-a="startgame">${S.start?'Devam et':S.pro?'Kimliğini hazırla':'▶ Elara\'nın son mesajını dinle'}</button>${S.start?`<button class="rbtn ghost" data-a="newgame">Yeni oyun</button>`:''}</div>
 </div>`);
}
/* ---------- Sahte Başvuru: seviye testi ---------- */
let PL=null;
function placement(){PL={i:0,score:0,t0:Date.now(),pick:null};placeQ()}
function placeQ(){
 const q=PLACE[PL.i];
 view(`<div class="panel flow"><div class="row"><div>${pf('kaelen')}</div><div style="flex:1"><div class="lbl">Sahte Başvuru · ${PL.i+1}/${PLACE.length}</div><p class="say" style="margin:6px 0 0">${PL.i===0?'"Kimliğini basıyorum. Ama giriş mülakatında bu soruları bilmezsen kapıdan adım atamazsın. Hızlı ol; süre tutuyorum."':['"Güzel. Devam."','"Dekan bu tür sorulara bayılır."','"Bunu bilen burslu az."','"Paragraf okuma. Satır arasına bak."','"Sonuncusu. Dikkat: C1 sorusu."'][PL.i-1]}</p></div></div>
  ${q.p?`<div class="doc" style="font-size:16.5px">${esc(q.p)}</div>`:''}
  <div class="say" style="font-size:18px">${esc(q.q)}</div>
  <div class="opts">${shuf(q.o.map((o,i)=>[o,i])).map(([o,i])=>`<button class="opt2" data-a="placeans" data-i="${i}">${esc(o)}</button>`).join('')}</div></div>`);
}
function placeAns(i,el){
 const q=PLACE[PL.i];const okk=i===q.a;document.querySelectorAll('.opt2').forEach(b=>{b.disabled=true;if(+b.dataset.i===q.a)b.classList.add('ok')});
 if(okk){PL.score+=q.lv;ok()}else{el.classList.add('no');bad()}
 setTimeout(()=>{PL.i++;if(PL.i<PLACE.length)placeQ();else placeEnd()},850);
}
function placeEnd(){
 const sec=(Date.now()-PL.t0)/1000,max=PLACE.reduce((t,q)=>t+q.lv,0);let r=PL.score/max;if(sec<60)r+=.05;if(sec>150)r-=.08;
 S.lvl=r>=.8?3:r>=.45?2:1;S.placed=true;S.start=true;snap();save();
 const lvT={1:'B1: Kapıdan girdin ama dikkatli ol. Metinlerde ipuçları daha belirgin olacak.',2:'B2: Sağlam bir burslu profili. Oyun sana göre ayarlandı.',3:'C1: Kaelen ıslık çalıyor: "Sen burslu değil, profesör gibisin." Zorluk yüksek.'};
 view(`<div class="panel flow" style="text-align:center"><div class="lbl">Kimlik hazır</div><div class="big">${LV[S.lvl]}</div><p class="say">${lvT[S.lvl]}</p><p class="mut">Bu seviye görünmezdir: hatasız okudukça oyun fark ettirmeden zorlaşır, zorlandığında hafifler.</p><div class="row" style="justify-content:center"><button class="rbtn" data-a="hub">Ravenwood'a gir</button></div></div>`);
}
/* ================= KAMPÜS ================= */
const LOCS=[
 {k:'amfi',n:'Büyük Amfi',d:'Söz düelloları ve münazaralar',ic:'<path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6"/>'},
 {k:'lab',n:'Nöro-Etik Laboratuvarı',d:'Deney raporları, yan etki belgeleri',ic:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/>'},
 {k:'arsiv',n:'Yasaklı Arşiv',d:'Gece baskınları',need:2,ic:'<path d="M4 4h16v4H4zM5 8v12h14V8M10 12h4"/>'},
 {k:'dekan',n:'Dekanlık Ofisi',d:'Sözleşmeler ve tuzaklar',ic:'<path d="M4 20h16M6 20V8l6-4 6 4v12M10 12h4M10 16h4"/>'},
 {k:'kahve',n:'The Inkwell',d:'Bilgi ticareti, dedikodu',ic:'<path d="M4 9h12v5a5 5 0 0 1-10 0zM16 10h2a2 2 0 0 1 0 4h-2M7 3c0 2 2 2 2 4M11 3c0 2 2 2 2 4"/>'},
 {k:'yurt',n:'Yurt Odan',d:'Zihin Sarayı, Kelime Ocağı',ic:'<path d="M3 11l9-7 9 7v9H3zM9 20v-6h6v6"/>'}
];
const PARTS=[['morning','Sabah','Okuma görevi'],['lunch','Öğle','Kampüs'],['eve','Akşam','Yüzleşme'],['night','Gece','Yurt odası']];
function hub(){
 if(!S.start)return title();
 if(S.mask<=0)return exposed();
 if(S.chap&&S.part==='end')return chapterEnd();
 const d=day();const pi=PARTS.findIndex(p=>p[0]===S.part);
 const nextLbl={morning:`Sabah: ${d.title}`,lunch:'Öğle: kiminle konuşacaksın?',eve:d.eve?`Akşam: ${DUELS[d.eve].title}`:'Akşam: sessiz bir akşam',night:'Gece: Yurt Odası'}[S.part];
 const locked=d.need&&S.inf<d.need;
 view(hud()+`<div class="panel"><div class="dayban"><div><div class="lbl">Gün ${S.day} · ${esc(LOCS.find(l=>l.k===d.place).n)}</div><h2 style="margin:4px 0 6px">${esc(d.title)}</h2><div class="skillchip">📖 Bugün çalışacağın beceri: ${esc(SKN[d.mode]||'')}</div><p class="mut" style="margin:0">${esc(d.brief)}</p></div>
  <div class="row" style="flex-direction:column;align-items:stretch"><button class="rbtn" data-a="go" ${locked&&S.part==='morning'?'disabled':''}>${esc(nextLbl)} →</button>${locked&&S.part==='morning'?`<small class="mut">Yasaklı Arşiv için Nüfuz ${d.need} gerekiyor. Akşam düellosunu kazan.</small>`:''}</div></div>
  <div class="parts">${PARTS.map((p,i)=>`<div class="part ${i<pi?'done':i===pi?'now':''}">${p[1]}<b>${p[2]}</b></div>`).join('')}</div></div>
  <div class="campus">${LOCS.map(l=>{const lock=l.need&&S.inf<l.need;return `<button class="loc ${l.k===d.place?'today':''} ${lock?'lock':''}" data-a="loc" data-k="${l.k}" ${lock?`data-need="${l.need}"`:''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${l.ic}</svg><b>${l.n}</b><small>${l.d}</small></button>`}).join('')}</div>
  ${mysteryPanel()}<div class="row" style="margin-top:14px"><button class="rbtn ghost sm" data-a="yurt">🛏️ Yurt Odası</button><button class="rbtn ghost sm" data-a="rels">👥 Karakterler</button><button class="rbtn ghost sm" data-a="deck">🃏 Deste (${Object.keys(S.deck).length})</button><button class="rbtn ghost sm" data-a="leak">⚡ Günlük Sızıntı</button>${S.chap?`<button class="rbtn ghost sm" data-a="gaunt">🏆 Yeraltı Münazara Kulübü</button>`:''}<button class="rbtn ghost sm" data-a="title">☰ Menü</button></div>`);
}
function goPart(){
 const d=day();
 if(S.part==='morning')return morning();
 if(S.part==='lunch')return lunch();
 if(S.part==='eve'){if(d.eve)return duelStart(d.eve,'story');S.part='night';save();return night()}
 if(S.part==='night')return night();
}
function locInfo(k){const l=LOCS.find(x=>x.k===k),d=day();if(k==='yurt')return night(true);if(k===d.place&&S.part==='morning')return morning();
 const lines={amfi:'Amfi bugün sessiz. Söz düelloları duyurulduğunda burada olacaksın.',lab:'Laboratuvar koridorunda klor ve kahve kokusu. Kapılar kart okuyuculu.',arsiv:S.inf<2?'Arşiv kapısında "Nüfuz Seviyesi 2" yazıyor. Önce adını duyurmalısın.':'Arşivin kokusu: eski kâğıt ve sır.',dekan:'Dekanlık sekreteri gülümsüyor: "Dekan Bey sizi çağırdığında haber veririz."',kahve:'The Inkwell\'de fısıltılar. Öğle saatinde biriyle konuşabilirsin.'};
 toast(lines[k]||l.n)}
/* ================= KELİME PENCERESİ ================= */
function wordPop(key,surface){
 const w=W[key];if(!w)return;const seen=S.lex[key]||0;
 const sentence=(()=>{const el=document.querySelector(`[data-w="${key}"]`);const s=el&&el.closest('.sn,.ls,p,.cl');return s?s.textContent:''})();
 const opts=shuf([w.tr,...shuf(Object.values(W).filter(x=>x!==w&&x.pos===w.pos).map(x=>x.tr)).slice(0,2)]);
 const d=document.createElement('div');d.className='wpop';d.innerHTML=`<div class="in" role="dialog" aria-label="${esc(surface)}"><div class="row" style="justify-content:space-between"><div><div class="lbl">${esc(w.pos)} · ${w.k==='lex'?'akademik kelime':'kart: '+{atk:'saldırı',mod:'güçlendirici',def:'savunma'}[w.k]}</div><h3>${esc(surface)}</h3></div><button class="rbtn ghost sm" data-a="wclose">Kapat</button></div>
  <div class="stp"><b>1 · Kök ve bağlam (ücretsiz)</b><div class="mut" style="margin-top:4px">${esc(w.root)}</div>${sentence?`<div style="margin-top:8px;font-family:var(--serif);font-style:italic">“${esc(sentence.trim())}”</div>`:''}</div>
  <div class="stp" id="wst2"><b>2 · İngilizce tanım ve eşdizim (ücretsiz)</b><div style="margin-top:4px">${esc(w.def)}</div><div class="mut" style="margin-top:4px">En sık: <b class="gold">${esc(w.col)}</b></div></div>
  <div class="stp" id="wst3"><b>3 · Tahmin et ya da aç</b>${S.lex[key]===2?`<div style="margin-top:6px;font-size:18px">${esc(w.tr)}</div>`:`<p class="mut" style="margin:4px 0 8px">Bağlamdan çöz: doğru tahmin <b>+1 İçgörü</b> kazandırır.</p><div class="opts" style="margin-top:6px">${opts.map(o=>`<button class="opt2" data-a="wguess" data-k="${key}" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="row" style="margin-top:10px"><button class="rbtn ghost sm" data-a="wreveal" data-k="${key}">Türkçesini aç (${seen?'1 İçgörü':'ilk sefer ücretsiz'})</button><button class="rbtn ghost sm" data-a="wsay" data-k="${key}">🔊 Dinle</button></div>`}</div></div>`;
 document.body.appendChild(d);
}
function wordSolved(key,how){
 const w=W[key];S.lex[key]=2;const isNew=addCard(key);try{learn(key,w.tr)}catch(e){}
 const el=$('#wst3');if(el)el.innerHTML=`<b>3 · Türkçesi</b><div style="margin-top:6px;font-size:19px">${esc(w.tr)}</div>${how==='guess'?'<div class="tip ok" style="margin-top:8px">Bağlamdan çözdün! +1 İçgörü</div>':''}${isNew?`<div class="tip ok" style="margin-top:8px">Bronz kart olarak destene eklendi.</div>`:w.k==='lex'?`<div class="tip" style="margin-top:8px">Akademik kelime defterine eklendi. <button class="rbtn ghost sm" data-a="wlist" data-k="${key}">Kelime listeme ekle</button></div>`:''}`;
 document.querySelectorAll(`[data-w="${key}"]`).forEach(x=>x.classList.add('known'));
 gainXp(2);save();
}

/* ================= SABAH: OKUMA MODLARI ================= */
function mk(t){let o='',i=0;const re=/\{\{([^|}]+)\|([^}]+)\}\}/g;let m;while((m=re.exec(t))){o+=esc(t.slice(i,m.index))+`<span class="aw ${S.lex[m[2]]===2?'known':''}" data-w="${m[2]}" data-surf="${esc(m[1])}">${esc(m[1])}</span>`;i=m.index+m[0].length}return o+esc(t.slice(i))}
const plain=t=>t.replace(/\{\{([^|}]+)\|[^}]+\}\}/g,'$1');
function docHead(d){return `<div class="dh">${esc(d.head)}</div><h2>${esc(d.title)}</h2><div class="ds">${esc(d.sub||'')}</div>`}
const evCard=id=>{const e=EV[id];return `<div class="evc"><i>📄</i><div><b>${esc(e.t)}</b><small>${esc(e.d)}</small></div></div>`};
function morning(){
 if(!S.seen[S.day])return scene();
 const d=day();if(d.need&&S.inf<d.need){toast('Önce Nüfuz '+d.need+' gerekli');return hub()}
 if(!S.m||S.m.day!==S.day)S.m={day:S.day,mode:d.mode,miss:0};save();
 ({audit:mAudit,contract:mContract,redacted:mRedacted,subtext:mSubtext,raid:mRaid,synth:mSynth,prep:mPrep})[d.mode]();
}
function mFrame(main,side){view(hud()+`<div class="side"><div>${main}</div><aside class="flow">${side}</aside></div>`)}
function backBtn(){return `<button class="rbtn ghost sm" data-a="hub">← Kampüs</button>`}
/* ---------- Yalanı Yakala ---------- */
function mAudit(){
 const d=day(),M=S.m;M.found=M.found||[];M.tip=M.tip||'';
 const eff=S.sk.skeptic+(S.lvl===1?1:0);
 const left=d.targets.filter(t=>!M.found.includes(t.s));
 const pairs=new Set(M.found.map(s=>d.targets.find(t=>t.s===s).pair));
 const body=d.doc.p.map((p,pi)=>{const pg=eff>=1&&left.some(t=>+t.s.split('.')[0]===pi);return `<p class="${pg?'pglow':''}">${p.map((s,si)=>{const id=pi+'.'+si,hit=M.found.includes(id),tg=left.find(t=>t.s===id);const g=tg&&eff>=3?'glow3':tg&&eff>=2?'glow1':'';return `<span class="sn ${hit?'hit':''} ${pairs.has(id)?'pair':''} ${g}" data-a="sent" data-s="${id}">${mk(s)}</span> `}).join('')}</p>`}).join('');
 mFrame(`<div class="doc uv" id="doc">${docHead(d.doc)}${body}</div>`,
  `<div class="panel"><div class="lbl">Yalanı Yakala</div><p style="margin:6px 0">UV büyüteçle <b>çelişen</b> ya da <b>kanıtsız kesinlik</b> taşıyan cümleye dokun. Altı noktalı kelimelere dokunursan anlamını çözebilirsin.</p><div class="big" style="font-size:30px">${M.found.length} / ${d.targets.length}</div><p class="mut" style="margin:0;font-size:13px">Boş yere dokunmak Odak harcar.${eff?' Şüpheci yeteneğin şüpheli yerleri parlatıyor.':''}</p></div>
   ${M.tip}${M.found.map(s=>evCard(d.targets.find(t=>t.s===s).ev)).join('')}
   ${left.length?'':`<button class="rbtn" data-a="mdone">Sabahı bitir →</button>`}${backBtn()}`);
}
function auditClick(id,el){
 const d=day(),M=S.m;if(M.found.includes(id))return;
 const t=d.targets.find(x=>x.s===id);
 if(t){M.found.push(id);addEv(t.ev);S.stats.exp++;SND.stamp();shakeScreen();gainXp(4);
  M.tip=`<div class="tip ok"><b>EXPOSED · ${esc(t.ty)}</b><div style="margin-top:4px">${esc(t.why)}</div></div>`;save();mAudit();
  const n=document.querySelector(`[data-s="${id}"]`);if(n){const r=n.getBoundingClientRect(),st=document.createElement('div');st.className='stamp';st.textContent='EXPOSED';const dr=$('#doc').getBoundingClientRect();st.style.left=(r.left-dr.left+20)+'px';st.style.top=(r.top-dr.top-6)+'px';$('#doc').appendChild(st)}
  return}
 M.miss++;S.stats.miss++;el.classList.add('miss');bad();
 const free=S.lvl===1&&M.miss===1;if(!free){if(S.focus>0)focus(-1);else mask(-3)}
 M.tip=`<div class="tip no">Bu cümle kendi içinde tutarlı görünüyor. ${S.focus?'':'Odağın tükendi; her yanlış dokunuş artık Maske\'ne mal oluyor.'} İpucu: başka bir cümleyle aynı anda doğru olamayan ya da zayıf kanıttan kesin sonuç çıkaran cümleyi ara.</div>`;save();setTimeout(mAudit,350);
}
/* ---------- Şeytanın Sözleşmesi ---------- */
function mContract(){
 const d=day(),M=S.m;M.step=M.step||'read';M.tip=M.tip||'';M.ci=M.ci||0;
 const cls=d.doc.cl.map(c=>`<div class="cl ${M.step!=='read'&&M.step!=='pick'&&c[0]===d.trap?'trap':''} ${M.warn===c[0]?'warn':''}" data-a="clause" data-c="${c[0]}"><b>${c[0]}.</b><span>${mk(c[1])}</span></div>`).join('');
 let side='';
 if(M.step==='read')side=`<div class="panel"><div class="lbl">Şeytanın Sözleşmesi</div><p style="margin:6px 0">Sterling kalemi uzatıyor: "Sadece imza, evladım." Maddeleri oku. <b>provided that</b>, <b>unless</b>, <b>albeit</b>, <b>notwithstanding</b> gibi yapılara dikkat.</p><div class="opts"><button class="opt2" data-a="cdec" data-v="acc">✍️ Kabul et ve imzala</button><button class="opt2" data-a="cdec" data-v="obj">⚖️ Bir maddeye itiraz et</button><button class="opt2" data-a="cdec" data-v="rej">✖ Tümüyle reddet</button></div></div>`;
 else if(M.step==='pick')side=`<div class="panel"><div class="lbl">İtiraz</div><p style="margin:6px 0">Tuzak maddeye dokun. Sahte kimliğin için en tehlikeli olan hangisi?</p></div>${M.tip}`;
 else if(M.step==='checks'){const q=d.checks[M.ci];side=`${M.tip}<div class="panel"><div class="lbl">Maddeyi anladın mı? ${M.ci+1}/${d.checks.length}</div><p style="margin:6px 0;font-weight:700">${esc(q.q)}</p><div class="opts">${q.o.map((o,i)=>`<button class="opt2" data-a="ccheck" data-i="${i}">${esc(o)}</button>`).join('')}</div></div>`}
 else side=`${M.tip}<button class="rbtn" data-a="mdone">Sabahı bitir →</button>`;
 mFrame(`<div class="doc ${M.step==='pick'?'pick':''}">${docHead(d.doc)}${cls}<div style="margin-top:18px;display:flex;justify-content:space-between;font-size:14px;color:#7a6a4a"><span>Scholar: ______________</span><span>Dean A. Sterling</span></div></div>`,side+backBtn());
}
function contractDec(v){
 const M=S.m,d=day();
 if(v==='obj'){M.step='pick';M.tip='';save();return mContract()}
 if(v==='acc'){mask(-20);S.rel.sterling.s=Math.max(0,S.rel.sterling.s-1);M.miss+=2;bad();M.tip=`<div class="tip no"><b>İmzaladın.</b> Madde 7'yi görmedin: "Notwithstanding Clause 3" ile gizlilik sözü geri alındı. Dekanlık artık yazışmalarını "kimlik doğrulama" bahanesiyle okuyabilir. Maske ağır yara aldı.</div>`}
 if(v==='rej'){mask(-10);S.rel.sterling.s+=2;M.miss++;bad();M.tip=`<div class="tip no"><b>Reddettin.</b> Burslu bir öğrencinin bursu reddetmesi şüphe çekti. Sterling gülümsüyor ama not alıyor. Doğru hamle, tuzak maddeye tek tek itiraz etmekti.</div>`}
 M.step='checks';save();mContract();
}
function contractPick(c){
 const M=S.m,d=day();if(M.step!=='pick')return;
 if(c===d.trap){addEv('e_clause7');mask(5);S.rel.sterling.s++;ok();gainXp(5);M.step='checks';M.tip=`<div class="tip ok"><b>İtiraz kabul edildi.</b> Madde 7, "Notwithstanding Clause 3" diyerek gizlilik sözünü bozuyor ve "sole discretion" ile kararı tamamen Enstitü'ye bırakıyor. Sterling maddeyi çiziyor ama gözlerini senden ayırmıyor.</div>`;save();return mContract()}
 M.miss++;bad();
 if(c===d.trap2){M.warn=c;M.tip=`<div class="tip">Madde 5 gerçekten riskli: araştırmayı Komite seçiyor. Ama asıl tehlike başka bir yerde: senin <b>kimliğini</b> doğrulamak isteyen bir madde var.</div>`}
 else{focus(-1);M.tip=`<div class="tip no">Madde ${c} sıradan bir kural. Kimliğini tehlikeye atan maddeyi ara: "notwithstanding" ile başlayan madde neyi geri alıyor?</div>`}
 save();mContract();
}
function contractCheck(i,el){
 const M=S.m,d=day(),q=d.checks[M.ci];document.querySelectorAll('[data-a=ccheck]').forEach(b=>{b.disabled=true;if(+b.dataset.i===q.a)b.classList.add('ok')});
 if(i===q.a){ok();gainXp(2);M.tip=`<div class="tip ok">${esc(q.why)}</div>`}else{el.classList.add('no');bad();M.miss++;focus(-1);M.tip=`<div class="tip no">${esc(q.why)}</div>`}
 M.ci++;if(M.ci>=d.checks.length)M.step='end';save();setTimeout(mContract,900);
}
/* ---------- Yanmış El Yazması ---------- */
function mRedacted(){
 const d=day(),M=S.m;M.fill=M.fill||{};M.locked=M.locked||{};M.tip=M.tip||'';
 const g=d.doc.gaps,ks=Object.keys(g);const allLocked=ks.every(k=>M.locked[k]);
 let pool=d.doc.pool.slice();const extra=pool.filter(p=>!Object.values(g).includes(p));pool=pool.filter(p=>!extra.slice(0,S.sk.synth).includes(p));
 const used=Object.values(M.fill);
 const body=d.doc.p.map(p=>`<p>${mk(p).replace(/\[\[(\d)\]\]/g,(m,k)=>`<span class="gap ${M.fill[k]?'fill':''} ${M.locked[k]?'ok':''} ${M.sel===k?'sel':''}" data-a="gap" data-g="${k}">${esc(M.fill[k]||'█████')}</span>`)}</p>`).join('');
 let side;
 if(!allLocked)side=`<div class="panel"><div class="lbl">Yanmış El Yazması</div><p style="margin:6px 0">Bir geçiş ifadesi seç, sonra karalanmış boşluğa dokun. Hepsini doldurunca kontrol et.</p><div class="chips">${pool.map(p=>`<button class="chip ${M.pick===p?'sel':''} ${used.includes(p)?'used':''}" data-a="chip" data-v="${esc(p)}">${esc(p)}</button>`).join('')}</div><div class="row" style="margin-top:12px"><button class="rbtn" data-a="rcheck" ${ks.every(k=>M.fill[k])?'':'disabled'}>Mührü kır</button></div></div>${M.tip}`;
 else if(!M.topicDone){const t=d.topic;side=`<div class="tip ok">Mantık akışı kuruldu; mühür kırıldı.</div><div class="panel"><div class="lbl">Konu cümlesi</div><p style="margin:6px 0;font-weight:700">${esc(t.q)}</p><div class="opts">${t.o.map((o,i)=>`<button class="opt2" data-a="topic" data-i="${i}">${esc(o)}</button>`).join('')}</div></div>${M.tip}`}
 else side=`${M.tip}${d.ev.map(evCard).join('')}<button class="rbtn" data-a="mdone">Sabahı bitir →</button>`;
 mFrame(`<div class="doc" style="position:relative">${allLocked?'':'<div class="seal" id="seal">E</div>'}${docHead(d.doc)}${body}</div>`,side+backBtn());
}
function redGap(k){const M=S.m;if(M.locked[k])return;if(M.pick){M.fill[k]=M.pick;M.pick=null;M.sel=null}else{if(M.fill[k]){delete M.fill[k]}else M.sel=k}save();mRedacted()}
function redChip(v){const M=S.m;if(M.sel){M.fill[M.sel]=v;M.sel=null;M.pick=null}else M.pick=M.pick===v?null:v;save();mRedacted()}
function redCheck(){
 const d=day(),M=S.m;let wrong=[];Object.keys(d.doc.gaps).forEach(k=>{if(M.locked[k])return;if(M.fill[k]===d.doc.gaps[k])M.locked[k]=true;else wrong.push(k)});
 if(wrong.length){M.miss+=wrong.length;focus(-1);bad();M.tip=`<div class="tip no">${wrong.length} boşluk mantığa oturmadı. ${wrong.map(k=>`<div style="margin-top:4px">Boşluk ${k}: cümleler arasındaki ilişki ne? (ekleme / zıtlık / sonuç)</div>`).join('')}</div>`;wrong.forEach(k=>delete M.fill[k])}
 else{ok();gainXp(6);M.tip=`<div class="tip ok">${Object.keys(d.doc.gaps).map(k=>`<div><b>${esc(d.doc.gaps[k])}</b> ${esc(d.doc.why[k])}</div>`).join('')}</div>`;const s=$('#seal');if(s)s.classList.add('broken')}
 save();setTimeout(mRedacted,wrong.length?400:700);
}
function redTopic(i,el){const d=day(),M=S.m,t=d.topic;if(i===t.a){ok();M.topicDone=true;d.ev.forEach(addEv);gainXp(3);M.tip=`<div class="tip ok">${esc(t.why)}</div>`;save();mRedacted()}else{el.classList.add('no');bad();M.miss++;focus(-1);save()}}
/* ---------- Satır Arası ---------- */
const VIC={'Şüpheci':['🧠','#7c3aed'],'Diplomat':['🕊️','#0e7490'],'Asi':['🔥','#9B1B30']};
function mSubtext(){
 const d=day(),M=S.m;M.qi=M.qi||0;M.tip=M.tip||'';
 const body=d.doc.p.map(p=>`<p>${mk(p)}</p>`).join('');
 let side;
 if(M.qi<d.qs.length){const q=d.qs[M.qi];side=`<div class="panel"><div class="lbl">Satır Arası · ${M.qi+1}/${d.qs.length}</div><p style="margin:6px 0;font-weight:700">${esc(q.q)}</p><div class="voices">${q.voices.map((v,i)=>`<button class="voice" data-a="voice" data-i="${i}"><i style="background:${VIC[v[0]][1]}33">${VIC[v[0]][0]}</i><span><b style="color:${VIC[v[0]][1]}">${esc(v[0])}</b>${esc(v[1])}</span></button>`).join('')}</div></div>${M.tip}`}
 else side=`${M.tip}${d.ev.map(evCard).join('')}<button class="rbtn" data-a="mdone">Sabahı bitir →</button>`;
 mFrame(`<div class="doc">${docHead(d.doc)}${body}<div style="text-align:right;font-style:italic">— H. Moreau</div></div>`,side+backBtn());
}
function voiceAns(i,el){
 const d=day(),M=S.m,q=d.qs[M.qi];
 if(i===q.a){ok();gainXp(3);M.tip=`<div class="tip ok">${esc(q.why)}</div>`;M.qi++;if(M.qi>=d.qs.length)d.ev.forEach(addEv);save();mSubtext()}
 else{el.classList.add('no');bad();M.miss++;focus(-1);save();el.disabled=true}
}
/* ---------- Gece Baskını ---------- */
let RT=null;
function mRaid(){
 const d=day(),M=S.m;M.phase=M.phase||'brief';const T=[0,85,70,60][S.lvl]+S.sk.nerve*10;if(M.left==null)M.left=T;M.si=M.si||0;M.tip=M.tip||'';
 clearInterval(RT);
 let main='';
 if(M.phase==='brief')main=`<div class="panel flow"><div class="lbl">Gece Kütüphanesi Baskını</div><p class="say">Saat 02:14. Kapı kodu çalışıyor. Bekçinin turu <b>${M.left} saniye</b> sonra R koridorunda.</p><p class="mut">1. aşama (göz gezdirme): üç belgeden doğrusunu sadece başlık ve ilk/son cümleden seç. Yanlış belge 8 saniye kaybettirir.<br>2. aşama (tarama): doğru belgede istenen bilgiyi bul ve dokun. Yanlış dokunuş 5 saniye.</p><button class="rbtn red" data-a="raidgo">Kapıyı aç</button></div>`;
 else if(M.phase==='skim')main=`<div class="timer" id="tm">${M.left}</div><div class="panel"><p style="margin:0 0 10px;font-weight:700">${esc(d.skim.q)}</p><div class="tabs">${d.tabs.map(t=>`<button class="tabd" data-a="tab" data-t="${t.id}"><b>${esc(t.t)}</b>${esc(t.first)} <span class="gapt">[ … ]</span> ${esc(t.last)}</button>`).join('')}</div></div>${M.tip}`;
 else if(M.phase==='scan'){const t=d.tabs.find(x=>x.id===d.skim.a),q=d.scan[M.si];
  const tk=s=>esc(s).replace(/(\b[A-Z]\. [A-Z][a-z]+\b|Library staff|\bR-\d\d\b|\b\d{1,2} Oct\b|\b\d\d:\d\d\b|\b\d{4}\b)/g,m=>`<span class="tok ${M.got&&M.got.includes(m)?'ok':''}" data-a="tok" data-t="${m}">${m}</span>`);
  main=`<div class="timer" id="tm">${M.left}</div><div class="panel" style="margin-bottom:10px"><b>Tara: ${esc(q.q)}</b></div><div class="doc" style="font-size:16px"><div class="dh">VAULTED LIBRARY</div><h2>${esc(t.t)}</h2>${t.p.map(p=>`<p>${tk(p)}</p>`).join('')}</div>${M.tip}`}
 else if(M.phase==='fail')main=`<div class="panel flow"><div class="lbl">Yakalanmak üzereydin</div><p class="say">Bekçinin feneri koridoru taradı. Son anda pencereden çıktın ama kartının kaydı düştü. Maske yara aldı.</p><button class="rbtn red" data-a="raidretry">Ertesi gece tekrar dene</button></div>`;
 else main=`<div class="panel flow"><div class="lbl">Çıkış</div>${M.tip}${d.ev.map(evCard).join('')}<p class="say">Saat 02:16'da kapı arkandan kapandı. Elinde Moreau'nun adı var.</p><button class="rbtn" data-a="mdone">Sabahı bitir →</button></div>`;
 view(hud()+`<div class="raid ${M.left<=15&&['skim','scan'].includes(M.phase)?'alarm':''}" id="raid">${main}<div class="row" style="margin-top:12px">${backBtn()}</div></div>`);
 if(['skim','scan'].includes(M.phase))RT=setInterval(()=>{if(!document.getElementById('tm')){clearInterval(RT);return}M.left--;const e=$('#tm');if(e)e.textContent=M.left;if(M.left<=15){$('#raid')&&$('#raid').classList.add('alarm');SND.beat()}if(M.left%5===0)save();if(M.left<=0){clearInterval(RT);M.phase='fail';mask(-15);M.miss+=2;bad();save();mRaid()}},1000);
}
function raidTab(id,el){const d=day(),M=S.m;if(id===d.skim.a){ok();M.phase='scan';M.tip='';gainXp(3)}else{M.left=Math.max(1,M.left-8);M.miss++;bad();el.classList.add('shake');M.tip=`<div class="tip no">Bu belge işe yaramaz: başlığı ve ilk cümlesi konunun ${id==='a'?'temizlik takvimi':'bir resepsiyon faturası'} olduğunu söylüyor. -8 sn</div>`}save();mRaid()}
function raidTok(t,el){const d=day(),M=S.m,q=d.scan[M.si];M.got=M.got||[];
 if(t===q.tok||t.includes(q.tok)){ok();M.got.push(t);M.si++;M.tip='';if(M.si>=d.scan.length){clearInterval(RT);M.phase='done';d.ev.forEach(addEv);addClue('rh_julian');gainXp(8);M.tip=`<div class="tip ok">R-17 · 15 Ekim · 02:10 · <b>H. Moreau</b> (personel kartı) · onay kodu <b>4179</b>. Elara'nın kaybolduğu gecenin ertesinde, gece yarısından sonra Moreau ham verinin saklandığı rafa girmiş.</div>`}}
 else{M.left=Math.max(1,M.left-5);M.miss++;bad();el.classList.add('shake');M.tip=`<div class="tip no">Bu değil. -5 sn</div>`}save();mRaid()}
/* ---------- Çapraz Sentez ---------- */
function mSynth(){
 const d=day(),M=S.m;M.li=M.li||0;M.selR=M.selR||[];M.oks=M.oks||[];M.tip=M.tip||'';
 const col=(side,doc,cls)=>`<div class="doc ${cls}"><div class="dh">${esc(doc.t)}</div><div class="ds">${esc(doc.sub)}</div>${doc.p.map((p,i)=>{const k=side+i;const sel=side==='l'?M.selL===i:M.selR.includes(i);return `<span class="ls ${sel?'sel':''} ${M.oks.includes(k)?'ok':''}" data-a="ls" data-side="${side}" data-i="${i}">${mk(p)}</span>`}).join('')}</div>`;
 let side;
 if(M.li<d.links.length){const L=d.links[M.li];side=`<div class="panel"><div class="lbl">Çapraz Sentez · ${M.li+1}/${d.links.length}</div><p style="margin:6px 0;font-weight:700">${esc(L.q)}</p><p class="mut" style="margin:0 0 8px;font-size:13px">Soldan bir cümle, sağdan ${L.r.length>1?'ilgili cümleleri':'bir cümle'} seç; sonra kırmızı iple bağla.</p><button class="rbtn" data-a="link" ${M.selL!=null&&M.selR.length?'':'disabled'}>🧵 Bağla</button></div>${M.tip}`}
 else if(!M.synDone){const q=d.synth;let o=q.o.map((x,i)=>[x,i]);if(S.sk.synth)o=o.filter(([x,i])=>i===q.a||i!==o.find(([y,j])=>j!==q.a)[1]);side=`${M.tip}<div class="panel"><div class="lbl">Sentez</div><p style="margin:6px 0;font-weight:700">${esc(q.q)}</p><div class="opts">${o.map(([x,i])=>`<button class="opt2" data-a="syn" data-i="${i}">${esc(x)}</button>`).join('')}</div></div>`}
 else side=`${M.tip}${d.ev.map(evCard).join('')}<button class="rbtn" data-a="mdone">Sabahı bitir →</button>`;
 mFrame(`<div class="two">${col('l',d.left,'')}${col('r',d.right,'diary')}</div>`,side+backBtn());
}
function synSel(side,i){const M=S.m;if(side==='l')M.selL=M.selL===i?null:i;else M.selR=M.selR.includes(i)?M.selR.filter(x=>x!==i):M.selR.concat(i);save();mSynth()}
function synLink(){const d=day(),M=S.m,L=d.links[M.li];const okk=M.selL===L.l&&M.selR.length===L.r.length&&L.r.every(x=>M.selR.includes(x));
 if(okk){ok();gainXp(4);M.oks.push('l'+L.l,...L.r.map(x=>'r'+x));M.tip=`<div class="tip ok"><b>${L.ty==='contra'?'Çelişki bulundu':'Ortak nokta bulundu'}.</b> ${esc(L.why)}</div>`;M.li++;M.selL=null;M.selR=[]}
 else{bad();M.miss++;focus(-1);M.tip=`<div class="tip no">Bu iplik tutmadı. ${L.ty==='contra'?'Tarihlere ve saatlere bak: aynı anda iki yerde olunabilir mi?':'İki kaynağın da aynı şekilde andığı bir olay ara.'}</div>`}
 save();mSynth()}
function synAns(i,el){const d=day(),M=S.m;if(i===d.synth.a){ok();gainXp(4);M.synDone=true;d.ev.forEach(addEv);M.tip=`<div class="tip ok">${esc(d.synth.why)}</div>`;save();mSynth()}else{el.classList.add('no');bad();M.miss++;focus(-1);save();el.disabled=true}}
/* ---------- Duruşma Dosyası ---------- */
function mPrep(){
 const M=S.m;M.pick=M.pick||[];
 const items=S.ev.map(id=>`<button class="pin ${M.pick.includes(id)?'sel':''}" data-a="prep" data-e="${id}" style="--r:${(id.length%5-2)*.8}deg"><b>${esc(EV[id].t)}</b><small>${esc(EV[id].src)} · güç ${EV[id].p} · ${({claim:'iddiaya karşı',data:'veriye karşı',motive:'niyete karşı',threat:'tehdide karşı'})[EV[id].tag]}</small></button>`).join('');
 view(hud()+`<div class="panel flow"><div class="lbl">Duruşma Dosyası</div><p class="say" style="margin:0">Sterling bu akşam şunları söyleyecek (Kaelen'in kulağına çalınanlar):</p><ul class="mut" style="margin:0"><li>"Elara 13 Ekim'de ailesiyle ayrıldı." (iddia)</li><li>"Madde 7 uyarınca yazışmalarını inceleyeceğiz." (tehdit)</li><li>"Raporu bağımsız bir doktor onayladı." (veri)</li><li>"Laboratuvar 9 Ekim'den beri kapalı." (iddia)</li></ul><p style="margin:0">Dosyana en fazla <b>4 kanıt</b> koy: <b>${M.pick.length}/4</b>. Kanıtın türü iddianın türüyle eşleşirse kombo gücü artar.</p></div>
 <div class="cork" style="margin-top:12px"><div class="pins">${items}</div></div><div class="row" style="margin-top:12px"><button class="rbtn" data-a="prepdone" ${M.pick.length?'':'disabled'}>Dosyayı kapat →</button>${backBtn()}</div>`);
}
function prepPick(id){const M=S.m;if(M.pick.includes(id))M.pick=M.pick.filter(x=>x!==id);else if(M.pick.length<4)M.pick.push(id);else toast('En fazla 4 kanıt');save();mPrep()}
/* ---------- Sabah sonu ---------- */
function morningDone(){
 const M=S.m||{miss:0};clearInterval(RT);if(day().mode==='prep')S.hearing=(M.pick||[]).slice();
 perfEnd(M.miss||0);gainXp(10);try{S.st2=S.st2||{};const r=S.st2[day().mode]=S.st2[day().mode]||{ok:0,no:0};r.ok+=Math.max(1,day().targets?day().targets.length:3);r.no+=M.miss||0}catch(e){}S.part='lunch';const got=day().mode==='audit'?day().targets.map(t=>t.ev):day().ev||[];S.m=null;save();
 view(hud()+`<div class="panel flow" style="text-align:center"><div class="lbl">Sabah tamam</div><h2 style="margin:0">${esc(day().title)}</h2><p class="say">${(M.miss||0)===0?'Kusursuz okuma. Kimse bir şeyden şüphelenmedi.':(M.miss<3?'İyi iş; birkaç tökezleme oldu ama kimse fark etmedi.':'Zor bir sabahtı. Odağını korumaya çalış.')}</p>${got.filter(e=>S.ev.includes(e)).map(evCard).join('')}<div class="row" style="justify-content:center"><button class="rbtn" data-a="go">Öğleye geç →</button></div></div>`);
}

/* ================= ÖĞLE ================= */
function lunch(){
 const d=day(),L=S.lunch&&S.lunch.day===S.day?S.lunch:(S.lunch={day:S.day,who:null,ans:null});
 if(!L.who){view(hud()+`<div class="panel flow"><div class="lbl">Öğle · Kampüs</div><h2 style="margin:0">Kiminle vakit geçireceksin?</h2><p class="mut" style="margin:0">Bugün sadece birini seçebilirsin. Kısa konuşmalar güven kazandırır ya da şüphe uyandırır.</p><div class="npcs">${d.lunch.map(k=>{const n=NPC[k],r=S.rel[k];return `<button class="npc" data-a="lpick" data-k="${k}">${pf(k)}<span><b>${esc(n.n)}</b><small>${esc(n.r)} · ${esc(n.sp)}</small><span class="rel"><span>Güven ${r.t}</span><span>Şüphe ${r.s}</span><span>Rekabet ${r.r}</span></span></span></button>`}).join('')}</div><div class="row"><button class="rbtn ghost sm" data-a="lskip">Kimseyle konuşmadan geç</button>${backBtn()}</div></div>`);return}
 const D=LUNCH[S.day][L.who],n=NPC[L.who];
 view(hud()+`<div class="panel flow"><div class="row" style="align-items:flex-start;flex-wrap:nowrap"><div class="face lg">${face(n.col,n.hair,n.acc)}</div><div><div class="lbl">${esc(n.n)}</div><p class="say" style="margin:6px 0 0">${esc(D.l)}</p>${D.tr?`<details class="trd"><summary>Türkçesi</summary>${esc(D.tr)}</details>`:''}</div></div>
  ${S.mask<30&&L.ans==null?`<div class="tip no">Maskenin çatladığını hissediyorsun: ${esc(n.n.split(' ')[0])} seni normalden uzun süzüyor.</div>`:''}
  <div class="opts">${D.o.map((o,i)=>`<button class="opt2 ${L.ans===i?'ok':''}" data-a="lans" data-i="${i}" ${L.ans!=null?'disabled':''}>${esc(o[0])}</button>`).join('')}</div>
  ${L.ans!=null?(()=>{const o=D.o[L.ans],e=o[1];const fx=[e.t?`<span class="${e.t>0?'p':'n'}">Güven ${e.t>0?'+':''}${e.t}</span>`:'',e.s?`<span class="${e.s>0?'n':'p'}">Şüphe ${e.s>0?'+':''}${e.s}</span>`:'',e.r?`<span>Rekabet ${e.r>0?'+':''}${e.r}</span>`:'',e.m?`<span class="${e.m>0?'p':'n'}">Maske ${e.m>0?'+':''}${e.m}</span>`:'',e.i?`<span class="p">İçgörü +${e.i}</span>`:''].join('');return `<p class="say" style="border-left:3px solid var(--gold);padding-left:12px">${esc(o[2])}</p><div class="fx">${fx}</div><div class="row"><button class="rbtn" data-a="lend">Devam →</button></div>`})():''}</div>`);
}
function lunchAns(i){const L=S.lunch;if(L.ans!=null)return;L.ans=i;const e=LUNCH[S.day][L.who].o[i][1],r=S.rel[L.who];r.t+=e.t||0;r.s+=e.s||0;r.r+=e.r||0;if(S.mask<30)r.s++;if(e.m)mask(e.m);if(e.i)ins(e.i);gainXp(3);save();lunch()}
function lunchEnd(){S.part='eve';S.lunch=null;save();const d=day();if(d.eve)return hubOrGo();S.part='night';save();night()}
function hubOrGo(){const d=day();view(hud()+`<div class="panel flow" style="text-align:center"><div class="lbl">Akşam</div>${pf(d.eve)}<h2 style="margin:0">${esc(DUELS[d.eve].title)}</h2><p class="say">${esc(DUELS[d.eve].intro)}</p><div class="row" style="justify-content:center"><button class="rbtn red" data-a="go">Düelloya çık</button>${backBtn()}</div></div>`)}
/* ================= DÜELLO ================= */
const TYL={claim:'İDDİA',data:'VERİ',motive:'NİYET SALDIRISI',trap:'TUZAK SORU',threat:'TEHDİT'};
const KTL={atk:'Fiil · saldırı',mod:'Güçlendirici',def:'Savunma'};
function duelStart(key,kind,opp){
 if(S.duel&&S.duel.k===key&&S.duel.kind===kind)return duel();
 const lvm=[0,.85,1,1.1][S.lvl];
 const o=kind==='gaunt'?opp:DUELS[key];const npcK=kind==='gaunt'?null:key;
 const evs=kind==='story'&&key==='sterling'&&S.hearing.length?S.hearing:S.ev;
 const cards=Object.keys(S.deck).concat(evs.map(e=>'ev:'+e));
 const hp=Math.round(o.hp*lvm);
 S.duel={k:key,kind,npc:npcK,opp:{n:kind==='gaunt'?o.n:NPC[key].n,col:kind==='gaunt'?o.col:NPC[key].col,hair:kind==='gaunt'?o.hair:NPC[key].hair,acc:kind==='gaunt'?o.acc:NPC[key].acc,hp,max:hp,ints:o.i,finish:o.finish},me:o.me||60,meMax:o.me||60,room:o.room||50,energy:3,ii:0,draw:shuf(cards),hand:[],disc:[],sel:[],shield:S.sk.nerve*8,st:{stun:0,flust:0},gas:0,gasNow:0,ans:null,log:[],fin:false};
 drawHand();save();duel();
}
function drawHand(){const D=S.duel,n=4+S.sk.lexicon;while(D.hand.length<n){if(!D.draw.length){if(!D.disc.length)break;D.draw=shuf(D.disc);D.disc=[]}D.hand.push(D.draw.pop())}
 const isA=c=>!c.startsWith('ev:')&&W[c]&&W[c].k==='atk';if(!D.hand.some(isA)){const pool=D.draw.concat(D.disc);const a=pool.find(isA);if(a){const out=D.hand.find(c=>!c.startsWith('ev:'))||D.hand[0];D.hand=D.hand.filter(c=>c!==out).concat(a);D.draw=D.draw.filter(c=>c!==a);D.disc=D.disc.filter(c=>c!==a);D.draw.unshift(out)}}}
const cInfo=c=>c.startsWith('ev:')?{ev:1,id:c.slice(3),...EV[c.slice(3)]}:{w:c,...W[c]};
function cardHtml(c,sel,gas){const x=cInfo(c);
 if(x.ev)return `<button class="card ev ${sel?'sel':''}" data-a="card" data-c="${c}"><span class="k">Kanıt · tek kullanım</span><span class="pw">${x.p}</span><b>${esc(x.t)}</b><small>${esc({claim:'İddiaya karşı',data:'Veriye karşı',motive:'Niyete karşı',threat:'Tehdide karşı'}[x.tag])}</small></button>`;
 const dk=S.deck[c]||{lv:1};const ru=rusty(c);
 return `<button class="card ${x.k} ${sel?'sel':''} ${ru?'rust':''} ${dk.lv===3?'gold':''} ${x.leg?'leg':''} ${gas?'gas':''}" data-a="card" data-c="${c}"><span class="k">${KTL[x.k]}</span>${x.k==='atk'?`<span class="pw">${x.b}</span>`:x.k==='mod'?`<span class="pw">×${x.m}</span>`:''}<b>${esc(c)}</b><small>${esc(x.def)}</small><small style="margin-top:4px;font-weight:800;color:#7a6a4a">${['','Bronz','Gümüş','Altın'][dk.lv]}</small></button>`}
function duel(){
 if(!S.duel)return hub();const D=S.duel,o=D.opp,it=o.ints[D.ii%o.ints.length];
 const selC=D.sel.map(cInfo);const pick=t=>selC.find(x=>t==='ev'?x.ev:x.k===t);
 const slot=(t,lab)=>{const x=pick(t);return `<div class="slot ${x?'full':''}">${x?`<b>${esc(x.ev?x.t:x.w)}</b>`:lab}</div>`};
 const defSel=pick('def');
 const st=[D.st.stun?'Sersemledi':'',D.st.flust?'Paniklemiş':'',o.hp<o.max*.4?'Köşeye sıkışmış':'',D.gasNow?'Sen: kafan karışık (Gaslit)':'',D.shield?`Kalkan ${D.shield}`:''].filter(Boolean);
 view(hud()+`<div class="arena">
  <div class="panel"><div class="foe"><div class="face lg">${face(o.col,o.hair,o.acc)}</div><div><div class="lbl">${esc(D.kind==='gaunt'?'Yeraltı Münazara Kulübü':DUELS[D.k].title)}</div><h3 style="margin:2px 0 6px">${esc(o.n)}</h3><div class="hp"><b style="width:${o.hp/o.max*100}%"></b><em>Soğukkanlılık ${o.hp}/${o.max}</em></div></div></div>
   <div class="intent" style="margin-top:12px">${D.st.stun?`<div class="ty">SERSEMLEDİ</div><div>${esc(o.n.split(' ')[0])} toparlanmaya çalışıyor; bu tur saldıramayacak.</div>`:`<div class="ty">SIRADAKİ HAMLE · ${TYL[it.ty]} · ${Math.round(it.dmg*(D.st.flust?.6:1))} hasar${it.gas?' · cevapsız kalırsa kafanı karıştırır':''}</div><div class="say" style="font-size:17px;margin-top:4px">${esc(it.l)}</div>${it.tr?`<details class="trd"><summary>Türkçesi</summary>${esc(it.tr)}</details>`:''}`}</div>
   <div class="room" style="margin-top:12px"><span>Seyirci</span><div class="m"><i style="left:calc(${D.room}% - 2px)"></i></div><span>${D.room>=70?'+1 enerji':''}</span></div>
   ${st.length?`<div class="st" style="margin-top:8px">${st.map(x=>`<span>${x}</span>`).join('')}</div>`:''}
  </div>
  <div class="panel"><div class="row" style="justify-content:space-between"><div style="flex:1;min-width:180px"><div class="lbl">Sen</div><div class="hp me" style="margin-top:6px"><b style="width:${D.me/D.meMax*100}%"></b><em>${D.me}/${D.meMax}</em></div></div><div class="r" style="font:900 15px 'Plus Jakarta Sans'">Retorik ⚡ ${D.energy - D.sel.length}/${D.energy}</div></div>
   ${defSel?`<div class="slot full" style="margin-top:12px"><b>Savunma: ${esc(defSel.w)}</b></div>`:`<div class="stmt" style="margin-top:12px">${slot('ev','Kanıt<br><small>(isteğe bağlı)</small>')}${slot('mod','Güçlendirici<br><small>zarf / sıfat</small>')}${slot('atk','Fiil<br><small>saldırı</small>')}</div>`}
   <div class="row" style="margin-top:10px"><button class="rbtn" data-a="speak" ${D.sel.length?'':'disabled'}>🗣️ Söyle</button><button class="rbtn ghost" data-a="endturn">Turu bitir</button><button class="rbtn ghost sm" data-a="dhelp">?</button></div>
   ${D.log.length?`<div class="tip" style="margin-top:10px">${D.log.slice(-2).map(l=>`<div style="margin-top:4px">${l}</div>`).join('')}</div>`:''}
  </div>
  <div><div class="lbl" style="margin-bottom:6px">Elin · kart seç, cümleni kur</div><div class="hand">${D.hand.map(c=>cardHtml(c,D.sel.includes(c),D.gasNow&&!c.startsWith('ev:'))).join('')}</div></div>
  <div class="row">${D.kind==='story'?backBtn():`<button class="rbtn ghost sm" data-a="gauntquit">Kulüpten çık</button>`}</div>
 </div>`);
}
function cardSel(c){const D=S.duel,x=cInfo(c);
 if(D.sel.includes(c)){D.sel=D.sel.filter(y=>y!==c);save();return duel()}
 const type=x.ev?'ev':x.k;
 if(type==='def'){D.sel=[c]}else{D.sel=D.sel.filter(y=>{const z=cInfo(y);return !(z.k==='def')&&(z.ev?'ev':z.k)!==type});D.sel.push(c)}
 if(D.sel.length>D.energy){toast('Retorik puanın yetmiyor');D.sel.pop()}
 save();duel()}
function speak(){
 if(!S.duel)return;const D=S.duel,o=D.opp,it=o.ints[D.ii%o.ints.length];const sel=D.sel.map(cInfo);
 const ev=sel.find(x=>x.ev),mod=sel.find(x=>x.k==='mod'),vb=sel.find(x=>x.k==='atk'),df=sel.find(x=>x.k==='def');
 let msg='',dmg=0,room=0;
 const lvf=w=>{const d=S.deck[w];return d?(1+.15*(d.lv-1))*(rusty(w)?.7:1):1};
 if(df){const w=df.w;
  if(w==='equivocate'||w==='qualify'){if(it.ty==='trap'){D.ans=w==='equivocate'?'dodge':'half';room=w==='qualify'?6:2;msg=`<b>"${w==='equivocate'?'Bu sorunun cevabı, nasıl tanımladığınıza bağlı…':'Kısmen evet; ancak bunu bir koşula bağlamam gerek…'}"</b> Tuzak soru boşa çıktı.`;ok()}else{room=-10;mask(-3);msg=`Kaçamak cevap seyirciyi soğuttu: bu bir tuzak soru değildi, ${TYL[it.ty].toLowerCase()} karşısında kaçamak zayıflık sayılır.`;bad()}}
  if(w==='concede'){D.shield+=df.v||14;room=it.ty==='trap'?-5:4;msg=`<b>"Bu noktada haklı olabilirsiniz, ancak…"</b> Küçük bir noktayı kabul edip kalkan kurdun (+${df.v||14}).`;ok()}
  if(w==='deflect'){if(['threat','motive'].includes(it.ty)){D.ans='reflect';room=8;msg='<b>"Asıl soru, bu suçlamayı neden şimdi yaptığınız."</b> Saldırıyı geri çevireceksin.';ok()}else{D.ans='halfin';room=-4;msg='Saptırma bu iddiaya pek uymadı; hasarın yarısını alacaksın.';bad()}}
 }else{
  const vw=vb&&vb.w;const fit=vw&&(NEEDS[it.ty]||[]).includes(vw);
  const agree=vw&&['corroborate','substantiate','verify'].includes(vw)&&['claim','motive','threat'].includes(it.ty);
  if(agree){dmg=0;room=-15;D.me=Math.max(0,D.me-8);msg=`<b>Geri tepti!</b> "${vw}" = ${W[vw].tr}. Rakibin iddiasını <b>desteklemiş</b> oldun! Seyirci gülüyor. (-8)`;bad();shakeScreen()}
  else{
   let base=(vb?vb.b*lvf(vw):0)+(ev?ev.p:0);if(!vb&&ev)base=ev.p*.7;
   let mult=mod?mod.m*lvf(mod.w):1;if(mod&&!vb&&!ev){base=4}
   let combo=false;
   const adjOk=mod&&['fallacious','irrefutable','clandestine','unprecedented','machiavellian'].includes(mod.w)&&ev;
   const advOk=mod&&vb&&(vb.mods||[]).includes(mod.w);
   const tagOk=ev&&(ev.tag===it.ty||(ev.tag==='claim'&&it.ty==='trap'));
   if((advOk||adjOk)&&ev&&tagOk&&(fit||adjOk))combo=true;
   dmg=base*mult;
   if(vb){if(fit){dmg*=1.3;room+=8}else{dmg*=.6;room-=8}}
   if(ev&&tagOk)dmg*=1.15;if(combo){dmg*=1.25*(S.sk.synth?1.25:1)}
   if(S.sk.lexicon&&vb)dmg*=1.1;if(D.st.flust)dmg*=1.1;if(o.hp<o.max*.4)dmg*=1.3;
   dmg=Math.round(dmg);
   const sent=vb?SAY[vw].replace('{m} ',mod&&mod.k==='mod'&&!adjOk?mod.w+' ':''):(mod?`This is ${mod.w}`:'Look at this');
   msg=`<i>"${esc(sent)}${ev?': '+esc(ev.t)+(adjOk?` — ${mod.w} evidence`:''):''}."</i> <b>${dmg} hasar</b>`;
   if(vb&&!fit)msg+=` · "${vw}" bu ${TYL[it.ty].toLowerCase()} için zayıf bir cevap (doğal karşılık: ${(NEEDS[it.ty]||[]).slice(0,3).join(', ')}).`;
   if(vb&&fit)msg+=' · Yerinde cevap!';
   if(combo){room+=15;D.st.stun=1;D.st.flust=1;msg=`<b style="color:#d4af37">KUSURSUZ COLLOCATION KOMBOSU!</b> ${msg} · rakip bir tur sersemledi.`;bigText('KOMBO!');win()}else if(dmg)ok();
   o.hp=Math.max(0,o.hp-dmg);
  }
  if(it.gas&&vw&&['scrutinize','verify'].includes(vw))D.ans=D.ans||'half';
 }
 D.room=clamp(D.room+room,0,100);
 D.energy-=D.sel.length;D.sel.forEach(c=>{D.hand=D.hand.filter(y=>y!==c);if(!c.startsWith('ev:'))D.disc.push(c)});D.sel=[];
 D.log.push(msg);D.log=D.log.slice(-6);
 if(D.me<=0){save();return duelLose()}
 if(o.hp<=o.max*.2&&!D.fin){o.hp=Math.max(1,o.hp);D.fin=true;save();duel();return setTimeout(finisher,500)}
 save();duel();
}
function endTurn(){
 if(!S.duel)return;const D=S.duel,o=D.opp,it=o.ints[D.ii%o.ints.length];let msg='';
 if(D.st.stun){D.st.stun=0;msg=`${esc(o.n.split(' ')[0])} sersemlemiş, cevap veremedi.`}
 else{let dmg=Math.round(it.dmg*(D.st.flust?.6:1));D.st.flust=0;
  if(D.ans==='dodge'){dmg=0;msg='Kaçamak cevabın tuzağı boşa çıkardı. Hasar yok.'}
  else if(D.ans==='half'){dmg=Math.round(dmg/2);msg=`Tuzağı kısmen savdın: ${dmg} hasar.`}
  else if(D.ans==='reflect'){const r=Math.round(dmg*.5);o.hp=Math.max(1,o.hp-r);msg=`Saldırıyı geri çevirdin: rakip ${r} hasar aldı, sen hiç almadın.`;dmg=0}
  else if(D.ans==='halfin'){dmg=Math.round(dmg/2)}
  const ab=Math.min(D.shield,dmg);D.shield-=ab;dmg-=ab;
  if(dmg){D.me=Math.max(0,D.me-dmg);msg=msg||`${esc(o.n.split(' ')[0])}: ${dmg} hasar${ab?` (kalkan ${ab} emdi)`:''}.`;D.room=clamp(D.room-4,0,100);flt('-'+dmg,'#fca5a5');bad()}
  if(it.gas&&!D.ans){D.gas=1;msg+=' Tuzak soruyu cevapsız bıraktın: kafan karıştı, sonraki elde kart tanımları bulanık.'}
 }
 D.log.push(msg);D.ii++;D.ans=null;D.energy=3+(D.room>=70?1:0);D.disc.push(...D.hand.filter(c=>!c.startsWith('ev:')));D.hand.filter(c=>c.startsWith('ev:')).forEach(c=>D.draw.unshift(c));D.hand=[];drawHand();D.gasNow=D.gas;D.gas=0;D.sel=[];
 if(D.me<=0){save();return duelLose()}
 save();duel();
}
function finisher(){
 if(!S.duel||document.getElementById('fin'))return;const D=S.duel,f=D.opp.finish;const opts=shuf(f.o);
 const d=document.createElement('div');d.className='wpop';d.id='fin';d.innerHTML=`<div class="in"><div class="lbl" style="color:#fca5a5">COUP DE GRÂCE · BİTİRİCİ DARBE</div><h3 style="margin:6px 0">Son cümle</h3><p class="say">${esc(f.s)}</p><div class="opts">${opts.map(o=>`<button class="opt2" data-a="finans" data-v="${esc(o)}">${esc(o)}${S.lvl===1&&W[o]?` <span class="mut">(${esc(W[o].tr)})</span>`:''}</button>`).join('')}</div></div>`;
 document.body.appendChild(d);
}
function finAns(v,el){
 if(!S.duel)return;const D=S.duel,f=D.opp.finish;const box=$('#fin');
 if(v===f.a){box&&box.remove();D.opp.hp=0;bigText('CASE CLOSED');win();SND.stamp();setTimeout(duelWin,900)}
 else{el.classList.add('no');bad();D.opp.hp=Math.min(D.opp.max,D.opp.hp+Math.round(D.opp.max*.1));D.fin=false;D.room=clamp(D.room-10,0,100);D.log.push(`"${esc(v)}" cümleye oturmadı (${W[v]?esc(W[v].tr):''}). Rakip toparlandı.`);save();setTimeout(()=>{box&&box.remove();duel()},700)}
}
function duelWin(){
 const D=S.duel;if(!D)return;S.stats.duels++;
 if(D.kind==='gaunt')return gauntWin();
 const o=DUELS[D.k];
 if(D.k==='julian'){S.inf=Math.max(S.inf,2);S.rel.julian.t+=3;S.rel.julian.r+=1}
 if(D.k==='sterling'){S.inf=Math.max(S.inf,3);S.chap=true;S.rel.sterling.s+=3;addClue('mc_quote')}
 gainXp(25);S.duel=null;S.part='night';save();
 view(hud()+`<div class="panel flow" style="text-align:center"><div class="lbl">Düello kazanıldı</div>${pf(D.k)}<p class="say">${esc(o.win)}</p><div class="row" style="justify-content:center"><button class="rbtn" data-a="go">Geceye geç →</button></div></div>`);
}
function duelLose(){
 const D=S.duel;mask(-8);const kind=D.kind;S.duel=null;
 if(kind==='gaunt'){S.gaunt.run=null;save();return view(hud()+`<div class="panel flow" style="text-align:center"><div class="lbl">Kulüpte yenildin</div><p class="say">${esc(D.opp.n)} seni alt etti. Destene yeni kartlar katıp tekrar gel.</p><div class="row" style="justify-content:center"><button class="rbtn" data-a="gaunt">Kulübe dön</button></div></div>`)}
 save();
 view(hud()+`<div class="panel flow" style="text-align:center"><div class="lbl">Düello kaybedildi</div><p class="say">${esc(DUELS[D.k].lose)}</p><p class="mut">İpucu: iddiaya "refute / contradict", veriye "scrutinize / verify", tuzak soruya "equivocate" ile cevap ver. Kanıtın türü rakibin hamlesiyle eşleşirse ve zarf fiile uyarsa kombo olur.</p><div class="row" style="justify-content:center"><button class="rbtn red" data-a="go">Tekrar dene</button>${backBtn()}</div></div>`);
}
function duelHelp(){const d=document.createElement('div');d.className='wpop';d.innerHTML=`<div class="in"><div class="row" style="justify-content:space-between"><h3>Söz düellosu</h3><button class="rbtn ghost sm" data-a="wclose">Kapat</button></div>
 <div class="stp"><b>Cümle kur:</b> [Kanıt] + [Güçlendirici] + [Fiil]. Her kart 1 retorik puanı. "Söyle" ile oyna; puanın kaldıysa yeni bir cümle kurabilirsin. Sonra "Turu bitir".</div>
 <div class="stp"><b>Doğru fiili seç:</b> İddiaya <i>refute, contradict, rebut</i>; veriye <i>scrutinize, verify</i>; niyet saldırısına <i>discredit, undermine</i>. <b>corroborate / substantiate</b> "desteklemek" demek: rakibin iddiasına karşı kullanırsan onu desteklemiş olursun!</div>
 <div class="stp"><b>Kusursuz kombo:</b> zarf fiile doğal olarak eşlik ediyorsa (<i>categorically refute, rigorously scrutinize</i>) ve kanıtın türü rakibin hamlesiyle aynıysa rakip bir tur sersemler.</div>
 <div class="stp"><b>Savunma:</b> <i>equivocate</i> sadece tuzak soruda işe yarar. <i>concede</i> kalkan verir. <i>deflect</i> tehdit ve niyet saldırılarını geri çevirir.</div>
 <div class="stp"><b>Bitirici darbe:</b> rakip %20'nin altına düşünce son cümlede boşluğa doğru kelimeyi koy. Paslı kartlar %30 daha az hasar verir: gece Kelime Ocağı'nda bile.</div></div>`;document.body.appendChild(d)}

/* ================= GECE: YURT ODASI ================= */
let YT='ocak',FG=null,PAL=[],PTIP='';
function night(visit,skipRev){
 if(!visit&&S.part==='night'&&WATCH[S.day]&&!S.watch[S.day]){TL=null;return watcher()}
 if(!visit&&!skipRev&&S.part==='night'&&!(S.rev||{})[S.day]){RV=null;return review()}
 const canSleep=S.part==='night'&&!visit;
 const due=Object.keys(S.deck).filter(rusty);
 const tabs=[['ocak',`🔥 Kelime Ocağı${due.length?` (${due.length})`:''}`],['saray','🧵 Zihin Sarayı'],['yetenek',`⭐ Yetenekler${S.sp?` (${S.sp})`:''}`],['defter','📓 Defter']];
 let body='';
 if(YT==='ocak')body=forgeView(due);
 if(YT==='saray')body=palaceView();
 if(YT==='yetenek')body=skillView();
 if(YT==='defter')body=lexView();
 view(hud()+`<div class="panel flow"><div class="row" style="justify-content:space-between"><div><div class="lbl">Yurt Odası · ${canSleep?'Gece':'Mola'}</div><h2 style="margin:2px 0 0">Güvenli ev</h2></div><div class="row">${canSleep?`<button class="rbtn" data-a="sleep">🌙 Uyu → Gün ${Math.min(S.day+1,30)}</button>`:''}${backBtn()}</div></div>
  <div class="yt">${tabs.map(t=>`<button class="${YT===t[0]?'on':''}" data-a="yt" data-t="${t[0]}">${t[1]}</button>`).join('')}</div>${body}</div>`);
 if(YT==='saray')drawYarn();
}
/* ---------- Kelime Ocağı ---------- */
function forgeView(due){
 if(FG)return forgeEx();
 const all=Object.keys(S.deck);
 return `<p class="mut" style="margin:0">Tekrar zamanı gelen kartlar <b>paslanır</b> ve düelloda %30 daha az hasar verir. Bilemek için 20 saniyelik kısa bir egzersiz yap; başarırsan kart Bronz → Gümüş → Altın olur.</p>
 ${due.length?`<div class="forge">${due.map(w=>`<button class="card ${W[w].k} rust" data-a="forge" data-w="${w}"><span class="k">${KTL[W[w].k]}</span><b>${esc(w)}</b><small>${esc(W[w].tr)}</small></button>`).join('')}</div>`:`<div class="tip ok">Bütün kartların keskin. Yeni kelimeler okudukça ve günler geçtikçe paslananlar burada görünecek.</div>`}
 <details><summary class="mut" style="cursor:pointer">Bütün deste (${all.length})</summary><div class="forge" style="margin-top:10px">${all.map(w=>`<div class="card ${W[w].k} ${rusty(w)?'rust':''} ${S.deck[w].lv===3?'gold':''} ${W[w].leg?'leg':''}" style="cursor:default"><span class="k">${KTL[W[w].k]}</span><b>${esc(w)}</b><small>${esc(W[w].tr)}</small><small style="font-weight:800;margin-top:4px">${['','Bronz','Gümüş','Altın'][S.deck[w].lv]} · ${rusty(w)?'paslı':'tekrar: gün '+S.deck[w].due}</small></div>`).join('')}</div></details>`;
}
function forgeStart(w){
 const x=W[w],types=[];if(x.cols)types.push('col');if(NUANCE.some(g=>g.w.includes(w)))types.push('nu');if(Object.keys(x.fam||{}).length)types.push('fam');
 const t=types[Math.floor(Math.random()*types.length)]||'col';FG={w,t,ord:[],done:false};
 if(t==='nu'){FG.g=NUANCE.find(g=>g.w.includes(w));FG.sh=shuf(FG.g.w)}
 if(t==='fam'){const [k,v]=shuf(Object.entries(x.fam))[0];FG.fk=k;FG.ans=v;const pool=Object.values(W).flatMap(y=>Object.values(y.fam||{})).filter(z=>z!==v);FG.opts=shuf([v,...shuf([...new Set(pool)]).slice(0,2)])}
 if(t==='col'){FG.opts=shuf(x.cols)}
 night(S.part!=='night');
}
function forgeEx(){
 const x=W[FG.w];let inner='';
 if(FG.t==='col')inner=`<p class="say">"<b>${esc(FG.w)}</b> ___" — hangisi doğal bir eşdizim?</p><div class="opts">${FG.opts.map(o=>`<button class="opt2" data-a="fcol" data-v="${esc(o)}">${esc(FG.w)} ${esc(o)}</button>`).join('')}</div>`;
 if(FG.t==='nu')inner=`<p class="say">Güç ölçeği: <b>${esc(FG.g.t)}</b>. Kelimelere sırayla dokun.</p><div class="nuo">${FG.sh.map(o=>`<button class="${FG.ord.includes(o)?'done':''}" data-a="fnu" data-v="${esc(o)}">${FG.ord.includes(o)?FG.ord.indexOf(o)+1+'. ':''}${esc(o)}</button>`).join('')}</div>`;
 if(FG.t==='fam')inner=`<p class="say">Kelime ailesi evrimi: <b>${esc(FG.w)}</b> kelimesinin <b>${esc(FG.fk)}</b> hâli hangisi?</p><div class="opts">${FG.opts.map(o=>`<button class="opt2" data-a="ffam" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
 return `<div class="panel" style="margin-top:6px"><div class="lbl">Kartı bile · ${esc(FG.w)} (${esc(x.tr)})</div>${inner}${FG.msg||''}${FG.done?`<div class="row" style="margin-top:10px"><button class="rbtn" data-a="fback">Ocağa dön</button></div>`:''}</div>`;
}
function forgeResult(okk,why){
 const d=S.deck[FG.w];FG.done=true;
 if(okk){d.lv=Math.min(3,d.lv+1);d.n++;d.due=S.day+[0,2,4,7][d.lv];ok();gainXp(2);FG.msg=`<div class="tip ok">Kart bilendi: <b>${['','Bronz','Gümüş','Altın'][d.lv]}</b>. Sonraki tekrar: gün ${d.due}. ${esc(why||'')}</div>`}
 else{bad();d.due=S.day;FG.msg=`<div class="tip no">Kart hâlâ paslı. ${esc(why||'')} Yarın tekrar dene.</div>`}
 save();night(S.part!=='night');
}
/* ---------- Zihin Sarayı ---------- */
function palaceView(){
 const pins=S.ev.map((id,i)=>`<button class="pin ${PAL.includes(id)?'sel':''} ${EPI.some(e=>S.epi.includes(e.id)&&e.need.includes(id))?'used':''}" data-a="pal" data-e="${id}" id="pin_${id}" style="--r:${(i%5-2)*1.1}deg"><b>${esc(EV[id].t)}</b><small>${esc(EV[id].src)}</small></button>`).join('');
 const done=EPI.filter(e=>S.epi.includes(e.id));
 return `<p class="mut" style="margin:0">Birbirini doğrulayan <b>3 ipucunu</b> seç ve kırmızı iple bağla. Doğru üçlü bir <b>Aydınlanma</b> sahnesini ve efsanevi bir kelime kartını açar.</p>
 ${S.ev.length<3?`<div class="tip">Panoda henüz yeterli ipucu yok. Sabah görevlerinden kanıt topladıkça buraya düşecek.</div>`:`<div class="cork" id="cork"><svg class="yarn" id="yarn"></svg><div class="pins">${pins}</div></div><div class="row"><button class="rbtn red" data-a="palgo" ${PAL.length===3?'':'disabled'}>🧵 Bağla (${PAL.length}/3)</button><button class="rbtn ghost sm" data-a="palclr">Temizle</button></div>`}${PTIP}
 ${done.map(e=>`<div class="epi"><div class="lbl">Aydınlanma</div><h3 style="margin:4px 0">${esc(e.t)}</h3><p style="margin:0">${esc(e.d)}</p><p class="gold" style="margin:6px 0 0;font-weight:800">Efsanevi kart: ${esc(e.card)}</p></div>`).join('')}
 <p class="mut" style="font-size:13px">Bölüm 1'de ${EPI.length} aydınlanma var: ${done.length}/${EPI.length} bulundu.</p>`;
}
function drawYarn(){const c=$('#cork'),s=$('#yarn');if(!c||!s||PAL.length<2)return;const cr=c.getBoundingClientRect();const pts=PAL.map(id=>{const r=document.getElementById('pin_'+id).getBoundingClientRect();return [r.left-cr.left+r.width/2,r.top-cr.top+6]});s.setAttribute('viewBox',`0 0 ${cr.width} ${cr.height}`);s.innerHTML=`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>`}
function palaceGo(){
 const e=EPI.find(x=>x.need.length===3&&x.need.every(n=>PAL.includes(n)));
 if(e&&!S.epi.includes(e.id)){S.epi.push(e.id);addCard(e.card,true);S.deck[e.card].lv=2;gainXp(15);win();bigText('AYDINLANMA');PTIP=`<div class="epi"><div class="lbl">Aydınlanma</div><h3 style="margin:4px 0">${esc(e.t)}</h3><p style="margin:0">${esc(e.d)}</p><p class="gold" style="margin:6px 0 0;font-weight:800">Yeni efsanevi kart: ${esc(e.card)} (${esc(W[e.card].tr)})</p></div>`;PAL=[]}
 else if(e){PTIP=`<div class="tip">Bu bağlantıyı zaten kurdun.</div>`;PAL=[]}
 else{bad();const best=Math.max(...EPI.map(x=>x.need.filter(n=>PAL.includes(n)).length));PTIP=`<div class="tip no">Bu iplik tutmadı. ${best===2?'İkisi gerçekten birbirine bağlı; üçüncüsü başka bir hikâyeye ait.':'Bu üçü aynı gerçeği doğrulamıyor. Tarihlere, kişilere ve yerlere bak.'}</div>`}
 save();night(S.part!=='night');
}
/* ---------- Yetenekler ---------- */
function skillView(){return `<p class="mut" style="margin:0">Her 40 deneyim puanında 1 yetenek puanı kazanırsın. Deneyim: ${S.xp} · Puan: <b>${S.sp}</b></p><div class="sk">${Object.entries(SKILLS).map(([k,v])=>`<div class="skc"><b>${v.ic} ${v.n}</b><div class="lv">${Array.from({length:v.max},(_,i)=>`<u class="${i<S.sk[k]?'on':''}"></u>`).join('')}</div><p class="mut" style="margin:0 0 8px;font-size:13px">${v.d}</p><button class="rbtn sm" data-a="skill" data-k="${k}" ${S.sp&&S.sk[k]<v.max?'':'disabled'}>+ Puan ver</button></div>`).join('')}</div>`}
function lexView(){const ks=Object.keys(S.lex).filter(k=>S.lex[k]===2);return ks.length?`<p class="mut" style="margin:0">Metinlerde çözdüğün akademik kelimeler.</p><div class="forge">${ks.map(k=>`<div class="card ${W[k].k==='lex'?'ev':W[k].k}" style="cursor:default"><span class="k">${esc(W[k].pos)}</span><b>${esc(k)}</b><small>${esc(W[k].tr)}</small><small style="margin-top:4px;font-style:italic">${esc(W[k].col)}</small></div>`).join('')}</div><button class="rbtn ghost sm" data-a="lexall">Hepsini kelime listeme ekle</button>`:`<div class="tip">Metinlerde altı noktalı kelimelere dokunup anlamlarını çözdükçe defterin dolacak.</div>`}
function sleep(){
 if(S.day===7&&S.chap){if(!S.accuse){AC2={who:null,pick:[]};return accuse()}S.part='end';save();return chapterEnd()}
 S.day=Math.min(S.day+1,7);S.part='morning';S.focus=5;S.m=null;snap();save();
 view(`<div class="title"><div class="lbl">Gece geçti</div><h1 style="font-size:clamp(26px,5vw,40px)">GÜN ${S.day}</h1><div class="tg">Büyük Denetim'e ${30-S.day+1} gün</div><p class="mut" style="max-width:520px;margin:14px auto">${{2:'Sabah kapının altından bir zarf atılmış: Dekan Sterling seni ofisine çağırıyor.',3:'Biyokimya kanadında yangın alarmı çaldı. Fırının yanında yarı yanmış bir defter gördün.',4:'Posta kutunda Dr. Moreau\'nun mühürlü cevabı var.',5:'Kaelen\'in mesajı: "Bu gece. 02:14. 70 saniye."',6:'Sera, Inkwell\'de en köşedeki masada seni bekliyor.',7:'Panoda bir duyuru: "Dekanlık Duruşması · Büyük Amfi · 19:00". Adın en üstte.'}[S.day]||''}</p><button class="rbtn" data-a="hub">Güne başla</button></div>`);
}
/* ================= BÖLÜM SONU / MASKE DÜŞTÜ ================= */
function chapterEnd(){
 const epi=EPI.filter(e=>S.epi.includes(e.id));
 view(`<div class="title">${CREST}<div class="lbl">Bölüm 1 tamamlandı</div><h1 style="font-size:clamp(26px,5vw,44px)">YALAN SATIRLARIN ARASINDA</h1>
 <div class="note" style="rotate:.6deg">Sterling'in gülümsemesi o akşam ilk kez çatladı. Odana döndüğünde kapının altında bir kâğıt vardı; el yazısını hemen tanıdın:<div style="margin:10px 0;font-size:19px">"Lethe'nin ikinci aşaması Denetim gecesi başlıyor. Beni burada arama. Kuzey Kulesi, 3. kat. — E."</div><div class="sig">Elara yaşıyor.</div></div>
 <div class="panel" style="max-width:640px;margin:20px auto 0;text-align:left"><div class="lbl">Bölüm özeti</div><p>Yakaladığın yalan: <b>${S.stats.exp}</b> · Kazanılan düello: <b>${S.stats.duels}</b> · Kanıt: <b>${S.ev.length}</b> · Deste: <b>${Object.keys(S.deck).length}</b> kart · Maske: <b>${S.mask}%</b> · Seviye: <b>${LV[S.lvl]}</b></p><p>Köstebek: <b>${S.accuse==='kaelen'?'Kaelen (doğru tahmin)':'yanlış kişi suçlandı'}</b> · Ses kaydı: <b>${S.shards.length}/5</b> parça</p><p>Aydınlanmalar: ${epi.length}/${EPI.length}${epi.length<EPI.length?' · Kalanları Zihin Sarayı\'nda hâlâ bağlayabilirsin.':''}</p>
 <p class="mut" style="margin:0 0 8px">Hâlâ cevapsız bir soru var: Sana her gece yazan 👁 Gözlemci kim? Ve Elara'nın bahsettiği "ikisinin de üstündeki kişi"…</p><p class="mut" style="margin:0"><b>Bölüm 2 · Kuzey Kulesi</b> (Gün 8–15) hazırlanıyor. Bu arada <b>Yeraltı Münazara Kulübü</b> açıldı: desteninle 5 rakibe karşı arka arkaya yarış. <b>Günlük Sızıntı</b> her gün yeni bir belgeyle seni bekliyor.</p></div>
 ${learnReport()}
 <div class="row" style="justify-content:center;margin-top:16px"><button class="rbtn" data-a="gaunt">🏆 Münazara Kulübü</button><button class="rbtn ghost" data-a="leak">⚡ Günlük Sızıntı</button><button class="rbtn ghost" data-a="yurt">🛏️ Yurt Odası</button></div></div>`);
}
function exposed(){
 const sn=(S.snaps||[]).slice(-3).reverse();
 view(`<div class="title" style="border-color:#9B1B30"><div class="lbl" style="color:#fca5a5">Son: Maskesi Düşen</div><h1 style="color:#fecaca">MASKEN DÜŞTÜ</h1><div class="tg">Güvenlik görevlileri yurt kapında. Sterling'in sesi koridorda: "Gerçek adını söyler misin, evladım?"</div>
 <p class="mut" style="max-width:520px;margin:16px auto">Ama bu bir son olmak zorunda değil. Son günlerden birine geri sarabilirsin.</p>
 <div class="row" style="justify-content:center">${sn.map(x=>`<button class="rbtn" data-a="rewind" data-d="${x.day}">↺ Gün ${x.day} sabahına dön</button>`).join('')}<button class="rbtn ghost" data-a="newgame">Baştan başla</button></div></div>`);
}
function rewind(dn){const x=(S.snaps||[]).find(y=>y.day===dn);if(!x)return;const sn=S.snaps;S=JSON.parse(JSON.stringify(x.s));S.snaps=sn.filter(y=>y.day<=dn);S.mask=Math.max(S.mask,30);save();hub()}
/* ================= GÜNLÜK SIZINTI ================= */
let LK=null;
const today=()=>new Date().toISOString().slice(0,10);
function leak(){
 const dt=today(),idx=Math.floor(Date.now()/864e5)%LEAKS.length,L=LEAKS[idx],rec=S.leak[dt];
 const best=Object.entries(S.leak).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,7);
 if(rec&&!LK){return view(hud()+`<div class="panel flow"><div class="lbl">Günlük Sızıntı · ${dt}</div><h2 style="margin:0">Bugünün belgesini çözdün</h2><div class="big">${rec.score}</div><p class="mut" style="margin:0">Yarın gece yarısı yeni bir belge sızacak.</p><div class="lbl">Son günlerin</div>${best.map(([d,r])=>`<div class="row" style="justify-content:space-between"><span>${d}</span><b>${r.score}</b></div>`).join('')}<p class="mut" style="font-size:12.5px">Skorlar bu cihazda tutuluyor.</p><div class="row">${backBtn()}</div></div>`)}
 if(!LK)LK={idx,t0:Date.now(),wrong:0,done:false};
 view(hud()+`<div class="panel flow"><div class="lbl">⚡ Günlük Sızıntı · ${dt}</div><p style="margin:0">Hız + doğruluk. Belgede kendisiyle çelişen cümleyi bul. Süre işliyor.</p><div class="doc" style="font-size:16.5px"><div class="dh">LEAKED DOCUMENT</div><h2>${esc(L.t)}</h2><p>${L.p.map((s,i)=>`<span class="sn ${LK.done&&i===L.lie?'hit':''} ${LK.done&&i===L.pair?'pair':''}" data-a="lsent" data-i="${i}">${esc(s)}</span> `).join('')}</p></div>${LK.msg||''}<div class="row">${LK.done?`<button class="rbtn" data-a="leakend">Tamam</button>`:''}${backBtn()}</div></div>`);
}
function leakClick(i){const L=LEAKS[LK.idx];if(LK.done)return;if(i===L.lie){LK.done=true;const sec=Math.round((Date.now()-LK.t0)/1000);const score=Math.max(10,100-sec*2-LK.wrong*15);S.leak[today()]={score};gainXp(5);SND.stamp();ok();LK.msg=`<div class="tip ok"><b>EXPOSED · ${score} puan</b> (${sec} sn, ${LK.wrong} yanlış). ${esc(L.why)}</div>`;save()}else{LK.wrong++;bad();LK.msg=`<div class="tip no">Bu cümle tek başına sorunsuz. Hangisi başka bir cümleyle aynı anda doğru olamaz?</div>`}leak()}
/* ================= YERALTI MÜNAZARA KULÜBÜ ================= */
function gaunt(){
 if(!S.chap){toast('Kulüp, Bölüm 1 bitince açılır');return hub()}
 const G=S.gaunt;if(S.duel&&S.duel.kind==='gaunt')return duel();
 if(G.pickCards){const opts=G.pickCards;return view(hud()+`<div class="panel flow"><div class="lbl">Galibiyet ödülü</div><h2 style="margin:0">Destene bir kart seç</h2><div class="forge">${opts.map(w=>`<button class="card ${W[w].k}" data-a="gpick" data-w="${w}"><span class="k">${KTL[W[w].k]}</span><b>${esc(w)}</b><small>${esc(W[w].def)}</small><small style="font-weight:800;margin-top:4px">${esc(W[w].tr)}</small></button>`).join('')}</div></div>`)}
 const run=G.run;
 view(hud()+`<div class="panel flow"><div class="lbl">🏆 Yeraltı Münazara Kulübü</div><h2 style="margin:0">Beş rakip, tek deste</h2><p class="mut" style="margin:0">Hikâyeden bağımsız. Arka arkaya 5 rakibi yen; her galibiyetten sonra 3 rastgele kelime kartından birini destene kat. Bir yenilgi turu bitirir. En iyi serin: <b>${G.best}</b>/5</p>
 <div class="npcs">${GAUNT.map((o,i)=>`<div class="npc" style="cursor:default;opacity:${run&&i<run.i?'.5':'1'}"><div class="face">${face(o.col,o.hair,o.acc)}</div><span><b>${i+1}. ${esc(o.n)}</b><small>${esc(o.r)} · ${o.hp} soğukkanlılık</small>${run&&i<run.i?'<small class="gold">Yenildi ✓</small>':''}</span></div>`).join('')}</div>
 <div class="row"><button class="rbtn" data-a="gnext">${run?`${run.i+1}. rakibe çık`:'Turu başlat'}</button>${run?`<button class="rbtn ghost sm" data-a="gquit">Turu bırak</button>`:''}${backBtn()}</div></div>`);
}
function gauntNext(){const G=S.gaunt;if(!G.run)G.run={i:0};const o=GAUNT[G.run.i];duelStart('g'+G.run.i,'gaunt',Object.assign({me:60,room:50},o))}
function gauntWin(){const G=S.gaunt;G.run.i++;G.best=Math.max(G.best,G.run.i);S.duel=null;gainXp(12);
 if(G.run.i>=GAUNT.length){G.run=null;save();return view(hud()+`<div class="panel flow" style="text-align:center"><div class="lbl">Kulüp şampiyonu</div><div class="big">5/5</div><p class="say">Yeraltı kulübünde adın fısıltıyla anılıyor.</p><div class="row" style="justify-content:center"><button class="rbtn" data-a="hub">Kampüse dön</button></div></div>`)}
 const pool=Object.keys(W).filter(w=>W[w].k!=='lex'&&!W[w].leg&&!S.deck[w]);G.pickCards=shuf(pool).slice(0,3);if(!G.pickCards.length)G.pickCards=null;save();gaunt()}
/* ================= KARAKTERLER / DESTE ================= */
function rels(){view(hud()+`<div class="panel flow"><div class="lbl">Karakterler</div><div class="npcs">${Object.keys(NPC).map(k=>{const n=NPC[k],r=S.rel[k];return `<div class="npc" style="cursor:default">${pf(k)}<span><b>${esc(n.n)}</b><small>${esc(n.r)} · uzmanlık: ${esc(n.sp)}</small><span class="rel"><span>Güven ${r.t}</span><span>Şüphe ${r.s}</span><span>Rekabet ${r.r}</span></span></span></div>`}).join('')}</div><div class="row">${backBtn()}</div></div>`)}

/* ================= MERAK KATMANI: MOTOR ================= */
(function(){const f=fresh();Object.keys(f).forEach(k=>{if(!(k in S))S[k]=f[k]})})();
function addClue(id){if(!CLUES[id]||S.clues.includes(id))return false;S.clues.push(id);flt('🗂️ Yeni ipucu','#fde68a');toast('Köstebek dosyasına eklendi: '+CLUES[id].t);return true}
function addShard(){for(let i=0;i<SHARDS.length;i++){if(!S.shards.includes(i)){S.shards.push(i);toast(`Şifreli ses parçası ${S.shards.length}/5`);return true}}return false}
/* ---------- Seri (combo) ---------- */
const _ok=ok,_bad=bad;
function streakUp(){S.streak=(S.streak||0)+1;if(S.streak>=3&&S.streak%3===0){flt('🔥 Seri ×'+S.streak,'#fb923c');gainXp(3);if(S.streak%6===0)ins(1)}}
function streakDown(){if((S.streak||0)>=3)flt('Seri bozuldu','#fca5a5');S.streak=0}
/* ---------- Harf bulmacası ---------- */
let TL=null;
function tilesInit(word){const extra='RSTLNEAOIU'.split('').filter(c=>!word.includes(c));TL={word,pick:[],tries:0,letters:shuf(word.split('').concat(shuf(extra).slice(0,2))).map((c,i)=>({c,i}))}}
function tilesHtml(){const w=TL.word;return `<div class="tiles"><div class="slots">${w.split('').map((c,i)=>`<span class="ts ${TL.pick[i]!=null?'f':''} ${i===0&&TL.tries>=2&&TL.pick[0]==null?'hint':''}">${TL.pick[i]!=null?TL.letters[TL.pick[i]].c:(i===0&&TL.tries>=2?w[0]:'')}</span>`).join('')}</div><div class="lt">${TL.letters.map((l,i)=>`<button class="tile ${TL.pick.includes(i)?'u':''}" data-a="tile" data-i="${i}">${l.c}</button>`).join('')}</div><div class="row" style="justify-content:center"><button class="rbtn ghost sm" data-a="tback">⌫ Sil</button></div></div>`}
function tileTap(i,done){if(TL.pick.includes(i)||TL.pick.length>=TL.word.length)return false;TL.pick.push(i);
 if(TL.pick.length===TL.word.length){const g=TL.pick.map(j=>TL.letters[j].c).join('');if(g===TL.word){ok();return 'ok'}TL.tries++;bad();TL.pick=[];return 'bad'}return 'more'}
/* ---------- Açılış ---------- */
function prologue(st){
 if(!TL||TL.word!==PRO.word)tilesInit(PRO.word);
 const solved=st==='ok';
 view(`<div class="phone"><div class="pbar"><span>02:47</span><span>📶 🔋 3%</span></div><div class="plock"><div class="lbl" style="color:#fca5a5">1 cevapsız arama · Elara</div><div class="pmsg"><b>Elara</b><span>14 Eki · 23:52 · sesli mesaj ${solved?'':'🔒'}</span></div>
  <div class="vn ${solved?'on':''}">${PRO.garbled.map((l,i)=>`<p>${i===1&&solved?`<b style="color:#fde68a">${esc(PRO.fixed)}</b>`:esc(l)}</p>`).join('')}</div>
  ${solved?`<div class="tip ok" style="margin-top:10px"><b>erase</b> = silmek · <i>erase a memory</i> (bir anıyı silmek). İlk kelimen destene değil, öğrenme defterine yazıldı.</div><p class="mut" style="margin:10px 0">Kayıt burada kesiliyor. "gh—"… Kimi kastetti?</p><button class="rbtn" data-a="pronext">Ravenwood'a git →</button>`:`<p style="margin:12px 0 6px">Mesajın ortası bozuk. Elara dosyayı bir kelimeyle şifrelemiş:</p><div class="defn">"${esc(PRO.def)}"</div>${tilesHtml()}${st==='bad'?'<div class="tip no" style="margin-top:8px">Kilit açılmadı. Tanımı yeniden oku.</div>':''}`}
 </div></div>`);
}
/* ---------- Sabah sahnesi: İngilizce okuma + anlama ---------- */
let SC=null;
function scene(){
 const sc=SCENES[S.day];if(!sc){S.seen[S.day]=1;save();return morning()}
 if(!SC||SC.day!==S.day)SC={day:S.day,b:0,ans:null,tr:false,ord:shuf(sc.o.map((o,i)=>i))};
 const shown=sc.beats.slice(0,SC.b+1);const allBeats=SC.b>=sc.beats.length-1;
 view(hud()+`<div class="scene"><svg viewBox="0 0 400 160" class="sart" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0F241D" stop-opacity="0"/><stop offset="1" stop-color="#11151C" stop-opacity=".9"/></linearGradient></defs>${SART[sc.art]||''}</svg>
  <div class="panel flow"><div class="row" style="justify-content:space-between"><div class="lbl">Gün ${S.day} · Sabah · Okuma: ${esc(sc.skill)}</div><button class="rbtn ghost sm" data-a="sctr">${SC.tr?'Türkçeyi gizle':'🇹🇷 Türkçesi'}</button></div>
  <div class="story">${shown.map((t,i)=>`<p class="say beat ${i===SC.b&&SC.ans==null?'new':''}">${mk(t[0])}</p>${SC.tr?`<p class="trl">${esc(t[1])}</p>`:''}`).join('')}</div>
  ${!allBeats?`<div class="row"><button class="rbtn" data-a="beat">Devam ▸</button><small class="mut">Altı noktalı kelimelere dokunup anlamına bakabilirsin.</small></div>`:SC.ans==null?`<div class="qbox"><div class="lbl">Okuduğunu anladın mı?</div><p class="say" style="font-size:18px;margin:6px 0">${esc(sc.q)}</p><div class="opts">${SC.ord.map(i=>`<button class="opt2" data-a="sopt" data-i="${i}">${esc(sc.o[i])}</button>`).join('')}</div><small class="mut">Doğru cevap ${sc.cl?'köstebek dosyana bir ipucu':sc.shard?'şifreli bir ses parçası':'bir sonraki adımın anahtarını'} ekler.</small></div>`:
  `<div class="tip ${SC.ans===sc.a?'ok':'no'}"><b>${SC.ans===sc.a?'Doğru okudun.':'Bu sefer kaçtı.'}</b> ${esc(sc.why)}${SC.ans===sc.a&&sc.cl?`<div style="margin-top:6px">🗂️ Yeni ipucu: <b>${esc(CLUES[sc.cl].t)}</b></div>`:''}${SC.ans!==sc.a&&sc.cl?'<div style="margin-top:6px" class="mut">İpucu dosyana eklenmedi. Gece Gözlemci\'nin fısıltıları yine yol gösterebilir.</div>':''}</div>${choiceHtml(sc)}`}
 </div></div>`);
}
function sceneOpt(i){const sc=SCENES[S.day];if(SC.ans!=null)return;SC.ans=i;const okk=i===sc.a;stat('scene',okk);
 if(okk){ok();gainXp(4);if(sc.cl)addClue(sc.cl);if(sc.shard)addShard();if(sc.i)ins(sc.i)}else{bad();focus(-1)}
 save();scene();scrollRes()}
function scrollRes(){setTimeout(()=>{const t=[...document.querySelectorAll('#app .tip')].pop();if(t)t.scrollIntoView({behavior:'smooth',block:'center'})},60)}
function choiceHtml(sc){
 const ch=CHOICES[S.day];S.risk=S.risk||{};const r=S.risk[S.day];
 if(!ch)return `<div class="row"><button class="rbtn" data-a="sdone">Göreve başla →</button></div>`;
 if(!r){const good=SC.ans===sc.a;
  return `<div class="qbox" style="margin-top:12px;border-color:rgba(155,27,48,.55);background:rgba(155,27,48,.08)"><div class="lbl">Şimdi ne yapıyorsun?</div>
  <div class="opts">${ch.map((c,i)=>`<button class="opt2" data-a="schoose" data-i="${i}"><span style="font-family:var(--serif);font-size:16.5px">${esc(c.en)}</span>${c.risk?'<span class="risk">RİSK</span>':''}${SC.tr?`<span class="trl" style="display:block;margin:6px 0 0">${esc(c.tr)}</span>`:''}</button>`).join('')}</div>
  <small class="mut">Riskli hamle büyük ödül getirebilir ama Maske'ne mal olabilir. ${good?'Metni doğru anladın: riskli hamlede şansın <b>yüksek</b>.':'Metni tam anlamadın: riskli hamlede şansın <b>düşük</b>.'}</small></div>`}
 const c=ch[r.i];const t=r.o==='win'?c.win:r.o==='lose'?c.lose:c.safe;const g=r.o==='lose'?null:c.gain;
 const parts=[];if(g){if(g.cl&&CLUES[g.cl])parts.push('🗂️ İpucu: <b>'+esc(CLUES[g.cl].t)+'</b>');if(g.ins)parts.push('✒️ +'+g.ins+' İçgörü');if(g.shard)parts.push('🔊 Ses parçası');if(g.mask)parts.push('🎭 +'+g.mask+' Maske');if(g.focus)parts.push('⚡ +'+g.focus+' Odak')}
 if(r.o==='win')parts.push('🎭 −'+c.cost+' Maske');if(r.o==='lose')parts.push('🎭 −'+c.fail+' Maske');
 return `<div class="tip ${r.o==='lose'?'no':r.o==='win'?'ok':''}" style="margin-top:12px"><b>${r.o==='win'?'Riskli hamle tuttu!':r.o==='lose'?'Yakalanıyordun…':'Güvenli yol.'}</b><p class="say" style="font-size:17px;margin:6px 0">${esc(t[0])}</p>${SC.tr?`<p class="trl">${esc(t[1])}</p>`:''}<div class="mut" style="font-size:13.5px">${parts.join(' · ')}</div></div><div class="row"><button class="rbtn" data-a="sdone">Göreve başla →</button></div>`;
}
function sceneChoose(i){const sc=SCENES[S.day],ch=CHOICES[S.day];S.risk=S.risk||{};if(!ch||S.risk[S.day]||SC.ans==null)return;const c=ch[i];if(!c)return;
 let o='safe';if(c.risk){const p=SC.ans===sc.a?.85:.35;o=Math.random()<p?'win':'lose'}
 S.risk[S.day]={i,o};
 if(o==='lose'){bad();shakeScreen();save();scene();scrollRes();mask(-c.fail);return}
 const g=c.gain||{};if(g.cl)addClue(g.cl);if(g.ins)ins(g.ins);if(g.shard)addShard();if(g.focus)focus(g.focus);
 if(o==='win'){ok();SND.stamp();gainXp(6);bigText('RİSK TUTTU')}else gainXp(2);
 save();scene();scrollRes();if(o==='win')mask(-c.cost);if(g.mask)mask(g.mask);save()}
function sceneDone(){const sc=SCENES[S.day];if(sc&&sc.auto)addClue(sc.auto);S.seen[S.day]=1;SC=null;save();morning()}
/* ---------- İstatistik ve öğrenilenler ---------- */
function stat(k,okk){S.st2=S.st2||{};const r=S.st2[k]=S.st2[k]||{ok:0,no:0};if(okk)r.ok++;else r.no++}
function learn(en,tr){S.learnt=S.learnt||{};if(!S.learnt[en])S.learnt[en]={tr,day:S.day}}
/* ---------- Gözlemci ---------- */
function watcher(st){
 const w=WATCH[S.day];if(!TL||TL.word!==w.a)tilesInit(w.a);
 const done=S.watch[S.day];
 view(hud()+`<div class="watch"><div class="eye">👁</div><div class="lbl" style="color:#c4b5fd">Gece · Bilinmeyen gönderici</div><p class="say ${TL&&TL.pick.length||st?"":"wtype"}">${esc(w.msg)}</p>
  ${done?`${done==='ok'?`<div class="tip ok"><b>${esc(w.a.toLowerCase())}</b> = ${esc(w.tr)}</div>`:''}<div class="tip" style="border-color:rgba(196,181,253,.45)"><b>👁 Whisper:</b> <span style="font-family:var(--serif);font-size:17px">${esc(w.wh)}</span><div class="trl">${esc(w.whtr)}</div></div>${done==='ok'?`<p class="mut" style="margin:6px 0">Şifreli ses parçası ${S.shards.length}/5 kaydedildi. Hepsi çözülünce dinleyebileceksin.</p>`:''}<div class="row"><button class="rbtn" data-a="wdone">Yurt odasına geç →</button></div>`:
  `<p style="margin:6px 0">"Bir sonraki fısıltımı istiyorsan bu kelimeyi bul:"</p><div class="defn">"${esc(w.def)}"</div>${tilesHtml()}${st==='bad'?'<div class="tip no" style="margin-top:8px">Yanlış. Gözlemci sabırlı… ama sınırsız değil.</div>':''}<div class="row" style="justify-content:center;margin-top:8px"><button class="rbtn ghost sm" data-a="wskip">Mesajı görmezden gel</button></div>`}
 </div>`);
}
/* ---------- Köstebek dosyası ve sorular ---------- */
function mysteryPanel(){
 return `<div class="panel" style="margin-top:14px"><div class="row" style="justify-content:space-between"><div class="lbl">Açık sorular</div><button class="rbtn ghost sm" data-a="mole">🗂️ Köstebek dosyası (${S.clues.length})</button></div>
 <div class="myst">${MYST.map(m=>{const d=m.done(S);const a=typeof m.a==='function'?m.a(S):m.a;return `<div class="mq ${d?'ok':''}"><b>${d?'✓':'?'} ${esc(m.q)}</b><small>${d?esc(a):m.a===null?'Bölüm 2\'de…':'Henüz bilinmiyor'}</small></div>`}).join('')}</div>
 <div class="row" style="margin-top:10px;gap:6px">${SHARDS.map((x,i)=>`<span class="shard ${S.shards.length>i?'on':''}" title="Şifreli ses parçası"></span>`).join('')}<small class="mut">Elara'nın şifreli kaydı: ${S.shards.length}/5 parça</small></div></div>`;
}
function moleFile(){
 view(hud()+`<div class="panel flow"><div class="lbl">🗂️ Köstebek dosyası</div><h2 style="margin:0">Sterling her adımını önceden biliyor. Kim söylüyor?</h2><p class="mut" style="margin:0">Topladığın ipuçları ve Gözlemci'nin fısıltıları İngilizce. Her birini dikkatle oku: hangisi gerçekten bir kişiyi gösteriyor, hangisi sadece şüphe uyandırıyor? Bölüm sonunda birini suçlayacaksın; hangi ipucunun gerçek, hangisinin yanıltıcı olduğuna sen karar ver.</p>
 <div class="cork"><div class="pins">${S.clues.length?S.clues.map((id,i)=>`<div class="pin" style="--r:${(i%5-2)}deg;cursor:default"><b>${esc(CLUES[id].t)}</b><small style="font-family:var(--serif);font-size:12.5px">${esc(CLUES[id].d)}</small><small style="opacity:.75">${esc(CLUES[id].tr)}</small></div>`).join(''):'<div class="pin" style="cursor:default"><b>Henüz ipucu yok</b><small>Sabah sahnelerinde riskli seçimler ipucu getirebilir.</small></div>'}</div></div>
 ${S.whispers.length?`<div class="lbl">👁 Fısıltılar</div>${S.whispers.map(w=>`<div class="tip" style="border-color:rgba(196,181,253,.4)"><span style="font-family:var(--serif)">${esc(w.en||w)}</span>${w.tr?`<div class="trl">${esc(w.tr)}</div>`:''}</div>`).join('')}`:''}
 <div class="row">${backBtn()}</div></div>`);
}
/* ---------- Suçlama ---------- */
let AC2={who:null,pick:[]};
function accuse(){
 view(hud()+`<div class="panel flow"><div class="lbl" style="color:#fca5a5">Duruşmadan sonra · Gece yarısı</div><h2 style="margin:0">Sterling seni nereden bu kadar iyi tanıyor?</h2><p class="say">Amfiden çıkarken Sterling kulağına eğildi: "Bir dahaki sefere dostlarını daha iyi seç, evladım." Biri seni satıyor. Bu gece kararını ver.</p>
 <div class="npcs" style="grid-template-columns:repeat(3,1fr)">${SUSPECTS.map(k=>`<button class="npc ${AC2.who===k?'sel2':''}" data-a="acwho" data-k="${k}" style="grid-template-columns:1fr;text-align:center;justify-items:center">${pf(k)}<span><b>${esc(NPC[k].n.split(' ')[0])}</b><small>${esc(NPC[k].r)}</small></span></button>`).join('')}</div>
 ${AC2.who?`<div class="lbl">Suçlamanı destekleyen en fazla 2 ipucu seç</div><div class="pins">${S.clues.map(id=>`<button class="pin ${AC2.pick.includes(id)?'sel':''}" data-a="acpick" data-e="${id}"><b>${esc(CLUES[id].t)}</b><small style="font-family:var(--serif)">${esc(CLUES[id].d)}</small></button>`).join('')||'<p class="mut">Dosyan boş; sadece içgüdüne güvenebilirsin.</p>'}</div><div class="row"><button class="rbtn red" data-a="acgo">${esc(NPC[AC2.who].n.split(' ')[0])}'i suçla</button></div>`:''}</div>`);
}
function accuseGo(){
 const k=AC2.who,good=AC2.pick.filter(id=>CLUES[id].k).length;S.accuse=k;
 let out='';
 if(k==='kaelen'){S.rel.kaelen.t+=2;addCard('unprecedented',true);if(S.deck.unprecedented)S.deck.unprecedented.lv=2;gainXp(20);
  out=good?`Kaelen ilk başta gülüyor. Sonra ${esc(CLUES[AC2.pick.find(id=>CLUES[id].k)].t.toLowerCase())} ipucunu önüne koyduğunda gülümsemesi siliniyor. Uzun bir sessizlik. "Kız kardeşim Mira. LT-7 deneyinde. Sterling, her hafta senin hakkında bilgi vermezsem onun dosyasının da \'kaybolacağını\' söyledi." Sesi titriyor. "Bundan sonra ona yanlış bilgi vereceğim. Senin için."`:`"Kanıtın yok," diyor Kaelen. Ama gözlerini kaçırıyor. Ertesi sabah kapının altında bir not: "Haklıydın. Mira için yaptım. Bundan sonra seninleyim. — K."`;
  if(good)win();bigText(good?'KÖSTEBEK BULUNDU':'İÇGÜDÜ');}
 else{mask(-6);S.rel[k].t-=3;S.rel[k].s+=2;bad();out=`${esc(NPC[k].n.split(' ')[0])} seni bembeyaz bir yüzle dinliyor. "Gerçekten bunu mu düşünüyorsun?" Kapıyı çarpıp çıkıyor. Ertesi sabah gerçeği bir başkası itiraf edecek; ama ${esc(NPC[k].n.split(' ')[0])} bunu unutmayacak.`}
 save();
 view(hud()+`<div class="panel flow"><div class="lbl">Karar</div>${pf(k==='kaelen'?'kaelen':k)}<p class="say">${out}</p><div class="row"><button class="rbtn" data-a="voice2">Elara'nın kaydını çöz →</button></div></div>`);
}
function voiceNote(){
 view(`<div class="phone"><div class="pbar"><span>00:41</span><span>📶 🔋</span></div><div class="plock"><div class="lbl">Elara · şifresi çözülen kayıt · ${S.shards.length}/5 parça</div>
 <div class="vn on">${SHARDS.map((t,i)=>S.shards.includes(i)?`<p class="beat new" style="animation-delay:${i*.6}s">${esc(t)}</p>`:`<p class="mut">██████████ <small>(bu parça bulunamadı: Gözlemci'nin bulmacalarını çözersen parçalar tamamlanır)</small></p>`).join('')}</div>
 ${VQ.map((q,qi)=>`<div class="qbox" style="margin-top:12px"><div class="lbl">Dinlediğini anladın mı? ${qi+1}/3</div><p style="margin:6px 0;font-weight:700">${esc(q.q)}</p><div class="opts">${(S.vq&&S.vq[qi]!=null)?q.o.map((o,i)=>`<button class="opt2 ${i===q.a?'ok':S.vq[qi]===i?'no':''}" disabled>${esc(o)}</button>`).join(''):q.o.map((o,i)=>[o,i]).sort((x,y)=>(x[0].length%3)-(y[0].length%3)).map(([o,i])=>`<button class="opt2" data-a="vqa" data-q="${qi}" data-i="${i}">${esc(o)}</button>`).join('')}</div></div>`).join('')}
 <div class="row" style="margin-top:12px"><button class="rbtn" data-a="toend" ${S.vq&&Object.keys(S.vq).length>=3?'':'disabled'}>Bölümü bitir →</button></div></div></div>`);
}
function vqAns(qi,i){S.vq=S.vq||{};if(S.vq[qi]!=null)return;S.vq[qi]=i;const okk=i===VQ[qi].a;stat('voice',okk);if(okk){ok();gainXp(4)}else bad();if(qi===0){learn('erase',W.erase.tr)}if(qi===1)learn('coerce',W.coerce.tr);save();voiceNote()}

/* ---------- Gece tekrarı: o günün kelimeleri ---------- */
function dayWords(d){
 const keys=new Set();const re=/\{\{[^|}]+\|([^}]+)\}\}/g;const txt=JSON.stringify(DAYS[d-1])+JSON.stringify(SCENES[d]||{});let m;while((m=re.exec(txt)))keys.add(m[1]);
 Object.keys(S.lex).forEach(k=>{if(S.lex[k]===2&&S.learnt&&S.learnt[k]&&S.learnt[k].day===d)keys.add(k)});
 return [...keys].filter(k=>W[k]&&W[k].cols);
}
let RV=null;
function review(){
 if(!RV||RV.day!==S.day){const ws=shuf(dayWords(S.day)).slice(0,4);RV={day:S.day,qs:ws.map((w,i)=>{const x=W[w];const t=['mean','col','def','mean'][i%4];
   if(t==='mean')return {w,t,q:`"${w}" ne demek?`,o:shuf([x.tr,...shuf(Object.values(W).filter(y=>y!==x&&y.tr).map(y=>y.tr)).slice(0,2)]),a:x.tr,ex:x.col};
   if(t==='col')return {w,t,q:`Doğal eşdizim hangisi?`,o:shuf(x.cols.map(c=>w+' '+c)),a:w+' '+x.cols[0],ex:x.col};
   return {w,t,q:`"${x.def}"`,o:shuf([w,...shuf(Object.keys(W).filter(y=>y!==w&&W[y].pos===x.pos)).slice(0,2)]),a:w,ex:x.col}}),i:0,ok:0,ans:null}}
 if(!RV.qs.length){S.rev[S.day]=1;save();return night(false,true)}
 const q=RV.qs[RV.i];
 view(hud()+`<div class="panel flow" style="max-width:640px;margin:0 auto"><div class="lbl">Gece tekrarı · bugünün kelimeleri · ${RV.i+1}/${RV.qs.length}</div><h2 style="margin:0">Uyumadan önce kelimelerini sağlamlaştır</h2><p class="mut" style="margin:0">Bugün metinlerde karşılaştığın akademik kelimeler. Gece tekrar etmek, yarın hatırlamanı kolaylaştırır.</p>
 <p class="say" style="font-size:19px">${esc(q.q)}</p><div class="opts">${q.o.map(o=>`<button class="opt2 ${RV.ans!=null?(o===q.a?'ok':o===RV.ans?'no':''):''}" data-a="rva" data-v="${esc(o)}" ${RV.ans!=null?'disabled':''}>${esc(o)}</button>`).join('')}</div>
 ${RV.ans!=null?`<div class="tip ${RV.ans===q.a?'ok':'no'}"><b>${esc(q.w)}</b> = ${esc(W[q.w].tr)} · <i>${esc(q.ex)}</i></div><div class="row"><button class="rbtn" data-a="rvn">${RV.i<RV.qs.length-1?'Sonraki →':'Tekrarı bitir →'}</button></div>`:''}</div>`);
}
function reviewAns(v){const q=RV.qs[RV.i];if(RV.ans!=null)return;RV.ans=v;const okk=v===q.a;stat('review',okk);if(okk){ok();RV.ok++;gainXp(2);learn(q.w,W[q.w].tr)}else bad();save();review()}
function reviewNext(){if(RV.i<RV.qs.length-1){RV.i++;RV.ans=null;return review()}const tot=RV.qs.length,o=RV.ok;S.rev[S.day]=1;if(o===tot){ins(1);toast('Kusursuz tekrar! +1 İçgörü')}RV=null;save();night(false,true)}
/* ---------- Öğrenme raporu ve dışa aktarma ---------- */
const SKN={prep:'Kanıtı iddiayla eşleştirme',audit:'Close reading: çelişki ve kanıtsız kesinlik',contract:'Hukuki dil: provided that, unless, notwithstanding',redacted:'Bağlaçlar ve paragraf bütünlüğü',subtext:'Ton ve çıkarım',raid:'Skimming ve scanning',synth:'Çoklu kaynak sentezi',scene:'Hikâye okuma (anlama soruları)',review:'Kelime tekrarı',voice:'Ses kaydı anlama'};
function learnReport(){
 const L=S.learnt||{};const words=Object.keys(L);const deck=Object.keys(S.deck);
 const all=[...new Set(words.concat(deck))].filter(w=>W[w]);
 const st=S.st2||{};
 return `<div class="panel" style="max-width:640px;margin:20px auto 0;text-align:left"><div class="lbl">Öğrenme raporu</div>
 <p style="margin:6px 0">Bu bölümde <b>${all.length}</b> akademik kelimeyle çalıştın (${words.length} tanesini metinde ya da tekrarda çözdün, ${deck.length} tanesi destende).</p>
 <div class="skl">${Object.keys(SKN).filter(k=>st[k]).map(k=>{const r=st[k],t=r.ok+r.no,p=Math.round(r.ok/t*100);return `<div><span>${esc(SKN[k])}</span><b>${p}%</b><i style="width:${p}%"></i></div>`}).join('')}</div>
 <div class="chips" style="margin-top:10px">${all.slice(0,40).map(w=>`<span class="chip" style="cursor:default;font-size:12.5px">${esc(w)} · <span style="font-weight:600">${esc(W[w].tr)}</span></span>`).join('')}</div>
 <div class="row" style="margin-top:12px"><button class="rbtn" data-a="export">📚 Bu kelimeleri Pharos listeme ekle</button><a class="rbtn ghost sm" href="/akis/">Ana sayfada çalış →</a></div>
 <p class="mut" style="font-size:12.5px;margin:6px 0 0">"Ravenwood · Bölüm 1" adında yeni bir liste açılır; Kapı, Kalem ve Bekçi gibi ana çalışmalarda bu kelimelerle devam edebilirsin.</p></div>`;
}
function exportWords(){
 const L=S.learnt||{};const all=[...new Set(Object.keys(L).concat(Object.keys(S.deck)))].filter(w=>W[w]);
 const items=all.map(w=>({en:w,tr:W[w].tr,ex:W[w].col}));
 try{const p=KA.normPack({id:'rw1',name:'Ravenwood · Bölüm 1',items,words:items.map(x=>({en:x.en,tr:x.tr}))});KA.savePack(p,true);toast(items.length+' kelime "Ravenwood · Bölüm 1" listesine eklendi');S.exported=1;save()}catch(e){toast('Liste oluşturulamadı')}
}

/* ================= OLAYLAR ================= */
document.addEventListener('click',e=>{
 const aw=e.target.closest('.aw');if(aw){e.stopPropagation();return wordPop(aw.dataset.w,aw.dataset.surf||aw.textContent)}
 const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
 const H={
  startgame:()=>{if(!S.pro){TL=null;return prologue()}if(!S.start)return placement();hub()},
  tile:()=>{const ctx=!S.pro?'pro':'watch';const r=tileTap(+b.dataset.i);if(ctx==='pro'){if(r==='ok'){S.pro=true;learn('erase',W.erase.tr);save()}return prologue(r==='ok'?'ok':r==='bad'?'bad':'')}if(r==='ok'){const w=WATCH[S.day];S.watch[S.day]='ok';addShard();ins(1);S.whispers.push({en:w.wh,tr:w.whtr});learn(w.a.toLowerCase(),w.tr);stat('review',true);gainXp(4);save()}watcher(r==='bad'?'bad':'')},
  tback:()=>{if(TL)TL.pick.pop();(!S.pro?prologue:watcher)()},
  pronext:()=>{if(!S.start)return placement();hub()},
  beat:()=>{SC.b++;scene()},sctr:()=>{SC.tr=!SC.tr;scene()},vqa:()=>vqAns(+b.dataset.q,+b.dataset.i),rva:()=>reviewAns(b.dataset.v),rvn:reviewNext,export:exportWords,sopt:()=>sceneOpt(+b.dataset.i),sdone:sceneDone,schoose:()=>sceneChoose(+b.dataset.i),
  wdone:()=>night(),wskip:()=>{S.watch[S.day]='skip';save();night()},
  mole:moleFile,acwho:()=>{AC2.who=b.dataset.k;accuse()},acpick:()=>{const id=b.dataset.e;AC2.pick=AC2.pick.includes(id)?AC2.pick.filter(x=>x!==id):AC2.pick.length<2?AC2.pick.concat(id):AC2.pick;accuse()},acgo:accuseGo,voice2:voiceNote,toend:()=>{S.part='end';save();chapterEnd()},
  newgame:()=>{if(!confirm('Bütün Ravenwood ilerlemen silinsin mi?'))return;S=fresh();STARTER.forEach(w=>addCard(w,true));save();title()},
  title:title,hub:()=>{clearInterval(RT);FG=null;hub()},go:()=>{clearInterval(RT);goPart()},
  placeans:()=>placeAns(+b.dataset.i,b),
  loc:()=>locInfo(b.dataset.k),
  yurt:()=>{YT='ocak';FG=null;night(S.part!=='night')},rels:rels,deck:()=>{YT='ocak';FG=null;night(S.part!=='night')},leak:()=>{LK=null;leak()},gaunt:gaunt,
  wclose:()=>{const p=b.closest('.wpop');p&&p.remove()},
  wguess:()=>{const k=b.dataset.k;const okk=b.dataset.v===W[k].tr;document.querySelectorAll('[data-a=wguess]').forEach(x=>{x.disabled=true;if(x.dataset.v===W[k].tr)x.classList.add('ok')});if(okk){ins(1);ok();wordSolved(k,'guess')}else{b.classList.add('no');bad();S.lex[k]=1;save();setTimeout(()=>wordSolved(k,'miss'),900)}},
  wreveal:()=>{const k=b.dataset.k;if(S.lex[k]&&S.ins<1){toast('İçgörü jetonun yok. Tahmin etmeyi dene!');return}if(S.lex[k])ins(-1);wordSolved(k,'reveal')},
  wsay:()=>{try{KA.speak(b.dataset.k)}catch(x){}},
  wlist:()=>{try{KA.addUnknown(b.dataset.k,W[b.dataset.k].tr);toast('Bilmediklerim listesine eklendi')}catch(x){}},
  lexall:()=>{Object.keys(S.lex).filter(k=>S.lex[k]===2).forEach(k=>{try{KA.addUnknown(k,W[k].tr)}catch(x){}});toast('Kelimeler Bilmediklerim listesine eklendi')},
  sent:()=>auditClick(b.dataset.s,b),mdone:morningDone,
  cdec:()=>contractDec(b.dataset.v),clause:()=>contractPick(b.dataset.c),ccheck:()=>contractCheck(+b.dataset.i,b),
  gap:()=>redGap(b.dataset.g),chip:()=>redChip(b.dataset.v),rcheck:redCheck,topic:()=>redTopic(+b.dataset.i,b),
  voice:()=>voiceAns(+b.dataset.i,b),
  raidgo:()=>{S.m.phase='skim';save();mRaid()},tab:()=>raidTab(b.dataset.t,b),tok:()=>raidTok(b.dataset.t,b),raidretry:()=>{const M=S.m;M.phase='brief';M.left=null;M.si=0;M.got=[];M.tip='';save();mRaid()},
  ls:()=>synSel(b.dataset.side,+b.dataset.i),link:synLink,syn:()=>synAns(+b.dataset.i,b),
  prep:()=>prepPick(b.dataset.e),prepdone:morningDone,
  lpick:()=>{S.lunch.who=b.dataset.k;save();lunch()},lskip:()=>{S.part='eve';S.lunch=null;save();lunchEnd()},lans:()=>lunchAns(+b.dataset.i),lend:lunchEnd,
  card:()=>cardSel(b.dataset.c),speak:speak,endturn:endTurn,dhelp:duelHelp,finans:()=>finAns(b.dataset.v,b),
  gauntquit:()=>{S.duel=null;S.gaunt.run=null;save();gaunt()},gnext:gauntNext,gquit:()=>{S.gaunt.run=null;save();gaunt()},gpick:()=>{addCard(b.dataset.w);S.gaunt.pickCards=null;save();gaunt()},
  yt:()=>{YT=b.dataset.t;FG=null;PTIP='';night(S.part!=='night')},sleep:sleep,
  forge:()=>forgeStart(b.dataset.w),fback:()=>{FG=null;night(S.part!=='night')},
  fcol:()=>{if(FG.done)return;const okk=b.dataset.v===W[FG.w].cols[0];forgeResult(okk,okk?'':`Doğru eşdizim: "${FG.w} ${W[FG.w].cols[0]}".`)},
  ffam:()=>{if(FG.done)return;const okk=b.dataset.v===FG.ans;forgeResult(okk,okk?'':`Doğrusu: ${FG.ans}.`)},
  fnu:()=>{if(FG.done||FG.ord.includes(b.dataset.v))return;FG.ord.push(b.dataset.v);const i=FG.ord.length-1;if(FG.g.w[i]!==b.dataset.v){forgeResult(false,`Doğru sıra: ${FG.g.w.join(' < ')}.`);return}if(FG.ord.length===FG.g.w.length)return forgeResult(true,FG.g.w.join(' < '));night(S.part!=='night')},
  pal:()=>{const id=b.dataset.e;PTIP='';PAL=PAL.includes(id)?PAL.filter(x=>x!==id):PAL.length<3?PAL.concat(id):PAL;night(S.part!=='night')},palgo:palaceGo,palclr:()=>{PAL=[];PTIP='';night(S.part!=='night')},
  skill:()=>{const k=b.dataset.k;if(S.sp<1||S.sk[k]>=SKILLS[k].max)return;S.sp--;S.sk[k]++;ok();save();night(S.part!=='night')},
  lsent:()=>leakClick(+b.dataset.i),leakend:()=>{LK=null;leak()},
  rewind:()=>rewind(+b.dataset.d)
 };
 if(H[a]){e.preventDefault();H[a]()}
});
window.addEventListener('resize',()=>{if(YT==='saray')drawYarn()});

(S.start?hub:title)();
})();
