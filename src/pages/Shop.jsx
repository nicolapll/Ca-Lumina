import {useEffect,useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {ArrowRight,Check,Heart,Search,SearchX,Share2,X} from 'lucide-react';
import {products,productById,collections,departments} from '../data/catalog.js';
import {Breadcrumb,ProductCard} from '../components/UI.jsx';
import {useStore} from '../store.jsx';
import {pluralArticle} from '../utils.js';

// Shop sul modello del catalogo Lasvit: reparti in alto, filtri in una barra sottile,
// e senza filtri i pezzi sono raggruppati per reparto invece che mescolati.
const colors=['Ambra','Rosso','Blu','Verde','Trasparente','Bianco','Multicolore'];
const priceRanges=[
 ['sotto-150','Fino a 150 €',p=>p.price<=15000],
 ['150-500','150 – 500 €',p=>p.price>15000&&p.price<=50000],
 ['500-1000','500 – 1.000 €',p=>p.price>50000&&p.price<=100000],
 ['oltre-1000','Oltre 1.000 €',p=>p.price>100000]
];
const PREVIEW=4;

export function Shop({saved=false}){
 const[params,setParams]=useSearchParams();const{favorites,saveFavorites,recentlyViewed}=useStore();
 const[copied,setCopied]=useState(false),[copyError,setCopyError]=useState(false);
 const category=params.get('categoria')||'',collection=params.get('collezione')||'',color=params.get('colore')||'',query=params.get('q')||'',price=params.get('prezzo')||'',sort=params.get('ordine')||'selezione';
 const hasIdsParam=saved&&params.has('ids');
 const idsParam=params.get('ids')||'';
 const sharedIds=hasIdsParam?[...new Set(idsParam.split(',').map(s=>s.trim()).filter(id=>id&&products.some(p=>p.id===id)))]:[];
 const missingSharedIds=hasIdsParam?sharedIds.filter(id=>!favorites.includes(id)):[];
 const update=(key,value)=>{const next=new URLSearchParams(params);value?next.set(key,value):next.delete(key);setParams(next,{replace:true})};
 const range=priceRanges.find(([id])=>id===price);
 const department=departments.find(d=>d.name===category);
 const activeFilters=[collection&&['collezione',collection],color&&['colore',color],range&&['prezzo',range[1]],query&&['q','“'+query+'”']].filter(Boolean);
 let filtered=products.filter(p=>(!saved||(hasIdsParam?sharedIds.includes(p.id):favorites.includes(p.id)))&&(!category||p.category===category)&&(!collection||p.collection===collection)&&(!color||p.color===color)&&(!range||range[2](p))&&`${p.name} ${p.collection} ${p.color} ${p.category}`.toLowerCase().includes(query.toLowerCase()));
 if(sort==='crescente')filtered.sort((a,b)=>a.price-b.price);if(sort==='decrescente')filtered.sort((a,b)=>b.price-a.price);if(sort==='nome')filtered.sort((a,b)=>a.name.localeCompare(b.name));
 const grouped=!saved&&!category&&!activeFilters.length&&sort==='selezione';
 const clearFilters=()=>{const next=new URLSearchParams();if(category)next.set('categoria',category);if(hasIdsParam&&sharedIds.length)next.set('ids',sharedIds.join(','));setParams(next,{replace:true})};
 const showDepartment=name=>{setParams(new URLSearchParams({categoria:name}),{replace:false});window.scrollTo({top:0,behavior:'smooth'})};
 // Su telefono la fila dei reparti scorre: porto in vista quello selezionato.
 useEffect(()=>{const row=document.querySelector('.lv-departments'),active=row?.querySelector('[aria-pressed=true]');if(row&&active)row.scrollLeft=active.offsetLeft-(row.clientWidth-active.offsetWidth)/2},[category]);
 useEffect(()=>{if(!copied)return;const t=setTimeout(()=>setCopied(false),2500);return()=>clearTimeout(t)},[copied]);
 async function shareFavorites(){
  if(!favorites.length)return;
  const shareUrl=`${window.location.origin}/preferiti?ids=${favorites.map(encodeURIComponent).join(',')}`;
  setCopyError(false);
  try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(shareUrl);setCopied(true);return}}catch{}
  try{const ta=document.createElement('textarea');ta.value=shareUrl;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();const ok=document.execCommand('copy');document.body.removeChild(ta);if(ok){setCopied(true);return}}catch{}
  setCopyError(true);
 }
 function importSharedFavorites(){
  saveFavorites(sharedIds);
  const next=new URLSearchParams(params);
  next.delete('ids');
  setParams(next,{replace:true});
 }
 const recentProducts=saved?recentlyViewed.map(id=>productById[id]).filter(Boolean):[];
 const title=saved?(hasIdsParam&&sharedIds.length?'Selezione condivisa':'Le tue creazioni preferite'):department?department.name:'Shop';
 const intro=saved?(hasIdsParam&&sharedIds.length?'Una selezione di creazioni Ca’ Lumina condivisa tramite link.':'Gli oggetti che vuoi ritrovare, raccolti in un unico luogo.'):department?department.intro:'Vetro di Murano soffiato a mano, diviso per tipo: dai piccoli regali ai lampadari su ordinazione.';

 return <div className="container page shop-lv">
  <Breadcrumb items={department?[{label:'Shop',to:'/shop'},{label:department.name}]:[{label:saved?'Preferiti':'Shop'}]}/>
  <header className="shop-lv-head">
   <h1>{title}</h1>
   <p>{intro}</p>
   {saved&&favorites.length>0&&<div className="shop-lv-head-actions"><button type="button" className="button secondary shop-share-btn" onClick={shareFavorites} aria-live="polite">{copied?<Check size={16} aria-hidden="true"/>:<Share2 size={16} aria-hidden="true"/>}<span>{copied?'Link copiato':'Condividi selezione'}</span></button>{copyError&&<p className="shop-share-fallback" role="status">Copia non riuscita: consenti l’accesso agli appunti nel browser.</p>}</div>}
  </header>

  {!saved&&<nav className="lv-departments" aria-label="Reparti dello shop"><button type="button" aria-pressed={!category} onClick={()=>update('categoria','')}>Tutto<span>{products.length}</span></button>{departments.map(d=><button type="button" key={d.slug} aria-pressed={category===d.name} onClick={()=>update('categoria',category===d.name?'':d.name)}>{d.name}<span>{products.filter(p=>p.category===d.name).length}</span></button>)}</nav>}

  <div className="shop-lv-bar" role="search">
   <label className="shop-lv-search"><Search size={16} aria-hidden="true"/><input aria-label="Cerca nello shop" placeholder="Cerca" value={query} onChange={e=>update('q',e.target.value)}/>{query&&<button type="button" aria-label="Cancella ricerca" onClick={()=>update('q','')}><X size={14}/></button>}</label>
   <div className="shop-lv-selects">
    <label><span className="sr-only">Collezione</span><select value={collection} onChange={e=>update('collezione',e.target.value)}><option value="">Collezione</option>{collections.map(c=><option key={c.name} value={c.name}>{c.name}</option>)}</select></label>
    <label><span className="sr-only">Colore</span><select value={color} onChange={e=>update('colore',e.target.value)}><option value="">Colore</option>{colors.map(c=><option key={c} value={c}>{c}</option>)}</select></label>
    <label><span className="sr-only">Prezzo</span><select value={price} onChange={e=>update('prezzo',e.target.value)}><option value="">Prezzo</option>{priceRanges.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></label>
    <label><span className="sr-only">Ordina</span><select value={sort} onChange={e=>update('ordine',e.target.value==='selezione'?'':e.target.value)}><option value="selezione">Ordina</option><option value="crescente">Prezzo crescente</option><option value="decrescente">Prezzo decrescente</option><option value="nome">Nome A–Z</option></select></label>
   </div>
  </div>

  {activeFilters.length>0&&<div className="shop-lv-active" aria-label="Filtri attivi"><span aria-live="polite">{filtered.length} {filtered.length===1?'pezzo':'pezzi'}</span>{activeFilters.map(([key,label])=><button type="button" key={key} onClick={()=>update(key,'')} aria-label={'Rimuovi filtro '+label}>{label}<X size={12}/></button>)}<button type="button" className="shop-lv-reset" onClick={clearFilters}>Azzera</button></div>}

  {saved&&sharedIds.length>0&&missingSharedIds.length>0&&<aside className="shop-share-banner" aria-label="Selezione condivisa"><div className="shop-share-banner-copy"><p className="eyebrow">Selezione condivisa · {sharedIds.length} {sharedIds.length===1?'creazione':'creazioni'}</p><p>Questi pezzi non sono ancora salvati tra i tuoi preferiti su questo dispositivo.</p></div><button type="button" className="button secondary" onClick={importSharedFavorites}><Heart size={16} aria-hidden="true"/><span>Salva tutti nei miei preferiti</span></button></aside>}

  {grouped?departments.map(d=>{const items=products.filter(p=>p.category===d.name);return <section className="shop-lv-group" key={d.slug} aria-labelledby={'reparto-'+d.slug}>
<div className="shop-lv-group-head"><h2 id={'reparto-'+d.slug}>{d.name}</h2><button type="button" className="shop-lv-more" onClick={()=>showDepartment(d.name)}>{items.length>PREVIEW?(items.length===1?'Vedi 1 pezzo':`Vedi tutti ${pluralArticle(items.length)} ${items.length}`):'Apri il reparto'}<ArrowRight size={15}/></button></div>  </section>})
  :filtered.length?<div className="products-grid four shop-lv-grid">{filtered.map(p=><ProductCard key={p.id} product={p} label={category?p.collection:p.category}/>)}</div>
  :<div className="shop-empty"><SearchX size={34} aria-hidden="true"/><h2>{saved&&!hasIdsParam&&!favorites.length?'La tua selezione inizia qui':'Nessun pezzo trovato'}</h2><p>{saved&&!hasIdsParam&&!favorites.length?'Tocca il cuore accanto a un prodotto per salvarlo.':'Prova una parola diversa oppure togli uno dei filtri.'}</p><button className="button" onClick={clearFilters}>Mostra tutto</button></div>}

  {saved&&recentProducts.length>=2&&<section className="lv-recent" aria-labelledby="saved-recent-title"><div className="lv-head"><p className="lv-label">Cronologia</p><h2 id="saved-recent-title">Visti di recente</h2></div><div className="products-grid four">{recentProducts.map(p=><ProductCard key={p.id} product={p} label={p.category}/>)}</div></section>}

 </div>
}
