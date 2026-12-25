/* Zusatz-Effekte (V58) – nur Optik. Bei "Bewegung reduzieren" passiert nichts. */
(function(){
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var doc=document,root=doc.documentElement;
  /* Lesefortschritt */
  var bar=doc.createElement('div');bar.className='fx-progress';doc.body.appendChild(bar);
  var tick=false;
  function onScroll(){
    if(tick)return;tick=true;
    requestAnimationFrame(function(){
      var h=root.scrollHeight-root.clientHeight;
      bar.style.transform='scaleX('+(h>0?Math.min(1,window.scrollY/h):0)+')';
      /* leichte Parallaxe auf den Leistungsbildern */
      doc.querySelectorAll('.feature-image img').forEach(function(img){
        var r=img.parentNode.getBoundingClientRect(),vh=window.innerHeight;
        if(r.bottom<0||r.top>vh)return;
        var p=(r.top+r.height/2-vh/2)/vh;
        img.style.transform='translate3d(0,'+(p*-28).toFixed(1)+'px,0) scale(1.08)';
      });
      tick=false;
    });
  }
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  /* Gestaffelter Einlauf für Gruppen */
  var groups=doc.querySelectorAll('.metrics,.service-grid-v3,.review-cards,.location-cloud,.process-list,.hero-proof');
  var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('fx-in');io.unobserve(e.target)}})},{threshold:.12}):null;
  groups.forEach(function(g){
    if(g.classList.contains('hero-proof'))return;
    g.classList.add('fx-stagger');
    Array.prototype.forEach.call(g.children,function(c,i){c.style.setProperty('--i',i)});
    if(io)io.observe(g);else g.classList.add('fx-in');
  });
  /* Zahlen zählen hoch (nur reine Ganzzahlen mit data-count) */
  var counters=doc.querySelectorAll('[data-count]');
  if(io&&counters.length){
    var co=new IntersectionObserver(function(es){es.forEach(function(e){
      if(!e.isIntersecting)return;co.unobserve(e.target);
      var el=e.target,end=parseInt(el.getAttribute('data-count'),10);if(!end)return;
      var t0=null,dur=1400;
      function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),v=Math.round(end*(1-Math.pow(1-p,3)));el.textContent=v;if(p<1)requestAnimationFrame(step);else el.textContent=end}
      el.textContent='0';requestAnimationFrame(step);
    })},{threshold:.6});
    counters.forEach(function(c){co.observe(c)});
  }
  /* Orts-Laufband unter dem Hero */
  var hero=doc.querySelector('.hero-v3');
  if(hero&&!doc.querySelector('.fx-ticker')){
    var orte=['Au am Rhein','Durmersheim','Bietigheim','Ötigheim','Rastatt','Rheinstetten','Ettlingen','Karlsruhe','Baden-Baden','Gaggenau','Bühl','Bruchsal','Germersheim','Wörth am Rhein'];
    var html=orte.map(function(o){return '<span>'+o+'</span>'}).join('');
    var t=doc.createElement('div');t.className='fx-ticker';t.setAttribute('aria-hidden','true');
    t.innerHTML='<div class="fx-ticker-track">'+html+html+'</div>';
    hero.parentNode.insertBefore(t,hero.nextSibling);
  }
  /* Unterseiten: Abschnitte, Karten und Preisboxen laufen sanft ein */
  var rise=doc.querySelectorAll('.deep-section,.price-box,.v11-case,.v11-decision,.real-work-strip,.lead-card,.v11-conversion,.conversion-hub,.about-glance,.faq-block,.project-proof');
  rise.forEach(function(el){
    if(el.classList.contains('reveal'))return;
    el.classList.add('fx-rise');
    var r=el.getBoundingClientRect();
    if(r.top<window.innerHeight*.9){el.classList.add('fx-in');return}
    if(io)io.observe(el);else el.classList.add('fx-in');
  });
  document.querySelectorAll('.v11-cards,.real-work-grid').forEach(function(g){
    g.classList.add('fx-stagger');
    Array.prototype.forEach.call(g.children,function(c,i){c.style.setProperty('--i',i)});
    if(io)io.observe(g);else g.classList.add('fx-in');
  });
})();
