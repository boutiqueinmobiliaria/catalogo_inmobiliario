const A=document.getElementById('app'),lb=document.getElementById('lb');
const N=(n,d=2)=>n.toLocaleString('es-MX',{maximumFractionDigits:d}),M=n=>n.toLocaleString('es-MX',{style:'currency',currency:'MXN',maximumFractionDigits:0});
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const DISP={apartada:'Apartada',vendida:'Vendida'};
Promise.all([fetch('config.json').then(r=>r.json()),fetch('data/propiedades.json').then(r=>r.json())])
 .then(([C,D])=>window.SLUG?ficha(C,D.find(p=>p.slug===SLUG)):inicio(D)).catch(()=>A.textContent='No se pudo cargar el catálogo.');
function inicio(D){
 let cat='Todas',ord='';const cats=['Todas',...['Rancho','Terreno','Propiedad'].filter(c=>D.some(p=>p.categoria===c))];
 const pl={Rancho:'Ranchos',Terreno:'Terrenos',Propiedad:'Propiedades',Todas:'Todas'};
 (function draw(){
  let L=D.filter(p=>cat==='Todas'||p.categoria===cat);
  if(ord)L=[...L].sort((a,b)=>ord==='a'?(a.precio||0)-(b.precio||0):(b.precio||0)-(a.precio||0));
  A.innerHTML=`<section class="hero"><h1>Propiedades con carácter</h1><p>Ranchos, terrenos y propiedades seleccionados. Toca una para ver fotos, videos, ubicación y contacto.</p></section>
  <div class="bar">${cats.map(c=>`<button class="chip" aria-pressed="${c===cat}" data-c="${c}">${pl[c]}</button>`).join('')}
  <select aria-label="Ordenar"><option value="">Ordenar</option><option value="a"${ord==='a'?' selected':''}>Precio menor</option><option value="d"${ord==='d'?' selected':''}>Precio mayor</option></select></div>
  <div class="grid">${L.map(p=>`<a class="card" href="p/${p.slug}/">${DISP[p.disponibilidad]?`<span class="tag">${DISP[p.disponibilidad]}</span>`:''}<img loading="lazy" src="${p.fotos[0]||''}" alt="${E(p.nombre)}"><div><h3>${E(p.nombre)}</h3><p>${E(p.ubicacion||p.categoria)}</p><span class="price">${p.precio?M(p.precio):'Consultar precio'}</span></div></a>`).join('')||'<p>Sin propiedades en esta categoría.</p>'}</div>`;
  A.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{cat=b.dataset.c;draw()});A.querySelector('select').onchange=e=>{ord=e.target.value;draw()};
 })();
}
function ficha(C,p){
 if(!p){A.innerHTML='<a class="back" href="./">Volver al catálogo</a><p>Propiedad no encontrada.</p>';return}
 const S=p.superficies||[],st=[];
 S.forEach(s=>st.push([`${N(s.ha)} ha`,`${s.concepto}, ${N(s.ha*1e4,0)} m²`]));
 if(p.terreno_m2)st.push([`${N(p.terreno_m2,0)} m²`,'Terreno']);if(p.construccion_m2)st.push([`${N(p.construccion_m2,0)} m²`,'Construcción']);
 if(p.precio&&p.superficie_total_ha)st.push([M(p.precio/p.superficie_total_ha),'Precio por hectárea']);
 const m2=p.construccion_m2||p.terreno_m2;if(p.precio&&m2&&p.categoria!=='Rancho')st.push([M(p.precio/m2),'Precio por m²']);
 const wa=C.whatsapp?`https://wa.me/${C.whatsapp}?text=${encodeURIComponent((C.mensaje||'Hola, me interesa')+': '+p.nombre+' '+location.href)}`:'';
 const vid=(p.videos||[]).map(v=>{const y=v.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);const f=v;
  return y?`<iframe loading="lazy" allowfullscreen src="https://www.youtube-nocookie.com/embed/${y[1]}"></iframe>`:`<video controls preload="metadata" playsinline src="${f}"></video>`}).join('');
 const li=a=>(a||[]).map(x=>`<li>${E(x)}</li>`).join('');
 A.innerHTML=`<a class="back" href="./">Volver al catálogo</a>
 <div class="gal"><img class="main" id="m" alt="${E(p.nombre)}"><button class="nav" style="left:10px" id="pv" aria-label="Foto anterior">‹</button><button class="nav" style="right:10px" id="nx" aria-label="Foto siguiente">›</button></div>
 <div class="thumbs" id="th">${p.fotos.map((f,i)=>`<img loading="lazy" src="${f}" data-i="${i}" alt="Foto ${i+1}">`).join('')}</div>
 <div class="cols"><div><h1 class="t">${E(p.nombre)}</h1>${p.ubicacion?`<p class="note" style="font-size:15px">${E(p.ubicacion)}</p>`:''}
 <div class="stats">${st.map(s=>`<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}</div>
 ${p.descripcion?`<h2>Descripción</h2><p>${E(p.descripcion)}</p>`:''}
 ${p.caracteristicas&&p.caracteristicas.length?`<h2>Características</h2><ul class="l">${li(p.caracteristicas)}</ul>`:''}
 ${(p.servicios&&p.servicios.length)||p.acceso?`<h2>Servicios y acceso</h2><ul class="l">${li(p.servicios)}${p.acceso?`<li>Acceso: ${E(p.acceso)}</li>`:''}</ul>`:''}
 ${vid?`<h2>Videos</h2><div class="vids">${vid}</div>`:''}
 ${p.plano?`<h2>Plano</h2><div class="plano"><img loading="lazy" src="${p.plano}" alt="Plano del terreno"></div>`:''}
 ${p.lat&&p.lng?`<h2>Ubicación</h2><iframe class="map" loading="lazy" src="https://www.google.com/maps?q=${p.lat},${p.lng}&output=embed"></iframe>`:''}
 </div><aside class="side box"><div class="big">${p.precio?M(p.precio):'Consultar precio'}</div><p class="note">${DISP[p.disponibilidad]||'Disponible'}. Precio en pesos mexicanos.</p>
 ${wa?`<a class="btn wa" href="${wa}" target="_blank" rel="noopener">Contactar por WhatsApp</a>`:''}
 ${p.lat&&p.lng?`<a class="btn" href="https://www.google.com/maps?q=${p.lat},${p.lng}" target="_blank" rel="noopener">Abrir en Google Maps</a>`:''}
 <button class="btn" onclick="${p.pdf?`location.href='${p.pdf}'`:'print()'}">Descargar ficha en PDF</button></aside></div>`;
 let g=0;const show=i=>{g=(i+p.fotos.length)%p.fotos.length;m.src=p.fotos[g];document.querySelectorAll('#th img').forEach((t,k)=>t.classList.toggle('on',k===g))};show(0);
 pv.onclick=()=>show(g-1);nx.onclick=()=>show(g+1);th.onclick=e=>e.target.dataset.i&&show(+e.target.dataset.i);
 m.onclick=()=>{lb.firstElementChild.src=p.fotos[g];lb.classList.add('on')};
 let x0=0;m.ontouchstart=e=>x0=e.touches[0].clientX;m.ontouchend=e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)show(g+(d<0?1:-1))};
 lb.onclick=()=>lb.classList.remove('on');addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowRight')nx.click();if(e.key==='ArrowLeft')pv.click()});
}
