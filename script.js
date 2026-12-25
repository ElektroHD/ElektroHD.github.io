document.addEventListener('DOMContentLoaded',()=>{
  const header=document.querySelector('.header');
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('#mainnav');
  const dropdown=document.querySelector('.service-dropdown');
  const dropdownBtn=dropdown?.querySelector(':scope > button');

  const closeMenu=()=>{header?.classList.remove('open');toggle?.setAttribute('aria-expanded','false');dropdown?.classList.remove('open');dropdownBtn?.setAttribute('aria-expanded','false')};
  toggle?.addEventListener('click',()=>{const open=!header?.classList.contains('open');header?.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open))});
  dropdownBtn?.addEventListener('click',(e)=>{if(window.matchMedia('(max-width: 980px)').matches){e.preventDefault();const open=!dropdown?.classList.contains('open');dropdown?.classList.toggle('open',open);dropdownBtn.setAttribute('aria-expanded',String(open))}});
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
  window.addEventListener('resize',()=>{if(window.innerWidth>980)closeMenu()});
  window.addEventListener('scroll',()=>header?.classList.toggle('scrolled',window.scrollY>20),{passive:true});

  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.1});
    document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
  }else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));
});
// Privacy/Ads-ready consent UI. Google/analytics tags must only be connected to these consent states.
(function(){
  const KEY='hdConsentV8';
  function setConsent(v){localStorage.setItem(KEY,JSON.stringify(v));window.dispatchEvent(new CustomEvent('hd-consent-change',{detail:v}));}
  function banner(){
    if(localStorage.getItem(KEY)) return;
    const el=document.createElement('div'); el.className='hd-consent';
    el.innerHTML='<div><strong>Datenschutz-Einstellungen</strong><p>Technisch notwendige Funktionen sind immer aktiv. Analyse- und Marketing-Dienste werden erst nach Ihrer Einwilligung aktiviert.</p></div><div class="hd-consent-actions"><button data-c="necessary">Nur notwendige</button><button data-c="all">Alle akzeptieren</button></div>';
    document.body.appendChild(el);
    el.querySelector('[data-c="necessary"]').onclick=()=>{setConsent({analytics:false,marketing:false});el.remove()};
    el.querySelector('[data-c="all"]').onclick=()=>{setConsent({analytics:true,marketing:true});el.remove()};
  }
  document.addEventListener('DOMContentLoaded',banner);
})();

// V10 multi-step project check
document.addEventListener('DOMContentLoaded',()=>{const f=document.getElementById('projectCheckForm');if(!f)return;const steps=[...f.querySelectorAll('.check-step')],dots=[...document.querySelectorAll('.check-progress span')];let n=0;function show(i){n=Math.max(0,Math.min(i,steps.length-1));steps.forEach((x,k)=>x.classList.toggle('active',k===n));dots.forEach((x,k)=>x.classList.toggle('active',k<=n));}f.addEventListener('click',e=>{if(e.target.closest('.check-next')){const cur=steps[n],req=[...cur.querySelectorAll('[required]')];if(req.some(x=>!x.checkValidity())){req.find(x=>!x.checkValidity())?.reportValidity();return}show(n+1)}if(e.target.closest('.check-back'))show(n-1)});});

/* Formulare: Versand über Formspree, danach Weiterleitung zur Dankeseite */
(function(){
  document.addEventListener('submit',function(e){
    var f=e.target;
    if(!f||!f.getAttribute||!f.getAttribute('data-hd-form')) return;
    e.preventDefault();
    var btn=f.querySelector('button[type="submit"],input[type="submit"]');
    var old=btn?btn.textContent:'';
    if(btn){btn.disabled=true;btn.textContent='Wird gesendet …';}
    var fd=new FormData(f);
    fd.append('_subject','Neue Anfrage: '+f.getAttribute('data-hd-form')+' – HD Elektroworld');
    fetch(f.action,{method:'POST',body:fd,headers:{'Accept':'application/json'}}).then(function(r){
      if(r.ok){window.location.href='/danke.html';}
      else{throw new Error('fail');}
    }).catch(function(){
      if(btn){btn.disabled=false;btn.textContent=old;}
      alert('Das Senden hat leider nicht geklappt. Bitte rufen Sie uns an unter 0176 72112724 oder schreiben Sie per WhatsApp.');
    });
  },true);
})();
