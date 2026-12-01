// Estadísticas de uso con PostHog (servidores en la UE).
// Anónimas y sin cookies: no se guarda nada en el navegador (persistence: 'memory'),
// así que cada visita cuenta por separado y no hace falta aviso de cookies.
// Nunca se envía el nombre que escribe el jugador ni sus casillas personalizadas.
// La clave es la de «solo escritura» del proyecto: PostHog la da para usarla en webs públicas.
(function(){
 const KEY='phc_tAZDvqMhUycV3Q6tA2MWkmAgHenwNFC7jjgPZoWnr5D5';
 const local=/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
 let devOn=false;try{devOn=localStorage.getItem('ph-dev')==='1'}catch(e){}
 // En local no se mide (salvo para probar, con localStorage ph-dev=1). Tampoco si el navegador pide «no rastrear».
 if((local&&!devOn)||navigator.doNotTrack==='1'||window.doNotTrack==='1'){window.stat=window.statJuego=function(){};return}

 // Cargador oficial de PostHog: deja la cola lista y descarga la librería sin bloquear la página
 !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="capture identify register unregister reset opt_out_capturing opt_in_capturing".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

 posthog.init(KEY,{
  api_host:'https://eu.i.posthog.com',
  persistence:'memory',          // sin cookies ni localStorage
  person_profiles:'identified_only', // nadie se identifica: solo eventos anónimos
  autocapture:false,             // solo los eventos del juego, nada de clics sueltos ni textos
  capture_pageview:true,
  capture_pageleave:true,
  disable_session_recording:true,
  disable_surveys:true,
  advanced_disable_feature_flags:true
 });
 // Propiedades que acompañan a todos los eventos
 const inst=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 posthog.register({app_instalada:inst});

 // salida=true: se envía aunque la página se esté cerrando
 window.stat=function(evento,props,salida){try{posthog.capture(evento,props||{},salida?{transport:'sendBeacon'}:undefined)}catch(e){}};
 // El juego en el que está la persona acompaña a todos los eventos (también a las visitas)
 window.statJuego=function(juego){try{juego?posthog.register({juego}):posthog.unregister('juego')}catch(e){}};
})();
