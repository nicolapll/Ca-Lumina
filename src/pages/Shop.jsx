import {useEffect,useRef,useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {ArrowRight,SlidersHorizontal,Search,SearchX,X} from 'lucide-react';
import {products,collections,departments} from '../data/catalog.js';
import {Breadcrumb,ProductCard,DemoNote} from '../components/UI.jsx';
import {useStore} from '../store.jsx';
const MAX_PRICE=3500;
const swatches=[['Ambra','#df9d3c'],['Rosso','#a72828'],['Blu','#1e6481'],['Verde','#3f8f63'],['Trasparente','linear-gradient(135deg,#ffffff,#c7d7de)'],['Bianco','#efede7'],['Multicolore','linear-gradient(135deg,#194776,#e7b357,#b32b25)']];
export function Shop({saved=false}){
 const[params,setParams]=useSearchParams();const[filtersOpen,setFiltersOpen]=useState(false);const{favorites}=useStore();
 const filterButton=useRef(),filterPanel=useRef();
 const category=params.get('categoria')||'',collection=params.get('collezione')||'',color=params.get('colore')||'',query=params.get('q')||'',max=Number(params.get('max')||MAX_PRICE),sort=params.get('ordine')||'selezione';
 const update=(key,value)=>{const next=new URLSearchParams(params);value?next.set(key,value):next.delete(key);setParams(next,{replace:true})};
 const activeFilters=[category&&['categoria',category],collection&&['collezione',collection],color&&['colore',color],query&&['q','“'+query+'”'],max<MAX_PRICE&&['max','Fino a € '+max]].filter(Boolean);
 let filtered=products.filter(p=>(!saved||favorites.includes(p.id))&&(!category||p.category===category)&&(!collection||p.collection===collection)&&(!color||p.color===color)&&p.price<=max*100&&`${p.name} ${p.collection} ${p.color} ${p.category}`.toLowerCase().includes(query.toLowerCase()));
 if(sort==='crescente')filtered.sort((a,b)=>a.price-b.price);if(sort==='decrescente')filtered.sort((a,b)=>b.price-a.price);if(sort==='nome')filtered.sort((a,b)=>a.name.localeCompare(b.name));
 const clearFilters=()=>{setParams({});setFiltersOpen(false)};
 // Su telefono la fila dei reparti scorre: porto in vista quello selezionato.
 useEffect(()=>{const row=document.querySelector(".lv-departments"),active=row?.querySelector("[aria-pressed=true]");if(row&&active)row.scrollLeft=active.offsetLeft-(row.clientWidth-active.offsetWidth)/2},[category]);
 useEffect(()=>{
  if(!filtersOpen||!window.matchMedia('(max-width: 700px)').matches)return;
  const previous=document.activeElement;
  const panel=filterPanel.current;
  const focusable=()=>[...panel.querySelectorAll('button:not([disabled]),input:not([disabled]),select:not([disabled])')].filter(element=>element.offsetParent!==null);
  const onKeyDown=event=>{
   if(event.key==='Escape'){event.preventDefault();setFiltersOpen(false);return}
   if(event.key!=='Tab')return;
   const items=focusable();if(!items.length)return;
   const first=items[0],last=items.at(-1);
   if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
   else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
  };
  document.body.classList.add('shop-filter-open');
  document.addEventListener('keydown',onKeyDown);
  requestAnimationFrame(()=>panel.querySelector('.filters-close')?.focus());
  return()=>{document.body.classList.remove('shop-filter-open');document.removeEventListener('keydown',onKeyDown);if(previous===filterButton.current)filterButton.current?.focus()};
 },[filtersOpen]);
 return <div className="container page shop-page shop-v2">
  <Breadcrumb items={[{label:saved?'Preferiti':'Shop'}]}/>
  <header className="shop-masthead">
   <div><p className="shop-kicker">Catalogo Ca’ Lumina</p><h1>{saved?'Le tue creazioni preferite':'Forme nate dalla luce.'}</h1></div>
   <div className="shop-intro"><p>{saved?'Gli oggetti che vuoi ritrovare, raccolti in un unico luogo.':'Vasi, lampade, lampadari, calici e piccoli gioielli: '+products.length+' pezzi soffiati a mano, divisi per tipo. Prezzi da '+Math.round(Math.min(...products.map(p=>p.price))/100)+' €.'}</p><DemoNote/></div>
  </header>
  {!saved&&<nav className="lv-departments" aria-label="Reparti dello shop"><button type="button" aria-pressed={!category} onClick={()=>update('categoria','')}>Tutto<span>{products.length}</span></button>{departments.map(d=><button type="button" key={d.slug} aria-pressed={category===d.name} onClick={()=>update('categoria',category===d.name?'':d.name)}>{d.name}<span>{products.filter(p=>p.category===d.name).length}</span></button>)}</nav>}
  {!saved&&category&&departments.find(d=>d.name===category)?<div className="lv-department-intro"><h2>{category}</h2><p>{departments.find(d=>d.name===category).intro}</p></div>:null}
  <div className="shop-layout">
   <button ref={filterButton} className="button secondary mobile-filter" onClick={()=>setFiltersOpen(true)} aria-expanded={filtersOpen} aria-controls="shop-filters"><SlidersHorizontal size={18}/><span>Filtra le creazioni</span>{activeFilters.length>0&&<strong>{activeFilters.length}</strong>}</button>
   <div className={'shop-filter-shell'+(filtersOpen?' is-open':'')}>
    <button className="shop-filter-backdrop" type="button" aria-label="Chiudi i filtri" onClick={()=>setFiltersOpen(false)}/>
    <aside ref={filterPanel} id="shop-filters" className="filters" aria-label="Filtri prodotti" role={filtersOpen?'dialog':undefined} aria-modal={filtersOpen?'true':undefined}>
     <div className="filters-heading"><div><span>Affina la selezione</span><small>{filtered.length} {filtered.length===1?'creazione disponibile':'creazioni disponibili'}</small></div><button className="icon-button filters-close" aria-label="Chiudi filtri" onClick={()=>setFiltersOpen(false)}><X size={18}/></button></div>
     <div className="filters-body">
      <fieldset><legend>Collezioni</legend>{collections.map(c=><label key={c.name}><input type="checkbox" checked={collection===c.name} onChange={()=>update('collezione',collection===c.name?'':c.name)}/>{c.name}</label>)}</fieldset>
      <fieldset><legend>Colore</legend><div className="swatches">{swatches.map(([c,bg])=><button key={c} aria-label={c} aria-pressed={color===c} title={c} onClick={()=>update('colore',color===c?'':c)}><span style={{background:bg}}/></button>)}</div>{color&&<small>{color}</small>}</fieldset>
      <fieldset><legend>Prezzo massimo</legend><input className="price-range" aria-label="Prezzo massimo" type="range" min="0" max={MAX_PRICE} step="50" value={max} onChange={e=>update('max',e.target.value)}/><div className="range-labels"><span>€ 0</span><span>€ {max}</span></div></fieldset>
      {(activeFilters.length>0||sort!=='selezione')&&<button className="reset" onClick={clearFilters}>Ripristina filtri<X size={15}/></button>}
     </div>
     <div className="filters-mobile-actions"><button type="button" onClick={clearFilters}>Ripristina</button><button type="button" onClick={()=>setFiltersOpen(false)}>Mostra {filtered.length} {filtered.length===1?'creazione':'creazioni'}<ArrowRight size={17}/></button></div>
    </aside>
   </div>
   <div className="catalog">
    <div className="catalog-toolbar"><span aria-live="polite"><strong>{filtered.length}</strong> {filtered.length===1?'creazione':'creazioni'}</span><label>Ordina per: <select aria-label="Ordina prodotti" value={sort} onChange={e=>update('ordine',e.target.value)}><option value="selezione">La nostra selezione</option><option value="crescente">Prezzo crescente</option><option value="decrescente">Prezzo decrescente</option><option value="nome">Nome A–Z</option></select></label></div>
    <label className="catalog-search"><Search size={18}/><input aria-label="Cerca nello shop" placeholder="Cerca per nome, colore o collezione…" value={query} onChange={e=>update('q',e.target.value)}/>{query&&<button className="icon-button" aria-label="Cancella ricerca" onClick={()=>update('q','')}><X size={16}/></button>}</label>
    {activeFilters.length>0&&<div className="active-filters" aria-label="Filtri attivi">{activeFilters.map(([key,label])=><button key={key} onClick={()=>update(key,'')} aria-label={'Rimuovi filtro '+label}>{label}<X size={13}/></button>)}</div>}
    {filtered.length?<div className="products-grid three">{filtered.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<div className="shop-empty"><SearchX size={34} aria-hidden="true"/><p className="shop-kicker">La ricerca continua</p><h2>{saved&&!favorites.length?'La tua selezione inizia qui':'Nessuna creazione trovata'}</h2><p>{saved&&!favorites.length?'Tocca il cuore accanto a un prodotto per salvarlo.':'Prova una parola diversa oppure rimuovi uno dei filtri attivi.'}</p><button className="button secondary" onClick={clearFilters}>Mostra tutte le creazioni</button></div>}
   </div>
  </div>
 </div>
}
