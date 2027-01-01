(function(){'use strict';
var K='luilab_web:tema',$=function(i){return document.getElementById(i)};
var IC={cubo:'M12 2 3 7v10l9 5 9-5V7z M3 7l9 5 9-5 M12 12v10',persona:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-4 4-6 8-6s8 2 8 6',chispa:'M12 2l2.2 6.3L21 10l-6.8 1.7L12 18l-2.2-6.3L3 10l6.8-1.7z',sobre:'M3 5h18v14H3z M3 6l9 7 9-7',pregunta:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7 M12 17v.5',escudo:'M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z',codigo:'M8 8l-5 4 5 4 M16 8l5 4-5 4 M14 5l-4 14',cartas:'M5 5h9a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z M15 8l3.5 1 .8 9-9 1 M8 10v5 M8 15h3',calma:'M5 19c0-8 5-13 14-14 0 9-5 14-14 14z M5 19l8-8',estrella:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z'};
/* Todos los textos e imágenes están en contenido.json y se cambian desde admin.html */
var C={items:[],apps:[],frases:['apps útiles']};
/* el mantenedor: también se llega con ?editar */
if(/[?&]editar\b/.test(location.search))location.replace('admin.html');
try{localStorage.removeItem('luilab_web')}catch(e){}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function svg(k){return '<svg viewBox="0 0 24 24"><path d="'+(IC[k]||IC.estrella)+'"/></svg>'}
function ruta(s){return /^img\/[\w\-./]+$/.test(s||'')&&s.indexOf('..')<0?s:''}
var ES=[.85,1,1.25,1.5];function tam(e,x){var t=['p','n','g'].indexOf(x.tam)<0?'n':x.tam,f=ES[x.fs]||1;e.className+=' t'+t;if(f!==1)e.style.setProperty('--fs',f)}
function web(u){return /^https?:\/\//i.test(u||'')}
function iid(it,i){return it.id||('i'+i)}
function zonas(){if(C.zonas)return C.zonas;return{cab:[{k:'logo'},{k:'firma'}],top:[],cen:C.items.map(function(it,i){return{k:'item',ref:iid(it,i),e:'cubo',tam:it.tam,fs:it.fs}}),pie:[]}}
function escala(e,x){var f=ES[x.fs]||1;if(f!==1)e.style.setProperty('--fs',f)}
function nodo(p,n){var it=null;
 if(p.k==='logo'){var l=$('bLogo');escala(l,p);return l}
 if(p.k==='firma'){var fi=$('firma');escala(fi,p);return fi}
 if(p.k==='viva'){var pz=$('vp-'+p.p);if(pz)pz.classList.add('vpx');return pz}
 if(p.k==='texto'){var t=el('p','ztx',p.t||'');escala(t,p);return t}
 if(p.k==='enlace'){var u=web(p.u)?p.u:'';var q=p.e==='pill'?el('button','btn pill'):el('button','lnk',p.n);escala(q,p);if(p.e==='pill'){q.innerHTML=svg('estrella');q.appendChild(el('span','',p.n))}q.style.setProperty('--n',n);q.onclick=function(){if(u)window.open(u,'_blank','noopener')};return q}
 C.items.forEach(function(x,i){if(iid(x,i)===p.ref)it=x});if(!it)return null;var b;
 if(p.e==='link'){b=el('button','lnk',it.n);escala(b,p)}
 else if(p.e==='pill'){b=el('button','btn pill');escala(b,p);b.innerHTML=svg(it.i);b.appendChild(el('span','',it.n))}
 else{b=el('button','btn');tam(b,p);b.innerHTML=svg(it.i);b.appendChild(el('span','',it.n))}
 b.style.setProperty('--n',n);b.onclick=function(){abrir(it)};return b}
function render(){var Z=zonas(),H={cab:$('zCab'),top:$('zTop'),cen:$('menu'),pie:$('zPie')},g=$('guarda');
 g.appendChild($('bLogo'));g.appendChild($('firma'));['seguir','reto','racha','medallas'].forEach(function(k){var q=$('vp-'+k);q.classList.remove('vpx');$('viva').appendChild(q)});['cab','top','cen','pie'].forEach(function(z){H[z].innerHTML=''});
 var lien=!!C.lienzo&&(Z.cen||[]).length>0&&Z.cen.every(function(p){return p.w>0&&p.h>0&&p.x>=0&&p.y>=0}),fz=C.lz===12?1:2;H.cen.classList.toggle('zl',lien);
 var n=0;['cab','top','cen','pie'].forEach(function(z){var l=(Z[z]||[]).slice();if(z==='cen'&&lien)l.sort(function(a,b){return a.y-b.y||a.x-b.x});
  l.forEach(function(p){var q=p;if(z==='cen'&&lien&&p.k==='item')q={k:'item',ref:p.ref,e:'cubo',tam:'n',fs:p.fs};var b=nodo(q,n++);if(!b)return;
   if(z==='cen'&&lien){var s=b.style,X=p.x*fz,Y=p.y*fz,W=p.w*fz,Hh=p.h*fz;s.setProperty('--cs',X+1);s.setProperty('--rs',Y+1);s.setProperty('--w',W);s.setProperty('--wm',Math.min(W,6));s.setProperty('--h',Hh);b.classList.toggle('chato',Hh<2&&b.classList.contains('btn'))}
   H[z].appendChild(b)})});
 $('viva').hidden=!$('viva').querySelector('.vp:not(:empty)');
 var fam={sis:'"Segoe UI",system-ui,sans-serif',serif:'Georgia,"Times New Roman",serif',mono:'ui-monospace,Consolas,monospace'}[C.fam];document.body.style.fontFamily=fam||'';
 [['ttl','tfs'],['sub','bfs'],['kick','kfs'],['term','ffs']].forEach(function(q){var f=ES[C[q[1]]];if(f)$(q[0]).style.setProperty('--fs',f)})}
function irJuego(g){try{history.replaceState(null,'',location.pathname+'?juegos')}catch(e){}location.href=g+'?v='+Date.now()}
function juego(u){return /^juegos\/[\w\-.\/]*$/.test(u||'')&&u.indexOf('..')<0?u:''}
function apps(it){var c=$('sA');c.innerHTML='';var js=it.k==='juegos',lista=js?(C.juegos||[]):C.apps;c.hidden=it.k!=='apps'&&!js;if(c.hidden)return;
 function tarjeta(a,dest){var f=el('article','app'),g;tam(f,a);if(ruta(a.icono)){g=el('img');g.alt='';g.src=a.icono}else g=el('div','ini',a.n.charAt(0).toUpperCase());f.appendChild(g);
  var d=el('div');d.appendChild(el('h3','',a.n));d.appendChild(el('p','',a.d));var b=el('div','ab'),v=el('button','bt p',js?'Jugar':'Ver y probar');v.setAttribute('aria-label',(js?'Jugar ':'Ver y probar ')+a.n);b.appendChild(v);
  f.onclick=function(){if(js){var g=juego(a.u);if(g)irJuego(g);return}ficha(a)};d.appendChild(b);f.appendChild(d);dest.appendChild(f)}
 if(!js){lista.forEach(function(a){tarjeta(a,c)});return}
 /* carpetas: cada una agrupa juegos y se pliega; el orden lo da C.carp */
 var nom=(C.carp||[]).map(function(x){return x.n}),sin=[];lista.forEach(function(a){if(a.cat&&nom.indexOf(a.cat)<0)nom.push(a.cat)});
 lista.forEach(function(a){if(!a.cat)tarjeta(a,c)});
 nom.forEach(function(n){var js2=lista.filter(function(a){return a.cat===n});if(!js2.length)return;var d=el('details','carp'),s=el('summary','',n+' ('+js2.length+')'),box=el('div','apps');d.open=true;d.appendChild(s);d.appendChild(box);js2.forEach(function(a){tarjeta(a,box)});c.appendChild(d)})}
/* ficha del proyecto: imágenes y demostración pequeña */
var parar=null;
function ficha(a){$('fT').textContent=a.n;$('fD').textContent=a.d;var g=$('fG');g.innerHTML='';
 (a.fotos||[]).forEach(function(f){if(!ruta(f.src))return;var fig=el('figure'),b=el('button'),i=el('img');i.src=f.src;i.alt=f.txt||a.n;i.loading='lazy';b.appendChild(i);b.setAttribute('aria-label','Ampliar imagen: '+(f.txt||a.n));
  b.onclick=function(){$('zI').src=f.src;$('zI').alt=i.alt;$('zT').textContent=f.txt||'';$('dFoto').showModal()};fig.appendChild(b);fig.appendChild(el('figcaption','',f.txt||''));g.appendChild(fig)});
 var s=$('fS');s.innerHTML='';if(parar){parar();parar=null}var sim=window.SIMS&&window.SIMS[a.sim];$('fP').hidden=!sim;if(sim)parar=sim(s)||null;
 var l=$('fA');l.hidden=!web(a.u);if(!l.hidden)l.href=a.u;$('dFicha').showModal();$('dFicha').querySelector('.db').scrollTop=0;g.scrollLeft=0}
$('dFicha').addEventListener('close',function(){if(parar){parar();parar=null}});
/* "## " al inicio de una línea = subtítulo; en secciones plegables, cada subtítulo se abre al tocarlo */
function texto(it){var c=$('sB');c.innerHTML='';it.t.split(/^(?=## )/m).forEach(function(b){var m=b.match(/^## (.*)\n?/),t=(m?b.slice(m[0].length):b).trim(),box=c;
 if(m){if(it.k==='plegable'){box=el('details');box.appendChild(el('summary','',m[1]));c.appendChild(box)}else c.appendChild(el('h4','',m[1]))}
 if(t)box.appendChild(el('p','',t))})}
function acciones(it){var c=$('sC');c.innerHTML='';var m=(it.t.match(/[^\s@]+@[^\s@]+\.[a-z]{2,}/i)||[])[0];
 if(it.k==='contacto'&&m){var a=el('a','bt p','Escribir correo');a.href='mailto:'+m;var b=el('button','bt','Copiar correo');b.onclick=function(){var no=function(){toast('No se pudo copiar: selecciona el correo')};try{navigator.clipboard.writeText(m).then(function(){toast('Correo copiado')},no)}catch(e){no()}};c.appendChild(a);c.appendChild(b)}
 var k=C.items.filter(function(x){return x.k==='contacto'})[0];if(it.k==='quienes'&&k){var e=el('button','bt p','Escríbenos');e.onclick=function(){abrir(k)};c.appendChild(e)}}
function abrir(it){if(it.k==='enlace'){var g=juego(it.u);if(g)irJuego(g);return}apps(it);acciones(it);$('sT').textContent=it.n;texto(it);if(!$('dSec').open)$('dSec').showModal();$('dSec').querySelector('.db').scrollTop=0}
var tt;
function toast(msg){var ab=document.querySelectorAll('dialog[open]');(ab.length?ab[ab.length-1]:document.body).appendChild($('toast'));$('tM').textContent=msg;var t=$('toast');t.classList.add('v');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('v')},3000)}
document.querySelectorAll('[data-cierra]').forEach(function(b){b.onclick=function(){b.closest('dialog').close()}});
document.querySelectorAll('dialog').forEach(function(d){d.addEventListener('click',function(e){if(e.target===d)d.close()})});
$('bInfo').onclick=function(){$('dInfo').showModal()};
var tm2='oscuro';try{tm2=localStorage.getItem(K)||tm2}catch(e){}
var mq=matchMedia('(prefers-color-scheme: dark)');
function tema(){var t=tm2,d=t==='oscuro'||(t==='auto'&&mq.matches);document.body.classList.toggle('dark',d);$('modo').textContent='Tema: '+t[0].toUpperCase()+t.slice(1);var m=document.querySelector('meta[name=theme-color]');if(m)m.content=d?'#0B1530':'#F4F1EA'}
$('bTema').onclick=function(){var o=['claro','oscuro','auto'];tm2=o[(o.indexOf(tm2)+1)%3];try{localStorage.setItem(K,tm2)}catch(e){}tema()};mq.addEventListener&&mq.addEventListener('change',tema);
$('bLogo').onclick=function(){firmar()};
/* firma en la cabecera: al entrar, cada 1 minuto, al volver a la pestaña y al cerrar una sección */
var fm=$('firma'),fT;
'LuiLab'.split('').forEach(function(ch,i){var s=document.createElement('span');s.style.setProperty('--i',i);var b=document.createElement('b');b.textContent=ch;s.appendChild(b);s.appendChild(document.createElement('i'));fm.appendChild(s)});
function firmar(){clearTimeout(fT);fT=setTimeout(firmar,60000);if(document.hidden)return;fm.classList.remove('go');void fm.offsetWidth;fm.classList.add('go')}
fm.onclick=firmar;document.addEventListener('visibilitychange',function(){if(!document.hidden)firmar()});$('dSec').addEventListener('close',firmar);document.querySelectorAll('dialog').forEach(function(d){d.addEventListener('close',function(){if(d.contains($('toast')))document.body.appendChild($('toast'))})});
setTimeout(firmar,1700);
/* luz del puntero */
var root=document.documentElement,cv=$('trail'),cx=cv.getContext('2d'),pts=[],raf=0,W,H,dpr=1;
function size(){dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}size();addEventListener('resize',size);
/* punto verde láser en la punta de la flecha, con estela corta (solo mouse o lápiz) */
var VIDA=160;
function punta(e){if(e.pointerType==='touch')return;var l=e.getCoalescedEvents?e.getCoalescedEvents():[];(l.length?l:[e]).forEach(function(q){pts.push({x:q.clientX,y:q.clientY,t:performance.now()})});if(pts.length>30)pts=pts.slice(-30);if(!raf)raf=requestAnimationFrame(dib)}
addEventListener('pointermove',function(e){root.style.setProperty('--mx',e.clientX+'px');root.style.setProperty('--my',e.clientY+'px');
 var b=e.target.closest&&e.target.closest('.btn');if(b){var r=b.getBoundingClientRect();b.style.setProperty('--x',(e.clientX-r.left)+'px');b.style.setProperty('--y',(e.clientY-r.top)+'px')}
 punta(e)},{passive:true});
function dib(){cx.clearRect(0,0,W,H);var n=performance.now(),dk=document.body.classList.contains('dark'),rgb=dk?'57,255,90':'20,160,60';
 pts=pts.filter(function(p){return n-p.t<VIDA});
 if(pts.length){cx.lineCap='round';
  for(var i=1;i<pts.length;i++){var a=1-(n-pts[i].t)/VIDA;cx.strokeStyle='rgba('+rgb+','+(a*.8)+')';cx.lineWidth=.6+2.8*a;cx.beginPath();cx.moveTo(pts[i-1].x,pts[i-1].y);cx.lineTo(pts[i].x,pts[i].y);cx.stroke()}
  var p=pts[pts.length-1];cx.shadowColor='rgb('+rgb+')';cx.shadowBlur=8;cx.fillStyle=dk?'#B9FFB0':'#14A03C';cx.beginPath();cx.arc(p.x,p.y,2.8,0,7);cx.fill();cx.shadowBlur=0}
 raf=pts.length?requestAnimationFrame(dib):0}
/* dentro de una ventana abierta, el punto se dibuja sobre ella */
var abreDlg=HTMLDialogElement.prototype.showModal;
document.querySelectorAll('dialog').forEach(function(d){d.showModal=function(){abreDlg.call(d);d.appendChild(cv)};d.addEventListener('close',function(){var o=document.querySelectorAll('dialog[open]');(o.length?o[o.length-1]:document.body).appendChild(cv)})});
/* línea tipo terminal */
var fi=0,ci=0,del=false,tm=$('term');
function tipo(){var fr=C.frases.length?C.frases:[''];fi%=fr.length;if(matchMedia('(prefers-reduced-motion: reduce)').matches){tm.innerHTML='<b>&gt;</b> ';tm.appendChild(document.createTextNode(fr[0]));return}
 var f=fr[fi];ci+=del?-1:1;tm.innerHTML='<b>&gt;</b> ';tm.appendChild(document.createTextNode(f.slice(0,ci)));tm.appendChild(el('u'));var d=del?28:55;
 if(!del&&ci>=f.length){del=true;d=1400}else if(del&&ci<=0){del=false;fi++;d=300}setTimeout(tipo,d)}
tema();
fetch('contenido.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){C=j;
 ['kick','ttl','sub'].forEach(function(k){if(j[k])$(k).lastChild.textContent=j[k]});render();tipo();if(/[?&]juegos\b/.test(location.search)){var ji=C.items.filter(function(x){return x.k==='juegos'})[0];try{history.replaceState(null,'',location.pathname)}catch(e){}if(ji)abrir(ji)}}).catch(function(){toast('No se pudo cargar el contenido. Recarga la página.')});
})();
