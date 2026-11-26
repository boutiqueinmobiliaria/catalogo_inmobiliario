// Genera data/propiedades.json, una página por propiedad (con vista previa para WhatsApp), sitemap y robots.
const fs=require('fs'),R=__dirname,C=JSON.parse(fs.readFileSync(R+'/config.json','utf8'));
const cats={ranchos:'Rancho',terrenos:'Terreno',propiedades:'Propiedad'},out=[];
const E=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
for(const c in cats){const d=`${R}/inmuebles/${c}`;if(!fs.existsSync(d))continue;
 for(const s of fs.readdirSync(d)){const f=`${d}/${s}/propiedad.json`;if(!fs.existsSync(f))continue;
  const p=JSON.parse(fs.readFileSync(f,'utf8'));if(p.disponibilidad==='oculta')continue;
  const b=`inmuebles/${c}/${s}/`,fd=`${d}/${s}/fotos`;p.slug=s;p.categoria=cats[c];
  p.fotos=(fs.existsSync(fd)?fs.readdirSync(fd).filter(x=>/\.(jpe?g|png|webp)$/i.test(x)).sort():[]).map(x=>b+'fotos/'+x);
  p.plano=p.plano?b+p.plano:'';if(fs.existsSync(`${d}/${s}/ficha.pdf`))p.pdf=b+'ficha.pdf';
  p.videos=(p.videos||[]).map(v=>/^(https?:|\/)/.test(v)?v:b+v);out.push(p);}}
fs.mkdirSync(R+'/data',{recursive:true});fs.writeFileSync(R+'/data/propiedades.json',JSON.stringify(out));
const head=(base,t,desc,img,url,extra='')=>`<base href="${base}"><title>${E(t)}</title><meta name="description" content="${E(desc)}"><meta property="og:type" content="website"><meta property="og:title" content="${E(t)}"><meta property="og:description" content="${E(desc)}">${img?`<meta property="og:image" content="${E(img)}">`:''}${url?`<meta property="og:url" content="${E(url)}">`:''}${extra}`;
const money=n=>n.toLocaleString('es-MX',{style:'currency',currency:'MXN',maximumFractionDigits:0});
const tpl=fs.readFileSync(R+'/plantilla.html','utf8'),site=(C.sitio||'').replace(/\/?$/,'/');
fs.writeFileSync(R+'/index.html',tpl.replace('<!--HEAD-->',head('./',`${C.marca}: Catálogo de propiedades`,'Ranchos, terrenos y propiedades en venta.',out[0]&&site&&site!=='/'?site+out[0].fotos[0]:'',site!=='/'?site:'')));
const urls=[site];
for(const p of out){const dir=`${R}/p/${p.slug}`;fs.mkdirSync(dir,{recursive:true});const u=site!=='/'?`${site}p/${p.slug}/`:'';
 const d=`${p.categoria}${p.ubicacion?' en '+p.ubicacion:''}${p.precio?'. '+money(p.precio):''}.`;
 const ld=p.precio?`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'RealEstateListing',name:p.nombre,description:p.descripcion||d,url:u||undefined,image:site!=='/'&&p.fotos[0]?site+p.fotos[0]:undefined,offers:{'@type':'Offer',price:p.precio,priceCurrency:'MXN'}}).replace(/</g,'\\u003c')}</script>`:'';
 fs.writeFileSync(dir+'/index.html',tpl.replace('<!--HEAD-->',head('../../',`${p.nombre} | ${C.marca}`,d,site!=='/'&&p.fotos[0]?site+p.fotos[0]:'',u,ld+`<script>window.SLUG=${JSON.stringify(p.slug)}</script>`)));
 urls.push(u);}
if(site!=='/'){fs.writeFileSync(R+'/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u=>`<url><loc>${u}</loc></url>`).join('')}</urlset>`);fs.writeFileSync(R+'/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${site}sitemap.xml\n`);}
console.log(out.length+' propiedad(es) publicadas');
