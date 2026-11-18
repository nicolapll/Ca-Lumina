import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {getConsent,setConsent,trackPageView} from '../analytics.js';

export const OPEN_CONSENT='calumina:consent-open';
export const openCookieSettings=()=>window.dispatchEvent(new Event(OPEN_CONSENT));

// Banner cookie: "Accetta" e "Rifiuta" hanno lo stesso peso, come richiesto dal Garante privacy.
export function CookieBanner(){
 const [open,setOpen]=useState(()=>getConsent()===null);
 useEffect(()=>{const show=()=>setOpen(true);window.addEventListener(OPEN_CONSENT,show);return()=>window.removeEventListener(OPEN_CONSENT,show)},[]);
 if(!open)return null;
 const choose=value=>{setConsent(value);setOpen(false);if(value==='granted')trackPageView()};
 return <section className="cookie-banner" role="region" aria-label="Preferenze cookie">
  <div>
   <p className="cookie-banner-title">Cookie statistici</p>
   <p>Con il tuo consenso usiamo Google Analytics per capire, in forma aggregata, quali pagine e creazioni interessano di più. I cookie tecnici di carrello e pagamento restano sempre attivi. <Link to="/informazioni">Dettagli</Link></p>
  </div>
  <div className="cookie-banner-actions">
   <button className="button secondary" onClick={()=>choose('denied')}>Rifiuta</button>
   <button className="button secondary" onClick={()=>choose('granted')}>Accetta</button>
  </div>
 </section>;
}
