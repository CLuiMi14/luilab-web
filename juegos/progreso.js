/* Progreso de los juegos de LuiLab: días jugados, retos del día y último juego.
   Se guarda solo en este navegador (sin cuentas). Rincón de calma no cuenta para rachas ni medallas. */
(function(){'use strict';
var K='luilab_juegos:progreso';
function leer(){try{var d=JSON.parse(localStorage.getItem(K)||'{}');d.dias=d.dias||[];d.jugados=d.jugados||[];d.reto=d.reto||{};return d}catch(e){return{dias:[],jugados:[],reto:{}}}}
function guardar(d){d.dias=d.dias.slice(-400);try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}}
function ymd(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
var MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
function fechaCorta(d){d=d||new Date();return d.getDate()+' '+MES[d.getMonth()]}
function jugando(id){var hecho=false;function ya(){if(hecho)return;hecho=true;var d=leer(),t=ymd(new Date());if(d.dias.indexOf(t)<0)d.dias.push(t);if(d.jugados.indexOf(id)<0)d.jugados.push(id);d.ult=id;guardar(d)}
 addEventListener('pointerdown',ya,{once:true});addEventListener('keydown',ya,{once:true})}
function ultimo(id){var d=leer();d.ult=id;guardar(d)}
function reto(tipo,res){var d=leer(),t=ymd(new Date());d.reto[t]=d.reto[t]||{};d.reto[t][tipo]=res;if(d.dias.indexOf(t)<0)d.dias.push(t);guardar(d)}
function retoHoy(tipo){var d=leer(),r=d.reto[ymd(new Date())];return r&&r[tipo]||null}
function base(){return new URL('../../',location.href).href}
/* caja con el resultado y botones para compartir */
function compartir(cont,texto){cont.innerHTML='';var b=document.createElement('div');b.className='cmp';b.textContent=texto;cont.appendChild(b);
 var f=document.createElement('div');f.className='fila';var c=document.createElement('button');c.className='pri';c.textContent='Copiar resultado';
 var m=document.createElement('div');m.className='nota';m.style.width='100%';
 c.onclick=function(){try{navigator.clipboard.writeText(texto).then(function(){m.textContent='Resultado copiado'},function(){m.textContent='Selecciona el texto y cópialo'})}catch(e){m.textContent='Selecciona el texto y cópialo'}};
 var a=document.createElement('a');a.id='wa';a.className='bt';a.textContent='Compartir por WhatsApp';a.target='_blank';a.rel='noopener';a.href='https://wa.me/?text='+encodeURIComponent(texto);
 a.style.cssText='min-height:44px;border-radius:12px;background:#fff;color:#14213D;font-weight:600;display:inline-flex;align-items:center;justify-content:center;text-decoration:none;padding:0 14px';
 f.appendChild(c);f.appendChild(a);cont.appendChild(f);cont.appendChild(m);cont.hidden=false}
window.LL={leer:leer,ymd:ymd,fechaCorta:fechaCorta,jugando:jugando,ultimo:ultimo,reto:reto,retoHoy:retoHoy,compartir:compartir,base:base};
})();
