/* Google-Bewertungs-Widget (Elfsight)
   EINSTELLUNG: Trage unten die App-ID aus dem Elfsight-Einbettungscode ein,
   z. B. "elfsight-app-1a2b3c4d-1111-2222-3333-444455556666" -> nur der Teil nach "elfsight-app-".
   Solange APP_ID leer ist, bleibt der Bereich unsichtbar. */
(function(){
  var APP_ID = "7a7fc37a-4de6-48ca-b7d9-207e6b8f3317";
  if(!APP_ID) return;
  var wrap = document.getElementById("google-reviews-widget-wrap");
  var box = document.getElementById("google-reviews-widget");
  var consent = document.getElementById("google-reviews-consent");
  var btn = document.getElementById("google-reviews-load");
  if(!wrap||!box) return;
  wrap.hidden = false;
  var loaded = false;
  function load(){
    if(loaded) return; loaded = true;
    if(consent) consent.style.display = "none";
    box.innerHTML = '<div class="elfsight-app-'+APP_ID+'" data-elfsight-app-lazy></div>';
    var s = document.createElement("script");
    s.src = "https://elfsightcdn.com/platform.js"; s.async = true;
    document.head.appendChild(s);
  }
  try{ if(localStorage.getItem("hd_cookie_consent")==="accepted") load(); }catch(e){}
  window.addEventListener("hdconsent", function(e){ if(e.detail) load(); });
  if(btn) btn.addEventListener("click", load);
})();
