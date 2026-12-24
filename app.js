(function(){'use strict';
var K='luilab_web',$=function(i){return document.getElementById(i)};
var IC={cubo:'M12 2 3 7v10l9 5 9-5V7z M3 7l9 5 9-5 M12 12v10',persona:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-4 4-6 8-6s8 2 8 6',chispa:'M12 2l2.2 6.3L21 10l-6.8 1.7L12 18l-2.2-6.3L3 10l6.8-1.7z',sobre:'M3 5h18v14H3z M3 6l9 7 9-7',pregunta:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7 M12 17v.5',escudo:'M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z',codigo:'M8 8l-5 4 5 4 M16 8l5 4-5 4 M14 5l-4 14',estrella:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z'};
var DEF={ttl:'Tecnología útil, del bolsillo a la oficina.',sub:'Herramientas útiles que se instalan en tu celular o computador, sin complicaciones.',v:6,tema:'oscuro',items:[
{n:'Proyectos',i:'cubo',t:'Apps prácticas para el día a día. Ábrelas en el navegador o instálalas en tu celular.',k:'apps'},
{n:'Quiénes somos',i:'persona',t:'En LuiLab creamos soluciones tecnológicas para el día a día: ordenar tus gastos, seguir tu rutina o salir de una reunión con los acuerdos claros.\n\nPartimos de un problema real y lo convertimos en una herramienta simple.\n\n• Simple: se entiende a la primera.\n• Tuya: tus registros se guardan en tu equipo.\n• Viva: mejora con lo que nos cuentas.\n\n¿Hay algo que te quita tiempo todos los días? Cuéntanos y busquemos la solución.',k:'quienes'},
{n:'Novedades',i:'chispa',t:"## Diciembre 2026\n• Estrenamos esta página, con cinco de nuestras apps en un solo lugar.\n• Ya puedes usar Mi Rutina, Mis Gastos, AyuNova, Gramo a Gramo y Pautea.\n• AyuNova sumó su política de privacidad.\n\n¿Qué te gustaría ver después? Escríbenos desde Contacto."},
{n:'Contacto',i:'sobre',t:'¿Tienes una idea, una duda o un problema por resolver? Escríbenos y conversemos.\n\nc.luimi@gmail.com',k:'contacto'},
{n:'Preguntas',i:'pregunta',t:"## ¿Tienen costo?\nHoy puedes usar las apps sin pagar.\n## ¿Cómo las instalo?\nAndroid: abre la app en Chrome, toca el menú ⋮ y elige Instalar.\niPhone: ábrela en Safari, toca Compartir y luego Agregar a inicio.\nComputador: en Chrome o Edge, usa el ícono de instalar de la barra de direcciones.\n## ¿Funcionan sin internet?\nDespués de abrirlas una vez con conexión, lo principal funciona sin internet. El dictado y la búsqueda de alimentos en línea sí la necesitan.\n## ¿Dónde quedan mis datos?\nEn tu equipo. No creas una cuenta y no recibimos tus registros.\n## ¿Y si cambio de celular?\nDescarga un respaldo desde la app y restáuralo en el equipo nuevo. Hazlo seguido: si borras los datos del navegador, se pierden.\n## ¿Reemplazan a un profesional de la salud?\nNo. AyuNova, Gramo a Gramo y Mi Rutina son informativas. Consulta a tu médico antes de ayunar o cambiar tu alimentación o ejercicio.",k:'plegable'},
{n:'Legal',i:'escudo',t:"Vigente desde el 24 de diciembre de 2026.\n## Privacidad de esta página\nNo pedimos registro ni usamos publicidad o analítica. Tus preferencias, como el tema, se guardan solo en tu navegador. El servicio que aloja la página puede registrar datos técnicos, como la dirección IP.\n## Privacidad de las apps\nTus registros se guardan en tu equipo y no los recibimos. Mi Rutina, AyuNova y Gramo a Gramo pueden compartir tus medidas entre ellas, dentro del mismo equipo.\n## Servicios de terceros\nEl dictado usa el servicio de voz de tu navegador, que puede enviar el audio a su proveedor. Gramo a Gramo consulta Open Food Facts cuando buscas productos en línea.\n## Si nos escribes\nUsamos tu correo y tu mensaje solo para responderte. Puedes pedirnos acceder a ellos, corregirlos o borrarlos, según la ley chilena de protección de datos (Ley 19.628).\n## Condiciones de uso\nLas apps se ofrecen tal como están y pueden cambiar. Haz respaldos de tu información. Las apps de salud son informativas y no reemplazan a un profesional.\n## Marca y contenidos\nEl nombre LuiLab, su logo y sus textos pertenecen a LuiLab. Los datos de terceros pertenecen a sus autores.\n## Contacto\nc.luimi@gmail.com",k:'plegable'}]};
var AI={"mi-rutina": "img/app-mi-rutina.png", "Mis_Gastos": "img/app-mis-gastos.png", "AyuNova": "img/app-ayunova.png", "Calorias": "img/app-calorias.png", "Pautea": "img/app-pautea.png"};
DEF.apps=[{"n": "Mi Rutina", "i": "mi-rutina", "d": "Tu rutina de gimnasio en el celular: ejercicios de fuerza, cardio y elongación por día. También guarda tus medidas para ver cómo avanzas.", "u": "https://cluimi14.github.io/mi-rutina/"}, {"n": "Mis Gastos", "i": "Mis_Gastos", "d": "Registra tus gastos en segundos y mira en qué se va el mes. Separa fijos y variables, lleva las compras del súper y muestra todo en gráficos.", "u": "https://cluimi14.github.io/Mis_Gastos/"}, {"n": "AyuNova", "i": "AyuNova", "d": "Tu compañero de ayuno intermitente: planifica las horas de cada día, sigue el reloj y gana premios al cumplir. Es informativa, no reemplaza a tu médico.", "u": "https://cluimi14.github.io/AyuNova/"}, {"n": "Gramo a Gramo", "i": "Calorias", "d": "Registra lo que comes y conoce tus calorías y macros. Busca alimentos, escanea el código de barras, díctalos o arma tus propias recetas.", "u": "https://cluimi14.github.io/Calorias/"}, {"n": "Pautea", "i": "Pautea", "d": "Apuntes de reunión rápidos y ordenados: notas, acuerdos, compromisos y tareas, con responsable y fecha. También puedes dictar.", "u": "https://cluimi14.github.io/Pautea/"}];
/* Se guarda aparte el tema; el contenido solo si se cambió con el lápiz. Así las novedades llegan a quien ya visitó. */
var S;try{S=JSON.parse(localStorage.getItem(K))}catch(e){}if(!S||!S.items||!S.apps)S=JSON.parse(JSON.stringify(DEF));
try{S.tema=localStorage.getItem(K+':tema')||DEF.tema}catch(e){}
function save(){try{localStorage.setItem(K+':tema',S.tema);if(editing)localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
function svg(k){return '<svg viewBox="0 0 24 24"><path d="'+(IC[k]||IC.estrella)+'"/></svg>'}
/* el lápiz solo aparece abriendo la página con ?editar */
if(/[?&]editar\b/.test(location.search))document.body.classList.add('editable');
var editing=false,editIdx=-1,selIc='cubo';
function render(){var m=$('menu');m.innerHTML='';
 S.items.forEach(function(it,ix){var b=document.createElement('button');b.className='btn';b.style.setProperty('--n',ix);b.innerHTML=svg(it.i);
  var sp=document.createElement('span');sp.textContent=it.n;b.appendChild(sp);
  var x=document.createElement('em');x.className='x';x.textContent='✕';x.setAttribute('aria-label','Borrar');b.appendChild(x);
  b.onclick=function(e){if(e.target===x){borrar(ix);return}editing&&it.k!=='apps'?editar(ix):abrir(it)};m.appendChild(b)});
 var a=document.createElement('button');a.className='btn add';a.style.setProperty('--n',S.items.length);a.innerHTML='<b>+</b>';var s2=document.createElement('span');s2.textContent='Agregar';a.appendChild(s2);a.onclick=function(){editar(-1)};m.appendChild(a);}
var abierta=null,appIdx=-1;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function apps(){var c=$('sA');c.innerHTML='';c.hidden=!(abierta&&abierta.k==='apps');$('sE').hidden=$('sN').hidden=c.hidden||!editing;if(c.hidden)return;
 S.apps.forEach(function(a,ix){var f=el('article','app'),g;if(AI[a.i]){g=el('img');g.alt='';g.src=AI[a.i]}else g=el('div','ini',a.n.charAt(0).toUpperCase());f.appendChild(g);
  var d=el('div');d.appendChild(el('h3','',a.n));d.appendChild(el('p','',a.d));var b=el('div','ab');
  if(editing){var e=el('button','bt','Editar');e.onclick=function(){editarApp(ix)};var x=el('button','bt','Borrar');x.onclick=function(){var o=S.apps.splice(ix,1)[0];save();apps();toast('Borrada: '+o.n,function(){S.apps.splice(ix,0,o);save();apps()})};b.appendChild(e);b.appendChild(x)}
  else if(/^https?:\/\//i.test(a.u)){var l=el('a','bt p','Abrir');l.href=a.u;l.target='_blank';l.rel='noopener';l.setAttribute('aria-label','Abrir '+a.n);b.appendChild(l)}
  d.appendChild(b);f.appendChild(d);c.appendChild(f)})}
function editarApp(ix){appIdx=ix;var a=ix<0?{n:'',d:'',u:''}:S.apps[ix];$('aH').textContent=ix<0?'Nueva app':'Editar app';$('aN').value=a.n;$('aD').value=a.d;$('aU').value=a.u;$('aE').textContent='';$('dApp').showModal()}
$('sN').onclick=function(){editarApp(-1)};
$('sE').onclick=function(){var ix=S.items.indexOf(abierta);$('dSec').close();editar(ix)};
$('aOk').onclick=function(){var n=$('aN').value.trim(),u=$('aU').value.trim();if(!n){$('aE').textContent='Escribe un nombre.';return}if(u&&!/^https?:\/\//i.test(u)){$('aE').textContent='El enlace debe empezar con https://';return}
 var a={n:n,d:$('aD').value.trim(),u:u,i:appIdx<0?'':S.apps[appIdx].i};if(appIdx<0)S.apps.push(a);else S.apps[appIdx]=a;save();apps();$('dApp').close()};
/* "## " al inicio de una línea = subtítulo; en secciones plegables, cada subtítulo se abre al tocarlo */
function texto(it){var c=$('sB');c.innerHTML='';it.t.split(/^(?=## )/m).forEach(function(b){var m=b.match(/^## (.*)\n?/),t=(m?b.slice(m[0].length):b).trim(),box=c;
 if(m){if(it.k==='plegable'){box=el('details');box.appendChild(el('summary','',m[1]));c.appendChild(box)}else c.appendChild(el('h4','',m[1]))}
 if(t)box.appendChild(el('p','',t))})}
function acciones(it){var c=$('sC');c.innerHTML='';var m=(it.t.match(/[^\s@]+@[^\s@]+\.[a-z]{2,}/i)||[])[0];
 if(it.k==='contacto'&&m){var a=el('a','bt p','Escribir correo');a.href='mailto:'+m;var b=el('button','bt','Copiar correo');b.onclick=function(){var no=function(){toast('No se pudo copiar: selecciona el correo')};try{navigator.clipboard.writeText(m).then(function(){toast('Correo copiado')},no)}catch(e){no()}};c.appendChild(a);c.appendChild(b)}
 var k=S.items.filter(function(x){return x.k==='contacto'})[0];if(it.k==='quienes'&&k){var e=el('button','bt p','Escríbenos');e.onclick=function(){abrir(k)};c.appendChild(e)}}
function abrir(it){abierta=it;apps();acciones(it);$('sT').textContent=it.n;texto(it);if(!$('dSec').open)$('dSec').showModal();$('dSec').querySelector('.db').scrollTop=0}
function editar(ix){editIdx=ix;var it=ix<0?{n:'',i:'estrella',t:''}:S.items[ix];$('eH').textContent=ix<0?'Nuevo botón':'Editar botón';$('eN').value=it.n;$('eT').value=it.t;selIc=it.i;iconos();$('dEd').showModal()}
function iconos(){var c=$('eI');c.innerHTML='';Object.keys(IC).forEach(function(k){var b=document.createElement('button');b.type='button';b.innerHTML=svg(k);b.setAttribute('aria-label',k);if(k===selIc)b.className='sel';b.onclick=function(){selIc=k;iconos()};c.appendChild(b)})}
$('eOk').onclick=function(){var n=$('eN').value.trim();if(!n){toast('Escribe un nombre');return}var it={n:n,i:selIc,t:$('eT').value};if(editIdx<0)S.items.push(it);else{if(S.items[editIdx].k)it.k=S.items[editIdx].k;S.items[editIdx]=it}save();render();$('dEd').close()};
var tt,undo=null;
function toast(msg,fn){var ab=document.querySelectorAll('dialog[open]');(ab.length?ab[ab.length-1]:document.body).appendChild($('toast'));$('tM').textContent=msg;$('tU').hidden=!fn;undo=fn||null;var t=$('toast');t.classList.add('v');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('v');undo=null},fn?5000:3000)}
$('tU').onclick=function(){if(undo)undo();$('toast').classList.remove('v')};
function borrar(ix){var it=S.items.splice(ix,1)[0];save();render();toast('Borrado: '+it.n,function(){S.items.splice(ix,0,it);save();render()})}
document.querySelectorAll('[data-cierra]').forEach(function(b){b.onclick=function(){b.closest('dialog').close()}});
document.querySelectorAll('dialog').forEach(function(d){d.addEventListener('click',function(e){if(e.target===d)d.close()})});
$('bInfo').onclick=function(){$('dInfo').showModal()};
$('bReset').onclick=function(){S=JSON.parse(JSON.stringify(DEF));try{localStorage.removeItem(K);localStorage.removeItem(K+':tema')}catch(e){}render();txt();tema();logo();$('dInfo').close();toast('Restaurado')};
$('bEdit').onclick=function(){editing=!editing;document.body.classList.toggle('editing',editing);$('bEdit').classList.toggle('on',editing);['ttl','sub'].forEach(function(i){$(i).contentEditable=editing?'plaintext-only':'false'});toast(editing?'Edición activada':'Edición terminada')};
function txt(){$('ttl').textContent=S.ttl||DEF.ttl;$('sub').textContent=S.sub||DEF.sub}
['ttl','sub'].forEach(function(i){$(i).addEventListener('blur',function(){if(!$(i).isContentEditable)return;S[i]=$(i).textContent.trim()||DEF[i];save()})});
var mq=matchMedia('(prefers-color-scheme: dark)');
function tema(){var t=S.tema||'claro',d=t==='oscuro'||(t==='auto'&&mq.matches);document.body.classList.toggle('dark',d);$('modo').textContent='Tema: '+t[0].toUpperCase()+t.slice(1);var m=document.querySelector('meta[name=theme-color]');if(m)m.content=d?'#0B1530':'#F4F1EA'}
$('bTema').onclick=function(){var o=['claro','oscuro','auto'];S.tema=o[(o.indexOf(S.tema||'claro')+1)%3];save();tema()};mq.addEventListener&&mq.addEventListener('change',tema);
/* ícono de la empresa */
var LG={piedra:{n:'L tallada',u:'img/logo.svg'}};
function logo(){var k=LG[S.ico]?S.ico:'piedra';$('logo').src=LG[k].u;var c=$('lgs');c.innerHTML='';Object.keys(LG).forEach(function(j){var b=document.createElement('button');b.type='button';if(j===k)b.className='sel';var g=document.createElement('img');g.alt='';g.src=LG[j].u;b.appendChild(g);b.appendChild(document.createTextNode(LG[j].n));b.onclick=function(){S.ico=j;save();logo()};c.appendChild(b)})}
$('bLogo').onclick=function(){if(editing)$('dLogo').showModal();else firmar()};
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
var fr=['apps útiles','utilidades para tu día','experimentos que mejoran'],fi=0,ci=0,del=false,tm=$('term');
function tipo(){if(matchMedia('(prefers-reduced-motion: reduce)').matches){tm.innerHTML='<b>&gt;</b> '+fr[0];return}
 var f=fr[fi];ci+=del?-1:1;tm.innerHTML='<b>&gt;</b> '+f.slice(0,ci)+'<u></u>';var d=del?28:55;
 if(!del&&ci===f.length){del=true;d=1400}else if(del&&ci===0){del=false;fi=(fi+1)%fr.length;d=300}setTimeout(tipo,d)}
txt();tema();logo();render();tipo();
})();
