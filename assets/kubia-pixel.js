/* KubIA · píxel de Meta. Solo carga si la persona acepta. No lee formularios ni datos personales.
   La respuesta vale también en app.kubiav.com. Reglas gemelas en app-kubia, src/utils/pixelRules.ts. */
(function(){
  var ID='2268051650446701',D=document,W=window;
  if(location.protocol!=='https:'||!/^(www\.)?kubiav\.com$/.test(location.hostname))return;
  var SEGUROS=/^(utm_(source|medium|campaign|content|term|id)|fbclid|origen|rubro|ref)$/;
  function permitida(){
    if(/^\/(demo|admin)(\/|$)/.test(location.pathname)||location.hash.indexOf('=')>=0)return false;
    var ok=true;new URLSearchParams(location.search).forEach(function(v,k){if(!SEGUROS.test(k))ok=false});return ok}
  function respuesta(){var m=/(?:^|;\s*)kubia_medicion=(si|no)(?:;|$)/.exec(D.cookie);return m?m[1]:null}
  function guardar(v){D.cookie='kubia_medicion='+v+'; Max-Age=15552000; Path=/; Domain=kubiav.com; SameSite=Lax; Secure'}
  function iniciar(){
    if(W.fbq)return;
    var n=W.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    W._fbq=n;n.push=n;n.loaded=true;n.version='2.0';n.queue=[];n.disablePushState=true;
    n('set','autoConfig',false,ID);n('init',ID);
    var s=D.createElement('script');s.async=true;s.src='https://connect.facebook.net/es_LA/fbevents.js';D.head.appendChild(s);
    n('track','PageView')}
  function medir(nombre,propio){if(respuesta()==='si'&&permitida()){iniciar();W.fbq(propio?'trackCustom':'track',nombre)}}
  function responder(v){guardar(v);
    if(v==='si'){if(W.fbq)W.fbq('consent','grant');else if(permitida())iniciar()}
    else{if(W.fbq)W.fbq('consent','revoke');['_fbp','_fbc'].forEach(function(c){D.cookie=c+'=; Max-Age=0; Path=/; Domain=kubiav.com'})}
    pintarEstado()}
  // En privacidad.html, para cambiar la respuesta.
  function pintarEstado(){var c=D.getElementById('medicion-meta');if(!c)return;var si=respuesta()==='si';
    c.textContent='';var p=D.createElement('p'),b=D.createElement('button');
    p.textContent='Medición con Meta: '+(si?'aceptada.':'apagada.');
    b.type='button';b.textContent=si?'Apagar la medición':'Aceptar la medición';b.style.cssText=BOTON;
    b.onclick=function(){responder(si?'no':'si')};c.appendChild(p);c.appendChild(b)}
  var BOTON='flex:1;min-height:48px;padding:0 16px;border:2px solid #34D399;border-radius:12px;background:#04120C;color:#fff;font-family:inherit;font-size:16px;font-weight:700;cursor:pointer';
  function preguntar(){
    var s=D.createElement('section');s.setAttribute('aria-label','Permiso para medir tu visita');
    s.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(80px + env(safe-area-inset-bottom,0px));z-index:55;max-width:448px;margin:0 auto;padding:16px;border:1px solid rgba(52,211,153,.5);border-radius:16px;background:#04120C;color:#fff;font-size:16px;line-height:1.4;box-shadow:0 20px 50px rgba(0,0,0,.5)';
    var p=D.createElement('p'),a=D.createElement('a'),f=D.createElement('div');p.style.cssText='margin:0 0 12px;color:#fff';
    p.textContent='¿Nos dejas medir tu visita con Meta? Así sabemos qué anuncios funcionan. ';
    a.href='/privacidad';a.textContent='Ver privacidad';a.style.cssText='color:#34D399;font-weight:700;text-decoration:underline';p.appendChild(a);
    f.style.cssText='display:flex;gap:12px';
    [['No, gracias','no'],['Sí, acepto','si']].forEach(function(x){var b=D.createElement('button');b.type='button';b.textContent=x[0];b.style.cssText=BOTON;
      b.onclick=function(){s.remove();responder(x[1])};f.appendChild(b)});
    s.appendChild(p);s.appendChild(f);D.body.appendChild(s)}
  D.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');
    if(/^https:\/\/wa\.me\/584221754245(?:[\/?#]|$)/.test(h))medir('Contact');
    else if(/^https:\/\/app\.kubiav\.com([\/?#]|$)/.test(h))medir('AbrirApp',true)},true);
  function listo(){pintarEstado();if(!permitida())return;var r=respuesta();if(r==='si')iniciar();else if(!r&&!D.getElementById('medicion-meta'))preguntar()}
  if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',listo);else listo();
})();
