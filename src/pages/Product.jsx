import {useEffect,useRef,useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {Heart,ArrowRight,Maximize2,X,BadgeCheck,LockKeyhole,MessageCircle,PackageCheck,RotateCcw,Truck} from 'lucide-react';
import {products,productById,productGallery,money} from '../data/catalog.js';
import {useStore} from '../store.jsx';
import {track,gaItem} from '../analytics.js';
import {Breadcrumb,Quantity,Photo,ProductCard,DemoNote,Empty} from '../components/UI.jsx';
import {commercePolicy,demonstrationTestimonials,getAvailability} from '../data/commerce.js';

const maestri={
 Classica:{name:'Andrea Zennaro',role:'Maestro vetraio, in fornace dal 1994',quote:'L’ambra la riconosci dal calore. Se giri la canna troppo in fretta, le costolature si appiattiscono e la luce non entra più.'},
 Contemporanea:{name:'Davide Vianello',role:'Maestro vetraio, in fornace dal 2006',quote:'Il blu è il colore più difficile: basta un secondo di troppo nel forno e diventa nero. Lo controllo guardandolo contro la bocca del fuoco.'},
 Millefiori:{name:'Lucia Boscolo',role:'Maestra delle murrine, in fornace dal 2001',quote:'Ogni fiore è una fetta di canna che ho tagliato a mano. Su un vaso ce ne sono più di trecento, e nessuno è uguale al vicino.'}
};
const sections=[['il-pezzo','Il pezzo'],['info-tecniche','Info tecniche'],['il-maestro','Il maestro'],['collezione','Stessa collezione']];

function openAssistant(product) {
 window.dispatchEvent(new CustomEvent('calumina:open-chat',{detail:{prompt:`Ho una domanda su ${product.name}: mi aiuti a valutare disponibilità, confezione e consegna?`}}));
}

export function Product(){
 const {id}=useParams();
 const product=Object.hasOwn(productById,id)?productById[id]:null;
 return product?<ProductDetails key={id} product={product}/>:<div className="container page"><h1 className="sr-only">Creazione non trovata</h1><Empty title="Creazione non trovata">Questo prodotto non è presente nel catalogo.</Empty></div>;
}

function ProductDetails({product:p}){
 const [quantity,setQuantity]=useState(1),[selected,setSelected]=useState(0),[mobilePurchaseVisible,setMobilePurchaseVisible]=useState(false);
 const {add,favorite,favorites}=useStore();
 const dialog=useRef(),zoomButton=useRef(),purchasePanel=useRef();
 const saved=favorites.includes(p.id),gallery=productGallery(p),activeImage=gallery[selected],availability=getAvailability(p.id);
 const family=products.filter(x=>x.id!==p.id&&x.collection===p.collection);const maestro=maestri[p.collection]||maestri.Classica;
 useEffect(()=>{const modal=dialog.current;return()=>modal?.close()},[]);
 useEffect(()=>{const id=setTimeout(()=>track('view_item',{currency:'EUR',value:p.price/100,items:[gaItem(p)]}),80);return()=>clearTimeout(id)},[p]);
 useEffect(()=>{
  const mobile=window.matchMedia('(max-width: 700px)');
  const update=()=>{
   const panel=purchasePanel.current;
   setMobilePurchaseVisible(Boolean(mobile.matches&&panel&&panel.getBoundingClientRect().bottom<92));
  };
  update();
  window.addEventListener('scroll',update,{passive:true});
  window.addEventListener('resize',update);
  mobile.addEventListener?.('change',update);
  return()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update);mobile.removeEventListener?.('change',update)};
 },[p.id]);
 useEffect(()=>{
  document.body.classList.toggle('mobile-purchase-visible',mobilePurchaseVisible);
  return()=>document.body.classList.remove('mobile-purchase-visible');
 },[mobilePurchaseVisible]);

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
    <p className="product-image-note" aria-live="polite">{activeImage.note}{p.pending?'':' Immagine illustrativa generata per il progetto.'}</p>
   </div>
   <div className="product-info">
    <Link className="eyebrow product-collection" to={'/shop?collezione='+encodeURIComponent(p.collection)}><span>Collezione</span>{p.collection}</Link>
    <h1>{p.name}</h1>
    <div className="product-purchase" ref={purchasePanel}>
     <div className="product-price-row"><p className="product-price">{money(p.price)}<span>Prezzo dimostrativo</span></p><div className="product-stock"><strong>{availability.label}</strong><span>{availability.detail}</span></div></div>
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
    <div className="product-trust" aria-label="Condizioni commerciali dimostrative">
     <article><PackageCheck size={20}/><div><strong>Imballaggio protettivo</strong><span>Su misura, con copertura simulata contro la rottura</span></div></article>
     <article><Truck size={20}/><div><strong>Consegna tracciata</strong><span>{availability.detail}</span></div></article>
     <article><RotateCcw size={20}/><div><strong>Reso entro 14 giorni</strong><span>Scenario previsto per creazioni non personalizzate</span></div></article>
     <article><LockKeyhole size={20}/><div><strong>Pagamento protetto</strong><span>Checkout Stripe esclusivamente in modalità test</span></div></article>
    </div>
    <p className="product-description">{p.description}</p>
    <div className="product-availability" aria-label="Pensato per regalare">
     <p><span>Perfetto per</span>{p.occasions}</p>
     <p><span>Nella confezione</span>Scatola regalo, biglietto e fac-simile del certificato numerato</p>
     <p><span>Disponibilità</span>{availability.label} · {availability.detail}</p>
    </div>
    <div className="product-disclosures">
     <details><summary>Identità, provenienza e certificato</summary><p>{p.name} è un concept originale del catalogo immaginario Ca’ Lumina, sviluppato per il progetto accademico JEVE e ispirato alla cultura del vetro muranese. Il certificato mostrato è un fac-simile e non autentica un prodotto fisico reale.</p><a className="text-link" href="/assets/certificato-autenticita-facsimile.svg" target="_blank" rel="noreferrer">Vedi il certificato fac-simile<ArrowRight size={16}/></a></details>
     <details><summary>Cura consigliata</summary><p>Per un oggetto in vetro con caratteristiche analoghe: spolverare con un panno morbido, evitare urti e sbalzi termici e non usare detergenti abrasivi. Indicazioni editoriali, non istruzioni di un produttore reale.</p></details>
     <details><summary>Spedizioni e resi</summary><p>{commercePolicy.shipping}</p><p>{commercePolicy.returns}</p><p><small>{commercePolicy.disclosure}</small></p></details>
    </div>
    <aside className="product-human-help" aria-label="Assistenza sulla creazione">
     <MessageCircle size={24} aria-hidden="true"/>
     <div><strong>Hai domande prima di scegliere?</strong><p>Scrivici oppure chiedi all’assistente informazioni su colore, dimensioni e consegna.</p></div>
     <div className="product-human-actions"><Link to={`/contatti?percorso=su-misura&profilo=private&prodotto=${p.id}#scrivici`}>Scrivici</Link><button type="button" onClick={()=>openAssistant(p)}>Chiedi all’assistente</button></div>
    </aside>
   </div>
  </div>

  <aside className={'product-mobile-purchase'+(mobilePurchaseVisible?' is-visible':'')} aria-label="Acquisto rapido" aria-hidden={!mobilePurchaseVisible}>
   <div><span>{quantity>1?`${quantity} creazioni`:'Prezzo'}</span><strong>{money(p.price*quantity)}</strong></div>
   <button type="button" onClick={()=>add(p.id,quantity)} tabIndex={mobilePurchaseVisible?0:-1}>Aggiungi al carrello<ArrowRight size={17}/></button>
  </aside>

  <nav className="lv-subnav" aria-label="Sezioni della scheda">{sections.map(([id,label])=><a key={id} href={'#'+id}>{label}</a>)}</nav>

  <section className="product-story" id="il-pezzo" aria-labelledby="product-story-title">
   <div className="product-story-heading"><p className="eyebrow">La storia del pezzo</p><h2 id="product-story-title">Il carattere di<br/>{p.name}</h2></div>
   <div className="product-story-copy"><article><span>01 · Il gesto</span><p>{p.gesture}</p></article><article><span>02 · Nella luce</span><p>{p.light}</p></article></div>
   <aside className="product-project-card" aria-label="Perché è un pezzo unico"><p className="eyebrow">Perché è unico</p><p>Ogni esemplare nasce a mano: piccole bolle e lievi differenze di colore e di forma sono il segno della lavorazione, non un difetto.</p><dl><div><dt>Tecnica</dt><dd>{p.technique}</dd></div><div><dt>Tempo</dt><dd>{p.hours} di lavoro</dd></div><div><dt>Origine narrativa</dt><dd>Maison immaginaria di Murano</dd></div></dl></aside>
  </section>

  <section className="lv-product-dark" id="info-tecniche" aria-labelledby="info-title">
   <div className="lv-product-dark-inner">
    <div><p className="lv-label">Info tecniche</p><h2 id="info-title">{p.name}</h2><p className="lv-product-dark-sub">{p.collection} · {p.category}</p></div>
    <div>
     <dl className="lv-specs">
      <div><dt>Dimensioni</dt><dd>{p.dimensions}</dd></div>
      <div><dt>Materiale</dt><dd>{p.material}</dd></div>
      <div><dt>Colore del vetro</dt><dd>{p.color}</dd></div>
      <div><dt>Tecnica</dt><dd>{p.technique}</dd></div>
      <div><dt>Lavorazione</dt><dd>A mano, {p.hours}</dd></div>
      {(p.extra||[]).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
     </dl>
     <p className="lv-product-dark-note">Ogni pezzo è soffiato a mano: piccole bolle e sfumature di colore possono variare da un esemplare all’altro. Le immagini sono illustrative.</p>
    </div>
   </div>
  </section>

  <section className="lv-maestro" id="il-maestro" aria-labelledby="maestro-title">
   <p className="lv-label">Il maestro</p>
   <h2 id="maestro-title">{maestro.name}</h2>
   <p className="lv-maestro-role">{maestro.role}</p>
   <blockquote>“{maestro.quote}”</blockquote>
   <Link className="button" to="/chi-siamo#persone">Le persone della fornace</Link>
  </section>

  <section className="lv-family" id="collezione" aria-labelledby="family-title">
   <div className="lv-head"><p className="lv-label">Collezione {p.collection}</p><h2 id="family-title">Della stessa collezione</h2><Link className="button" to={'/shop?collezione='+encodeURIComponent(p.collection)}>Tutta la collezione</Link></div>
   <div className="lv-family-row">{family.map(x=><ProductCard key={x.id} product={x}/>)}</div>
  </section>

  <section className="product-testimonials" aria-labelledby="testimonial-title">
   <div className="product-testimonials-heading"><p className="eyebrow">PROVA SOCIALE · PROTOTIPO</p><h2 id="testimonial-title">La fiducia, vista da chi sceglie.</h2><p>Testimonianze dimostrative create per mostrare il ruolo delle recensioni in un e-commerce reale. Non provengono da clienti o acquisti effettivi.</p></div>
   <div className="product-testimonial-grid">{demonstrationTestimonials.map(item=><blockquote key={item.context}><BadgeCheck size={19} aria-hidden="true"/><p>“{item.quote}”</p><footer>{item.context}</footer></blockquote>)}</div>
  </section>

  <dialog ref={dialog} className="image-dialog product-image-dialog" onClose={()=>zoomButton.current?.focus()} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}} aria-label={'Ingrandimento '+activeImage.label.toLowerCase()+' di '+p.name}>
   <button className="icon-button" aria-label="Chiudi immagine" onClick={()=>dialog.current.close()}><X/></button>
   <div className="product-dialog-frame"><Photo src={activeImage.src} alt={activeImage.alt} eager/></div>
   <p>{p.name} · {activeImage.label}<br/>Immagine illustrativa generata</p>
  </dialog>
 </div>;
}
