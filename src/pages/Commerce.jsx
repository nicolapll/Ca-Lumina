import {useEffect,useRef,useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {ArrowRight,ArrowLeft,X,LockKeyhole,CheckCircle2,ShieldCheck,Truck,RotateCcw,Gift,Tag} from 'lucide-react';
import {useStore} from '../store.jsx';
import {products,productById,money} from '../data/catalog.js';
import {shippingCost,WELCOME_PROMOTION_CODE} from '../data/commerce.js';
import {Breadcrumb,Quantity,ButtonLink,Empty,ProductCard} from '../components/UI.jsx';
import {ShippingProgress} from '../components/ShippingProgress.jsx';
import {request} from '../utils.js';
import {track,gaItem} from '../analytics.js';

function recommendForCart(cart,limit=2){
 const ids=new Set(cart.map(item=>item.id));
 const selected=cart.map(item=>productById[item.id]).filter(Boolean);
 return products.filter(product=>!ids.has(product.id)).map(product=>({
  product,
  score:Math.max(...selected.map(current=>(current.collection===product.collection?4:0)+(current.color===product.color?2:0)+(current.category!==product.category?1:0)),0),
 })).sort((a,b)=>b.score-a.score||a.product.price-b.product.price).slice(0,limit).map(item=>item.product);
}

export function Summary({action=false}){
 const{cart,total}=useStore();
 const delivery=shippingCost(total),grandTotal=total+delivery;
 return <aside className="order-summary">
  <h2>Riepilogo ordine</h2>
  {!action&&<div className="summary-items">{cart.map(item=><div key={item.id}><img src={productById[item.id].image} alt=""/><span>{productById[item.id].name}<small>Qtà {item.quantity}</small></span><span>{money(productById[item.id].price*item.quantity)}</span></div>)}</div>}
  <ShippingProgress subtotal={total}/>
  <dl>
   <div><dt>Subtotale</dt><dd>{money(total)}</dd></div>
   <div><dt>Spedizione protetta</dt><dd>{delivery?money(delivery):'Gratuita'}</dd></div>
   <div className="total"><dt>Totale prima degli sconti</dt><dd>{money(grandTotal)}</dd></div>
  </dl>
  {action&&<ButtonLink to="/checkout">Procedi al checkout</ButtonLink>}
  <p className="promotion-hint"><Tag size={15}/><span>Nel Checkout Stripe test puoi usare <strong>{WELCOME_PROMOTION_CODE}</strong>, dopo averlo configurato nel pannello Stripe.</span></p>
  <p className="form-note">Solo pagamenti di prova. Nessun addebito o consegna reale.</p>
  {action&&<ul className="summary-assurance"><li><LockKeyhole size={16} aria-hidden="true"/>Pagamento protetto da Stripe, in modalità test</li><li><Truck size={16} aria-hidden="true"/>Imballaggio e spedizione assicurata simulati</li><li><RotateCcw size={16} aria-hidden="true"/>Carrello conservato se annulli il pagamento</li></ul>}
 </aside>;
}

function CartRecommendations({cart}){
 const recommendations=recommendForCart(cart);
 if(!recommendations.length)return null;
 return <section className="cart-pairings" aria-labelledby="cart-pairings-title">
  <div><p className="eyebrow">SI ABBINA BENE CON</p><h2 id="cart-pairings-title">Completa il regalo.</h2><p>Due proposte selezionate per collezione, colore e contrasto di forma.</p></div>
  <div className="products-grid two">{recommendations.map(product=><ProductCard key={product.id} product={product}/>)}</div>
 </section>;
}

export function Cart(){
 const{cart,change,count}=useStore();
 return <div className="container page cart-page">
  <Breadcrumb items={[{label:'Carrello'}]}/>
  <h1>Carrello{count>0&&<span className="title-count">{count===1?'1 creazione':count+' creazioni'}</span>}</h1>
  {cart.length?<>
   <div className="commerce-layout">
    <div><div className="cart-items">{cart.map(item=>{const product=productById[item.id];return <article className="cart-row" key={product.id}><Link to={'/prodotto/'+product.id}><img src={product.image} alt={product.name}/></Link><div className="cart-item-name"><span className="cart-item-collection">Collezione {product.collection}</span><Link to={'/prodotto/'+product.id}>{product.name}</Link><span className="cart-item-meta">{product.material} · {product.dimensions}</span><small>{money(product.price)}</small></div><Quantity label={'quantità di '+product.name} value={item.quantity} onChange={value=>change(product.id,value)}/><strong>{money(product.price*item.quantity)}</strong><button className="icon-button" aria-label={'Rimuovi '+product.name} onClick={()=>change(product.id,0)}><X size={17}/></button></article>})}</div><Link to="/shop" className="text-link continue-shopping"><ArrowLeft size={16}/>Continua gli acquisti</Link></div>
    <Summary action/>
   </div>
   <CartRecommendations cart={cart}/>
  </>:<div className="empty"><h2>Il tuo carrello è vuoto</h2><p>Cerchi un’idea regalo? Parti dai pezzi più scelti o dalle collezioni, oppure chiedi un consiglio all’assistente.</p><ButtonLink to="/shop">Esplora lo shop</ButtonLink><ButtonLink to="/collezioni" secondary>Scopri le collezioni</ButtonLink></div>}
 </div>;
}

export function Checkout(){
 const{cart,total}=useStore(),[params]=useSearchParams();
 const[email,setEmail]=useState(''),[giftWrap,setGiftWrap]=useState(false),[giftMessage,setGiftMessage]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const id=useRef('');const errorRef=useRef(null);const fingerprint=JSON.stringify(cart);
 useEffect(()=>{if(error)errorRef.current?.focus()},[error]);
 useEffect(()=>{try{const prior=JSON.parse(sessionStorage.getItem('calumina.checkout')||'null');id.current=prior?.fingerprint===fingerprint&&Date.now()-prior.created<3600000?prior.id:crypto.randomUUID();sessionStorage.setItem('calumina.checkout',JSON.stringify({fingerprint,id:id.current,created:Date.now()}))}catch{id.current=crypto.randomUUID()}},[fingerprint]);
 async function pay(event){event.preventDefault();if(busy)return;setBusy(true);setError('');track('begin_checkout',{currency:'EUR',value:total/100,items:cart.map(item=>gaItem(productById[item.id],item.quantity))});try{const session=await request('/api/checkout',{method:'POST',body:JSON.stringify({items:cart,email,attemptId:id.current,giftWrap,giftMessage:giftWrap?giftMessage:''})});window.location.assign(session.url)}catch(submissionError){setError(submissionError.message);setBusy(false)}}
 return <div className="container page checkout-page">
  <Breadcrumb items={[{label:'Carrello',to:'/carrello'},{label:'Checkout'}]}/><h1>Checkout</h1>
  {!cart.length?<Empty title="Scegli prima una creazione">Il checkout richiede almeno un articolo nel carrello.</Empty>:<><ol className="checkout-steps"><li className="current"><span>1</span>Dati dell’ordine</li><li><span>2</span>Pagamento test</li><li><span>3</span>Conferma</li></ol><div className="commerce-layout"><div className="checkout-form"><div className="test-notice"><ShieldCheck size={24}/><div><strong>Un acquisto, solo per prova.</strong><p>Non verrà addebitato denaro reale e non saranno spediti prodotti.</p></div></div>{params.get('annullato')&&<p className="info-box" role="status">Pagamento annullato. Il tuo carrello è stato conservato.</p>}<form onSubmit={pay}><h2>Dati dell’ordine</h2><label htmlFor="checkout-email">Email per l’ordine test *</label><input id="checkout-email" type="email" required autoComplete="email" maxLength="254" value={email} onChange={event=>setEmail(event.target.value)} placeholder="nome@esempio.it"/><p className="muted checkout-help">Inserirai l’indirizzo di spedizione e i dati della carta di prova nella pagina protetta di Stripe.</p><fieldset className="gift-options"><legend><Gift size={18}/>Preparazione regalo</legend><label className="gift-checkbox"><input type="checkbox" checked={giftWrap} onChange={event=>{setGiftWrap(event.target.checked);if(!event.target.checked)setGiftMessage('')}}/><span><strong>Confezione regalo inclusa</strong><small>Nel prototipo non comporta costi aggiuntivi.</small></span></label>{giftWrap&&<label htmlFor="gift-message">Messaggio per il biglietto <span>({giftMessage.length}/200)</span><textarea id="gift-message" rows="4" maxLength="200" value={giftMessage} onChange={event=>setGiftMessage(event.target.value)} placeholder="Scrivi un messaggio breve…"/></label>}</fieldset><div className="checkout-promotion"><Tag size={18}/><p>Hai un codice? Inseriscilo nella pagina Stripe. Il codice test previsto è <strong>{WELCOME_PROMOTION_CODE}</strong>.</p></div><div className="payment-explainer"><LockKeyhole size={18}/><p>Per il test puoi usare la carta <strong>4242 4242 4242 4242</strong>, una scadenza futura e un CVC di tre cifre. Non inserire una carta reale.</p></div>{error&&<p className="error-box" role="alert" tabIndex={-1} ref={errorRef}>{error}</p>}<button className="button" disabled={busy}>{busy?'Apertura del pagamento…':'Continua su Stripe test'}{busy?<span className="button-spinner" aria-hidden="true"/>:<ArrowRight size={18}/>}</button><Link className="text-link back-link" to="/carrello"><ArrowLeft size={16}/>Torna al carrello</Link></form></div><Summary/></div></>}
 </div>;
}

export function Confirmation(){
 const[params]=useSearchParams(),[state,setState]=useState({loading:true}),[retry,setRetry]=useState(0);const{complete}=useStore();const session=params.get('session_id');
 useEffect(()=>{let current=true;if(!session){setState({error:'Manca il riferimento del pagamento. Nessun ordine è stato confermato.'});return}setState({loading:true});request('/api/order?session_id='+encodeURIComponent(session)).then(order=>{if(!current)return;setState({order});if(order.status==='paid')complete(order);else if(order.status==='expired'){try{sessionStorage.removeItem('calumina.checkout')}catch{}}}).catch(error=>{if(current)setState({error:error.message})});return()=>{current=false}},[session,retry,complete]);
 return <div className="container page confirmation"><Breadcrumb items={[{label:'Conferma ordine'}]}/>{state.loading?<div className="empty" role="status"><div className="spinner"/><h1>Verifichiamo il pagamento.</h1><p>Attendi l’esito del servizio di pagamento.</p></div>:state.error?<div className="empty"><h1>Ordine non confermato</h1><p className="error-box" role="alert">{state.error}</p>{session&&<button type="button" className="button secondary" onClick={()=>setRetry(value=>value+1)}>Riprova la verifica</button>}<ButtonLink to="/carrello">Torna al carrello</ButtonLink></div>:state.order.status!=='paid'?<div className="empty"><h1>{state.order.status==='expired'?'Pagamento scaduto':'Pagamento non completato'}</h1><p>Il pagamento non risulta confermato. Il carrello è stato conservato.</p><button type="button" className="button secondary" onClick={()=>setRetry(value=>value+1)}>Verifica di nuovo</button><ButtonLink to="/carrello">Torna al carrello</ButtonLink></div>:<div className="confirmed"><CheckCircle2 size={48}/><p className="eyebrow">PAGAMENTO TEST VERIFICATO</p><h1>Grazie, il tuo regalo è in preparazione.</h1><p>Il pagamento di prova è riuscito. In uno scenario reale prepareremmo ora confezione, biglietto e certificato; nessun prodotto verrà realmente spedito.</p><p className="order-reference">Riferimento: {state.order.reference}</p>{state.order.gift?.wrap&&<div className="confirmed-gift"><Gift size={20}/><div><strong>Confezione regalo selezionata</strong><p>{state.order.gift.message?`Biglietto: “${state.order.gift.message}”`:'Nessun messaggio per il biglietto.'}</p></div></div>}<div className="verified-items">{state.order.items.map(item=><div key={item.id}>{productById[item.id]&&<img src={productById[item.id].image} alt=""/>}<span>{item.name}<small>Quantità {item.quantity}</small></span><strong>{money(item.amount)}</strong></div>)}<div><span>Subtotale</span><strong>{money(state.order.subtotal)}</strong></div>{state.order.discount>0&&<div className="verified-discount"><span>Sconto Stripe test</span><strong>− {money(state.order.discount)}</strong></div>}<div><span>Spedizione protetta</span><strong>{state.order.shipping?money(state.order.shipping):'Gratuita'}</strong></div><div className="verified-total"><span>Totale verificato da Stripe</span><strong>{money(state.order.total)}</strong></div></div><div className="confirmed-actions"><ButtonLink to="/shop">Torna alle creazioni</ButtonLink><ButtonLink to="/collezioni" secondary>Scopri le collezioni</ButtonLink><ButtonLink to="/contatti" secondary>Hai una domanda?</ButtonLink></div></div>}</div>;
}
