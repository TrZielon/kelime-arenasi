/* Tasarım önizlemeleri için ortak etkileşim: ekran geçişi, soru cevaplama, sayaç, filtre */
(()=>{const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const d=Math.max(0,Math.ceil((new Date('2026-12-24T09:00:00+03:00')-Date.now())/864e5));
$$('[data-gun]').forEach(e=>e.textContent=d);
function go(id){if(!document.getElementById('s-'+id))id='home';
  $$('.scr').forEach(s=>s.classList.toggle('on',s.id==='s-'+id));
  $$('.nav [data-go],.tnav [data-go]').forEach(b=>b.classList.toggle('on',b.dataset.go===id));
  document.body.dataset.scr=id;scrollTo(0,0);history.replaceState(null,'','#'+id)}
document.addEventListener('click',e=>{
  const g=e.target.closest('[data-go]');if(g){e.preventDefault();go(g.dataset.go);return}
  const o=e.target.closest('.opt');if(o){const q=o.closest('.q');if(q.classList.contains('done'))return;q.classList.add('done');
    const ok=o.hasAttribute('data-ok');o.classList.add(ok?'right':'wrong');if(!ok)q.querySelector('.opt[data-ok]').classList.add('right');
    const f=q.querySelector('.fb');f.classList.add(ok?'good':'bad','show');f.querySelector('.fbt').textContent=ok?f.dataset.good:f.dataset.bad;
    q.closest('.scr').classList.add('answered');return}
  const r=e.target.closest('[data-reset]');if(r){const s=r.closest('.scr'),q=s.querySelector('.q');q.classList.remove('done');
    $$('.opt',q).forEach(x=>x.classList.remove('right','wrong'));q.querySelector('.fb').className='fb';s.classList.remove('answered');return}
  const c=e.target.closest('[data-chip]');if(c){$$('[data-chip]',c.parentNode).forEach(x=>x.classList.toggle('on',x===c));
    const k=c.dataset.chip;$$('[data-cat]').forEach(x=>x.hidden=k!=='all'&&!x.dataset.cat.split(' ').includes(k))}
});
document.addEventListener('keydown',e=>{const q=document.querySelector('.scr.on .q');if(!q||e.target.matches('input,textarea'))return;
  const n=+e.key;if(n>=1&&n<=4){const o=$$('.opt',q)[n-1];o&&o.click()}});
addEventListener('hashchange',()=>go(location.hash.slice(1)));
go(location.hash.slice(1)||'home');
})();
