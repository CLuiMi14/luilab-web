/* demostraciones pequeñas de cada proyecto: datos de ejemplo, no guardan nada */
(function(){'use strict';
function el(t,c,x,p){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;if(p)p.appendChild(e);return e}
function barra(p,v){var b=el('div','barra','',p);el('i','',undefined,b).style.width=Math.min(100,v)+'%'}
function boton(p,t,fn,c){var b=el('button','bt'+(c?' '+c:''),t,p);b.type='button';b.onclick=fn;return b}
function sel(p,ops,nombre){var s=el('select','',undefined,p);s.setAttribute('aria-label',nombre);ops.forEach(function(o,i){el('option','',o,s).value=i});return s}
function pesos(n){return '$'+Math.round(n).toLocaleString('es-CL')}
window.SIMS={
gastos:function(s){var cats=['Cuentas','Comida','Transporte','Ocio'],t=[61000,38000,22000,15000];
 var f=el('div','fila','',s),c=sel(f,cats,'Categoría'),m=el('input','',undefined,f);m.type='number';m.min=0;m.placeholder='Monto';m.setAttribute('aria-label','Monto');m.inputMode='numeric';
 var out=el('div');boton(f,'Anotar',function(){var v=+m.value;if(v>0&&v<1e9){t[+c.value]+=v;m.value='';pinta()}},'p');s.appendChild(out);
 function pinta(){out.innerHTML='';var tot=t.reduce(function(a,b){return a+b},0);el('div','','Total del mes',out);el('div','grande',pesos(tot),out);
  cats.forEach(function(n,i){el('div','',n+' · '+pesos(t[i]),out);barra(out,t[i]/tot*100)})}pinta()},
rutina:function(s){var ej=['Press de pecho','Jalón al pecho','Press militar','Remo en polea'],n=0,reloj=0;
 var cab=el('div','','',s),bar=el('div','','',s);
 function pinta(){cab.textContent='Rutina de hoy: '+n+' de '+ej.length;bar.innerHTML='';barra(bar,n/ej.length*100)}
 ej.forEach(function(e){var l=el('label','check','',s),c=el('input','',undefined,l);c.type='checkbox';el('span','',e+' · 3 series',l);c.onchange=function(){n+=c.checked?1:-1;pinta();if(n===ej.length)cab.textContent='¡Rutina completa!'}});
 var f=el('div','fila','',s),txt;var b=boton(f,'Descanso de 30 s',function(){clearInterval(reloj);var q=30;txt.textContent=q+' s';reloj=setInterval(function(){q--;txt.textContent=q>0?q+' s':'¡A la siguiente serie!';if(q<=0)clearInterval(reloj)},1000)});
 txt=el('span','grande','',f);pinta();return function(){clearInterval(reloj)}},
ayunova:function(s){var h=16,pas=8;var f=el('div','fila','',s),bs=[12,14,16,18].map(function(x){return boton(f,x+' h',function(){h=x;pinta()})});
 el('div','','Horas que llevas (muévelo)',s);var r=el('input','',undefined,s);r.type='range';r.min=0;r.max=18;r.step=.5;r.value=pas;r.setAttribute('aria-label','Horas que llevas');r.oninput=function(){pas=+r.value;pinta()};
 var out=el('div','','',s);
 function num(x){return String(x).replace('.',',')}
 function pinta(){bs.forEach(function(b,i){b.classList.toggle('on',[12,14,16,18][i]===h)});out.innerHTML='';var p=Math.min(100,pas/h*100);el('div','grande',Math.round(p)+' %',out);barra(out,p);
  el('div','',pas>=h?'¡Meta cumplida! Ya puedes comer.':'Llevas '+num(pas)+' h. Faltan '+num(h-pas)+' h para comer.',out);el('div','nota','Informativo: consulta a tu médico antes de ayunar.',out)}pinta()},
gramo:function(s){/* valores por 100 g usados en Gramo a Gramo: kcal, proteína, carbohidratos, grasa */
 var al=[['Huevo crudo',148,12.4,1,10],['Arroz blanco cocido',130,2.7,28.2,.3],['Marraqueta',272,10.8,51.9,2.4],['Pechuga de pollo cocida',165,31,0,3.6],['Palta',160,2,8.5,14.7],['Manzana',52,.3,13.8,.2],['Plátano',97,.7,23,.3]];
 var f=el('div','fila','',s),a=sel(f,al.map(function(x){return x[0]}),'Alimento'),lab=el('div','','',s),r=el('input','',undefined,s);r.type='range';r.min=10;r.max=400;r.step=10;r.value=100;r.setAttribute('aria-label','Gramos');var out=el('div','','',s);
 function num(x){return (Math.round(x*10)/10).toLocaleString('es-CL')}
 function pinta(){var x=al[+a.value],g=+r.value,k=g/100;lab.textContent='Cantidad: '+g+' g';out.innerHTML='';el('div','grande',Math.round(x[1]*k)+' kcal',out);el('div','','Proteína '+num(x[2]*k)+' g · Carbohidratos '+num(x[3]*k)+' g · Grasa '+num(x[4]*k)+' g',out)}
 a.onchange=r.oninput=pinta;pinta()},
pautea:function(s){var tipo='Acuerdo',notas=[['Nota','Revisamos el avance.'],['Tarea','Preparar la presentación.']];
 var f=el('div','fila','',s),bs=['Nota','Acuerdo','Tarea','Duda'].map(function(t){return boton(f,t,function(){tipo=t;marca()})});
 var g=el('div','fila','',s),i=el('input','',undefined,g);i.type='text';i.maxLength=80;i.placeholder='Escribe y anota';i.setAttribute('aria-label','Apunte');var ul=el('ul');
 function anota(){var v=i.value.trim();if(v){notas.unshift([tipo,v]);i.value='';pinta()}}
 boton(g,'Anotar',anota,'p');i.onkeydown=function(e){if(e.key==='Enter')anota()};s.appendChild(ul);
 function marca(){bs.forEach(function(b){b.classList.toggle('on',b.textContent===tipo)})}
 function pinta(){ul.innerHTML='';notas.slice(0,6).forEach(function(n){var li=el('li','','',ul);el('b','',n[0],li);el('span','',n[1],li)})}marca();pinta()}
};
})();
