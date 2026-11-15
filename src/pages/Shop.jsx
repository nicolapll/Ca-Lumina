import {useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {SlidersHorizontal,Search,SearchX,X} from 'lucide-react';
import {products,collections} from '../data/catalog.js';
import {Breadcrumb,ProductCard,DemoNote} from '../components/UI.jsx';
import {useStore} from '../store.jsx';
export function Shop({saved=false}){
 const[params,setParams]=useSearchParams();const[filtersOpen,setFiltersOpen]=useState(false);const{favorites}=useStore();
 const category=params.get('categoria')||'',collection=params.get('collezione')||'',color=params.get('colore')||'',query=params.get('q')||'',max=Number(params.get('max')||1000),sort=params.get('ordine')||'selezione';
 const update=(key,value)=>{const next=new URLSearchParams(params);value?next.set(key,value):next.delete(key);setParams(next,{replace:true})};
 const activeFilters=[category&&['categoria',category],collection&&['collezione',collection],color&&['colore',color],query&&['q','“'+query+'”'],max<1000&&['max','Fino a € '+max]].filter(Boolean);
 let filtered=products.filter(p=>(!saved||favorites.includes(p.id))&&(!category||p.category===category)&&(!collection||p.collection===collection)&&(!color||p.color===color)&&p.price<=max*100&&`${p.name} ${p.collection} ${p.color} ${p.category}`.toLowerCase().includes(query.toLowerCase()));
 if(sort==='crescente')filtered.sort((a,b)=>a.price-b.price);if(sort==='decrescente')filtered.sort((a,b)=>b.price-a.price);if(sort==='nome')filtered.sort((a,b)=>a.name.localeCompare(b.name));
 const clearFilters=()=>{setParams({});setFiltersOpen(false)};
 return <div className="container page shop-page shop-v2">
  <Breadcrumb items={[{label:saved?'Preferiti':'Shop'}]}/>
  <header className="shop-masthead">
   <div><p className="shop-kicker">Catalogo Ca’ Lumina</p><h1>{saved?'Le tue creazioni preferite':'Forme nate dalla luce.'}</h1></div>
   <div className="shop-intro"><p>{saved?'Gli oggetti che vuoi ritrovare, raccolti in un unico luogo.':'Vasi, coppe e sculture immaginarie: dieci creazioni in cui colore, gesto e materia cambiano a ogni sguardo.'}</p><DemoNote/></div>
  </header>
  <div className="shop-layout">
   <button className="button secondary mobile-filter" onClick={()=>setFiltersOpen(!filtersOpen)} aria-expanded={filtersOpen} aria-controls="shop-filters"><SlidersHorizontal size={18}/><span>{filtersOpen?'Chiudi filtri':'Filtra le creazioni'}</span>{activeFilters.length>0&&<strong>{activeFilters.length}</strong>}</button>
   <aside id="shop-filters" className={'filters'+(filtersOpen?' expanded':'')} aria-label="Filtri prodotti">
    <div className="filters-heading"><span>Affina la selezione</span><button className="icon-button" aria-label="Chiudi filtri" onClick={()=>setFiltersOpen(false)}><X size={18}/></button></div>
    <fieldset><legend>Categorie</legend>{[...new Set(products.map(p=>p.category))].map(c=><label key={c}><input type="checkbox" checked={category===c} onChange={()=>update('categoria',category===c?'':c)}/>{c}<span>({products.filter(p=>p.category===c).length})</span></label>)}</fieldset>
    <fieldset><legend>Collezioni</legend>{collections.map(c=><label key={c.name}><input type="checkbox" checked={collection===c.name} onChange={()=>update('collezione',collection===c.name?'':c.name)}/>{c.name}</label>)}</fieldset>
    <fieldset><legend>Colore</legend><div className="swatches">{[['Ambra','#df9d3c'],['Rosso','#a72828'],['Blu','#1e6481'],['Multicolore','linear-gradient(135deg,#194776,#e7b357,#b32b25)']].map(([c,bg])=><button key={c} aria-label={c} aria-pressed={color===c} title={c} onClick={()=>update('colore',color===c?'':c)}><span style={{background:bg}}/></button>)}</div>{color&&<small>{color}</small>}</fieldset>
    <fieldset><legend>Prezzo massimo</legend><input className="price-range" aria-label="Prezzo massimo" type="range" min="0" max="1000" step="10" value={max} onChange={e=>update('max',e.target.value)}/><div className="range-labels"><span>€ 0</span><span>€ {max}</span></div></fieldset>
    {(activeFilters.length>0||sort!=='selezione')&&<button className="reset" onClick={clearFilters}>Ripristina filtri<X size={15}/></button>}
   </aside>
   <div className="catalog">
    <div className="catalog-toolbar"><span aria-live="polite"><strong>{filtered.length}</strong> {filtered.length===1?'creazione':'creazioni'}</span><label>Ordina per: <select aria-label="Ordina prodotti" value={sort} onChange={e=>update('ordine',e.target.value)}><option value="selezione">La nostra selezione</option><option value="crescente">Prezzo crescente</option><option value="decrescente">Prezzo decrescente</option><option value="nome">Nome A–Z</option></select></label></div>
    <label className="catalog-search"><Search size={18}/><input aria-label="Cerca nello shop" placeholder="Cerca per nome, colore o collezione…" value={query} onChange={e=>update('q',e.target.value)}/>{query&&<button className="icon-button" aria-label="Cancella ricerca" onClick={()=>update('q','')}><X size={16}/></button>}</label>
    {activeFilters.length>0&&<div className="active-filters" aria-label="Filtri attivi">{activeFilters.map(([key,label])=><button key={key} onClick={()=>update(key,'')} aria-label={'Rimuovi filtro '+label}>{label}<X size={13}/></button>)}</div>}
    {filtered.length?<div className="products-grid three">{filtered.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<div className="shop-empty"><SearchX size={34} aria-hidden="true"/><p className="shop-kicker">La ricerca continua</p><h2>{saved&&!favorites.length?'La tua selezione inizia qui':'Nessuna creazione trovata'}</h2><p>{saved&&!favorites.length?'Tocca il cuore accanto a un prodotto per salvarlo.':'Prova una parola diversa oppure rimuovi uno dei filtri attivi.'}</p><button className="button secondary" onClick={clearFilters}>Mostra tutte le creazioni</button></div>}
   </div>
  </div>
 </div>
}
