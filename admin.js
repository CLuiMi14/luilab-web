/* Mantenedor: el acceso real lo da GitHub (una llave limitada a este repositorio). La llave se guarda
   cifrada con la clave elegida (PBKDF2 + AES-GCM) y solo en este navegador. Publicar = guardar en el repositorio. */
(function(){'use strict';
var API='https://api.github.com/repos/CLuiMi14/luilab-web/',K='luilab_admin';
var $=function(i){return document.getElementById(i)},token=null,C=null,sha=null,sucio=false,fallos=0,espera=0;
var ICONOS=['cubo','persona','chispa','sobre','pregunta','escudo','codigo','cartas','calma','estrella'];
function el(t,c,x,p){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;if(p)p.appendChild(e);return e}
function msg(t){$('msg').textContent=t}
function b64(u){var s='';for(var i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)}
function deb64(s){return Uint8Array.from(atob(s.replace(/\s/g,'')),function(c){return c.charCodeAt(0)})}
function llave(clave,sal){return crypto.subtle.importKey('raw',new TextEncoder().encode(clave),'PBKDF2',false,['deriveKey']).then(function(k){return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:sal,iterations:600000},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])})}
function api(ruta,metodo,cuerpo){return fetch(API+ruta,{method:metodo||'GET',cache:'no-store',headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json'},body:cuerpo?JSON.stringify(cuerpo):undefined}).then(function(r){
 if(!r.ok){var t=r.status===401?'La llave no sirve o venció. Genera una nueva y pégala (si ya tenías clave, toca "Olvidé la clave").':r.status===403||r.status===404?'La llave no tiene permiso para escribir en luilab-web.':r.status===409||r.status===422?'El contenido cambió en otra parte. Toca Descartar cambios y repite.':'GitHub respondió con error '+r.status+'.';throw new Error(t)}return r.json()})}
function error(e){msg(e instanceof TypeError?'Sin conexión con GitHub. Revisa internet.':e.message)}
function pantalla(n){['fNuevo','fClave','ed'].forEach(function(i){$(i).hidden=i!==n});$('barra').hidden=n!=='ed'}
function inicio(){token=null;C=null;sucio=false;$('ed').innerHTML='';var hay;try{hay=localStorage.getItem(K)}catch(e){}pantalla(hay?'fClave':'fNuevo')}
$('fNuevo').onsubmit=function(e){e.preventDefault();var t=$('tk').value.trim(),c=$('c1').value;
 if(c.length<8)return msg('La clave debe tener al menos 8 caracteres.');if(c!==$('c2').value)return msg('Las claves no coinciden.');
 msg('Comprobando la llave…');token=t;
 /* crea un objeto suelto (no cambia nada) solo para confirmar que la llave puede escribir */
 api('git/blobs','POST',{content:'ok'}).then(function(){var sal=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  return llave(c,sal).then(function(k){return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},k,new TextEncoder().encode(t))}).then(function(x){localStorage.setItem(K,JSON.stringify({sal:b64(sal),iv:b64(iv),x:b64(new Uint8Array(x))}));$('fNuevo').reset();return cargar()})}).catch(error)};
$('fClave').onsubmit=function(e){e.preventDefault();if(Date.now()<espera)return msg('Demasiados intentos. Espera 30 segundos.');
 var g=JSON.parse(localStorage.getItem(K));msg('Abriendo…');
 llave($('cl').value,deb64(g.sal)).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:deb64(g.iv)},k,deb64(g.x))}).then(function(p){token=new TextDecoder().decode(p);fallos=0;$('fClave').reset();cargar().catch(error)},function(){if(++fallos>=5){fallos=0;espera=Date.now()+30000}msg('Clave incorrecta.')})};
$('bOlvido').onclick=function(){if(!confirm('Se borra la llave guardada en este equipo. Tendrás que pegar una nueva. ¿Seguir?'))return;localStorage.removeItem(K);msg('');inicio()};
/* completa lo que falta para la maqueta: ids de botones, zonas y carpetas (se ve igual que antes) */
function norm(){C.items.forEach(function(it,i){if(!it.id)it.id='i'+i});
 if(!C.zonas)C.zonas={cab:[{k:'logo',fs:1},{k:'firma',fs:1}],top:[],cen:C.items.map(function(it){return{k:'item',ref:it.id,e:'cubo',tam:it.tam||'n',fs:it.fs===undefined?1:it.fs}}),pie:[]};
 ['cab','top','cen','pie'].forEach(function(z){C.zonas[z]=C.zonas[z]||[]});
 if(!C.carp){C.carp=[];(C.juegos||[]).forEach(function(j){if(j.cat&&!C.carp.some(function(c){return c.n===j.cat}))C.carp.push({n:j.cat})})}
 if(!C.vp){var pv={};['cab','top','cen','pie'].forEach(function(z){C.zonas[z].forEach(function(q){if(q.k==='viva')pv[q.p]=1})});['reto','racha','seguir','medallas'].forEach(function(k){if(!pv[k])C.zonas.cen.push({k:'viva',p:k})});C.vp=1}
 if(C.lz!==12){(C.zonas.cen||[]).forEach(function(q){if(q.w>0){q.x*=2;q.y*=2;q.w*=2;q.h*=2}});C.lz=12}
 ['kfs','tfs','bfs','ffs'].forEach(function(k){if(typeof C[k]!=='number'||!(C[k]>=0&&C[k]<=3))C[k]=1});C.fam=C.fam||'roboto'}
function cargar(){msg('Cargando…');return api('contents/contenido.json?ref=main').then(function(r){sha=r.sha;C=JSON.parse(new TextDecoder().decode(deb64(r.content)));norm();sucio=false;pantalla('ed');pintar();msg('')})}
/* ---------- formulario ---------- */
var abiertos={};
function cambio(){sucio=true}
function campo(p,nombre,obj,k,largo,max){var id='f'+(campo.n=(campo.n||0)+1),l=el('label','',nombre,p);l.htmlFor=id;var i=el(largo?'textarea':'input','',undefined,p);if(!largo)i.type='text';if(max)i.maxLength=max;i.id=id;i.value=obj[k]||'';i.oninput=function(){obj[k]=i.value;cambio()};return i}
function lista(p,nombre,ops,textos,obj,k){el('label','',nombre,p);var s=el('select','',undefined,p);s.setAttribute('aria-label',nombre);ops.forEach(function(o,i){el('option','',textos?textos[i]:o,s).value=o});s.value=obj[k]||ops[0];s.onchange=function(){obj[k]=s.value;cambio()}}
function bloque(p,id,titulo){var d=el('details','',undefined,p);el('summary','',titulo,d);d.open=!!abiertos[id];d.ontoggle=function(){abiertos[id]=d.open};return el('div','','',d)}
function boton(p,t,fn){var b=el('button','bt',t,p);b.type='button';b.onclick=fn;return b}
function mover(p,arr,i,que,sinBorrar){var f=el('div','ab','',p);
 if(i>0)boton(f,'Subir',function(){arr.splice(i-1,0,arr.splice(i,1)[0]);abiertos={};cambio();pintar()});
 if(i<arr.length-1)boton(f,'Bajar',function(){arr.splice(i+1,0,arr.splice(i,1)[0]);abiertos={};cambio();pintar()});
 if(!sinBorrar)boton(f,'Borrar '+que,function(){if(confirm('¿Borrar '+que+'? Se aplica al publicar.')){arr.splice(i,1);abiertos={};cambio();pintar()}})}
/* tamaño del recuadro y de la letra: Normal es como se veía antes */
function tamanos(p,obj,txtCuadro){if(!obj.tam)obj.tam='n';lista(p,txtCuadro,['p','n','g'],['Pequeño','Normal','Grande'],obj,'tam');
 el('label','','Tamaño de la letra',p);var s=el('select','',undefined,p);s.setAttribute('aria-label','Tamaño de la letra');['Pequeña','Normal','Grande','Muy grande'].forEach(function(t,k){el('option','',t,s).value=k});s.value=obj.fs===undefined?1:obj.fs;s.onchange=function(){obj.fs=+s.value;cambio()};return s}
var ZN=[['cab','Cabecera'],['top','Arriba, al centro'],['cen','Centro (botones principales)'],['pie','Pie de página (enlaces chicos)']];
var FNOM=['Pequeña','Normal','Grande','Muy grande'];
function itemPor(id){return C.items.filter(function(x){return x.id===id})[0]}
function nomEl(p){return p.k==='logo'?'Logo':p.k==='firma'?'Firma LuiLab':p.k==='texto'?'Texto: '+(p.t||'(vacío)').slice(0,24):p.k==='enlace'?'Enlace: '+(p.n||'(sin nombre)'):p.k==='viva'?'Panel: '+(VN[p.p]||p.p):(itemPor(p.ref)||{n:'(borrado)'}).n}
function letra(p,obj,txt){el('label','',txt||'Tamaño de la letra',p);var s=el('select','',undefined,p);s.setAttribute('aria-label',txt||'Tamaño de la letra');FNOM.forEach(function(t,k){el('option','',t,s).value=k});s.value=obj.fs===undefined?1:obj.fs;s.onchange=function(){obj.fs=+s.value;cambio()};return s}
function lista2(p,nombre,ops,textos,get,set){el('label','',nombre,p);var s=el('select','',undefined,p);s.setAttribute('aria-label',nombre);ops.forEach(function(o,i){el('option','',textos[i],s).value=o});s.value=get();s.onchange=function(){set(s.value);cambio()}}
function zonaEl(p,zk,i){var l=C.zonas[zk],x=l[i];if(x.k==='item'&&!x.tam)x.tam='n';var b=bloque(p,'z'+zk+i,nomEl(x));
 if(x.k==='texto')campo(b,'Texto',x,'t',true,200);
 if(x.k==='enlace'){campo(b,'Nombre del enlace',x,'n',false,40);campo(b,'Dirección (https://…)',x,'u',false,300);lista(b,'Forma',['link','pill'],['Enlace chico','Píldora'],x,'e')}
 if(x.k==='item'){lista(b,'Forma',['cubo','pill','link'],['Recuadro','Píldora','Enlace chico'],x,'e');if((x.e||'cubo')==='cubo')lista(b,'Tamaño del recuadro',['p','n','g'],['Pequeño','Normal','Grande'],x,'tam')}
 if(x.k!=='viva')letra(b,x);var f=el('div','ab','',b);
 if(i>0)boton(f,'Antes',function(){l.splice(i-1,0,l.splice(i,1)[0]);abiertos={};cambio();pintar()});
 if(i<l.length-1)boton(f,'Después',function(){l.splice(i+1,0,l.splice(i,1)[0]);abiertos={};cambio();pintar()});
 var m=el('div','ab','',b);ZN.forEach(function(z){if(z[0]!==zk)boton(m,'Mover a: '+z[1].split(' (')[0],function(){l.splice(i,1);C.zonas[z[0]].push(x);abiertos={};cambio();pintar()})});
 boton(el('div','ab','',b),'Quitar de la zona',function(){l.splice(i,1);abiertos={};cambio();pintar()})}
function agregarZona(p,zk){var s=el('select','',undefined,p);s.setAttribute('aria-label','Agregar a la zona');el('option','','Agregar a esta zona…',s).value='';
 var puestos={},pv={};['cab','top','cen','pie'].forEach(function(z){C.zonas[z].forEach(function(q){puestos[q.k]=1;if(q.k==='viva')pv[q.p]=1})});
 C.items.forEach(function(it){el('option','','Enlace a: '+it.n,s).value='item:'+it.id});el('option','','Enlace a otro sitio (https://)',s).value='enlace';
 Object.keys(VN).forEach(function(k){if(!pv[k])el('option','','Panel de juegos: '+VN[k],s).value='viva:'+k});if(!puestos.logo)el('option','','Logo',s).value='logo';if(!puestos.firma)el('option','','Firma LuiLab',s).value='firma';el('option','','Texto libre',s).value='texto';
 s.onchange=function(){var v=s.value;if(!v)return;var q;if(v==='logo'||v==='firma')q={k:v,fs:1};else if(v.indexOf('viva:')===0)q={k:'viva',p:v.slice(5)};else if(v==='texto')q={k:'texto',t:'Texto',fs:1};else if(v==='enlace')q={k:'enlace',n:'Nuevo enlace',u:'https://',e:'link',fs:1};else q={k:'item',ref:v.slice(5),e:zk==='pie'?'link':'cubo',tam:'n',fs:1};C.zonas[zk].push(q);abiertos['z'+zk+(C.zonas[zk].length-1)]=true;cambio();pintar()}}
function achicar(file){return createImageBitmap(file).then(function(b){var w=Math.min(480,b.width),h=Math.round(b.height*w/b.width),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(b,0,0,w,h);return c.toDataURL('image/jpeg',.82)})}
function archivo(p,texto,fn){el('label','',texto,p);var i=el('input','',undefined,p);i.type='file';i.accept='image/*';i.setAttribute('aria-label',texto);i.onchange=function(){if(i.files[0])achicar(i.files[0]).then(function(d){fn(d);cambio();pintar()},function(){msg('No se pudo leer esa imagen.')})}}
var vista='c';
/* ---------- pestaña Lienzo: arrastrar y estirar los recuadros de la zona Centro ---------- */
var CO=12,GAP=6;
function ocupa(a,b){return a.x<b.x+b.w&&b.x<a.x+a.w&&a.y<b.y+b.h&&b.y<a.y+a.h}
function librePos(t,sin){return C.zonas.cen.every(function(q){return q===sin||!(q.x>=0)||!ocupa(t,q)})}
var VN={seguir:'Seguir jugando',reto:'Reto del día',racha:'Racha de la semana',medallas:'Medallas'},VS={seguir:[6,2],reto:[6,3],racha:[6,2],medallas:[6,4]};
function tamIni(q){if(q.k==='viva')return VS[q.p]||[6,3];var g=q.k==='item'&&q.tam==='g';return g?[4,4]:[2,2]}
function autoLienzo(){/* da posición a lo que no la tiene o choca con otro: primer hueco libre, de izquierda a derecha */
 var puestos=[];C.zonas.cen.forEach(function(q){var buena=q.x>=0&&q.y>=0&&q.w>0&&q.h>0&&q.x+q.w<=CO&&puestos.every(function(o){return !ocupa(q,o)});
  if(!buena){var sz=tamIni(q);q.w=sz[0];q.h=sz[1];q.x=0;q.y=0;outer:for(var y=0;y<80;y++)for(var x=0;x<=CO-q.w;x++){q.x=x;q.y=y;if(puestos.every(function(o){return !ocupa(q,o)}))break outer}}
  puestos.push(q)})}
function lienzoVista(r){autoLienzo();
 el('p','nota','Arrastra un recuadro para moverlo y estira el cuadrito de color de abajo a la derecha para cambiarle ancho y alto. Los demás no se mueven; si lo sueltas encima de otro, vuelve a su lugar. Cada celda es media celda de antes. En el celular se arma solo, en 6 columnas.',r);
 var f=el('div','ab','',r);var chk=el('label','','',f);var cb=el('input','',undefined,chk);cb.type='checkbox';cb.checked=!!C.lienzo;chk.appendChild(document.createTextNode(' Usar el lienzo en la web'));cb.onchange=function(){C.lienzo=cb.checked;cambio()};
 boton(f,'Acomodar de nuevo',function(){if(confirm('¿Volver a acomodar todos en orden? Se pierde la posición actual.')){C.zonas.cen.forEach(function(q){delete q.x;delete q.y;delete q.w;delete q.h});autoLienzo();cambio();pintar()}});
 el('p','nota','Achicar un recuadro no cambia sus letras ni su ícono; eso se ajusta en Contenido.',r);
 var sin=[];C.items.forEach(function(it){if(!C.zonas.cen.some(function(q){return q.k==='item'&&q.ref===it.id}))sin.push(['Botón: '+it.n,{k:'item',ref:it.id,e:'cubo',tam:'n',fs:1}])});
 Object.keys(VN).forEach(function(k){if(!['cab','top','cen','pie'].some(function(z){return C.zonas[z].some(function(q){return q.k==='viva'&&q.p===k})}))sin.push(['Panel: '+VN[k],{k:'viva',p:k}])});
 if(sin.length){el('b','','Agregar al lienzo',r);var pl=el('div','ab','',r);sin.forEach(function(s){boton(pl,'+ '+s[0],function(){C.zonas.cen.push(s[1]);autoLienzo();cambio();pintar()})})}
 var L=el('div','lienzo','',r),sel=null,cel=el('div','celu','',r);
 function geom(){var W=L.clientWidth||600,CW=(W-(CO-1)*GAP)/CO;return{CW:CW,CH:CW}}
 function pos(d,t,g){d.style.left=(t.x*(g.CW+GAP))+'px';d.style.top=(t.y*(g.CH+GAP))+'px';d.style.width=(t.w*g.CW+(t.w-1)*GAP)+'px';d.style.height=(t.h*g.CH+(t.h-1)*GAP)+'px'}
 function dib(){var g=geom(),l=C.zonas.cen,f=Math.max.apply(null,l.map(function(q){return q.y+q.h}).concat([2]))+1;L.style.height=(f*(g.CH+GAP))+'px';L.style.backgroundSize=(g.CW+GAP)+'px '+(g.CH+GAP)+'px';L.innerHTML='';
  l.forEach(function(t){var d=el('div','tl',undefined,L);pos(d,t,g);el('b','',nomEl(t),d);el('small','',t.w+'×'+t.h,d);var h=el('div','hd','',d);
   d.onpointerdown=function(e){if(e.target===h)return;empezar(e,d,t,'mover')};h.onpointerdown=function(e){e.stopPropagation();empezar(e,d,t,'tam')}});
  celular()}
 function empezar(e,d,t,modo){e.preventDefault();d.setPointerCapture(e.pointerId);var g=geom(),x0=e.clientX,y0=e.clientY,o={x:t.x,y:t.y,w:t.w,h:t.h};d.classList.add('mov');
  d.onpointermove=function(e){var dx=Math.round((e.clientX-x0)/(g.CW+GAP)),dy=Math.round((e.clientY-y0)/(g.CH+GAP)),n={x:o.x,y:o.y,w:o.w,h:o.h};
   if(modo==='mover'){n.x=Math.max(0,Math.min(CO-o.w,o.x+dx));n.y=Math.max(0,o.y+dy)}else{n.w=Math.max(1,Math.min(CO-o.x,o.w+dx));n.h=Math.max(1,o.h+dy)}
   var ok=librePos(n,t);d.classList.toggle('mal',!ok);if(ok&&(n.x!==t.x||n.y!==t.y||n.w!==t.w||n.h!==t.h)){t.x=n.x;t.y=n.y;t.w=n.w;t.h=n.h;pos(d,t,g);d.querySelector('small').textContent=t.w+'×'+t.h;cambio();celular()}};
  d.onpointerup=function(){d.onpointermove=null;dib()}}
 function celular(){cel.innerHTML='';el('h4','','Así se ve en el celular',cel);var K=6,W=190,w=(W-16-(K-1)*4)/K,oc={},mx=0,box=el('div','cbox','',cel);box.style.width=W+'px';
  function lib(x,y,ww,hh){for(var i=0;i<ww;i++)for(var j=0;j<hh;j++)if(oc[(y+j)+','+(x+i)])return false;return true}
  C.zonas.cen.slice().sort(function(a,b){return a.y-b.y||a.x-b.x}).forEach(function(t){var ww=Math.min(t.w,K),hh=t.h,y=0,x,ok=false;while(!ok){for(x=0;x<=K-ww;x++)if(lib(x,y,ww,hh)){ok=true;break}if(!ok)y++}
   for(var i=0;i<ww;i++)for(var j=0;j<hh;j++)oc[(y+j)+','+(x+i)]=1;mx=Math.max(mx,y+hh);
   var p=el('div','cp',nomEl(t),box);p.style.cssText='left:'+(8+x*(w+4))+'px;top:'+(8+y*(w+4))+'px;width:'+(ww*w+(ww-1)*4)+'px;height:'+(hh*w+(hh-1)*4)+'px'});
  box.style.height=(mx*(w+4)+12)+'px'}
 dib();addEventListener('resize',dib)}
function pintar(){var y=scrollY,r=$('ed');r.innerHTML='';
 var tb=el('div','ab','',r);var b1=boton(tb,'Contenido',function(){vista='c';pintar()}),b2=boton(tb,'Lienzo (arrastrar y estirar)',function(){vista='l';pintar()});(vista==='c'?b1:b2).className+=' on';
 if(vista==='l'){lienzoVista(r);scrollTo(0,y);return}
 el('h3','','Portada',r);var p=bloque(r,'portada','Textos de la portada');
 campo(p,'Etiqueta sobre el título',C,'kick',false,40);campo(p,'Título',C,'ttl',false,90);campo(p,'Bajada',C,'sub',true,220);
 var fr={t:C.frases.join('\n')};var a=campo(p,'Frases que aparecen y desaparecen (una por línea)',fr,'t',true);a.oninput=function(){C.frases=a.value.split('\n').map(function(x){return x.trim()}).filter(Boolean);cambio()};
 el('h3','','Letras de toda la web',r);var lw=bloque(r,'letras','Título, bajada y tipo de letra');
 [['kfs','Tamaño de la etiqueta sobre el título'],['tfs','Tamaño del título'],['bfs','Tamaño de la bajada'],['ffs','Tamaño de las frases que aparecen y desaparecen']].forEach(function(q){var o={fs:C[q[0]]},s=letra(lw,o,q[1]);s.onchange=function(){C[q[0]]=+s.value;cambio()}});
 lista2(lw,'Tipo de letra',['roboto','sis','serif','mono'],['Roboto (actual)','Sistema (Segoe / Android)','Con serifa (Georgia)','Máquina de escribir'],function(){return C.fam},function(v){C.fam=v});
 el('h3','','Maqueta de la portada',r);
 el('p','nota','La página tiene 4 zonas. Pon en cada una lo que quieras, o déjala vacía. Lo que no pongas en ninguna zona queda oculto, no se borra.',r);
 ZN.forEach(function(z){var zb=bloque(r,'zona'+z[0],z[1]+' ('+C.zonas[z[0]].length+')');C.zonas[z[0]].forEach(function(x,i){zonaEl(zb,z[0],i)});agregarZona(zb,z[0])});
 el('h3','','Botones y enlaces (nombre, ícono y texto)',r);
 C.items.forEach(function(it,i){var b=bloque(r,'it'+i,it.n||'(sin nombre)');campo(b,'Nombre',it,'n',false,24);lista(b,'Ícono',ICONOS,null,it,'i');
  if(it.k==='enlace')campo(b,'Descripción (solo para ti; el botón abre la página directo)',it,'t',true);else campo(b,'Texto (## al inicio de una línea crea un subtítulo)',it,'t',true).style.minHeight='220px';
  if(!it.k)boton(el('div','ab','',b),'Borrar botón',function(){if(confirm('¿Borrar este botón? Se aplica al publicar.')){C.items.splice(i,1);['cab','top','cen','pie'].forEach(function(z){C.zonas[z]=C.zonas[z].filter(function(q){return q.ref!==it.id})});abiertos={};cambio();pintar()}})});
 boton(r,'Agregar botón',function(){var it={id:'n'+Date.now(),n:'Nuevo',i:'estrella',t:''};C.items.push(it);C.zonas.cen.push({k:'item',ref:it.id,e:'cubo',tam:'n',fs:1});abiertos['it'+(C.items.length-1)]=true;cambio();pintar()});
 el('h3','','Proyectos (tarjetas dentro de Proyectos)',r);
 C.apps.forEach(function(ap,i){var b=bloque(r,'ap'+i,ap.n||'(sin nombre)');campo(b,'Nombre',ap,'n',false,30);campo(b,'Frase o reseña',ap,'d',true,400);campo(b,'Enlace de la app (https://)',ap,'u',false,200);
  tamanos(b,ap,'Tamaño de la tarjeta');lista(b,'Demostración interactiva',['','gastos','rutina','ayunova','gramo','pautea'],['Ninguna','Gastos','Rutina','Ayuno','Calorías','Apuntes'],ap,'sim');
  ap.fotos=ap.fotos||[];ap.fotos.forEach(function(f,j){var d=el('div','foto','',b),m=el('img','',undefined,d);m.alt='';m.src=f.nueva||f.src;var c=el('div','','',d);campo(c,'Texto bajo la imagen '+(j+1),f,'txt',false,60);
   archivo(c,'Cambiar imagen',function(x){f.nueva=x});boton(el('div','ab','',c),'Quitar imagen',function(){if(confirm('¿Quitar esta imagen?')){ap.fotos.splice(j,1);cambio();pintar()}})});
  if(ap.fotos.length<6)archivo(b,'Agregar imagen',function(x){ap.fotos.push({src:'',txt:'',nueva:x})});mover(b,C.apps,i,'proyecto')});
 boton(r,'Agregar proyecto',function(){C.apps.push({n:'Nuevo proyecto',d:'',u:'',icono:'',sim:'',fotos:[]});abiertos['ap'+(C.apps.length-1)]=true;cambio();pintar()});
 el('h3','','Carpetas de Juegos',r);
 el('p','nota','Crea carpetas para ordenar los juegos; cada juego se asigna a una carpeta más abajo.',r);
 C.carp.forEach(function(c,i){var b=bloque(r,'ca'+i,'📁 '+(c.n||'(sin nombre)'));var vie=c.n;var inp=campo(b,'Nombre de la carpeta',c,'n',false,40);inp.oninput=function(){(C.juegos||[]).forEach(function(j){if(j.cat===vie)j.cat=inp.value});vie=inp.value;c.n=inp.value;cambio()};
  var f=el('div','ab','',b);if(i>0)boton(f,'Subir',function(){C.carp.splice(i-1,0,C.carp.splice(i,1)[0]);abiertos={};cambio();pintar()});if(i<C.carp.length-1)boton(f,'Bajar',function(){C.carp.splice(i+1,0,C.carp.splice(i,1)[0]);abiertos={};cambio();pintar()});
  boton(f,'Borrar carpeta',function(){if(confirm('¿Borrar la carpeta? Sus juegos quedan sin carpeta.')){(C.juegos||[]).forEach(function(j){if(j.cat===c.n)j.cat=''});C.carp.splice(i,1);abiertos={};cambio();pintar()}})});
 boton(r,'Agregar carpeta',function(){C.carp.push({n:'Carpeta nueva'});abiertos['ca'+(C.carp.length-1)]=true;cambio();pintar()});
 el('h3','','Juegos (tarjetas dentro de Juegos)',r);
 (C.juegos||[]).forEach(function(j,i){var b=bloque(r,'ju'+i,j.n||'(sin nombre)');campo(b,'Nombre',j,'n',false,30);campo(b,'Frase',j,'d',true,400);lista2(b,'Carpeta',C.carp.map(function(c){return c.n}).concat(['']),C.carp.map(function(c){return c.n}).concat(['(sin carpeta)']),function(){return j.cat||''},function(v){j.cat=v});tamanos(b,j,'Tamaño de la tarjeta');mover(b,C.juegos,i,'juego',true)});
 scrollTo(0,y)}
/* ---------- publicar ---------- */
function utf8(s){return b64(new TextEncoder().encode(s))}
function publicar(){
 if(['cab','top','cen','pie'].some(function(z){return C.zonas[z].some(function(q){return q.k==='enlace'&&!/^https:\/\//i.test((q.u||'').trim())})}))return msg('Los enlaces de las zonas deben empezar con https://');
 if(C.lienzo)autoLienzo();
 if(C.carp.some(function(c){return !c.n.trim()}))return msg('Las carpetas necesitan nombre.');
 if(C.items.some(function(x){return !x.n.trim()})||C.apps.some(function(x){return !x.n.trim()}))return msg('Todos los botones y proyectos necesitan nombre.');
 if(C.apps.some(function(x){return x.u&&!/^https:\/\//i.test(x.u.trim())}))return msg('Los enlaces deben empezar con https://');
 $('bPub').disabled=true;msg('Publicando…');var cola=Promise.resolve(),n=0;
 C.apps.forEach(function(ap){(ap.fotos||[]).forEach(function(f){if(!f.nueva)return;cola=cola.then(function(){var ruta='img/demo/foto-'+Date.now()+'-'+(n++)+'.jpg';
  return api('contents/'+ruta,'PUT',{message:'Mantenedor: imagen nueva',branch:'main',content:f.nueva.split(',')[1]}).then(function(){f.src=ruta;delete f.nueva})})})});
 cola.then(function(){return api('contents/contenido.json','PUT',{message:'Mantenedor: cambios de contenido',branch:'main',sha:sha,content:utf8(JSON.stringify(C,null,1)+'\n')})})
 .then(function(r){sha=r.content.sha;sucio=false;pintar();msg('Publicado. La web se actualiza en 1 a 2 minutos.')}).catch(error).then(function(){$('bPub').disabled=false})}
$('bPub').onclick=publicar;
$('bDesc').onclick=function(){if(!sucio||confirm('¿Descartar los cambios sin publicar?'))cargar().catch(error)};
$('bCerrar').onclick=function(){if(!sucio||confirm('Hay cambios sin publicar. ¿Cerrar igual?')){msg('');inicio()}};
addEventListener('beforeunload',function(e){if(sucio){e.preventDefault();e.returnValue=''}});
inicio();
})();
