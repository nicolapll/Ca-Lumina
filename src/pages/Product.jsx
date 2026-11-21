import {useEffect,useRef,useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {Heart,ArrowRight,Maximize2,X} from 'lucide-react';
import {products,productById,productGallery,money} from '../data/catalog.js';
import {info} from '../data/info.js';
import {useStore} from '../store.jsx';
import {track,gaItem} from '../analytics.js';
import {Breadcrumb,Quantity,Photo,ProductCard,SectionTitle,DemoNote,Empty} from '../components/UI.jsx';

export function Product(){
 const {id}=useParams();
 const product=Object.hasOwn(productById,id)?productById[id]:null;
 return product?<ProductDetails key={id} product={product}/>:<div className="container page"><h1 className="sr-only">Creazione non trovata</h1><Empty title="Creazione non trovata">Questo prodotto non è presente nel catalogo.</Empty></div>;
}

function ProductDetails({product:p}){
 const [quantity,setQuantity]=useState(1),[selected,setSelected]=useState(0);
 const {add,favorite,favorites}=useStore();
 const dialog=useRef(),zoomButton=useRef();
 const saved=favorites.includes(p.id),gallery=productGallery(p),activeImage=gallery[selected];
 const related=products.filter(x=>x.id!==p.id).map(x=>({product:x,score:(x.collection===p.collection?3:0)+(x.category===p.category?2:0)+(x.color===p.color?1:0)})).sort((a,b)=>b.score-a.score).slice(0,4).map(x=>x.product);
 useEffect(()=>{const modal=dialog.current;return()=>modal?.close()},[]);
 useEffect(()=>{const id=setTimeout(()=>track('view_item',{currency:'EUR',value:p.price/100,items:[gaItem(p)]}),80);return()=>clearTimeout(id)},[p]);

 return <div className="container page product-page product-editorial">
  <Breadcrumb items={[{label:'Shop',to:'/shop'},{label:p.category,to:'/shop?categoria='+encodeURIComponent(p.category)},{label:p.name}]}/>
  <div className="product-layout">
   <div className="gallery">
    <div className="gallery-stage">
     <div className="gallery-thumbnails" role="group" aria-label={'Immagini di '+p.name}>
      {gallery.map((image,index)=><button key={image.src} className={selected===index?'selected':''} aria-pressed={selected===index} aria-label={image.label} onClick={()=>setSelected(index)}><span><Photo src={image.src} alt="" width="120" height="120"/></span><small>{image.label}</small></button>)}
     </div>
     <div className="gallery-main">
      <Photo key={activeImage.src} eager src={activeImage.src} alt={activeImage.alt} width="1200" height="1200"/>
      <span className="gallery-counter" aria-hidden="true">{String(selected+1).padStart(2,'0')} / {String(gallery.length).padStart(2,'0')}</span>
      <button ref={zoomButton} className="zoom-button icon-button" aria-label={'Ingrandisci '+activeImage.label.toLowerCase()} aria-haspopup="dialog" onClick={()=>dialog.current?.showModal()}><Maximize2 size={20}/></button>
     </div>
    </div>
    <p className="product-image-note" aria-live="polite">{activeImage.note} Immagine illustrativa generata per il progetto.</p>
   </div>
   <div className="product-info">
    <Link className="eyebrow product-collection" to={'/shop?collezione='+encodeURIComponent(p.collection)}><span>Collezione</span>{p.collection}</Link>
    <h1>{p.name}</h1>
    <div className="product-purchase">
     <div className="product-price-row"><p className="product-price">{money(p.price)}<span>Prezzo dimostrativo</span></p><span className="purchase-caption">Acquisto esclusivamente test</span></div>
     <div className="purchase-actions">
      <div className="purchase-quantity"><span>Quantità</span><Quantity value={quantity} onChange={setQuantity}/></div>
      <div className="buy-row">
       <button className="button" onClick={()=>add(p.id,quantity)}>Aggiungi al carrello<ArrowRight size={18}/></button>
       <button className="icon-button wish-button" aria-label={saved?'Rimuovi prodotto dai preferiti':'Salva prodotto nei preferiti'} aria-pressed={saved} onClick={()=>favorite(p.id)}><Heart size={20} fill={saved?'currentColor':'none'}/></button>
      </div>
     </div>
     {quantity>1?<p className="purchase-total" role="status">Totale per {quantity} creazioni <strong>{money(p.price*quantity)}</strong></p>:null}
     <DemoNote/>
    </div>
    <p className="product-description">{p.description}</p>
    <dl className="product-specifications">
     <div><dt><span>01</span>Materiale</dt><dd>{p.material}</dd></div>
     <div><dt><span>02</span>Colore</dt><dd>{p.color}</dd></div>
     <div><dt><span>03</span>Dimensioni</dt><dd>{p.dimensions}</dd></div>
     <div><dt><span>04</span>Tecnica</dt><dd>{p.technique}</dd></div>
     <div><dt><span>05</span>Lavorazione</dt><dd>A mano, {p.hours}</dd></div>
    </dl>
    <div className="product-availability" aria-label="Pensato per regalare">
     <p><span>Perfetto per</span>{p.occasions}</p>
     <p><span>Nella confezione</span>Scatola regalo, biglietto e certificato numerato</p>
     <p><span>Consegna</span>Simulata nel prototipo, nessuna spedizione reale</p>
    </div>
    <div className="product-disclosures">
     <details><summary>Identità e provenienza</summary><p>{p.name} è un concept originale del catalogo immaginario Ca’ Lumina, sviluppato per il progetto accademico JEVE e ispirato alla cultura del vetro muranese. Non corrisponde a un prodotto fisico, non è firmato e non include un certificato di autenticità reale.</p></details>
     <details><summary>Cura consigliata</summary><p>Per un oggetto in vetro con caratteristiche analoghe: spolverare con un panno morbido, evitare urti e sbalzi termici e non usare detergenti abrasivi. Indicazioni editoriali, non istruzioni di un produttore reale.</p></details>
     <details><summary>Spedizioni e resi</summary><p>{info.shipping}</p><p>{info.returns}</p></details>
     <details><summary>Hai una domanda?</summary><p>Per informazioni su {p.name}, scrivici attraverso la pagina Contatti indicando il nome della creazione.</p><Link className="text-link" to="/contatti">Vai ai contatti<ArrowRight size={16}/></Link></details>
    </div>
   </div>
  </div>

  <section className="product-story" aria-labelledby="product-story-title">
   <div className="product-story-heading"><p className="eyebrow">La storia del pezzo</p><h2 id="product-story-title">Il carattere di<br/>{p.name}</h2></div>
   <div className="product-story-copy"><article><span>01 · Il gesto</span><p>{p.gesture}</p></article><article><span>02 · Nella luce</span><p>{p.light}</p></article></div>
   <aside className="product-project-card" aria-label="Perché è un pezzo unico"><p className="eyebrow">Perché è unico</p><p>Ogni esemplare nasce a mano: piccole bolle e lievi differenze di colore e di forma sono il segno della lavorazione, non un difetto.</p><dl><div><dt>Tecnica</dt><dd>{p.technique}</dd></div><div><dt>Tempo</dt><dd>{p.hours} di lavoro</dd></div><div><dt>Bottega</dt><dd>Fornace Tezzan, Murano</dd></div></dl></aside>
  </section>

  <section className="section related"><SectionTitle to="/shop" label="Tutte le creazioni">Se ti piace {p.name}</SectionTitle><p className="related-intro">Altri pezzi della stessa collezione o negli stessi colori: utili se cerchi un’alternativa o un regalo da abbinare.</p><div className="products-grid four">{related.map(x=><ProductCard key={x.id} product={x}/>)}</div></section>
  <dialog ref={dialog} className="image-dialog product-image-dialog" onClose={()=>zoomButton.current?.focus()} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}} aria-label={'Ingrandimento '+activeImage.label.toLowerCase()+' di '+p.name}>
   <button className="icon-button" aria-label="Chiudi immagine" onClick={()=>dialog.current.close()}><X/></button>
   <div className="product-dialog-frame"><Photo src={activeImage.src} alt={activeImage.alt} eager/></div>
   <p>{p.name} · {activeImage.label}<br/>Immagine illustrativa generata</p>
  </dialog>
 </div>;
}
