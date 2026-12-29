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
function cargar(){msg('Cargando…');return api('contents/contenido.json?ref=main').then(function(r){sha=r.sha;C=JSON.parse(new TextDecoder().decode(deb64(r.content)));sucio=false;pantalla('ed');pintar();msg('')})}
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
 el('label','','Tamaño de la letra',p);var s=el('select','',undefined,p);s.setAttribute('aria-label','Tamaño de la letra');['Pequeña','Normal','Grande','Muy grande'].forEach(function(t,k){el('option','',t,s).value=k});s.value=obj.fs===undefined?1:obj.fs;s.onchange=function(){obj.fs=+s.value;cambio()}}
function achicar(file){return createImageBitmap(file).then(function(b){var w=Math.min(480,b.width),h=Math.round(b.height*w/b.width),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(b,0,0,w,h);return c.toDataURL('image/jpeg',.82)})}
function archivo(p,texto,fn){el('label','',texto,p);var i=el('input','',undefined,p);i.type='file';i.accept='image/*';i.setAttribute('aria-label',texto);i.onchange=function(){if(i.files[0])achicar(i.files[0]).then(function(d){fn(d);cambio();pintar()},function(){msg('No se pudo leer esa imagen.')})}}
function pintar(){var y=scrollY,r=$('ed');r.innerHTML='';
 el('h3','','Portada',r);var p=bloque(r,'portada','Textos de la portada');
 campo(p,'Etiqueta sobre el título',C,'kick',false,40);campo(p,'Título',C,'ttl',false,90);campo(p,'Bajada',C,'sub',true,220);
 var fr={t:C.frases.join('\n')};var a=campo(p,'Frases que aparecen y desaparecen (una por línea)',fr,'t',true);a.oninput=function(){C.frases=a.value.split('\n').map(function(x){return x.trim()}).filter(Boolean);cambio()};
 el('h3','','Botones de la portada',r);
 C.items.forEach(function(it,i){var b=bloque(r,'it'+i,it.n||'(sin nombre)');campo(b,'Nombre del botón',it,'n',false,24);lista(b,'Ícono',ICONOS,null,it,'i');
  if(it.k==='enlace')campo(b,'Descripción (solo para ti; el botón abre la página directo)',it,'t',true);else campo(b,'Texto (## al inicio de una línea crea un subtítulo)',it,'t',true).style.minHeight='220px';tamanos(b,it,'Tamaño del botón');mover(b,C.items,i,'botón',it.k==='apps'||it.k==='juegos'||it.k==='enlace')});
 boton(r,'Agregar botón',function(){C.items.push({n:'Nuevo',i:'estrella',t:''});abiertos['it'+(C.items.length-1)]=true;cambio();pintar()});
 el('h3','','Proyectos (tarjetas dentro de Proyectos)',r);
 C.apps.forEach(function(ap,i){var b=bloque(r,'ap'+i,ap.n||'(sin nombre)');campo(b,'Nombre',ap,'n',false,30);campo(b,'Frase o reseña',ap,'d',true,400);campo(b,'Enlace de la app (https://)',ap,'u',false,200);
  tamanos(b,ap,'Tamaño de la tarjeta');lista(b,'Demostración interactiva',['','gastos','rutina','ayunova','gramo','pautea'],['Ninguna','Gastos','Rutina','Ayuno','Calorías','Apuntes'],ap,'sim');
  ap.fotos=ap.fotos||[];ap.fotos.forEach(function(f,j){var d=el('div','foto','',b),m=el('img','',undefined,d);m.alt='';m.src=f.nueva||f.src;var c=el('div','','',d);campo(c,'Texto bajo la imagen '+(j+1),f,'txt',false,60);
   archivo(c,'Cambiar imagen',function(x){f.nueva=x});boton(el('div','ab','',c),'Quitar imagen',function(){if(confirm('¿Quitar esta imagen?')){ap.fotos.splice(j,1);cambio();pintar()}})});
  if(ap.fotos.length<6)archivo(b,'Agregar imagen',function(x){ap.fotos.push({src:'',txt:'',nueva:x})});mover(b,C.apps,i,'proyecto')});
 boton(r,'Agregar proyecto',function(){C.apps.push({n:'Nuevo proyecto',d:'',u:'',icono:'',sim:'',fotos:[]});abiertos['ap'+(C.apps.length-1)]=true;cambio();pintar()});
 el('h3','','Juegos (tarjetas dentro de Juegos)',r);
 (C.juegos||[]).forEach(function(j,i){var b=bloque(r,'ju'+i,j.n||'(sin nombre)');campo(b,'Nombre',j,'n',false,30);campo(b,'Frase',j,'d',true,400);campo(b,'Sección (agrupa las tarjetas)',j,'cat',false,40);tamanos(b,j,'Tamaño de la tarjeta');mover(b,C.juegos,i,'juego',true)});
 scrollTo(0,y)}
/* ---------- publicar ---------- */
function utf8(s){return b64(new TextEncoder().encode(s))}
function publicar(){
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
