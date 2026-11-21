import {useEffect,useRef,useState} from 'react';
import {Link,useLocation} from 'react-router-dom';
import {X,Check,ArrowRight,ShoppingBag} from 'lucide-react';
import {useStore} from '../store.jsx';
import {products,productById,money} from '../data/catalog.js';
import {shippingCost} from '../data/commerce.js';
import {Quantity} from './UI.jsx';
import {ShippingProgress} from './ShippingProgress.jsx';

// Quanto resta visibile il riquadro "Aggiunto al carrello" prima di scorrere via a sinistra (millisecondi).
const ADDED_VISIBLE_MS=2000;

// Pannello che scorre da destra dopo "Aggiungi al carrello": riepilogo rapido senza lasciare la pagina.
export function CartDrawer(){
 const{cart,total,count,add,change,drawer,closeDrawer}=useStore();
 const{open,added}=drawer;
 const panel=useRef(),closeButton=useRef(),returnFocus=useRef(null);
 const location=useLocation();
 // Riquadro "appena aggiunto": visibile per poco, poi esce verso sinistra e resta solo l'elenco del carrello.
 const[bannerPhase,setBannerPhase]=useState('hidden');
 useEffect(()=>{
  if(!open||!added){setBannerPhase('hidden');return}
  setBannerPhase('visible');
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const leave=setTimeout(()=>setBannerPhase('leaving'),ADDED_VISIBLE_MS);
  const remove=setTimeout(()=>setBannerPhase('hidden'),ADDED_VISIBLE_MS+(reduce?250:750));
  return()=>{clearTimeout(leave);clearTimeout(remove)};
 },[open,added]);

 // Chiude cambiando pagina (es. "Procedi al checkout").
 useEffect(()=>{closeDrawer()},[location.pathname,closeDrawer]);

 useEffect(()=>{
  if(!open)return;
  returnFocus.current=document.activeElement;
  const previous=document.body.style.overflow;document.body.style.overflow='hidden';
  const id=requestAnimationFrame(()=>closeButton.current?.focus());
  const onKey=e=>{
   if(e.key==='Escape'){closeDrawer();return}
   if(e.key!=='Tab'||!panel.current)return;
   // Il focus resta dentro il pannello finché è aperto.
   const items=[...panel.current.querySelectorAll('a[href],button:not([disabled])')];
   if(!items.length)return;
   const first=items[0],last=items[items.length-1];
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  };
  document.addEventListener('keydown',onKey);
  return()=>{cancelAnimationFrame(id);document.body.style.overflow=previous;document.removeEventListener('keydown',onKey);returnFocus.current?.focus?.({preventScroll:true})};
 },[open,closeDrawer]);

 const highlight=added&&productById[added.id];
 const showBanner=highlight&&bannerPhase!=='hidden';
 const cartIds=new Set(cart.map(item=>item.id));
 const suggestion=products.filter(product=>!cartIds.has(product.id)).map(product=>({product,score:cart.reduce((best,item)=>{const current=productById[item.id];return Math.max(best,(current.collection===product.collection?4:0)+(current.color===product.color?2:0)+(current.category!==product.category?1:0))},0)})).sort((a,b)=>b.score-a.score||a.product.price-b.product.price)[0]?.product;
 const delivery=shippingCost(total);
 return <div className={'cart-drawer'+(open?' is-open':'')} inert={!open} aria-hidden={!open}>
  <div className="cart-drawer-backdrop" onClick={closeDrawer}/>
  <aside ref={panel} className="cart-drawer-panel" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title">
   <header className="cart-drawer-head">
    <h2 id="cart-drawer-title">{showBanner?<><Check size={18} aria-hidden="true"/>Aggiunto al carrello</>:'Il tuo carrello'}</h2>
    <button ref={closeButton} className="icon-button" aria-label="Chiudi carrello" onClick={closeDrawer}><X size={20}/></button>
   </header>

   {showBanner&&<div className={'cart-drawer-added-wrap'+(bannerPhase==='leaving'?' is-leaving':'')}><div className="cart-drawer-added" role="status">
    <img src={highlight.image} alt=""/>
    <div>
     <p className="eyebrow">Collezione {highlight.collection}</p>
     <p className="cart-drawer-added-name">{highlight.name}</p>
     <p className="cart-drawer-added-meta">{added.quantity>1?added.quantity+' esemplari · ':''}{money(highlight.price*added.quantity)}</p>
    </div>
   </div></div>}

   {cart.length?<>
    <p className="cart-drawer-count">{count===1?'1 creazione':count+' creazioni'} nel carrello</p>
    <ul className="cart-drawer-items">
     {cart.map(item=>{const p=productById[item.id];return <li key={p.id}>
      <Link to={'/prodotto/'+p.id} className="cart-drawer-thumb" tabIndex="-1" aria-hidden="true"><img src={p.image} alt=""/></Link>
      <div className="cart-drawer-info">
       <Link to={'/prodotto/'+p.id} className="cart-drawer-name">{p.name}</Link>
       <span className="cart-drawer-unit">{money(p.price)}</span>
       <div className="cart-drawer-controls">
        <Quantity label={'quantità di '+p.name} value={item.quantity} onChange={n=>change(p.id,n)}/>
        <button className="cart-drawer-remove" onClick={()=>change(p.id,0)} aria-label={'Rimuovi '+p.name}>Rimuovi</button>
       </div>
      </div>
      <strong className="cart-drawer-line">{money(p.price*item.quantity)}</strong>
     </li>})}
    </ul>
    {suggestion&&<div className="cart-drawer-pairing">
     <img src={suggestion.image} alt=""/>
     <div><span>Si abbina bene con</span><Link to={'/prodotto/'+suggestion.id}>{suggestion.name}</Link><small>{money(suggestion.price)}</small></div>
     <button type="button" onClick={()=>add(suggestion.id,1)}>Aggiungi</button>
    </div>}
    <footer className="cart-drawer-foot">
     <ShippingProgress subtotal={total} compact/>
     <dl>
      <div><dt>Subtotale</dt><dd>{money(total)}</dd></div>
      <div><dt>Spedizione protetta</dt><dd>{delivery?money(delivery):'Gratuita'}</dd></div>
      <div><dt>Totale</dt><dd>{money(total+delivery)}</dd></div>
     </dl>
     <Link to="/checkout" className="button">Procedi al checkout<ArrowRight size={17}/></Link>
     <div className="cart-drawer-secondary">
      <Link to="/carrello" className="text-link">Vedi il carrello</Link>
      <button className="text-link" onClick={closeDrawer}>Continua gli acquisti</button>
     </div>
     <p className="cart-drawer-note">Solo pagamenti di prova con Stripe. Nessun addebito reale.</p>
    </footer>
   </>:<div className="cart-drawer-empty">
    <ShoppingBag size={28} aria-hidden="true"/>
    <p>Il tuo carrello è vuoto. Cerchi un’idea regalo?</p>
    <Link to="/shop" className="button">Esplora lo shop<ArrowRight size={17}/></Link>
   </div>}
  </aside>
 </div>;
}
