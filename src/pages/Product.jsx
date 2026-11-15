import {useEffect,useRef,useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {Heart,ArrowRight,Maximize2,X} from 'lucide-react';
import {products,productById,money} from '../data/catalog.js';
import {info} from '../data/info.js';
import {useStore} from '../store.jsx';
import {Breadcrumb,Quantity,Photo,ProductCard,SectionTitle,DemoNote,Empty} from '../components/UI.jsx';

export function Product(){
 const {id}=useParams();
 const product=Object.hasOwn(productById,id)?productById[id]:null;
 return product?<ProductDetails key={id} product={product}/>:<div className="container page"><Empty title="Creazione non trovata">Questo prodotto non è presente nel catalogo.</Empty></div>;
}
function ProductDetails({product:p}){
 const [quantity,setQuantity]=useState(1),[detail,setDetail]=useState(false);
 const {add,favorite,favorites}=useStore();
 const dialog=useRef(),zoomButton=useRef();
 const saved=favorites.includes(p.id);
 const related=products.filter(x=>x.id!==p.id).map(x=>({product:x,score:(x.collection===p.collection?3:0)+(x.category===p.category?2:0)+(x.color===p.color?1:0)})).sort((a,b)=>b.score-a.score).slice(0,4).map(x=>x.product);
 useEffect(()=>{const modal=dialog.current;return()=>modal?.close()},[]);
 return <div className="container page product-page product-editorial">
  <Breadcrumb items={[{label:'Shop',to:'/shop'},{label:p.category,to:'/shop?categoria='+encodeURIComponent(p.category)},{label:p.name}]}/>
  <div className="product-layout">
   <div className="gallery">
    <div className="gallery-stage">
     <div className="gallery-thumbnails" role="group" aria-label="Vista della creazione">
      <button className={!detail?'selected':''} aria-pressed={!detail} onClick={()=>setDetail(false)}><span><Photo src={p.image} alt="" width="120" height="120"/></span><small>Intera</small></button>
      <button className={detail?'selected':''} aria-pressed={detail} onClick={()=>setDetail(true)}><span><Photo src={p.image} alt="" className="detail" width="120" height="120"/></span><small>Dettaglio</small></button>
     </div>
     <div className="gallery-main">
      <Photo key={p.image} eager src={p.image} alt={p.name+(detail?' — ingrandimento della stessa immagine illustrativa':' — vista completa, immagine illustrativa')} className={detail?'detail':''} width="900" height="900"/>
      <span className="gallery-counter" aria-hidden="true">{detail?'02':'01'} / 02</span>
      <button ref={zoomButton} className="zoom-button icon-button" aria-label="Ingrandisci immagine" aria-haspopup="dialog" onClick={()=>dialog.current?.showModal()}><Maximize2 size={20}/></button>
     </div>
    </div>
    <p className="product-image-note" aria-live="polite">{detail?'Ritaglio ingrandito della stessa immagine illustrativa.':'Immagine illustrativa generata per il catalogo dimostrativo.'}</p>
   </div>
   <div className="product-info">
    <Link className="eyebrow product-collection" to={'/shop?collezione='+encodeURIComponent(p.collection)}><span>Collezione</span>{p.collection}</Link>
    <h1>{p.name}</h1>
    <div className="product-purchase">
     <div className="product-price-row"><p className="product-price">{money(p.price)}<span>Prezzo unitario</span></p><span className="purchase-caption">Acquisto esclusivamente test</span></div>
     <div className="purchase-actions">
      <div className="purchase-quantity"><span>Quantità</span><Quantity value={quantity} onChange={setQuantity}/></div>
      <div className="buy-row">
       <button className="button" onClick={()=>add(p.id,quantity)}>Aggiungi al carrello<ArrowRight size={18}/></button>
       <button className="icon-button wish-button" aria-label={saved?'Rimuovi prodotto dai preferiti':'Salva prodotto nei preferiti'} aria-pressed={saved} onClick={()=>favorite(p.id)}><Heart size={20} fill={saved?'currentColor':'none'}/></button>
      </div>
     </div>
     {quantity>1&&<p className="purchase-total" role="status">Totale per {quantity} creazioni <strong>{money(p.price*quantity)}</strong></p>}
     <DemoNote/>
    </div>
    <p className="product-description">{p.description}</p>
    <dl className="product-specifications">
     <div><dt><span>01</span>Materiale</dt><dd>{p.material}</dd></div>
     <div><dt><span>02</span>Colore</dt><dd>{p.color}</dd></div>
     <div><dt><span>03</span>Dimensioni</dt><dd>{p.dimensions}</dd></div>
    </dl>
    <div className="product-disclosures">
     <details><summary>Informazioni sulla creazione</summary><p>Questa creazione fa parte del catalogo immaginario Ca’ Lumina. Materiali, misure e prezzo sono stati definiti per il progetto accademico. L’immagine illustrativa è generata.</p></details>
     <details><summary>Spedizioni e resi</summary><p>{info.shipping}</p><p>{info.returns}</p></details>
     <details><summary>Hai una domanda?</summary><p>Per informazioni su {p.name}, scrivici attraverso la pagina Contatti indicando il nome della creazione.</p><Link className="text-link" to="/contatti">Vai ai contatti<ArrowRight size={16}/></Link></details>
    </div>
   </div>
  </div>
  <section className="section related"><SectionTitle to="/shop" label="Tutte le creazioni">In dialogo con {p.name}</SectionTitle><p className="related-intro">Una selezione per affinità di collezione, categoria e colore.</p><div className="products-grid four">{related.map(x=><ProductCard key={x.id} product={x}/>)}</div></section>
  <dialog ref={dialog} className="image-dialog product-image-dialog" onClose={()=>zoomButton.current?.focus()} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}} aria-label={'Ingrandimento '+p.name}>
   <button className="icon-button" aria-label="Chiudi immagine" onClick={()=>dialog.current.close()}><X/></button>
   <div className="product-dialog-frame"><Photo src={p.image} alt={p.name+(detail?' — dettaglio ingrandito':' — vista completa')} className={detail?'detail':''} eager/></div>
   <p>{p.name} · {detail?'Ritaglio ingrandito':'Vista completa'}<br/>Immagine illustrativa generata</p>
  </dialog>
 </div>;
}
