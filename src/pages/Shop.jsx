import {useEffect} from 'react';
import {useSearchParams} from 'react-router-dom';
import {ArrowRight,Search,SearchX,X} from 'lucide-react';
import {products,collections,departments} from '../data/catalog.js';
import {Breadcrumb,ProductCard,DemoNote} from '../components/UI.jsx';
import {useStore} from '../store.jsx';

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
 const[params,setParams]=useSearchParams();const{favorites}=useStore();
 const category=params.get('categoria')||'',collection=params.get('collezione')||'',color=params.get('colore')||'',query=params.get('q')||'',price=params.get('prezzo')||'',sort=params.get('ordine')||'selezione';
 const update=(key,value)=>{const next=new URLSearchParams(params);value?next.set(key,value):next.delete(key);setParams(next,{replace:true})};
 const range=priceRanges.find(([id])=>id===price);
 const department=departments.find(d=>d.name===category);
 const activeFilters=[collection&&['collezione',collection],color&&['colore',color],range&&['prezzo',range[1]],query&&['q','“'+query+'”']].filter(Boolean);
 let filtered=products.filter(p=>(!saved||favorites.includes(p.id))&&(!category||p.category===category)&&(!collection||p.collection===collection)&&(!color||p.color===color)&&(!range||range[2](p))&&`${p.name} ${p.collection} ${p.color} ${p.category}`.toLowerCase().includes(query.toLowerCase()));
 if(sort==='crescente')filtered.sort((a,b)=>a.price-b.price);if(sort==='decrescente')filtered.sort((a,b)=>b.price-a.price);if(sort==='nome')filtered.sort((a,b)=>a.name.localeCompare(b.name));
 const grouped=!saved&&!category&&!activeFilters.length&&sort==='selezione';
 const clearFilters=()=>{const next=new URLSearchParams();if(category)next.set('categoria',category);setParams(next,{replace:true})};
 const showDepartment=name=>{setParams(new URLSearchParams({categoria:name}),{replace:false});window.scrollTo({top:0,behavior:'smooth'})};
 // Su telefono la fila dei reparti scorre: porto in vista quello selezionato.
 useEffect(()=>{const row=document.querySelector('.lv-departments'),active=row?.querySelector('[aria-pressed=true]');if(row&&active)row.scrollLeft=active.offsetLeft-(row.clientWidth-active.offsetWidth)/2},[category]);
 const title=saved?'Le tue creazioni preferite':department?department.name:'Shop';
 const intro=saved?'Gli oggetti che vuoi ritrovare, raccolti in un unico luogo.':department?department.intro:'Vetro di Murano soffiato a mano, diviso per tipo: dai piccoli regali ai lampadari su ordinazione.';

 return <div className="container page shop-lv">
  <Breadcrumb items={department?[{label:'Shop',to:'/shop'},{label:department.name}]:[{label:saved?'Preferiti':'Shop'}]}/>
  <header className="shop-lv-head"><h1>{title}</h1><p>{intro}</p></header>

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

  {grouped?departments.map(d=>{const items=products.filter(p=>p.category===d.name);return <section className="shop-lv-group" key={d.slug} aria-labelledby={'reparto-'+d.slug}>
   <div className="shop-lv-group-head"><h2 id={'reparto-'+d.slug}>{d.name}</h2><button type="button" className="shop-lv-more" onClick={()=>showDepartment(d.name)}>{items.length>PREVIEW?`Vedi tutti i ${items.length}`:'Apri il reparto'}<ArrowRight size={15}/></button></div>
   <div className="products-grid four">{items.slice(0,PREVIEW).map(p=><ProductCard key={p.id} product={p} label={p.collection}/>)}</div>
  </section>})
  :filtered.length?<div className="products-grid four shop-lv-grid">{filtered.map(p=><ProductCard key={p.id} product={p} label={category?p.collection:p.category}/>)}</div>
  :<div className="shop-empty"><SearchX size={34} aria-hidden="true"/><h2>{saved&&!favorites.length?'La tua selezione inizia qui':'Nessun pezzo trovato'}</h2><p>{saved&&!favorites.length?'Tocca il cuore accanto a un prodotto per salvarlo.':'Prova una parola diversa oppure togli uno dei filtri.'}</p><button className="button" onClick={clearFilters}>Mostra tutto</button></div>}

  <DemoNote/>
 </div>
}
