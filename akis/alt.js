/* Akış · alttaki sabit menü: Akış · Okuma · Sınav · Oyun · Daha. Odaklanma ekranlarında (sınav sırasında, oyun/ders içinde) gizlenir. */
(function(){
const P=location.pathname;
const I={feed:'<path d="M5 4h14v6H5zM5 14h14v6H5z"/>',book:'<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z"/><path d="M12 6v14"/>',exam:'<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M9 8h6M9 12h6M9 16h3"/>',game:'<rect x="2.5" y="7" width="19" height="11" rx="4"/><path d="M7 11v3M5.5 12.5h3M15.5 12h.01M18 14h.01"/>',more:'<circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/>'};
const L=[['/akis/','Akış','feed',p=>p==='/akis/'||p==='/akis/index.html'],['/akis/kamp/','Okuma','book',p=>/\/akis\/(kamp|atolye|dergi)\//.test(p)],['/akis/sinav/','Sınav','exam',p=>/\/akis\/(sinav|pdf|seviye)\//.test(p)],['/akis/oyunlar/','Oyun','game',p=>/\/akis\/oyunlar\//.test(p)],['/akis/#daha','Daha','more',p=>/\/akis\/(dinle|konus|sozluk)\//.test(p)]];
const n=document.createElement('nav');n.id='altnav';n.setAttribute('aria-label','Ana menü');
n.innerHTML=L.map(([h,t,i,on])=>`<a href="${h}" class="${on(P)?'on':''}" ${on(P)?'aria-current="page"':''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[i]}</svg><span>${t}</span></a>`).join('');
const put=()=>{document.body.appendChild(n);document.body.classList.add('has-alt');
  const chk=()=>{const b=document.body,m=b.dataset.m;const foc=/\/akis\/(konus|dergi|pdf)\//.test(P)&&location.hash.length>1;const hide=b.classList.contains('ex')||b.classList.contains('dfocus')||foc||(m&&m!=='hub'&&m!=='')||!!document.querySelector('.lb.fb');n.hidden=hide;b.classList.toggle('alt-off',hide)};
  chk();addEventListener('hashchange',chk);new MutationObserver(chk).observe(document.body,{attributes:true,attributeFilter:['class','data-m']});
  n.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.getAttribute('href')==='/akis/#daha'&&(P==='/akis/'||P==='/akis/index.html')){e.preventDefault();window.KA_openSheet&&window.KA_openSheet('bolum')}})};
if(document.body)put();else document.addEventListener('DOMContentLoaded',put);
})();
