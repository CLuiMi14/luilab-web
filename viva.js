/* Portada viva: seguir jugando, reto del día, racha y medallas. Todo se guarda solo en este navegador. */
(function(){'use strict';
var $=function(i){return document.getElementById(i)};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function dia(s){var p=s.split('-');return Date.UTC(+p[0],+p[1]-1,+p[2])/864e5}
function racha(dias){if(!dias.length)return 0;var s={};dias.forEach(function(d){s[dia(d)]=1});var h=dia(LL.ymd(new Date())),n=0,x=s[h]?h:h-1;while(s[x]){n++;x--}return n}
function medallas(d,r){var ret=d.reto||{},ks=Object.keys(ret),sin=ks.some(function(k){var q=ret[k];return(q.palabra&&q.palabra.gano&&q.palabra.err===0)||(q.sudoku&&!q.sudoku.pistas&&!q.sudoku.err&&!q.sudoku.perdio)});
 return[['Primer paso','Jugar un día',d.dias.length>0],['3 días seguidos','Racha de 3',r>=3],['7 días seguidos','Racha de 7',r>=7],['Explorador','Probar 4 juegos',d.jugados.length>=4],['Primer reto','Completar un reto del día',ks.length>0],['Sin errores','Reto perfecto',sin]]}
function abrir(u){window.open(u+(u.indexOf('?')<0?'?':'&')+'v='+Date.now(),'_blank','noopener')}
function pieza(id){return $('vp-'+id)}
function render(C){var box=$('viva');if(!box||!window.LL)return;var d=LL.leer(),r=racha(d.dias),hoy=d.reto[LL.ymd(new Date())]||{};
 var P={seguir:pieza('seguir'),reto:pieza('reto'),racha:pieza('racha'),medallas:pieza('medallas')};for(var k in P){if(!P[k])return;P[k].innerHTML=''}
 var lista=(C.juegos||[]),ult=d.ult,j=null;lista.forEach(function(g){if(ult&&/^juegos\/[\w\-.]+\//.test(g.u||'')&&g.u.split('/')[1]===ult)j=g});
 if(j){var s=el('button','vseg');s.appendChild(el('span','vk','Seguir jugando'));s.appendChild(el('b','',j.n));s.setAttribute('aria-label','Seguir jugando: '+j.n);s.onclick=function(){abrir(j.u)};P.seguir.appendChild(s)}
 var h=el('div','vtit','Reto del día');P.reto.appendChild(h);var f=el('div','vrow');
 [['palabra','Palabra del día','juegos/palabra/?reto=1',function(q){return q.gano?'🏛️ '+q.err+(q.err===1?' error':' errores'):'No salió'}],['sudoku','Sudoku del día','juegos/sudoku/?reto=1',function(q){if(q.perdio)return '❌ Perdido';var m=Math.floor(q.seg/60);return '✅ '+m+':'+('0'+q.seg%60).slice(-2)}]].forEach(function(x){
  var b=el('button','vreto'+(hoy[x[0]]?' ok':''));b.appendChild(el('b','',x[1]));b.appendChild(el('span','',hoy[x[0]]?x[3](hoy[x[0]]):'Pendiente'));b.onclick=function(){abrir(x[2])};f.appendChild(b)});P.reto.appendChild(f);
 var t=el('div','vtit','Tu racha: '+r+(r===1?' día':' días'));P.racha.appendChild(t);var sem=el('div','vsem'),set={};d.dias.forEach(function(z){set[z]=1});
 var nom=['D','L','M','M','J','V','S'];for(var i=6;i>=0;i--){var dt=new Date();dt.setDate(dt.getDate()-i);var c=el('span','vd'+(set[LL.ymd(dt)]?' on':''),nom[dt.getDay()]);sem.appendChild(c)}P.racha.appendChild(sem);
 var m=el('div','vmed');medallas(d,r).forEach(function(x){var e=el('span','vm'+(x[2]?' on':''));e.appendChild(el('b','',x[0]));e.appendChild(el('i','',x[1]));e.title=x[1];m.appendChild(e)});P.medallas.appendChild(m);
 P.medallas.appendChild(el('p','vnota','Se guarda solo en este navegador, sin cuentas.'));box.hidden=!box.querySelector('.vp:not(:empty)')}
window.vivaRender=render;
function arranque(){fetch('contenido.json',{cache:'no-store'}).then(function(x){return x.json()}).then(render).catch(function(){})}
arranque();addEventListener('pageshow',arranque);document.addEventListener('visibilitychange',function(){if(!document.hidden)arranque()});
})();
