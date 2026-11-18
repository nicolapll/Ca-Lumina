// Google Analytics 4: si carica SOLO dopo il consenso del visitatore (banner cookie).
// Senza consenso nessuno script Google viene scaricato e nessun dato viene inviato.
const MEASUREMENT_ID=import.meta.env.VITE_GA_MEASUREMENT_ID||'G-0RNGLK56QP';
const KEY='calumina.consent.v1';
export const CONSENT_EVENT='calumina:consent';
let loaded=false;

export function getConsent(){try{const v=localStorage.getItem(KEY);return v==='granted'||v==='denied'?v:null}catch{return null}}

export function setConsent(value){
 try{localStorage.setItem(KEY,value)}catch{}
 if(value==='granted')load();
 else{
  // Revoca: blocca gli invii e cancella i cookie _ga già creati.
  window['ga-disable-'+MEASUREMENT_ID]=true;
  const domain=location.hostname;
  document.cookie.split(';').map(c=>c.split('=')[0].trim()).filter(n=>n.startsWith('_ga')).forEach(n=>{for(const d of ['',';domain='+domain,';domain=.'+domain])document.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'+d});
 }
 window.dispatchEvent(new CustomEvent(CONSENT_EVENT,{detail:value}));
}

export function initAnalytics(){if(getConsent()==='granted')load()}

function load(){
 window['ga-disable-'+MEASUREMENT_ID]=false;
 if(loaded||!/^G-[A-Z0-9]+$/.test(MEASUREMENT_ID))return;
 loaded=true;
 window.dataLayer=window.dataLayer||[];
 window.gtag=function(){window.dataLayer.push(arguments)};
 window.gtag('js',new Date());
 // Le visite alle pagine le inviamo noi a ogni cambio di rotta (sito a pagina singola).
 window.gtag('config',MEASUREMENT_ID,{send_page_view:false});
 const script=document.createElement('script');
 script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+MEASUREMENT_ID;
 document.head.appendChild(script);
 window.dispatchEvent(new CustomEvent('calumina:analytics-ready'));
}

export function track(name,params={}){if(loaded&&getConsent()==='granted')window.gtag('event',name,params)}

export function trackPageView(){track('page_view',{page_location:location.href,page_path:location.pathname,page_title:document.title})}

// Prezzi del catalogo in centesimi → euro per GA4.
export const gaItem=(p,quantity=1)=>({item_id:p.id,item_name:p.name,item_category:p.category,item_variant:p.collection,item_brand:'Ca’ Lumina',price:p.price/100,quantity});
