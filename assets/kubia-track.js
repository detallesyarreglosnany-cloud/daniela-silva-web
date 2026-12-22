/* KubIA · conteo anónimo de páginas vistas y toques (sin datos personales).
   Envía: página, tipo de evento, si es celular y el código de recomendación (si hay).
   También agrega ese código a los enlaces hacia la app. */
(function(){
  var HIT='https://app.kubiav.com/api/v1/public/web/hit';
  function valido(c){c=typeof c==='string'?c.trim().toUpperCase():'';return /^[A-Z0-9-]{2,20}$/.test(c)?c:null}
  // Gana el primero guardado mientras siga vigente. Si no hay, el de la dirección.
  function ref(){try{var s=JSON.parse(localStorage.getItem('kubia_ref')||'null');if(s&&Date.now()-s.t<60*864e5&&valido(s.c))return valido(s.c)}catch(e){}
    return valido(new URLSearchParams(location.search).get('ref'))}
  var pag=location.pathname.replace(/\.html$/,'')||'/';
  function hit(tipo){try{var d={p:pag,t:tipo},r=ref();
    if(/Mobi|Android/i.test(navigator.userAgent))d.m=true;
    if(r)d.r=r;
    fetch(HIT,{method:'POST',keepalive:true,credentials:'omit',body:JSON.stringify(d)}).catch(function(){})}catch(e){}}
  function esApp(h){return /^https:\/\/app\.kubiav\.com([\/?#]|$)/.test(h)}
  // Se agrega al final de la consulta, sin tocar origen, rubro ni #.
  function marcar(a){var r=ref(),h=a.getAttribute('href');if(!r||!h||!esApp(h))return;
    var i=h.indexOf('#'),base=i<0?h:h.slice(0,i),ancla=i<0?'':h.slice(i);
    if(/[?&]ref=/.test(base))return;
    a.setAttribute('href',base+(base.indexOf('?')<0?'?':'&')+'ref='+r+ancla)}
  function marcarTodos(){document.querySelectorAll('a[href^="https://app.kubiav.com"]').forEach(marcar)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',marcarTodos);else marcarTodos();
  // Los enlaces creados o cambiados después se marcan justo antes de usarse.
  ['pointerdown','click','auxclick','contextmenu'].forEach(function(ev){
    document.addEventListener(ev,function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a)marcar(a)},true)});
  if(!/\/(admin|afiliados)/.test(pag))hit('visita');
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
    var h=a.getAttribute('href');
    if(h.indexOf('wa.me/584221754245')>=0)hit('whatsapp');else if(esApp(h))hit('app')},true);
  // Conversiones en Vercel: qué botón lleva a la app o a WhatsApp. Sin datos personales.
  window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||!window.va)return;
    var h=a.getAttribute('href'),nombre,lugar;
    if(h.indexOf('https://app.kubiav.com')===0){nombre='boton_app';lugar=(h.match(/[?&]origen=([a-z0-9-]+)/)||[])[1]}
    else if(h.indexOf('https://wa.me/')===0){nombre='boton_whatsapp';var z=a.closest('section[id],section,header,footer');lugar=a.id==='fab'?'flotante':z?(z.id||(z.classList.contains('final')?'cierre':z.tagName.toLowerCase())):'pagina'}
    else return;
    window.va('event',{name:nombre,data:{lugar:lugar||'sin-lugar',pagina:pag}})},true);
})();
