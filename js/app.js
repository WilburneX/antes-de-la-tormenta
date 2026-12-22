/* Rutas, pintado y eventos. */
let tA=0;
ACC.salto=()=>{};
document.querySelector('.salto').addEventListener('click',e=>{e.preventDefault();e.stopPropagation();document.getElementById('app').focus()});
function avisar(t){const e=$('#aviso');e.textContent=t;e.classList.add('ver');clearTimeout(tA);tA=setTimeout(()=>e.classList.remove('ver'),4200)}
function dialogo(h,fn){const d=$('#dialogo');$('.dlg',d).innerHTML=h;if(!d.open)d.showModal();fn(d)}
function confirma(t,p,b,fn){dialogo(`<h2>${esc(t)}</h2><p>${esc(p)}</p><div class="botones"><button class="btn" id="cs">${b}</button><button class="btn plano" id="cn">Cancelar</button></div>`,d=>{$('#cn',d).onclick=()=>d.close();$('#cs',d).onclick=()=>{d.close();fn()}})}
const ir=r=>{if(location.hash==='#'+r)pintar(true);else location.hash=r};
const RUTAS={'':['',vPortada],crear:['Crear personaje',vCrear],rapido:['Creación rápida',vRapido],test:['Test',vTest],personajes:['Mis personajes',vPersonajes],dados:['Dados',vDados],talentos:['Caminos y talentos',vTalentos],aprender:['Aprende a jugar',vAprender],roshar:['Roshar',vRoshar],mesa:['Mesa del DJ',vMesa],ficha:['Ficha',vFicha],ver:['Ficha compartida',vVer]};
function pintar(arriba){
  const h=location.hash.slice(1),m=/^([a-z]*)(?:[-=](.*))?$/.exec(h),r=m&&RUTAS[m[1]]?m[1]:'',app=$('#app');
  const f=document.activeElement,id=f&&app.contains(f)?f.id:'',sel=id&&f.selectionStart!=null?[f.selectionStart,f.selectionEnd]:null;
  const ds=f&&app.contains(f)&&f.dataset.a?`[data-a="${f.dataset.a}"]${['n','d','h','k'].filter(k=>f.dataset[k]!==undefined).map(k=>`[data-${k}="${CSS.escape(f.dataset[k])}"]`).join('')}`:'';
  const sc=$$('.scroll,.pest,.pasos .ancho',app).map(e=>e.scrollLeft);
  document.title=(RUTAS[r][0]?RUTAS[r][0]+' · ':'')+'Antes de la tormenta';
  cierraG();app.innerHTML=RUTAS[r][1](m?.[2]||'');marcar(app);document.body.dataset.r=r||'portada';
  $$('#menu a').forEach(a=>a.getAttribute('href')==='#'+r?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  $$('.scroll,.pest,.pasos .ancho',app).forEach((e,i)=>{if(sc[i])e.scrollLeft=sc[i]});
  if(arriba){scrollTo({top:0,behavior:'instant'});const act=$('.pasos [aria-current]');if(act)act.parentNode.scrollLeft=act.offsetLeft-60;}
  else{const n=id?document.getElementById(id):ds?$(ds,app):null;if(n){n.focus({preventScroll:true});if(sel)try{n.setSelectionRange(...sel)}catch{}}}
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled&&b.getAttribute('aria-disabled')!=='true'&&ACC[b.dataset.a]){ACC[b.dataset.a](b.dataset,b)}
  if(e.target.closest('#menu a'))$('#menu').classList.remove('ver'),$('#abre').setAttribute('aria-expanded','false');
  if(e.target.id==='dialogo'||e.target.closest('#cierra'))$('#dialogo').close()});
const entrada=e=>{const t=e.target.closest?.('[data-i]');if(!t)return;const tx=t.matches('textarea,input:not([type=checkbox]):not([type=file])');if((e.type==='input')!==tx)return;INP[t.dataset.i]?.(t.value,t.dataset,t);if(t.type==='file')t.value=''};
document.addEventListener('input',entrada);document.addEventListener('change',entrada);
/* Las pericias se escriben sin repintar; al salir del campo se actualiza el resumen */
document.addEventListener('focusout',e=>{if(['per','ilper','kitPer','nombre'].includes(e.target.dataset?.i)&&location.hash==='#crear')setTimeout(()=>{const a=document.activeElement;if(!a||a===document.body||a.id)pintar()},150)});
$('#abre').onclick=()=>{const v=$('#menu').classList.toggle('ver');$('#abre').setAttribute('aria-expanded',v)};
addEventListener('hashchange',()=>{if(!/^#ficha/.test(location.hash))F=null;$('#dialogo').open&&$('#dialogo').close();pintar(true)});
pintar();
